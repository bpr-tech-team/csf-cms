import type {
    PayloadEmailAdapter as EmailAdapter,
    SendEmailOptions,
} from "payload";

export type MailAddress = { address: string; name?: string };

type GraphEnvironment = {
    EMAIL_FROM_FALLBACK?: string;
    EMAIL_FROM_NAME?: string;
    MS_GRAPH_CLIENT_ID?: string;
    MS_GRAPH_CLIENT_SECRET?: string;
    MS_GRAPH_TENANT_ID?: string;
};

type AddressInput =
    | string
    | { address: string; name?: string }
    | Array<string | { address: string; name?: string }>
    | undefined
    | null;

const GRAPH_URL = "https://graph.microsoft.com/v1.0";
// Bounds each Microsoft request; a timeout fails the attempt like any network error.
export const GRAPH_REQUEST_TIMEOUT_MS = 10_000;

/** Splits a header-style list ("A <a@x.cz>, b@y.cz; c@z.cz") outside quotes. */
const splitAddressList = (value: string) => {
    const parts: string[] = [];
    let current = "";
    let quoted = false;
    let angled = false;
    for (const char of value) {
        if (char === '"') quoted = !quoted;
        else if (char === "<" && !quoted) angled = true;
        else if (char === ">" && !quoted) angled = false;
        if ((char === "," || char === ";") && !quoted && !angled) {
            parts.push(current);
            current = "";
        } else current += char;
    }
    parts.push(current);
    return parts.map((part) => part.trim()).filter(Boolean);
};

const parseAddress = (value: string): MailAddress | undefined => {
    const match = value.match(/^(.*)<([^<>]+)>\s*$/);
    const address = (match ? match[2] : value).trim();
    if (!address) return undefined;
    const name = match?.[1]
        ?.trim()
        .replace(/^"(.*)"$/, "$1")
        .trim();
    return name ? { address, name } : { address };
};

export const parseAddresses = (input: AddressInput): MailAddress[] => {
    if (!input) return [];
    const items = Array.isArray(input) ? input : [input];
    return items.flatMap((item) => {
        if (typeof item === "string")
            // Line breaks and control characters never belong in an address list.
            return splitAddressList(item.replace(/[\x00-\x1f\x7f]+/g, " "))
                .map(parseAddress)
                .filter((address): address is MailAddress => !!address);
        const address = item.address?.trim();
        return address
            ? [
                  item.name?.trim()
                      ? { address, name: item.name.trim() }
                      : { address },
              ]
            : [];
    });
};

const toRecipient = ({ address, name }: MailAddress) => ({
    emailAddress: name ? { address, name } : { address },
});

const toBase64 = (content: unknown) => {
    if (typeof content === "string")
        return Buffer.from(content, "utf8").toString("base64");
    if (Buffer.isBuffer(content)) return content.toString("base64");
    if (content instanceof Uint8Array)
        return Buffer.from(content).toString("base64");
    throw new Error(
        "Graph email adapter supports only string or Buffer attachment content.",
    );
};

const toText = (value: unknown) =>
    typeof value === "string"
        ? value
        : Buffer.isBuffer(value)
          ? value.toString("utf8")
          : undefined;

export const buildGraphMessage = (
    message: SendEmailOptions,
    defaults: { fromAddress: string; fromName: string },
) => {
    const [from] = parseAddresses(message.from as AddressInput);
    const sender: MailAddress = from ?? {
        address: defaults.fromAddress,
        name: defaults.fromName,
    };
    const toRecipients = parseAddresses(message.to as AddressInput);
    const ccRecipients = parseAddresses(message.cc as AddressInput);
    const bccRecipients = parseAddresses(message.bcc as AddressInput);
    if (!toRecipients.length && !ccRecipients.length && !bccRecipients.length)
        throw new Error("Email has no recipients.");

    const html = toText(message.html);
    const text = toText(message.text);
    const attachments = (
        (message.attachments ?? []) as Array<{
            content?: unknown;
            contentType?: string;
            filename?: string | false;
        }>
    ).map((attachment, index) => ({
        "@odata.type": "#microsoft.graph.fileAttachment",
        contentBytes: toBase64(attachment.content),
        contentType: attachment.contentType || "application/octet-stream",
        name: attachment.filename || `attachment-${index + 1}`,
    }));

    return {
        mailbox: sender.address,
        body: {
            message: {
                subject: message.subject ?? "",
                body: html
                    ? { contentType: "HTML", content: html }
                    : { contentType: "Text", content: text ?? "" },
                from: toRecipient(sender),
                toRecipients: toRecipients.map(toRecipient),
                ccRecipients: ccRecipients.map(toRecipient),
                bccRecipients: bccRecipients.map(toRecipient),
                replyTo: parseAddresses(message.replyTo as AddressInput).map(
                    toRecipient,
                ),
                ...(attachments.length ? { attachments } : {}),
            },
            saveToSentItems: true,
        },
    };
};

type FetchLike = typeof fetch;

const readGraphError = async (response: Response) => {
    const text = await response.text().catch(() => "");
    try {
        const { error } = JSON.parse(text) as {
            error?: { code?: string; message?: string } | string;
            error_description?: string;
        };
        if (typeof error === "object" && error)
            return `${error.code ?? "Error"}: ${error.message ?? ""}`.trim();
    } catch {
        // Fall through to the raw text.
    }
    return text.slice(0, 500);
};

export const createGraphTokenProvider = ({
    clientId,
    clientSecret,
    fetchImpl = fetch,
    tenantId,
}: {
    clientId: string;
    clientSecret: string;
    fetchImpl?: FetchLike;
    tenantId: string;
}) => {
    let cached: { expiresAt: number; token: string } | undefined;
    let pending: Promise<string> | undefined;

    const request = async () => {
        const response = await fetchImpl(
            `https://login.microsoftonline.com/${encodeURIComponent(tenantId)}/oauth2/v2.0/token`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                signal: AbortSignal.timeout(GRAPH_REQUEST_TIMEOUT_MS),
                body: new URLSearchParams({
                    client_id: clientId,
                    client_secret: clientSecret,
                    grant_type: "client_credentials",
                    scope: "https://graph.microsoft.com/.default",
                }),
            },
        );
        if (!response.ok) {
            // Never include the request body here: it contains the client secret.
            const body = (await response.text().catch(() => "")).slice(0, 500);
            throw new Error(
                `Microsoft identity token request failed (${response.status}): ${body}`,
            );
        }
        const { access_token, expires_in } = (await response.json()) as {
            access_token: string;
            expires_in: number;
        };
        cached = {
            token: access_token,
            // Refresh a minute early to avoid using a token that expires in flight.
            expiresAt: Date.now() + Math.max(0, expires_in - 60) * 1000,
        };
        return access_token;
    };

    return async () => {
        if (cached && cached.expiresAt > Date.now()) return cached.token;
        pending ??= request().finally(() => {
            pending = undefined;
        });
        return pending;
    };
};

export const createGraphEmailAdapter = (
    environment: GraphEnvironment = process.env,
    fetchImpl: FetchLike = fetch,
): EmailAdapter | undefined => {
    const tenantId = environment.MS_GRAPH_TENANT_ID?.trim();
    const clientId = environment.MS_GRAPH_CLIENT_ID?.trim();
    const clientSecret = environment.MS_GRAPH_CLIENT_SECRET;
    if (!tenantId && !clientId && !clientSecret) return undefined;
    if (!tenantId || !clientId || !clientSecret)
        throw new Error(
            "MS_GRAPH_TENANT_ID, MS_GRAPH_CLIENT_ID and MS_GRAPH_CLIENT_SECRET must be configured together.",
        );

    const fromAddress =
        environment.EMAIL_FROM_FALLBACK?.trim() || "noreply@csf.cz";
    const fromName = environment.EMAIL_FROM_NAME?.trim() || "CSF";
    const getToken = createGraphTokenProvider({
        clientId,
        clientSecret,
        fetchImpl,
        tenantId,
    });

    return () => ({
        name: "microsoft-graph",
        defaultFromAddress: fromAddress,
        defaultFromName: fromName,
        sendEmail: async (message) => {
            const { body, mailbox } = buildGraphMessage(message, {
                fromAddress,
                fromName,
            });
            const response = await fetchImpl(
                `${GRAPH_URL}/users/${encodeURIComponent(mailbox)}/sendMail`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${await getToken()}`,
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(body),
                    signal: AbortSignal.timeout(GRAPH_REQUEST_TIMEOUT_MS),
                },
            );
            // Graph returns 202 Accepted; delivery failures arrive later as NDRs.
            if (!response.ok)
                throw new Error(
                    `Microsoft Graph sendMail from ${mailbox} failed (${response.status}): ${await readGraphError(response)}`,
                );
            return { accepted: true, mailbox };
        },
    });
};
