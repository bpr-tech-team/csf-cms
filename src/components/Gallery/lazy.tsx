"use client";

// Loads Embla only on pages that render a gallery.
import dynamic from "next/dynamic";

export const GalleryCarousel = dynamic(() =>
    import("./Carousel").then((mod) => mod.GalleryCarousel),
);
