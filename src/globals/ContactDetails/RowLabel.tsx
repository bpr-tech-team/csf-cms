"use client";

import { useRowLabel, useTranslation } from "@payloadcms/ui";
import type { CsfTranslationKey } from "@/i18n/admin";
import type { ContactDetails } from "@/payload-types";

export function RowLabel() {
    const { data, rowNumber } =
        useRowLabel<NonNullable<ContactDetails["socialLinks"]>[number]>();
    const { t } = useTranslation<object, CsfTranslationKey>();
    return (
        <span>
            {data.label ||
                t("csf:globals:contactDetails:socialLinks:rowLabel", {
                    number: (rowNumber ?? 0) + 1,
                })}
        </span>
    );
}
