import type { ArrayField, CheckboxField, Field } from "payload";
import { adminText } from "@/i18n/admin";

export const galleryImagesField = ({
    required = true,
    minRows = 2,
}: {
    required?: boolean;
    minRows?: number;
} = {}): ArrayField => ({
    name: "images",
    type: "array",
    required,
    minRows,
    label: adminText("csf:fields:gallery:images:label"),
    labels: {
        singular: adminText("csf:fields:gallery:images:singular"),
        plural: adminText("csf:fields:gallery:images:plural"),
    },
    fields: [
        {
            name: "image",
            type: "upload",
            relationTo: "media",
            required: true,
            filterOptions: { mimeType: { contains: "image/" } },
            label: adminText("csf:fields:gallery:images:image:label"),
        },
    ],
});

export const galleryControlsField = (): CheckboxField => ({
    name: "showControls",
    type: "checkbox",
    defaultValue: true,
    label: adminText("csf:fields:gallery:showControls:label"),
    admin: {
        description: adminText("csf:fields:gallery:showControls:description"),
    },
});

export const galleryFields = (): Field[] => [
    galleryImagesField(),
    galleryControlsField(),
    {
        name: "autoplay",
        type: "checkbox",
        defaultValue: true,
        label: adminText("csf:fields:gallery:autoplay:label"),
    },
    {
        name: "autoplayInterval",
        type: "number",
        defaultValue: 3,
        min: 1,
        required: true,
        label: adminText("csf:fields:gallery:autoplayInterval:label"),
        admin: {
            condition: (_, siblingData) => Boolean(siblingData?.autoplay),
            step: 1,
        },
    },
];
