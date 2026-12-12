import { describe, expect, it, vi } from "vitest";

import { isSelectedForSystemPages } from "./systemPagesSelection";

type Args = Parameters<typeof isSelectedForSystemPages>[0];

const reqWith = (settings: Record<string, unknown>) => {
    const findGlobal = vi.fn().mockResolvedValue(settings);
    return {
        findGlobal,
        req: { payload: { findGlobal } } as unknown as Args["req"],
    };
};

describe("system pages selection", () => {
    it("detects the header selected in Site settings", async () => {
        const { findGlobal, req } = reqWith({
            systemHeader: 3,
            systemFooter: 7,
        });

        await expect(
            isSelectedForSystemPages({
                id: 3,
                systemSettingField: "systemHeader",
                req,
            }),
        ).resolves.toBe(true);
        expect(findGlobal).toHaveBeenCalledWith({
            slug: "site-settings",
            depth: 0,
            req,
        });
    });

    it("compares the footer selection, not the header one", async () => {
        const { req } = reqWith({ systemHeader: 3, systemFooter: 7 });

        await expect(
            isSelectedForSystemPages({
                id: 3,
                systemSettingField: "systemFooter",
                req,
            }),
        ).resolves.toBe(false);
        await expect(
            isSelectedForSystemPages({
                id: "7",
                systemSettingField: "systemFooter",
                req,
            }),
        ).resolves.toBe(true);
    });

    it("accepts a populated relationship", async () => {
        const { req } = reqWith({ systemHeader: { id: 5, title: "Hlavní" } });

        await expect(
            isSelectedForSystemPages({
                id: 5,
                systemSettingField: "systemHeader",
                req,
            }),
        ).resolves.toBe(true);
    });

    it("reports no use when nothing is selected", async () => {
        const { req } = reqWith({ systemHeader: null });

        await expect(
            isSelectedForSystemPages({
                id: 5,
                systemSettingField: "systemHeader",
                req,
            }),
        ).resolves.toBe(false);
        await expect(
            isSelectedForSystemPages({
                id: 5,
                systemSettingField: "systemFooter",
                req,
            }),
        ).resolves.toBe(false);
    });
});
