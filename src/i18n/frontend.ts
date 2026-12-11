import type { AppLocale } from "./config";

export const frontendMessages: Record<
    AppLocale,
    {
        adminDashboard: string;
        author: string;
        datePublished: string;
        defaultDescription: string;
        defaultTitle: string;
        footerDataBoxLabel: string;
        footerLinksLabel: string;
        form: {
            required: string;
            invalidEmail: string;
            submissionError: string;
            networkError: string;
            validationSummary: string;
            successTitle: string;
            successDescription: string;
            sendAnother: string;
            backHome: string;
            errorTitle: string;
            retry: string;
            submitting: string;
            submit: string;
        };
        heroPresentation: string;
        gallery: {
            label: string;
            carousel: string;
            slide: string;
            previous: string;
            next: string;
            openImage: string;
            close: string;
            pause: string;
            play: string;
        };
        homeLinkLabel: string;
        mainNavigation: string;
        menuClose: string;
        menuOpen: string;
        noImage: string;
        opensInNewTab: string;
        page: string;
        pageRangeEmpty: string;
        pageRangeOf: string;
        pageRangeShowing: string;
        postsDescription: string;
        postsTitle: string;
        postsGrid: {
            search: string;
            placeholder: string;
            clear: string;
            sort: string;
            newest: string;
            oldest: string;
            loading: string;
            error: string;
            retry: string;
        };
        pagination: {
            label: string;
            previous: string;
            next: string;
            more: string;
            page: string;
        };
        serviceOrders: {
            title: string;
            signOut: string;
            active: string;
            history: string;
            empty: string;
            search: string;
            clearSearch: string;
            searchHint: string;
            searchResultCount: string;
            noSearchResults: string;
            repairNumber: string;
            deviceName: string;
            serialNumber: string;
            repairType: string;
            receivedOn: string;
            completedOn: string;
            status: string;
        };
        selectSlide: string;
        slide: string;
    }
> = {
    cs: {
        adminDashboard: "Administrace",
        author: "Autor",
        datePublished: "Datum publikace",
        defaultDescription:
            "CSF, s.r.o. poskytuje komplexní IT služby, ICT infrastrukturu, cloudová řešení, hardware, AV techniku, tisková řešení a servis pro firmy a instituce v České republice.",
        defaultTitle: "CSF | Partner v oblasti IT",
        footerDataBoxLabel: "ID datové schránky",
        footerLinksLabel: "Odkazy v patičce",
        form: {
            required: "Toto pole je povinné.",
            invalidEmail: "Zadejte platnou e-mailovou adresu.",
            submissionError:
                "Vaše údaje zůstaly ve formuláři. Zkuste to prosím znovu za chvíli.",
            networkError:
                "Zkontrolujte připojení k internetu a zkuste to znovu. Vaše údaje zůstaly ve formuláři.",
            validationSummary: "Zkontrolujte prosím zvýrazněná pole.",
            successTitle: "Formulář byl odeslán",
            successDescription: "Děkujeme, ozveme se vám co nejdříve.",
            sendAnother: "Odeslat další zprávu",
            backHome: "Zpět na úvod",
            errorTitle: "Odeslání se nezdařilo",
            retry: "Zkusit znovu",
            submitting: "Odesílání…",
            submit: "Odeslat",
        },
        heroPresentation: "Úvodní prezentace",
        gallery: {
            label: "Galerie obrázků",
            carousel: "karusel",
            slide: "Obrázek",
            previous: "Předchozí obrázek",
            next: "Další obrázek",
            openImage: "Zvětšit obrázek",
            close: "Zavřít galerii",
            pause: "Pozastavit přehrávání",
            play: "Spustit přehrávání",
        },
        homeLinkLabel: "CSF — domů",
        mainNavigation: "Hlavní navigace",
        menuClose: "Zavřít menu",
        menuOpen: "Otevřít menu",
        noImage: "Bez obrázku",
        opensInNewTab: "(otevře se v nové záložce)",
        page: "strana",
        pageRangeEmpty: "Vyhledávání nevrátilo žádné výsledky.",
        pageRangeOf: "z",
        pageRangeShowing: "Zobrazeno",
        postsDescription:
            "Novinky a odborné články CSF o IT službách, ICT infrastruktuře, cloudových řešeních, hardwaru a servisu.",
        postsTitle: "Case Studies",
        postsGrid: {
            search: "Hledat podle názvu",
            placeholder: "Název článku…",
            clear: "Vymazat",
            sort: "Řazení",
            newest: "Od nejnovějších",
            oldest: "Od nejstarších",
            loading: "Načítání článků…",
            error: "Články se nepodařilo načíst.",
            retry: "Zkusit znovu",
        },
        pagination: {
            label: "Stránkování článků",
            previous: "Předchozí",
            next: "Další",
            more: "Další stránky",
            page: "Strana",
        },
        serviceOrders: {
            title: "Přehled zakázek",
            signOut: "Odhlásit se",
            active: "Aktivní zakázky",
            history: "Historie zakázek",
            empty: "Zatím tu nejsou žádné zakázky.",
            search: "Hledat v zakázkách",
            clearSearch: "Vymazat hledání",
            searchHint:
                "Podle čísla zakázky, názvu zařízení nebo výrobního čísla.",
            searchResultCount: "Počet nalezených zakázek",
            noSearchResults: "Žádné zakázky neodpovídají hledání.",
            repairNumber: "Číslo zakázky",
            deviceName: "Zařízení",
            serialNumber: "Výrobní číslo",
            repairType: "Typ opravy",
            receivedOn: "Přijato",
            completedOn: "Ukončeno",
            status: "Stav",
        },
        selectSlide: "Přepnout snímek",
        slide: "Snímek",
    },
    en: {
        adminDashboard: "Dashboard",
        author: "Author",
        datePublished: "Date Published",
        defaultDescription:
            "CSF, s.r.o. provides comprehensive IT services, ICT infrastructure, cloud solutions, hardware, AV technology, print solutions, and service for companies and institutions in the Czech Republic.",
        defaultTitle: "CSF | IT Partner",
        footerDataBoxLabel: "Data box ID",
        footerLinksLabel: "Footer links",
        form: {
            required: "This field is required.",
            invalidEmail: "Enter a valid email address.",
            submissionError:
                "Your details are still in the form. Please try again in a moment.",
            networkError:
                "Check your internet connection and try again. Your details are still in the form.",
            validationSummary: "Please check the highlighted fields.",
            successTitle: "Form submitted",
            successDescription:
                "Thank you, we will get back to you as soon as possible.",
            sendAnother: "Send another message",
            backHome: "Back to homepage",
            errorTitle: "Submission failed",
            retry: "Try again",
            submitting: "Sending…",
            submit: "Submit",
        },
        heroPresentation: "Introduction",
        gallery: {
            label: "Image gallery",
            carousel: "carousel",
            slide: "Image",
            previous: "Previous image",
            next: "Next image",
            openImage: "Enlarge image",
            close: "Close gallery",
            pause: "Pause slideshow",
            play: "Play slideshow",
        },
        homeLinkLabel: "CSF — home",
        mainNavigation: "Main navigation",
        menuClose: "Close menu",
        menuOpen: "Open menu",
        noImage: "No image",
        opensInNewTab: "(opens in a new tab)",
        page: "page",
        pageRangeEmpty: "Search produced no results.",
        pageRangeOf: "of",
        pageRangeShowing: "Showing",
        postsDescription:
            "CSF news and expert articles about IT services, ICT infrastructure, cloud solutions, hardware, and service.",
        postsTitle: "Posts",
        postsGrid: {
            search: "Search by title",
            placeholder: "Post title…",
            clear: "Clear",
            sort: "Sort by",
            newest: "Newest first",
            oldest: "Oldest first",
            loading: "Loading posts…",
            error: "Could not load posts.",
            retry: "Try again",
        },
        pagination: {
            label: "Post pagination",
            previous: "Previous",
            next: "Next",
            more: "More pages",
            page: "Page",
        },
        serviceOrders: {
            title: "Service orders",
            signOut: "Sign out",
            active: "Active orders",
            history: "Order history",
            empty: "No service orders yet.",
            search: "Search service orders",
            clearSearch: "Clear search",
            searchHint:
                "Search by order number, device name, or serial number.",
            searchResultCount: "Number of matching orders",
            noSearchResults: "No orders match your search.",
            repairNumber: "Order number",
            deviceName: "Device",
            serialNumber: "Serial number",
            repairType: "Repair type",
            receivedOn: "Received",
            completedOn: "Completed",
            status: "Status",
        },
        selectSlide: "Select slide",
        slide: "Slide",
    },
};
