import {
    act,
    cleanup,
    fireEvent,
    render,
    screen,
    waitFor,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { Form as FormType } from "@/payload-types";

import { FormBlock, type FormBlockType } from "./Component";

const push = vi.fn();

vi.mock("next/navigation", () => ({
    useRouter: () => ({ push }),
}));

vi.mock("@/security/recaptchaClient", () => ({
    getRecaptchaToken: vi.fn(async () => undefined),
    loadRecaptcha: vi.fn(async () => undefined),
}));

const form = {
    id: 7,
    title: "Kontakt",
    confirmationType: "message",
    fields: [
        { blockType: "text", name: "name", label: "Jméno", required: true },
        { blockType: "email", name: "email", label: "E-mail", required: true },
        {
            blockType: "textarea",
            name: "message",
            label: "Zpráva",
            required: false,
        },
    ],
    updatedAt: "",
    createdAt: "",
} as unknown as FormType;

const renderForm = (props: Partial<FormBlockType> = {}) =>
    render(
        <FormBlock
            blockType="formBlock"
            form={form}
            {...(props as Omit<FormBlockType, "form" | "blockType">)}
        />,
    );

const fillValid = () => {
    fireEvent.change(screen.getByLabelText(/Jméno/), {
        target: { value: "Jan Novák" },
    });
    fireEvent.change(screen.getByLabelText(/E-mail/), {
        target: { value: "jan@example.com" },
    });
};

const submit = async (label = "Odeslat") => {
    await act(async () => {
        fireEvent.click(screen.getByRole("button", { name: label }));
    });
};

const fetchMock = vi.fn();
const scrollIntoView = vi.fn();

beforeEach(() => {
    fetchMock.mockReset();
    scrollIntoView.mockReset();
    push.mockReset();
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal(
        "matchMedia",
        vi.fn(() => ({ matches: false })),
    );
    Element.prototype.scrollIntoView = scrollIntoView;
});

afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
});

describe("FormBlock submission states", () => {
    it("replaces the form with a focused confirmation panel", async () => {
        fetchMock.mockResolvedValue({ ok: true });
        renderForm();
        fillValid();
        await submit();

        const heading = await screen.findByRole("heading", {
            name: "Formulář byl odeslán",
        });
        expect(document.activeElement).toBe(heading);
        expect(scrollIntoView).toHaveBeenCalled();
        expect(screen.queryByRole("button", { name: "Odeslat" })).toBeNull();
        expect(
            screen.getByText("Děkujeme, ozveme se vám co nejdříve."),
        ).toBeTruthy();
        expect(
            screen
                .getByRole("link", { name: "Zpět na úvod" })
                .getAttribute("href"),
        ).toBe("/");

        const body = JSON.parse(fetchMock.mock.calls[0][1].body);
        expect(body).toEqual({
            form: "7",
            submissionData: [
                { field: "name", value: "Jan Novák" },
                { field: "email", value: "jan@example.com" },
                { field: "message", value: "" },
            ],
        });
    });

    it("restores an empty form and focuses its first field", async () => {
        fetchMock.mockResolvedValue({ ok: true });
        renderForm();
        fillValid();
        await submit();

        await act(async () => {
            fireEvent.click(
                screen.getByRole("button", { name: "Odeslat další zprávu" }),
            );
        });

        const name = screen.getByLabelText(/Jméno/) as HTMLInputElement;
        expect(name.value).toBe("");
        // RHF's setFocus defers focusing to the next macrotask.
        await waitFor(() => expect(document.activeElement).toBe(name));
    });

    it("keeps the data and focuses a retry error after a server error", async () => {
        fetchMock.mockResolvedValue({ ok: false, status: 500 });
        renderForm();
        fillValid();
        await submit();

        const alert = await screen.findByRole("alert");
        expect(alert.textContent).toContain("Odeslání se nezdařilo");
        expect(alert.textContent).toContain("Vaše údaje zůstaly ve formuláři.");
        expect(document.activeElement).toBe(alert);
        expect((screen.getByLabelText(/Jméno/) as HTMLInputElement).value).toBe(
            "Jan Novák",
        );

        fetchMock.mockResolvedValue({ ok: true });
        await submit("Zkusit znovu");
        expect(
            await screen.findByRole("heading", {
                name: "Formulář byl odeslán",
            }),
        ).toBeTruthy();
    });

    it("shows the network message when the request fails", async () => {
        fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
        vi.spyOn(console, "warn").mockImplementation(() => undefined);
        renderForm();
        fillValid();
        await submit();

        // applyTypography binds one-letter prepositions with a no-break space.
        const alert = await screen.findByRole("alert");
        expect(alert.textContent?.replace(/\u00a0/g, " ")).toContain(
            "Zkontrolujte připojení k internetu",
        );
    });

    it("flags invalid fields without sending the form", async () => {
        renderForm();
        fireEvent.change(screen.getByLabelText(/E-mail/), {
            target: { value: "jan@" },
        });
        await submit();

        expect(fetchMock).not.toHaveBeenCalled();
        expect(
            screen.getByText("Zkontrolujte prosím zvýrazněná pole."),
        ).toBeTruthy();
        const name = screen.getByLabelText(/Jméno/);
        expect(document.activeElement).toBe(name);
        expect(name.getAttribute("aria-invalid")).toBe("true");
        expect(
            screen.getByText("Zadejte platnou e-mailovou adresu."),
        ).toBeTruthy();
    });

    it("sets the section id only from the CMS anchor", () => {
        const dark = renderForm({ appearance: "homepageDark" } as never);
        expect(dark.container.querySelector("section[id]")).toBe(null);
        dark.unmount();

        const custom = renderForm({ anchorId: "kontakt" } as never);
        expect(custom.container.querySelector("#kontakt")).toBeTruthy();
    });

    it("uses English copy and omits the home link on the dark homepage form", async () => {
        fetchMock.mockResolvedValue({ ok: true });
        renderForm({ appearance: "homepageDark", locale: "en" } as never);
        fireEvent.change(screen.getByLabelText(/Jméno/), {
            target: { value: "Jane" },
        });
        fireEvent.change(screen.getByLabelText(/E-mail/), {
            target: { value: "jane@example.com" },
        });
        await submit("Submit");

        expect(
            await screen.findByRole("heading", {
                name: "Form submitted",
            }),
        ).toBeTruthy();
        expect(screen.queryByRole("link", { name: "Back to homepage" })).toBe(
            null,
        );
        expect(
            screen.getByRole("button", { name: "Send another message" }),
        ).toBeTruthy();
    });
});
