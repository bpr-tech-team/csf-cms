import { afterEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
    find: vi.fn(),
    notFound: vi.fn(() => {
        throw new Error("NEXT_NOT_FOUND");
    }),
}));

vi.mock("@payload-config", () => ({ default: {} }));
vi.mock("payload", () => ({
    getPayload: async () => ({ find: mocks.find }),
}));
vi.mock("next/navigation", () => ({ notFound: mocks.notFound }));

import { PostsArchiveTemplate } from "./PostsArchiveTemplate";

const result = (page: number, totalPages: number) => ({
    docs: [],
    page,
    totalDocs: totalPages * 12,
    totalPages,
});

afterEach(() => {
    vi.clearAllMocks();
});

describe("posts archive page number", () => {
    it.each([0, -1, 1.5, Number.NaN])(
        "returns 404 for invalid page number %s without querying",
        async (pageNumber) => {
            await expect(
                PostsArchiveTemplate({ locale: "cs", pageNumber }),
            ).rejects.toThrow("NEXT_NOT_FOUND");
            expect(mocks.find).not.toHaveBeenCalled();
        },
    );

    it("returns 404 for a page past the last one", async () => {
        mocks.find.mockResolvedValue(result(999, 2));

        await expect(
            PostsArchiveTemplate({ locale: "cs", pageNumber: 999 }),
        ).rejects.toThrow("NEXT_NOT_FOUND");
        expect(mocks.find).toHaveBeenCalledWith(
            expect.objectContaining({ page: 999 }),
        );
    });

    it("returns 404 for page 2 when there are no posts", async () => {
        mocks.find.mockResolvedValue(result(2, 0));

        await expect(
            PostsArchiveTemplate({ locale: "en", pageNumber: 2 }),
        ).rejects.toThrow("NEXT_NOT_FOUND");
    });

    it("renders the last page", async () => {
        mocks.find.mockResolvedValue(result(2, 2));

        await expect(
            PostsArchiveTemplate({ locale: "cs", pageNumber: 2 }),
        ).resolves.toBeTruthy();
        expect(mocks.notFound).not.toHaveBeenCalled();
    });

    it("renders the first page of an empty archive", async () => {
        mocks.find.mockResolvedValue(result(1, 0));

        await expect(
            PostsArchiveTemplate({ locale: "cs" }),
        ).resolves.toBeTruthy();
        expect(mocks.notFound).not.toHaveBeenCalled();
    });
});
