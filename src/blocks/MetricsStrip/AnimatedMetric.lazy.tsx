"use client";

// Loads countup.js only on pages that render metrics.
import dynamic from "next/dynamic";

export const AnimatedMetric = dynamic(() =>
    import("./AnimatedMetric").then((mod) => mod.AnimatedMetric),
);
