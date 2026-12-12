import type { UploadField } from "payload";
import { upload } from "payload/shared";
import type { Page } from "@/payload-types";
import { adminText } from "@/i18n/admin";

export const heroBackgroundField = (
    required = true,
    { excludeBranches = false }: { excludeBranches?: boolean } = {},
): UploadField => ({
    name: "backgroundMedia",
    type: "upload",
    relationTo: "media",
    // Branch heroes use the map, so generated types must allow an absent image.
    required: required && !excludeBranches,
    ...(excludeBranches && {
        validate: (value, options) =>
            upload(value, {
                ...options,
                required:
                    required &&
                    (options.data as Partial<Page>)?.pageType !== "branch",
            }),
    }),
    filterOptions: {
        mimeType: { contains: "image/" },
    },
    label: adminText("csf:fields:heroBackground:backgroundMedia:label"),
    admin: {
        ...(excludeBranches && {
            condition: (data) => data?.pageType !== "branch",
        }),
        description: adminText(
            "csf:fields:heroBackground:backgroundMedia:description",
        ),
    },
});
