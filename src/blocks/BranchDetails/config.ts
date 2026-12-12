import { blockSpacingFields } from "@/fields/blockSpacing";
import { galleryControlsField } from "@/fields/gallery";
import type { Block } from "payload";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const BranchDetails: Block = {
    slug: "branchDetails",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/branch-details.webp",
                alt: adminFallbackText("csf:blocks:branchDetails:thumbnailAlt"),
            },
        },
    },
    interfaceName: "BranchDetailsBlock",
    labels: {
        singular: adminText("csf:blocks:branchDetails:singular"),
        plural: adminText("csf:blocks:branchDetails:plural"),
    },
    fields: [
        blockSpacingFields(),
        {
            name: "anchorId",
            type: "text",
            label: adminText("csf:blocks:branchDetails:anchorId:label"),
        },
        {
            name: "contactHeading",
            type: "text",
            label: adminText("csf:blocks:branchDetails:contactHeading:label"),
            admin: {
                description: adminText(
                    "csf:blocks:branchDetails:contactHeading:description",
                ),
            },
        },
        {
            name: "hoursHeading",
            type: "text",
            label: adminText("csf:blocks:branchDetails:hoursHeading:label"),
            admin: {
                description: adminText(
                    "csf:blocks:branchDetails:hoursHeading:description",
                ),
            },
        },
        galleryControlsField(),
    ],
};
