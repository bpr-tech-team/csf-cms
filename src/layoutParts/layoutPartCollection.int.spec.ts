import { describe, expect, it, vi } from "vitest";
import type { Field, UIField } from "payload";

vi.mock("@payload-config", () => ({ default: {} }));

import { footerPart } from "@/collections/Footers/part";
import { Footers } from "@/collections/Footers";
import { headerPart } from "@/collections/Headers/part";
import { Headers } from "@/collections/Headers";
import { Pages } from "@/collections/Pages";
import { SiteSettings } from "@/globals/SiteSettings/config";
import { globalsNavGroup } from "@/i18n/admin";
import { layoutPartCollection } from "./layoutPartCollection";
import { layoutPartField } from "./layoutPartField";

// Labels are `({ t }) => t(key)`; an identity `t` exposes the key.
const keyOf = (label: unknown) =>
    (label as (args: { t: (key: string) => string }) => string)({
        t: (key) => key,
    });
const named = (fields: Field[]) =>
    fields.map((field) => ("name" in field ? field.name : field.type));
const byName = (fields: Field[], name: string) =>
    fields.find((field) => "name" in field && field.name === name);
const access = (user: unknown) =>
    ({ req: { user } }) as unknown as Parameters<
        NonNullable<NonNullable<typeof Headers.access>["create"]>
    >[0];

describe("layout part collection", () => {
    const content: Field = { name: "body", type: "text" };
    const collection = layoutPartCollection(headerPart, { fields: [content] });

    it("wraps the part's own fields with the shared ones", () => {
        expect(collection.slug).toBe("headers");
        expect(named(collection.fields)).toEqual([
            "title",
            "body",
            "systemPagesNotice",
            "usedBy",
        ]);
        expect(byName(collection.fields, "title")).toMatchObject({
            type: "text",
            required: true,
        });
    });

    it("lists the pages using a record through the page field", () => {
        expect(byName(collection.fields, "usedBy")).toMatchObject({
            type: "join",
            collection: "pages",
            on: "header",
            admin: { allowCreate: false, position: "sidebar" },
        });
        expect(byName(Footers.fields, "usedBy")).toMatchObject({
            on: "footer",
        });
    });

    it("points the Site settings notice at the part's setting", () => {
        const notice = byName(
            collection.fields,
            "systemPagesNotice",
        ) as UIField;

        expect(notice.admin?.position).toBe("sidebar");
        expect(notice.admin?.components?.Field).toEqual({
            path: "@/layoutParts/SystemPagesNotice#SystemPagesNotice",
            serverProps: {
                noticeKey: "csf:headers:systemPagesNotice",
                systemSettingField: "systemHeader",
            },
        });
    });

    it("lets everyone read and only signed-in users write", () => {
        const { create, delete: remove, read, update } = collection.access!;

        expect(read?.(access(null))).toBe(true);
        for (const operation of [create, remove, update]) {
            expect(operation?.(access(null))).toBe(false);
            expect(operation?.(access({ id: 1 }))).toBe(true);
        }
    });

    it("registers revalidation and locale hooks", () => {
        expect(collection.hooks?.afterChange).toEqual([
            headerPart.revalidateAfterChange,
        ]);
        expect(collection.hooks?.afterDelete).toEqual([
            headerPart.revalidateAfterDelete,
        ]);
        expect(collection.hooks?.beforeOperation).toHaveLength(1);
    });

    it("uses the part's admin texts and the globals nav group", () => {
        expect(collection.admin?.group).toBe(globalsNavGroup);
        expect(keyOf(collection.labels?.singular)).toBe("csf:headers:singular");
        expect(keyOf(collection.labels?.plural)).toBe("csf:headers:plural");
        expect(keyOf(collection.admin?.description)).toBe(
            "csf:headers:description",
        );
        expect(
            keyOf(
                (byName(collection.fields, "usedBy") as { label?: unknown })
                    .label,
            ),
        ).toBe("csf:headers:usedBy");
        expect(keyOf(Footers.labels?.plural)).toBe("csf:footers:plural");
    });

    it("keeps the header and footer field sets", () => {
        expect(named(Headers.fields)).toEqual([
            "title",
            "navItems",
            "customerZoneType",
            "customerZoneLink",
            "customerZoneMenu",
            "contactLink",
            "systemPagesNotice",
            "usedBy",
        ]);
        expect(named(Footers.fields)).toEqual([
            "title",
            "layout",
            "systemPagesNotice",
            "usedBy",
        ]);
    });
});

describe("layout part field", () => {
    it("adds a sidebar selection with a missing-selection warning on pages", () => {
        const [relationship, warning] = layoutPartField(footerPart, {
            placement: "page",
            label: "csf:pages:footer",
            description: "csf:pages:footerDescription",
            missingMessage: "csf:pages:footerMissing",
        }) as [Field, UIField];

        expect(relationship).toMatchObject({
            name: "footer",
            type: "relationship",
            relationTo: "footers",
            maxDepth: 0,
            admin: { position: "sidebar" },
        });
        expect(keyOf((relationship as { label?: unknown }).label)).toBe(
            "csf:pages:footer",
        );
        expect(warning.name).toBe("footerMissingWarning");
        expect(warning.admin?.position).toBe("sidebar");
        expect(warning.admin?.components?.Field).toEqual({
            path: "@/layoutParts/MissingSelectionWarning#MissingSelectionWarning",
            clientProps: { messageKey: "csf:pages:footerMissing" },
        });
        const condition = warning.admin!.condition!;
        const show = (data: object) =>
            condition(data, {}, {} as Parameters<typeof condition>[2]);
        expect(show({ footer: null })).toBe(true);
        expect(show({ footer: 5 })).toBe(false);
    });

    it("adds only the selection in Site settings", () => {
        const fields = layoutPartField(headerPart, {
            placement: "systemSettings",
            label: "csf:siteSettings:systemHeader",
            description: "csf:siteSettings:systemHeaderDescription",
        });

        expect(fields).toHaveLength(1);
        expect(fields[0]).toMatchObject({
            name: "systemHeader",
            type: "relationship",
            relationTo: "headers",
            maxDepth: 0,
        });
        expect(fields[0].admin).not.toHaveProperty("position");
    });

    it("keeps the fields of pages and Site settings", () => {
        expect(named(SiteSettings.fields)).toEqual([
            "systemHeader",
            "systemFooter",
        ]);
        const pageFields = named(Pages.fields);
        expect(pageFields.slice(pageFields.indexOf("header"))).toEqual([
            "header",
            "headerMissingWarning",
            "footer",
            "footerMissingWarning",
        ]);
    });
});
