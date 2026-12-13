"use client";

// Live preview runs only in draft mode; keep it out of public page bundles.
import dynamic from "next/dynamic";

export const LivePreviewListener = dynamic(() =>
    import("./index").then((mod) => mod.LivePreviewListener),
);
