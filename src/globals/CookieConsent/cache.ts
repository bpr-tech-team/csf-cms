import { defineCachedGlobal } from "@/utilities/getGlobals";

export const cookieConsentGlobal = defineCachedGlobal("cookie-consent", {
    depth: 1,
});
