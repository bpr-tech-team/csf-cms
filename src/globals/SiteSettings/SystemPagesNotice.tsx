import Link from "next/link";
import type { UIFieldServerProps } from "payload";
import { formatAdminURL } from "payload/shared";

import { translateCsf } from "@/i18n/admin";
import {
    isSelectedForSystemPages,
    type SystemPagesPart,
} from "./systemPagesSelection";

const noticeKeys = {
    header: "csf:headers:systemPagesNotice",
    footer: "csf:footers:systemPagesNotice",
} as const;

/**
 * Sidebar notice on a header or footer selected for system pages in Site
 * settings. Payload's delete dialog cannot be extended per collection, so the
 * notice spells out what deleting the record does to those pages.
 */
export async function SystemPagesNotice({
    id,
    part,
    req,
}: UIFieldServerProps & { part: SystemPagesPart }) {
    if (id === undefined) return null;
    if (!(await isSelectedForSystemPages({ id, part, req }))) return null;

    const { t } = req.i18n;

    return (
        <div
            role="note"
            style={{
                background: "var(--theme-warning-100)",
                border: "1px solid var(--theme-warning-300)",
                borderRadius: "var(--style-radius-s)",
                color: "var(--theme-warning-800)",
                margin: "0 0 var(--base)",
                padding: "calc(var(--base) / 2) calc(var(--base) * 0.75)",
            }}
        >
            <p style={{ margin: 0 }}>{translateCsf(t, noticeKeys[part])}</p>
            <Link
                href={formatAdminURL({
                    adminRoute: req.payload.config.routes.admin,
                    path: "/globals/site-settings",
                })}
                style={{ color: "inherit", fontWeight: 600 }}
            >
                {translateCsf(t, "csf:siteSettings:open")}
            </Link>
        </div>
    );
}
