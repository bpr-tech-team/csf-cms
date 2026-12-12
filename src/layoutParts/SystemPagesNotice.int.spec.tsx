import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { SystemPagesNotice } from "./SystemPagesNotice";

type Props = Parameters<typeof SystemPagesNotice>[0];

const props = (id: number | undefined, settings: object) =>
    ({
        id,
        noticeKey: "csf:footers:systemPagesNotice",
        systemSettingField: "systemFooter",
        req: {
            i18n: { t: (key: string) => `t(${key})` },
            payload: {
                config: { routes: { admin: "/admin" } },
                findGlobal: vi.fn().mockResolvedValue(settings),
            },
        },
    }) as unknown as Props;

afterEach(cleanup);

describe("system pages notice", () => {
    it("links to Site settings when the record is selected there", async () => {
        render(await SystemPagesNotice(props(7, { systemFooter: 7 })));

        expect(screen.getByRole("note").textContent).toContain(
            "t(csf:footers:systemPagesNotice)",
        );
        expect(screen.getByRole("link").getAttribute("href")).toBe(
            "/admin/globals/site-settings",
        );
    });

    it("stays hidden for other records and unsaved documents", async () => {
        expect(
            await SystemPagesNotice(props(3, { systemFooter: 7 })),
        ).toBeNull();
        expect(
            await SystemPagesNotice(props(undefined, { systemFooter: 7 })),
        ).toBeNull();
    });
});
