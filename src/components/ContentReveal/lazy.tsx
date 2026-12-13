"use client";

// Loads GSAP only on pages that render revealed content. The styles stay in the
// route stylesheet so they do not block the first paint (see lazyClientBlocks).
import "./styles.module.css";

import dynamic from "next/dynamic";

export const ContentReveal = dynamic(() =>
    import("./index").then((mod) => mod.ContentReveal),
);
