// @vitest-environment node
import type { Config } from "payload";
import { describe, expect, it } from "vitest";
import { seoGenerateEndpoints } from "./index";

describe("SEO generate endpoints", () => {
    it("adds the endpoints without a second meta group on pages", async () => {
        const collections = [
            {
                slug: "pages",
                fields: [
                    { type: "tabs", tabs: [{ name: "meta", fields: [] }] },
                ],
            },
        ];
        const config = (await seoGenerateEndpoints(["pages"])({
            collections,
        } as unknown as Config)) as Config;

        expect(config.collections).toBe(collections);
        expect(config.endpoints?.map(({ path }) => path)).toContain(
            "/plugin-seo/generate-title",
        );
    });
});
