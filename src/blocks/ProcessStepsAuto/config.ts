import type { Block } from "payload";

import { processStepsFields } from "@/blocks/ProcessSteps/fields";
import { adminFallbackText, adminText } from "@/i18n/admin";

export const ProcessStepsAuto: Block = {
    slug: "processStepsAuto",
    dbName: "process_auto",
    interfaceName: "ProcessStepsAutoBlock",
    admin: {
        images: {
            thumbnail: {
                url: "/block-previews/process-steps.webp",
                alt: adminFallbackText(
                    "csf:blocks:processStepsAuto:thumbnailAlt",
                ),
            },
        },
    },
    fields: processStepsFields(),
    labels: {
        singular: adminText("csf:blocks:processStepsAuto:singular"),
        plural: adminText("csf:blocks:processStepsAuto:plural"),
    },
};
