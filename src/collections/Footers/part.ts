import { defineLayoutPart } from "@/layoutParts/defineLayoutPart";

export const footerPart = defineLayoutPart({
    slug: "footers",
    pageField: "footer",
    systemSettingField: "systemFooter",
    cacheVersion: "v1",
});
