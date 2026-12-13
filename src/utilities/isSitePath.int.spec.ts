import { describe, expect, it } from "vitest";
import { isSitePath } from "./isSitePath";

describe("site path check", () => {
    it.each(["/", "/sluzby/servis-hw", "/en/posts?page=2#top"])(
        "accepts %s",
        (path) => {
            expect(isSitePath(path)).toBe(true);
        },
    );

    it.each([
        "//evil.example",
        "/\\evil.example",
        "/\t/evil.example",
        "https://evil.example/",
        "evil.example",
        "",
    ])("rejects %j", (path) => {
        expect(isSitePath(path)).toBe(false);
    });
});
