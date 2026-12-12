import { defineLayoutPart } from "@/layoutParts/defineLayoutPart";

export const headerPart = defineLayoutPart({
    slug: "headers",
    pageField: "header",
    systemSettingField: "systemHeader",
    cacheVersion: "v1",
});
