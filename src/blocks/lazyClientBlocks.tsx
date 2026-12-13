"use client";

// The route bundle includes every block RenderBlocks can render. These blocks
// pull in heavy libraries (GSAP plugins, react-hook-form), so their code is
// split out and loaded only on pages that render them. They still render on
// the server, so the HTML is unchanged.
//
// Their styles are imported here, outside the split code, so they stay in the
// route stylesheet. A stylesheet loaded with a split block would block the
// first paint. scripts/check-lazy-css.mjs fails the build if one appears.
import "@/components/ui/button.module.css";
import "./Form/styles.module.css";
import "./ProcessSteps/styles.module.css";

import dynamic from "next/dynamic";

export const CompanyTimelineBlock = dynamic(() =>
    import("./CompanyTimeline/Component").then(
        (mod) => mod.CompanyTimelineBlock,
    ),
);

export const FormBlock = dynamic(() =>
    import("./Form/Component").then((mod) => mod.FormBlock),
);

export const ProcessStepsBlock = dynamic(() =>
    import("./ProcessSteps/Component").then((mod) => mod.ProcessStepsBlock),
);

export const ProcessStepsAutoBlock = dynamic(() =>
    import("./ProcessStepsAuto/Component").then(
        (mod) => mod.ProcessStepsAutoBlock,
    ),
);
