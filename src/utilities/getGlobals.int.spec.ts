// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
    findGlobal: vi.fn(),
    revalidateTag: vi.fn(),
    unstableCache: vi.fn(),
}));

vi.mock("payload", () => ({
    getPayload: async () => ({ findGlobal: mocks.findGlobal }),
}));
vi.mock("@payload-config", () => ({ default: {} }));
vi.mock("next/cache", () => ({
    revalidateTag: mocks.revalidateTag,
    unstable_cache: (fn: () => unknown, key: string[], options: unknown) => {
        mocks.unstableCache(key, options);
        return fn;
    },
}));

import { contactDetailsGlobal } from "@/globals/ContactDetails/cache";
import { cookieConsentGlobal } from "@/globals/CookieConsent/cache";
import { siteSettingsGlobal } from "@/globals/SiteSettings/cache";
import { CookieConsent } from "@/globals/CookieConsent/config";
import { ContactDetails } from "@/globals/ContactDetails/config";
import { SiteSettings } from "@/globals/SiteSettings/config";
import { globalCacheTag } from "./getGlobals";

type HookArgs = Parameters<typeof siteSettingsGlobal.revalidateAfterChange>[0];
const hookArgs = (context = {}) =>
    ({ doc: { id: 1 }, req: { context } }) as unknown as HookArgs;

beforeEach(() => vi.clearAllMocks());

describe("cached globals", () => {
    it("derive one tag per global from its slug", () => {
        expect(globalCacheTag("site-settings")).toBe("global_site-settings");
        expect(contactDetailsGlobal.tag).toBe("global_contact-details");
        expect(cookieConsentGlobal.tag).toBe("global_cookie-consent");
    });

    it("read the public global through a deployment-scoped entry", async () => {
        mocks.findGlobal.mockResolvedValue({ headOffice: 4 });

        await expect(contactDetailsGlobal.getCached()).resolves.toEqual({
            headOffice: 4,
        });
        expect(mocks.findGlobal).toHaveBeenCalledWith({
            slug: "contact-details",
            depth: 1,
            locale: "cs",
            draft: false,
            overrideAccess: false,
        });
        expect(mocks.unstableCache).toHaveBeenCalledWith(
            ["local", "public-global", "contact-details", "1", "cs"],
            { tags: ["global_contact-details"] },
        );
    });

    it("read another locale under the same tag", async () => {
        await siteSettingsGlobal.getCached("en");

        expect(mocks.unstableCache).toHaveBeenCalledWith(
            ["local", "public-global", "site-settings", "0", "en"],
            { tags: ["global_site-settings"] },
        );
    });

    it("expire their tag after a change unless revalidation is disabled", () => {
        const args = hookArgs();
        expect(cookieConsentGlobal.revalidateAfterChange(args)).toBe(args.doc);
        expect(mocks.revalidateTag).toHaveBeenCalledWith(
            "global_cookie-consent",
            { expire: 0 },
        );

        mocks.revalidateTag.mockClear();
        siteSettingsGlobal.revalidateAfterChange(
            hookArgs({ disableRevalidate: true }),
        );
        expect(mocks.revalidateTag).not.toHaveBeenCalled();
    });

    it.each([
        [SiteSettings, siteSettingsGlobal],
        [ContactDetails, contactDetailsGlobal],
        [CookieConsent, cookieConsentGlobal],
    ])("are revalidated by their own global config", (config, cached) => {
        expect(cached.slug).toBe(config.slug);
        expect(config.hooks?.afterChange).toContain(
            cached.revalidateAfterChange,
        );
    });
});
