"use client";
import { Footer } from "@/payload-types";
import { RowLabelProps, useRowLabel } from "@payloadcms/ui";

export const ColumnRowLabel: React.FC<RowLabelProps> = () => {
    const { data, rowNumber } =
        useRowLabel<NonNullable<Footer["layout"]>[number]>();

    return (
        <span>
            Sloupec {(rowNumber ?? 0) + 1}
            {data?.heading ? `: ${data.heading}` : ""}
        </span>
    );
};
