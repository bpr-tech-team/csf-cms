import type { BlocksFieldValidation } from "payload";

import { translateCsf } from "@/i18n/admin";

export const HERO_BLOCK_TYPES = ["hero", "homepageHero"] as const;

const pageHeroBlockTypes = new Set<string>(HERO_BLOCK_TYPES);

export const validateContentLayout: BlocksFieldValidation = (
    value,
    { data, req },
) => {
    if (!Array.isArray(value) || value.length === 0) {
        return translateCsf(
            req.t,
            "csf:fields:contentLayout:validation:required",
        );
    }

    const heroIndexes = value.flatMap((block, index) => {
        if (
            block &&
            typeof block === "object" &&
            "blockType" in block &&
            pageHeroBlockTypes.has(String(block.blockType))
        ) {
            return [index];
        }

        return [];
    });

    if (heroIndexes.length > 1) {
        return translateCsf(
            req.t,
            "csf:fields:contentLayout:validation:singleHero",
        );
    }

    if (heroIndexes.length === 1 && heroIndexes[0] !== 0) {
        return translateCsf(
            req.t,
            "csf:fields:contentLayout:validation:heroFirst",
        );
    }

    const branchDetailsBlocks = value.filter(
        (block) =>
            block &&
            typeof block === "object" &&
            "blockType" in block &&
            block.blockType === "branchDetails",
    );
    if (
        branchDetailsBlocks.length &&
        (!data || !("pageType" in data) || data.pageType !== "branch")
    ) {
        return translateCsf(
            req.t,
            "csf:fields:contentLayout:validation:branchDetailsPageType",
        );
    }
    if (branchDetailsBlocks.length > 1) {
        return translateCsf(
            req.t,
            "csf:fields:contentLayout:validation:branchDetailsOnce",
        );
    }

    const relatedPostsBlocks = value.filter(
        (block) =>
            block &&
            typeof block === "object" &&
            "blockType" in block &&
            block.blockType === "relatedPosts",
    );
    if (
        relatedPostsBlocks.length &&
        (!data || !("pageType" in data) || data.pageType !== "post")
    ) {
        return translateCsf(
            req.t,
            "csf:fields:contentLayout:validation:relatedPostsPageType",
        );
    }
    if (relatedPostsBlocks.length > 1) {
        return translateCsf(
            req.t,
            "csf:fields:contentLayout:validation:relatedPostsOnce",
        );
    }

    return true;
};
