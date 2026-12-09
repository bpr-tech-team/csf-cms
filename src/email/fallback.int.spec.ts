import { describe, expect, it, vi } from "vitest";
import {
    buildDeliveryAttempts,
    deliverWithFallback,
    getEmailFallbacks,
    renderSubmissionTable,
} from "./fallback";

const fallbacks = { from: "noreply@csf.cz", to: "info@csf.cz" };
const email = {
    from: "info@csf.cz",
    html: "<p>Body</p>",
    replyTo: "visitor@example.com",
    subject: "Poptávka",
    to: "obchod@csf.cz",
};

describe("Form email fallbacks", () => {
    it("reads fallbacks from env with defaults", () => {
        expect(getEmailFallbacks({})).toEqual(fallbacks);
        expect(
            getEmailFallbacks({
                EMAIL_FROM_FALLBACK: " a@x.cz ",
                EMAIL_TO_FALLBACK: "b@x.cz",
            }),
        ).toEqual({ from: "a@x.cz", to: "b@x.cz" });
    });

    it("fills an empty sender and recipient with the fallbacks", () => {
        const attempts = buildDeliveryAttempts(
            { ...email, from: "", to: " " },
            fallbacks,
        );
        expect(attempts).toHaveLength(1);
        expect(attempts[0]).toMatchObject({
            from: "noreply@csf.cz",
            to: "info@csf.cz",
        });
    });

    it("retries with the fallback sender, then the fallback recipient", () => {
        const attempts = buildDeliveryAttempts(email, fallbacks);
        expect(attempts.map(({ from, to }) => [from, to])).toEqual([
            ["info@csf.cz", "obchod@csf.cz"],
            ["noreply@csf.cz", "obchod@csf.cz"],
            ["noreply@csf.cz", "info@csf.cz"],
        ]);
        expect(attempts[2]!.subject).toBe("[Nedoručeno] Poptávka");
        expect(attempts[2]!.html).toContain("obchod@csf.cz");
        expect(attempts[2]!.replyTo).toBe("visitor@example.com");
    });

    it("stops at the first successful attempt", async () => {
        const payload = {
            logger: { error: vi.fn() },
            sendEmail: vi
                .fn()
                .mockRejectedValueOnce(new Error("SendAsDenied"))
                .mockResolvedValue({}),
        };
        const sent = await deliverWithFallback(
            payload as never,
            email,
            fallbacks,
        );
        expect(sent.from).toBe("noreply@csf.cz");
        expect(sent.to).toBe("obchod@csf.cz");
        expect(payload.sendEmail).toHaveBeenCalledTimes(2);
        expect(payload.logger.error).toHaveBeenCalledTimes(1);
    });

    it("throws when every attempt fails", async () => {
        const payload = {
            logger: { error: vi.fn() },
            sendEmail: vi.fn().mockRejectedValue(new Error("down")),
        };
        await expect(
            deliverWithFallback(payload as never, email, fallbacks),
        ).rejects.toThrow("including fallbacks");
        expect(payload.sendEmail).toHaveBeenCalledTimes(3);
    });

    it("escapes submitted values in the fallback notification", () => {
        const html = renderSubmissionTable(
            {
                fields: [{ blockType: "text", label: "Jméno", name: "name" }],
                title: "Dotaz",
            },
            [{ field: "name", value: "<b>x</b>" }],
            5,
        );
        expect(html).toContain("<strong>Jméno (name):</strong>");
        expect(html).toContain("&lt;b&gt;x&lt;/b&gt;");
        expect(html).not.toContain("<b>x");
    });
});

describe("Staff email language", () => {
    it("defaults to Czech and switches by locale", async () => {
        const { getEmailMessages } = await import("@/i18n/email");
        expect(getEmailMessages(undefined).undeliveredSubject("S")).toBe(
            "[Nedoručeno] S",
        );
        expect(getEmailMessages("en").undeliveredSubject("S")).toBe(
            "[Undelivered] S",
        );
        expect(getEmailMessages("de").newSubmissionSubject("F")).toBe(
            "Nové odeslání formuláře: F",
        );
    });
});
