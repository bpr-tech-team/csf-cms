import { render } from "@testing-library/react";
import type React from "react";

/**
 * Renders a server component tree in jsdom: async server components are
 * awaited first, hook-based client components are left to React.
 */
export const renderServerTree = async (
    element: React.ReactNode | Promise<React.ReactNode>,
) => {
    const resolve = async (node: React.ReactNode): Promise<React.ReactNode> => {
        if (Array.isArray(node)) return Promise.all(node.map(resolve));
        if (!node || typeof node !== "object" || !("type" in node)) return node;
        const { type, props } = node as React.ReactElement<{
            children?: React.ReactNode;
        }>;
        if (
            typeof type === "function" &&
            type.constructor.name === "AsyncFunction"
        ) {
            return resolve(
                await (type as (p: unknown) => Promise<React.ReactNode>)(props),
            );
        }
        const children = await Promise.all(
            ([] as React.ReactNode[])
                .concat(props.children ?? [])
                .map((child) => resolve(child)),
        );
        return { ...node, props: { ...props, children } } as React.ReactNode;
    };
    return render(<>{await resolve(await element)}</>);
};

/** The wrapper that lays content out as if the header had zero height. */
export const zeroHeaderHeightWrapper = () =>
    Array.from(document.querySelectorAll<HTMLElement>("div")).find(
        (element) =>
            element.style.getPropertyValue("--site-header-height") === "0px",
    );
