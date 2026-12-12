import type { ArrayField, Field } from "payload";

import type { LinkAppearances } from "./link";

import deepMerge from "@/utilities/deepMerge";
import { link } from "./link";
import { adminText } from "@/i18n/admin";

type LinkGroupType = (options?: {
    appearances?: LinkAppearances[] | false;
    overrides?: Partial<ArrayField>;
}) => Field;

export const linkGroup: LinkGroupType = ({
    appearances,
    overrides = {},
} = {}) => {
    const generatedLinkGroup: Field = {
        name: "links",
        type: "array",
        labels: {
            singular: adminText("csf:fields:linkGroup:links:singular"),
            plural: adminText("csf:fields:linkGroup:links:plural"),
        },
        fields: [
            link({
                appearances,
            }),
        ],
        label: adminText("csf:fields:linkGroup:links:label"),
        admin: {
            initCollapsed: true,
        },
    };

    return deepMerge(generatedLinkGroup, overrides);
};
