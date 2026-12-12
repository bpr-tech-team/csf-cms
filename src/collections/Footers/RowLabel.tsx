"use client";
import { Footer } from "@/payload-types";
import type { CsfTranslationKey } from "@/i18n/admin";
import { RowLabelProps, useRowLabel, useTranslation } from "@payloadcms/ui";

export const ColumnRowLabel: React.FC<RowLabelProps> = () => {
    const { data, rowNumber } =
        useRowLabel<NonNullable<Footer["layout"]>[number]>();
    const { t } = useTranslation<object, CsfTranslationKey>();
    const number = (rowNumber ?? 0) + 1;

    return (
        <span>
            {data?.heading
                ? t("csf:footers:columnRowWithHeading", {
                      number,
                      heading: data.heading,
                  })
                : t("csf:footers:columnRow", { number })}
        </span>
    );
};
