import type { Block } from "payload";

import { processStepsFields } from "./fields";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const ProcessSteps: Block = {
    slug: "processSteps",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/process-steps.webp",
                alt: adminFallbackText("csf:blocks:processSteps:thumbnailAlt"),
            },
        },
    },
    interfaceName: "ProcessStepsBlock",
    fields: processStepsFields(),
    labels: {
        plural: adminText("csf:blocks:processSteps:plural"),
        singular: adminText("csf:blocks:processSteps:singular"),
    },
};
