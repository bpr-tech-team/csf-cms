import type { ArrayFieldValidation, Block } from "payload";
import { array } from "payload/shared";

import { adminText, translateCsf } from "@/i18n/admin";

const validatePoints: ArrayFieldValidation = async (value, options) => {
    const result = await array(value, options);
    if (result !== true || !Array.isArray(value)) return result;

    const branches = new Set<string>();

    for (const point of value) {
        if (!point || typeof point !== "object") continue;

        const relation = "branch" in point ? point.branch : undefined;
        const branch =
            relation && typeof relation === "object" && "id" in relation
                ? relation.id
                : relation;
        if (typeof branch === "number" || typeof branch === "string") {
            const id = String(branch);
            if (branches.has(id)) {
                return translateCsf(
                    options.req.t,
                    "csf:footers:branchesMap:duplicateBranch",
                );
            }
            branches.add(id);
        }
    }

    return true;
};

export const FooterBranchesMap: Block = {
    slug: "footerBranchesMap",
    interfaceName: "FooterBranchesMapBlock",
    labels: {
        singular: adminText("csf:footers:branchesMap:singular"),
        plural: adminText("csf:footers:branchesMap:plural"),
    },
    fields: [
        {
            name: "points",
            type: "array",
            required: true,
            minRows: 1,
            maxRows: 5,
            label: adminText("csf:footers:branchesMap:points"),
            labels: {
                singular: adminText("csf:footers:branchesMap:point"),
                plural: adminText("csf:footers:branchesMap:pointsPlural"),
            },
            validate: validatePoints,
            admin: {
                description: adminText(
                    "csf:footers:branchesMap:pointsDescription",
                ),
            },
            fields: [
                {
                    name: "branch",
                    type: "relationship",
                    relationTo: "pages",
                    // A deleted branch clears this relation without blocking deletion.
                    maxDepth: 0,
                    filterOptions: { pageType: { equals: "branch" } },
                    label: adminText("csf:footers:branchesMap:branch"),
                },
            ],
        },
    ],
};
