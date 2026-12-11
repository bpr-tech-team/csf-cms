import type { AppLocale } from "@/i18n/config";

/** Shared by the React map and by iframes inside editor-supplied HTML. */
export const embedNotice: Record<
    AppLocale,
    {
        loadContent: string;
        loadMap: string;
        text: (provider: string) => string;
    }
> = {
    cs: {
        loadContent: "Načíst obsah",
        loadMap: "Načíst mapu",
        text: (provider) =>
            `Obsah poskytuje ${provider}. Po načtení poskytovatel získá údaje o vašem zařízení, například IP adresu, a může ukládat cookies.`,
    },
    en: {
        loadContent: "Load content",
        loadMap: "Load map",
        text: (provider) =>
            `This content is provided by ${provider}. Once loaded, the provider receives data about your device, such as your IP address, and may store cookies.`,
    },
};

export const embedNoticeClassNames = {
    panel: "flex flex-col items-center justify-center gap-4 bg-olive-950 p-5 text-center text-white",
    text: "m-0 max-w-md text-body-sm",
    button: "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-pill bg-brand-500 px-5 text-label-md font-medium text-ink-950 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white",
};
