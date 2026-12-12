"use client";
import { Header } from "@/payload-types";
import type { CsfTranslationKey } from "@/i18n/admin";
import { RowLabelProps, useRowLabel, useTranslation } from "@payloadcms/ui";

export const RowLabel: React.FC<RowLabelProps> = () => {
    const { data, rowNumber } =
        useRowLabel<NonNullable<Header["navItems"]>[number]>();
    const { t } = useTranslation<object, CsfTranslationKey>();

    const title =
        data?.itemType === "dropdown" ? data.label : data?.link?.label;
    const label = title
        ? t("csf:headers:navItemRow", {
              number: (rowNumber ?? 0) + 1,
              title,
          })
        : t("csf:headers:emptyRow");

    return <div>{label}</div>;
};
