/**
 * Czech admin texts under the `csf` namespace. Config labels use
 * `adminText("csf:…")`; client components use
 * `useTranslation<object, CsfTranslationKey>()`.
 */
export const csfAdminCs = {
    navigation: {
        globals: "Globální obsah",
    },
    headers: {
        singular: "Hlavička",
        plural: "Hlavičky",
        description:
            "Stránka zobrazí hlavičku vybranou v jejím nastavení. Systémové stránky (seznam článků, 404, zákaznická zóna) používají hlavičku z Nastavení webu. Po smazání hlavičky se stránky, které ji používaly, zobrazí bez hlavičky.",
        title: "Název",
        titleDescription:
            "Interní název pro výběr hlavičky na stránkách. Na webu se nezobrazuje.",
        navItems: "Položky navigace",
        navItem: "Položka navigace",
        navItemRow: "Položka navigace {{number}}: {{title}}",
        emptyRow: "Řádek",
        itemType: "Typ položky",
        itemTypeLink: "Odkaz",
        itemTypeDropdown: "Rozbalovací menu",
        menuLabel: "Název menu",
        submenuLink: "Odkaz",
        submenuLinks: "Odkazy",
        submenuLinksLabel: "Odkazy v menu",
        showOverviewLink: "Zobrazit odkaz na celý přehled",
        overviewLink: "Odkaz na celý přehled",
        customerZoneType: "Typ zákaznické zóny",
        customerZoneLink: "Odkaz do zákaznické zóny",
        customerZoneMenu: "Menu zákaznické zóny",
        contactLink: "Kontaktní tlačítko",
        usedBy: "Použito na stránkách",
        systemPagesNotice:
            "Tato hlavička je vybraná pro systémové stránky (seznam článků, 404, zákaznická zóna) v Nastavení webu. Pokud ji smažete, systémové stránky i stránky v poli „Použito na stránkách“ se zobrazí bez hlavičky.",
    },
    footers: {
        singular: "Patička",
        plural: "Patičky",
        description:
            "Stránka zobrazí patičku vybranou v jejím nastavení. Systémové stránky (seznam článků, 404, zákaznická zóna) používají patičku z Nastavení webu. Po smazání patičky se stránky, které ji používaly, zobrazí bez patičky.",
        title: "Název",
        titleDescription:
            "Interní název pro výběr patičky na stránkách. Na webu se nezobrazuje.",
        columns: "Sloupce patičky",
        column: "Sloupec",
        columnsPlural: "Sloupce",
        columnsDescription:
            "Pořadí sloupců a bloků můžete měnit přetažením. Na mobilu se sloupce zobrazí pod sebou v opačném pořadí. Prázdný sloupec rezervuje místo pouze na široké obrazovce.",
        columnRow: "Sloupec {{number}}",
        columnRowWithHeading: "Sloupec {{number}}: {{heading}}",
        columnHeading: "Nadpis sloupce",
        columnContent: "Obsah sloupce",
        usedBy: "Použito na stránkách",
        systemPagesNotice:
            "Tato patička je vybraná pro systémové stránky (seznam článků, 404, zákaznická zóna) v Nastavení webu. Pokud ji smažete, systémové stránky i stránky v poli „Použito na stránkách“ se zobrazí bez patičky.",
        brand: {
            singular: "Logo a popis",
            plural: "Loga a popisy",
            logo: "Logo",
            logoDescription: "Bez obrázku se použije výchozí logo CSF.",
            description: "Popis pod logem",
        },
        contacts: {
            singular: "Kontakty",
            plural: "Kontaktní bloky",
            items: "Zobrazené kontakty",
            item: "Kontakt",
            itemsPlural: "Kontakty",
            itemsDescription:
                "Hodnoty se přebírají ze sekce Kontaktní údaje. Zde vybíráte zobrazené kontakty, sociální sítě, jejich pořadí a ikony.",
            kind: "Typ kontaktu",
            kindPhone: "Telefon",
            kindEmail: "E-mail",
            kindSocialLink: "Sociální síť / další odkaz",
            kindDataBox: "Datová schránka",
            kindLink: "Odkaz",
            linkDescription:
                "Odkaz na stránku webu nebo vlastní URL. Popisek odkazu se zobrazí jako text kontaktu.",
            socialLink: "Sociální síť / odkaz",
            socialLinkDescription:
                "Odkazy spravujete v samostatné sekci Kontaktní údaje.",
            socialLinkRemoved: "Odkaz byl odstraněn — vyberte jiný",
            label: "Vlastní popisek",
            labelDescription:
                "Volitelný text před hodnotou kontaktu. U sociální sítě přepíše název odkazu.",
        },
        text: {
            singular: "Text",
            plural: "Textové bloky",
            text: "Text",
        },
        links: {
            singular: "Odkazy",
            plural: "Seznamy odkazů",
            links: "Odkazy",
            link: "Odkaz",
            linksPlural: "Odkazy",
        },
        branchesMap: {
            singular: "Mapa poboček",
            plural: "Mapy poboček",
            points: "Body na mapě",
            point: "Bod",
            pointsPlural: "Body",
            pointsDescription:
                "Vyberte pobočky a jejich pořadí. Pozice na mapě, název a odkaz se přebírají ze stránky pobočky. Nezveřejněné pobočky a pobočky bez pozice na mapě se nezobrazí.",
            branch: "Stránka pobočky",
            duplicateBranch: "Každou pobočku lze na mapu přidat pouze jednou.",
        },
    },
    siteSettings: {
        label: "Nastavení webu",
        open: "Otevřít Nastavení webu",
        systemHeader: "Hlavička systémových stránek",
        systemHeaderDescription:
            "Použije se na stránkách, které nejsou spravované v sekci Stránky: seznam článků, stránka 404 a zákaznická zóna servisu. Bez výběru se tyto stránky zobrazí bez hlavičky.",
        systemFooter: "Patička systémových stránek",
        systemFooterDescription:
            "Použije se na stránkách, které nejsou spravované v sekci Stránky: seznam článků, stránka 404 a zákaznická zóna servisu. Bez výběru se tyto stránky zobrazí bez patičky.",
    },
    pages: {
        header: "Hlavička",
        headerDescription:
            "Hlavičku spravujete v sekci Hlavičky. Platí pro všechny jazykové verze stránky.",
        headerMissing:
            "Stránka nemá vybranou hlavičku a na webu se zobrazí bez ní.",
        footer: "Patička",
        footerDescription:
            "Patičku spravujete v sekci Patičky. Platí pro všechny jazykové verze stránky.",
        footerMissing:
            "Stránka nemá vybranou patičku a na webu se zobrazí bez ní.",
    },
    blocks: {
        branchDetails: {
            singular: "Informace o pobočce",
            plural: "Informace o pobočkách",
            anchorId: {
                label: "ID kotvy",
            },
            contactHeading: {
                label: "Nadpis kontaktů",
                description: "Výchozí: Kontaktní údaje",
            },
            hoursHeading: {
                label: "Nadpis provozní doby",
                description: "Výchozí: Provozní doba",
            },
            thumbnailAlt: "Informace o pobočce",
        },
        branchesGrid: {
            singular: "Přehled poboček",
            plural: "Přehledy poboček",
            anchorId: {
                label: "ID kotvy",
            },
            heading: {
                label: "Nadpis",
            },
            items: {
                singular: "Pobočka",
                plural: "Pobočky",
                label: "Pobočky",
                branch: {
                    label: "Pobočka",
                },
                width: {
                    label: "Šířka karty",
                    options: {
                        standard: "Běžná (1/3)",
                        wide: "Široká (1/2)",
                    },
                },
                showOpeningHours: {
                    label: "Zobrazit provozní dobu",
                },
            },
            thumbnailAlt: "Přehled poboček",
        },
        centeredCta: {
            theme: {
                label: "Barevné téma",
                options: {
                    light: "Světlé",
                    dark: "Tmavé",
                },
            },
            heading: {
                label: "Nadpis",
            },
            backgroundMedia: {
                description: "Volitelná dekorativní vrstva za obsahem.",
                label: "Dekorativní pozadí",
            },
            plural: "Výzvy k akci",
            singular: "Výzva k akci",
            thumbnailAlt: "Výzva k akci",
        },
        clientService: {
            singular: "Přihlášení",
            plural: "Přihlašovací bloky",
            eyebrow: {
                label: "Podtitulek nad nadpisem",
            },
            heading: {
                label: "Nadpis",
            },
            descriptionField: {
                label: "Popis",
            },
            loginLabel: {
                label: "Popisek přihlašovacího jména",
            },
            loginPlaceholder: {
                label: "Nápověda přihlašovacího jména",
            },
            passwordLabel: {
                label: "Popisek hesla",
            },
            passwordPlaceholder: {
                label: "Nápověda hesla",
            },
            submitButtonLabel: {
                label: "Text tlačítka",
            },
            thumbnailAlt: "Přihlášení do zákaznické zóny",
        },
        companyTimeline: {
            items: {
                singular: "Událost",
                plural: "Události",
                year: {
                    label: "Rok",
                },
                title: {
                    label: "Název události",
                },
                descriptionField: {
                    label: "Popis",
                },
                label: "Události",
            },
            plural: "Časové osy společnosti",
            singular: "Časová osa společnosti",
            thumbnailAlt: "Časová osa společnosti",
        },
        computerAudience: {
            anchorId: {
                description: "Volitelné ID pro odkaz na blok.",
                label: "ID kotvy",
            },
            items: {
                singular: "Cílová skupina",
                plural: "Cílové skupiny",
                title: {
                    label: "Název cílové skupiny",
                },
                summary: {
                    label: "Krátký popis v záložce",
                },
                heading: {
                    label: "Nadpis obsahu",
                },
                descriptionField: {
                    label: "Popis",
                },
                label: "Cílové skupiny",
            },
            plural: "Přepínače cílových skupin",
            singular: "Přepínač cílových skupin",
            thumbnailAlt: "Přepínač cílových skupin",
        },
        computerCatalog: {
            singular: "Pracovní stanice podle zaměření",
            plural: "Katalogy pracovních stanic",
            anchorId: {
                label: "ID kotvy",
            },
            navigationHeading: {
                label: "Nadpis výběru kategorií",
            },
            audiences: {
                description:
                    "První skupina se otevře automaticky. Každá skupina má vlastní kategorie a produkty.",
                label: "Cílové skupiny",
                singular: "Cílová skupina",
                plural: "Cílové skupiny",
            },
            thumbnailAlt: "Pracovní stanice podle zaměření",
        },
        computerProductCatalog: {
            anchorId: {
                description: "Volitelné ID pro odkaz na katalog.",
                label: "ID kotvy",
            },
            navigationHeading: {
                label: "Nadpis výběru kategorií",
            },
            plural: "Katalogy produktů",
            singular: "Katalog produktů",
            thumbnailAlt: "Katalog produktů",
        },
        documents: {
            singular: "Dokumenty",
            plural: "Bloky dokumentů",
            heading: {
                label: "Nadpis",
            },
            documents: {
                label: "Dokumenty",
                singular: "Dokument",
                plural: "Dokumenty",
                labelField: {
                    label: "Název odkazu",
                },
                file: {
                    label: "Soubor",
                    description: "PDF, obrázek nebo dokument Office.",
                },
                behavior: {
                    label: "Po kliknutí",
                    options: {
                        open: "Otevřít v nové záložce",
                        download: "Stáhnout",
                    },
                    description:
                        "V nové záložce lze otevřít jen PDF a obrázky. Ostatní formáty (DOCX, XLSX…) se vždy stáhnou.",
                },
            },
        },
        editorialColumns: {
            anchorId: {
                label: "ID kotvy",
            },
            heading: {
                label: "Nadpis",
            },
            columns: {
                singular: "Sloupec",
                plural: "Sloupce",
                richText: {
                    label: "Obsah sloupce",
                },
                label: "Textové sloupce",
            },
            plural: "Vícesloupcové textové bloky",
            singular: "Vícesloupcový textový blok",
            thumbnailAlt: "Vícesloupcový textový blok",
        },
        flexHeading: {
            singular: "Nadpis H3",
            plural: "Nadpisy H3",
            heading: {
                label: "Nadpis",
            },
            thumbnailAlt: "Nadpis H3",
        },
        flexText: {
            singular: "Text",
            plural: "Texty",
            richText: {
                label: "Text",
            },
            thumbnailAlt: "Text",
        },
        flexButton: {
            singular: "Tlačítko",
            plural: "Tlačítka",
            thumbnailAlt: "Tlačítko",
        },
        flexMedia: {
            singular: "Obrázek nebo video",
            plural: "Obrázky a videa",
            media: {
                label: "Médium",
            },
            aspectRatio: {
                label: "Poměr stran",
                options: {
                    original: "Původní",
                    square: "1:1",
                    landscape: "4:3",
                    wide: "16:9",
                },
            },
            fit: {
                label: "Zobrazení média",
                options: {
                    cover: "Vyplnit s ořezem (cover)",
                    contain: "Zobrazit celé (contain)",
                },
            },
            position: {
                label: "Pozice média",
                options: {
                    topLeft: "Vlevo nahoře",
                    top: "Nahoře uprostřed",
                    topRight: "Vpravo nahoře",
                    left: "Vlevo uprostřed",
                    center: "Uprostřed",
                    right: "Vpravo uprostřed",
                    bottomLeft: "Vlevo dole",
                    bottom: "Dole uprostřed",
                    bottomRight: "Vpravo dole",
                },
            },
            thumbnailAlt: "Obrázek nebo video",
        },
        flexHtml: {
            singular: "HTML / iframe",
            plural: "HTML / iframe",
            html: {
                description:
                    "HTML a vložené iframe. Skripty a atributy událostí se nezobrazují.",
                label: "HTML",
            },
            thumbnailAlt: "HTML / iframe",
        },
        flexibleContent: {
            singular: "Flexibilní obsah",
            plural: "Flexibilní obsahové bloky",
            anchorId: {
                label: "ID kotvy",
            },
            theme: {
                label: "Barevné téma",
                options: {
                    light: "Světlé",
                    dark: "Tmavé",
                },
            },
            heading: {
                label: "Nadpis H2",
            },
            intro: {
                label: "Úvodní text",
            },
            sections: {
                mobileLayout: "Mobilní zobrazení",
            },
            mobileColumnOrder: {
                label: "Pořadí sloupců na mobilu",
                description:
                    "Platí při šířce menší než 1024 px. Přesouvá celé sloupce, pořadí prvků uvnitř zůstává stejné.",
                options: {
                    default: "Stejné jako na desktopu",
                    reverse: "Obrácené",
                },
            },
            columns: {
                label: "Sloupce",
                singular: "Sloupec",
                plural: "Sloupce",
                description:
                    "Jeden sloupec na celou šířku, nebo dva stejně široké. Na mobilu se zobrazují pod sebou.",
                horizontalAlign: {
                    label: "Vodorovné zarovnání",
                    options: {
                        left: "Vlevo",
                        center: "Na střed",
                        right: "Vpravo",
                    },
                },
                verticalAlign: {
                    label: "Svislé zarovnání",
                    options: {
                        top: "Nahoru",
                        center: "Na střed",
                        bottom: "Dolů",
                    },
                },
                mobileHorizontalAlign: {
                    label: "Vodorovné zarovnání na mobilu",
                    description:
                        "Platí pro celý sloupec při šířce menší než 1024 px.",
                    options: {
                        inherit: "Stejné jako na desktopu",
                        left: "Vlevo",
                        center: "Na střed",
                        right: "Vpravo",
                    },
                },
                elements: {
                    singular: "Prvek",
                    plural: "Prvky",
                    label: "Prvky sloupce",
                },
                required:
                    "Vyplňte nadpis, úvodní text nebo alespoň jeden sloupec.",
            },
            thumbnailAlt: "Flexibilní obsah",
        },
        formBlock: {
            anchorId: {
                label: "ID kotvy",
                description:
                    "Odkazy na #<kotva> posunou stránku k tomuto formuláři, např. kontakt.",
            },
            appearance: {
                label: "Vzhled",
                options: {
                    default: "Výchozí",
                    homepageDark: "Tmavý",
                },
            },
            eyebrow: {
                label: "Nadpis sekce",
            },
            largeText: {
                label: "Větší nadpis a popisky polí",
                description:
                    "Zvětší nadpis a popisky textových polí v tomto bloku.",
            },
            form: {
                label: "Formulář",
            },
            enableEmployee: {
                label: "Zobrazit kontaktní osobu",
            },
            employee: {
                label: "Kontaktní osoba",
                description:
                    "Vyplňte všechny údaje. E-mail slouží pouze k zobrazení kontaktu; příjemci zpráv se nastavují ve formuláři.",
                photo: {
                    label: "Fotografie",
                },
                name: {
                    label: "Jméno a příjmení",
                },
                position: {
                    label: "Pracovní pozice",
                },
                phone: {
                    label: "Telefon",
                },
                email: {
                    label: "E-mail",
                },
                address: {
                    label: "Adresa",
                },
            },
            enableIntro: {
                label: "Povolit úvodní obsah",
            },
            introContent: {
                label: "Úvodní obsah",
            },
            plural: "Formulářové bloky",
            singular: "Formulářový blok",
            thumbnailAlt: "Formulářový blok",
        },
        gallery: {
            singular: "Galerie",
            plural: "Galerie",
            thumbnailAlt: "Galerie obrázků",
        },
        hero: {
            singular: "Úvodní blok",
            plural: "Úvodní bloky",
            thumbnailAlt: "Úvodní blok",
        },
        homepageHero: {
            singular: "Úvodní blok domovské stránky",
            plural: "Úvodní bloky domovské stránky",
            slides: {
                singular: "Snímek",
                plural: "Snímky",
                label: "Snímky úvodní sekce",
            },
            autoplay: {
                label: "Automaticky přepínat snímky",
            },
            autoplayInterval: {
                description: "Čas mezi snímky v milisekundách.",
                label: "Interval automatického přepínání",
            },
            intro: {
                eyebrow: {
                    label: "Nadpis sekce",
                },
                heading: {
                    label: "Hlavní nadpis",
                },
                descriptionField: {
                    label: "Popis",
                },
                label: "Úvod rychlých odkazů",
            },
            quickLinks: {
                singular: "Rychlý odkaz",
                plural: "Rychlé odkazy",
                image: {
                    label: "Obrázek",
                },
                title: {
                    label: "Název",
                },
                label: "Rychlé odkazy",
            },
            thumbnailAlt: "Úvodní blok domovské stránky",
        },
        logoMarquee: {
            eyebrow: {
                label: "Nadpis sekce",
            },
            items: {
                singular: "Partner",
                plural: "Partneři",
                logo: {
                    label: "Logo",
                },
                name: {
                    label: "Název partnera",
                },
                url: {
                    label: "URL partnera",
                },
                label: "Partneři",
            },
            staticRow: {
                label: "Statická řada (bez animace)",
                description:
                    "Zobrazí všechna loga v řadě na střed místo posuvného pásu.",
            },
            duration: {
                description: "Délka jednoho průchodu v sekundách.",
                label: "Délka animace",
            },
            pauseOnHover: {
                label: "Pozastavit při najetí",
            },
            plural: "Pásy log partnerů",
            singular: "Pás log partnerů",
            thumbnailAlt: "Pás log partnerů",
        },
        mediaFeatureGrid: {
            anchorId: {
                label: "ID kotvy",
            },
            heading: {
                label: "Nadpis",
            },
            descriptionField: {
                label: "Popis",
            },
            items: {
                singular: "Vlastnost",
                plural: "Vlastnosti",
                media: {
                    description: "Obrázek nebo video s ořezem na střed.",
                    label: "Médium",
                },
                title: {
                    label: "Název vlastnosti",
                },
                descriptionField: {
                    label: "Popis",
                },
                label: "Vlastnosti",
            },
            plural: "Mediální přehledy vlastností",
            singular: "Mediální přehled vlastností",
            thumbnailAlt: "Mediální přehled vlastností",
        },
        metricsStrip: {
            heading: {
                label: "Nadpis",
            },
            items: {
                singular: "Metrika",
                plural: "Metriky",
                prefix: {
                    label: "Předpona",
                },
                value: {
                    label: "Hodnota",
                },
                showDecimals: {
                    label: "Zobrazovat desetinná čísla",
                    description:
                        "Během animace zobrazí jeden znak za desetinnou čárkou. Na konci se vždy zobrazí původní hodnota.",
                },
                suffix: {
                    label: "Přípona",
                },
                labelField: {
                    label: "Popisek",
                },
                label: "Metriky",
            },
            plural: "Pásy metrik",
            singular: "Pás metrik",
            thumbnailAlt: "Pás metrik",
        },
        postsGrid: {
            singular: "Přehled článků",
            plural: "Přehledy článků",
            anchorId: {
                label: "ID kotvy",
            },
            theme: {
                label: "Barevné provedení",
                options: {
                    light: "Světlé",
                    dark: "Tmavé",
                },
            },
            heading: {
                label: "Nadpis",
            },
            pageSize: {
                label: "Článků na stránce",
            },
            thumbnailAlt: "Přehled článků s vyhledáváním a stránkováním",
        },
        processSteps: {
            plural: "Procesní kroky (scroll)",
            singular: "Procesní kroky (scroll)",
            items: {
                singular: "Krok",
                plural: "Kroky",
                title: {
                    label: "Název kroku",
                },
                descriptionField: {
                    label: "Popis",
                },
                label: "Kroky",
            },
            thumbnailAlt: "Procesní kroky s animací pomocí scroll",
        },
        processStepsAuto: {
            singular: "Procesní kroky (automaticky)",
            plural: "Procesní kroky (automaticky)",
            thumbnailAlt: "Procesní kroky s automatickou animací",
        },
        productsGrid: {
            items: {
                singular: "Produkt",
                plural: "Produkty",
                image: {
                    label: "Obrázek",
                },
                title: {
                    label: "Název",
                },
                descriptionField: {
                    label: "Popis",
                },
                label: "Produkty",
            },
            plural: "Mřížky produktů",
            singular: "Mřížka produktů",
            thumbnailAlt: "Mřížka produktů",
        },
        relatedPosts: {
            singular: "Související články",
            plural: "Související články",
            heading: {
                label: "Nadpis",
                description:
                    "Články vyberte v poli Související články na záložce Metadata. Blok se zobrazí pouze tehdy, pokud výběr obsahuje publikované články.",
            },
            thumbnailAlt: "Související články",
        },
        serviceSectionIntro: {
            anchorId: {
                description:
                    "Volitelné ID pro odkazy, například it-outsourcing.",
                label: "ID kotvy",
            },
            heading: {
                label: "Nadpis",
            },
            descriptionField: {
                label: "Popis",
            },
            plural: "Nadpisy a popisy",
            singular: "Nadpis a popis",
            thumbnailAlt: "Nadpis a popis",
        },
        servicesGrid: {
            items: {
                singular: "Služba",
                plural: "Služby",
                title: {
                    label: "Název",
                },
                descriptionField: {
                    label: "Popis",
                },
                label: "Služby",
            },
            plural: "Mřížky služeb",
            singular: "Mřížka služeb",
            thumbnailAlt: "Mřížka služeb",
        },
        splitContent: {
            anchorId: {
                description: "Volitelné ID pro odkaz na blok.",
                label: "ID kotvy",
            },
            theme: {
                label: "Barevné téma",
                options: {
                    light: "Světlé",
                    dark: "Tmavé",
                },
            },
            sectionHeading: {
                label: "Nadpis celého bloku",
            },
            intro: {
                label: "Úvodní text",
            },
            heading: {
                label: "Nadpis obsahu",
            },
            richText: {
                label: "Obsah",
            },
            media: {
                description: "Médium vyplní plochu s ořezem a vystředěním.",
                label: "Médium",
            },
            mediaPosition: {
                label: "Pozice média",
                options: {
                    left: "Vlevo",
                    right: "Vpravo",
                },
            },
            plural: "Dvousloupcové obsahové bloky",
            singular: "Dvousloupcový obsahový blok",
            thumbnailAlt: "Dvousloupcový obsahový blok",
        },
        technologySpotlight: {
            anchorId: {
                label: "ID kotvy",
            },
            heading: {
                label: "Nadpis",
            },
            descriptionField: {
                label: "Popis",
            },
            logos: {
                singular: "Logo",
                plural: "Loga",
                logo: {
                    label: "Logo",
                },
                name: {
                    label: "Název technologie",
                },
                label: "Technologie",
            },
            supportingMedia: {
                label: "Doplňkové médium",
            },
            plural: "Technologické akcenty",
            singular: "Technologický akcent",
            thumbnailAlt: "Technologický akcent",
        },
    },
    collections: {
        media: {
            alt: {
                label: "Alternativní text",
            },
            caption: {
                label: "Popisek",
            },
            plural: "Média",
            singular: "Médium",
            emptyUpload: "Nahraný soubor je prázdný. Nahrajte ho prosím znovu.",
        },
        pages: {
            title: {
                label: "Název",
            },
            sections: {
                content: "Obsah",
                branch: "Pobočka",
                seo: "SEO",
            },
            publishedAt: {
                label: "Publikováno",
            },
            plural: "Stránky",
            singular: "Stránka",
        },
        users: {
            name: {
                label: "Jméno",
            },
            plural: "Uživatelé",
            singular: "Uživatel",
        },
    },
    fields: {
        blockSpacing: {
            description:
                "Automaticky zohledňuje sousední bloky. Ruční volba upraví pouze tuto stranu bloku.",
            options: {
                auto: "Automaticky",
                none: "Bez odstupu",
                compact: "Kompaktní",
                normal: "Běžný",
                large: "Velký",
            },
            spacingTop: {
                label: "Horní odstup",
            },
            spacingBottom: {
                label: "Dolní odstup",
            },
        },
        branchInfo: {
            label: "Údaje pobočky",
            description:
                "Tyto údaje se zobrazují na stránce pobočky i v přehledu poboček.",
            mapPosition: {
                label: "Zvýrazněný bod na mapě",
                description:
                    "Bod zvýrazněný v úvodním bloku pobočky, společný pro všechny jazyky. Bez výběru se mapa zobrazí bez zvýrazněného bodu.",
            },
            address: {
                label: "Adresa",
            },
            phones: {
                singular: "Telefon",
                plural: "Telefony",
                label: "Telefony",
                number: {
                    label: "Telefonní číslo",
                },
            },
            email: {
                label: "E-mail",
            },
            companyName: {
                label: "Název společnosti",
            },
            companyId: {
                label: "IČ",
            },
            vatId: {
                label: "DIČ",
            },
            openingHours: {
                singular: "Záznam provozní doby",
                plural: "Záznamy provozní doby",
                label: "Provozní doba",
                description:
                    "Volitelné. Každý řádek může obsahovat jeden den nebo skupinu dnů.",
                days: {
                    label: "Den / dny",
                },
                hours: {
                    label: "Čas nebo poznámka",
                },
            },
            images: {
                description:
                    "Volitelné fotografie pobočky, společné pro všechny jazyky. Pořadí můžete měnit přetažením. Alternativní text se přebírá z média v aktuálním jazyce.",
            },
            mapEmbedUrl: {
                label: "Google Maps – URL pro vložení",
                description:
                    "V Google Maps zvolte Sdílet → Vložení mapy. Vložte pouze URL z atributu src, nikoli celý HTML kód.",
                invalid:
                    "Vložte platnou HTTPS adresu vložené mapy Google Maps.",
            },
            icon: {
                label: "Ikona v přehledu poboček",
            },
        },
        computerCatalog: {
            categories: {
                singular: "Kategorie",
                plural: "Kategorie",
                labelField: {
                    label: "Název záložky",
                },
                heading: {
                    label: "Nadpis kategorie",
                },
                products: {
                    singular: "Produkt",
                    plural: "Produkty",
                    image: {
                        label: "Obrázek produktu",
                    },
                    name: {
                        label: "Název produktu",
                    },
                    summary: {
                        label: "Popis produktu",
                    },
                    specifications: {
                        singular: "Parametr",
                        plural: "Parametry",
                        labelField: {
                            label: "Parametr",
                        },
                        value: {
                            label: "Hodnota",
                        },
                        label: "Technické parametry",
                    },
                    label: "Produkty",
                },
                label: "Kategorie produktů",
            },
        },
        contentIcon: {
            label: "Ikona",
            icon: {
                source: {
                    label: "Zdroj ikony",
                    options: {
                        image: "Obrázek",
                        fontawesome: "Font Awesome Free",
                    },
                },
                image: {
                    label: "Obrázek ikony",
                    description:
                        "SVG nebo PNG bez pozadí a zbytečných průhledných okrajů. Podklad a velikost určuje blok.",
                },
                fontAwesome: {
                    label: "Ikona Font Awesome",
                    required: "Vyberte ikonu.",
                    invalid: "Vyberte platnou bezplatnou ikonu.",
                },
                imageColor: {
                    label: "Barvy obrázku",
                    options: {
                        original: "Zachovat původní barvy",
                        monochrome: "Jednobarevná ikona",
                    },
                },
                sections: {
                    advancedSettings: "Pokročilé nastavení",
                },
                scale: {
                    label: "Velikost kresby (%)",
                    description:
                        "Pouze pro optické dorovnání. Velikost prostoru ikony se nemění.",
                },
                preview: {
                    label: "Náhled",
                },
            },
        },
        contentLayout: {
            layout: {
                singular: "Obsahový blok",
                plural: "Obsahové bloky",
                label: "Obsahové bloky",
            },
            validation: {
                required: "Přidejte alespoň jeden obsahový blok.",
                singleHero: "Stránka může obsahovat pouze jeden úvodní blok.",
                heroFirst: "Úvodní blok musí být na prvním místě.",
                branchDetailsPageType:
                    "Bloky pobočky lze použít pouze na stránce typu Pobočka.",
                branchDetailsOnce:
                    "Kontakty a mapu pobočky lze na stránku přidat pouze jednou.",
                relatedPostsPageType:
                    "Související články lze použít pouze na stránce typu Článek.",
                relatedPostsOnce:
                    "Související články lze na stránku přidat pouze jednou.",
            },
        },
        gallery: {
            images: {
                label: "Obrázky",
                singular: "Obrázek",
                plural: "Obrázky",
                image: {
                    label: "Obrázek",
                },
            },
            showControls: {
                label: "Zobrazit ovládání",
                description:
                    "Zobrazí šipky, indikátory a tlačítko zvětšení v běžném náhledu galerie. Po vypnutí lze fotografie dál otevírat kliknutím a posouvat gestem. Ovládání zvětšeného zobrazení zůstává dostupné.",
            },
            autoplay: {
                label: "Automatické přehrávání",
            },
            autoplayInterval: {
                label: "Interval přehrávání (sekundy)",
            },
        },
        heroBackground: {
            backgroundMedia: {
                label: "Obrázek na pozadí",
                description:
                    "Obrázek bez barevného přechodu se zobrazí přes celou plochu s ořezem na střed. Přechod a ztmavení se přidají automaticky.",
            },
        },
        heroContent: {
            eyebrow: {
                label: "Podtitulek nad nadpisem",
            },
            heading: {
                label: "Nadpis",
            },
            descriptionField: {
                label: "Text",
            },
            links: {
                label: "Tlačítka",
            },
        },
        highlightedTexts: {
            description:
                "Každý řádek obsahuje přesnou část nadpisu zvýrazněnou zeleně. Zvýrazní se všechna nalezená opakování.",
            text: {
                label: "Text",
            },
            label: "Zvýrazněné části",
            plural: "Zvýrazněné části",
            singular: "Zvýrazněná část",
        },
        homepageSection: {
            eyebrow: {
                label: "Nadpis sekce",
            },
            heading: {
                label: "Hlavní nadpis",
            },
            descriptionField: {
                label: "Popis",
            },
        },
        link: {
            appearance: {
                options: {
                    default: "Výchozí",
                    outline: "Obrys",
                },
                description: "Vyberte, jak se má odkaz zobrazit.",
                label: "Vzhled",
            },
            label: "Odkaz",
            type: {
                label: "Typ odkazu",
                options: {
                    reference: "Interní odkaz",
                    custom: "Vlastní URL",
                },
            },
            newTab: {
                label: "Otevřít v novém panelu",
            },
            reference: {
                label: "Dokument pro odkaz",
            },
            url: {
                label: "Vlastní URL",
            },
            labelField: {
                label: "Text odkazu",
            },
        },
        linkGroup: {
            links: {
                singular: "Odkaz",
                plural: "Odkazy",
                label: "Odkazy",
            },
        },
        pageType: {
            description:
                "Typ stránky nelze po prvním uložení změnit, ani u konceptu.",
            label: "Typ stránky",
            options: {
                post: "Článek",
                branch: "Pobočka",
                standard: "Standardní stránka",
                service: "Služba",
                computer: "Produkt",
            },
            locked: "Typ stránky nelze po prvním uložení změnit. Vytvořte novou stránku požadovaného typu.",
        },
        postTabs: {
            sections: {
                preview: "Náhled",
                meta: "Metadata",
            },
            heroImage: {
                label: "Náhledový obrázek",
                description:
                    "Obrázek pro karty článku. Obsah stránky sestavte z bloků.",
            },
            excerpt: {
                label: "Krátký text",
                description:
                    "Krátký text pro karty článku. Nadpis stránky nastavte v obsahových blocích.",
            },
            relatedPosts: {
                label: "Související články",
            },
            authors: {
                label: "Autoři",
            },
            populatedAuthors: {
                label: "Načtení autoři",
                name: {
                    label: "Jméno",
                },
            },
        },
        sectionDivider: {
            divider: {
                label: "Oddělovač",
                description:
                    "Zelená linka za nadpisem a úvodem, od levého okraje obsahu až k pravému okraji obrazovky.",
                options: {
                    none: "Bez oddělovače",
                    line: "S oddělovačem",
                },
            },
        },
        seo: {
            metaImage: {
                label: "Obrázek pro sdílení",
                description: "Doporučená velikost obrázku je méně než 500 kB.",
            },
            overview: {
                label: "Přehled",
            },
            metaTitle: {
                label: "Název",
            },
            metaDescription: {
                label: "Popis",
            },
            preview: {
                label: "Náhled",
            },
        },
    },
    globals: {
        contactDetails: {
            label: "Kontaktní údaje",
            description:
                "Společné kontakty pro celý web a všechny jazyky. Patička je přebírá automaticky prostřednictvím bloku Kontakty. Prázdné údaje se nezobrazují.",
            headOffice: {
                label: "Hlavní pobočka",
                description:
                    "Adresa této pobočky se používá ve strukturovaných datech organizace (SEO).",
            },
            phone: {
                label: "Telefon",
            },
            dataBoxId: {
                label: "ID datové schránky",
            },
            socialLinks: {
                label: "Sociální sítě a další odkazy",
                singular: "Odkaz",
                plural: "Odkazy",
                description:
                    "Volitelný seznam. Můžete přidat libovolnou síť nebo další kontakt a změnit jejich pořadí.",
                labelField: {
                    label: "Název",
                },
                url: {
                    label: "URL",
                    required: "Zadejte URL odkazu.",
                    invalid: "Zadejte platnou HTTP nebo HTTPS adresu.",
                },
                rowLabel: "Odkaz {{number}}",
            },
            email: {
                label: "E-mail",
            },
        },
        cookieConsent: {
            label: "Cookies",
            description:
                "Texty cookie lišty a seznam používaných cookies. Prázdné pole použije výchozí text. Tlačítka a kategorie se nastavují v kódu. Při přidání nové služby kontaktujte vývojáře: služba se musí zapojit do souhlasu a návštěvníci musí být požádáni o nový souhlas.",
            privacyPage: {
                label: "Stránka o ochraně osobních údajů",
                description:
                    "Odkaz se zobrazí v cookie liště i v nastavení. Bez vybrané stránky se odkaz nezobrazí.",
            },
            cookiePolicyPage: {
                label: "Stránka Zásady cookies",
                description:
                    "Na stránku vložte odkaz nebo tlačítko s vlastní URL {{hash}}: otevře nastavení cookies. Bez něj návštěvníci nemohou souhlas odvolat. Obsah stránky musí odpovídat seznamu cookies níže.",
            },
            bannerTitle: {
                label: "Nadpis lišty",
            },
            bannerDescription: {
                label: "Text lišty",
            },
            preferencesDescription: {
                label: "Úvod v nastavení",
            },
            necessaryDescription: {
                label: "Popis nezbytných cookies",
            },
            analyticsDescription: {
                label: "Popis analytických služeb",
            },
            externalContentDescription: {
                label: "Popis externího obsahu",
            },
            cookies: {
                label: "Seznam cookies a služeb",
                singular: "Položka",
                plural: "Položky",
                description: "Každý jazyk má vlastní seznam.",
                category: {
                    label: "Kategorie",
                    options: {
                        necessary: "Nezbytné",
                        analytics: "Analytické",
                        external: "Externí obsah",
                    },
                },
                name: {
                    label: "Název",
                },
                provider: {
                    label: "Poskytovatel",
                },
                purpose: {
                    label: "Účel",
                },
                duration: {
                    label: "Doba uložení",
                },
            },
        },
    },
    plugins: {
        formCheckbox: {
            richLabel: {
                label: "Popisek s odkazy",
                description:
                    "Nepovinné. Na webu se zobrazí místo popisku; e-maily používají popisek.",
            },
        },
        redirects: {
            plural: "Přesměrování",
            singular: "Přesměrování",
        },
        forms: {
            plural: "Formuláře",
            singular: "Formulář",
            placeholders: {
                emailTo: '"Příjemce" <prijemce@example.com>',
                replyTo: '"Adresa pro odpověď" <odpoved@example.com>',
                emailFrom: '"Odesílatel" <odesilatel@example.com>',
            },
            emails: {
                label: "E-maily",
                singular: "E-mail",
                plural: "E-maily",
            },
            message: {
                label: "Zpráva",
            },
            subject: {
                defaultValue: "Obdrželi jste novou zprávu.",
            },
        },
        formSubmissions: {
            plural: "Odeslání formulářů",
            singular: "Odeslání formuláře",
            form: {
                label: "Formulář",
                missing:
                    "Odeslání nelze vytvořit, protože formulář neexistuje.",
            },
            submissionData: {
                label: "Odeslané údaje",
                singular: "Údaj",
                plural: "Údaje",
                field: {
                    label: "Pole",
                },
                value: {
                    label: "Hodnota",
                },
            },
        },
    },
    livePreview: {
        mobile: "Mobil",
        tablet: "Tablet",
        desktop: "Počítač",
    },
    lexical: {
        orderedList: "Číslovaný seznam",
        unorderedList: "Odrážkový seznam",
    },
    components: {
        fontAwesomePicker: {
            styles: {
                solid: "Plné",
                regular: "Obrysové",
                brands: "Značky",
                all: "Všechny styly",
            },
            noIcon: "Žádná ikona",
            choose: "Vybrat ikonu",
            remove: "Odebrat",
            title: "Font Awesome Free",
            close: "Zavřít",
            search: "Hledat podle anglického názvu",
            style: "Styl",
            loading: "Načítání ikon…",
            loadError: "Ikony se nepodařilo načíst.",
            count: "{{count}} ikon",
            retry: "Zkusit znovu",
            previous: "Předchozí",
            next: "Další",
            license: "Font Awesome Free · Fonticons, Inc. · CC BY 4.0",
        },
        iconPreview: {
            title: "Náhled",
            card: "Karta · 32 px",
            hero: "Úvodní blok · 44 px",
        },
        pageTypeViews: {
            standard: "Standardní stránky",
            service: "Služby",
            computer: "Produkty",
            branch: "Pobočky",
            post: "Články",
            all: "Všechny stránky",
            navGroup: "Stránky podle typu",
            groupLabel: "Typ stránky",
        },
        textColor: {
            colors: {
                csfGreen: "Zelená CSF",
                black: "Černá",
                gray: "Šedá",
                white: "Bílá",
                red: "Červená",
                orange: "Oranžová",
                yellow: "Žlutá",
                green: "Zelená",
                blue: "Modrá",
                purple: "Fialová",
                pink: "Růžová",
            },
            title: "Barva textu",
            customColor: "Vlastní barva (HEX)",
            pickCustomColor: "Vybrat vlastní barvu",
            invalidHex: "Zadejte HEX, například #afcb08 nebo #abc.",
            defaultColor: "Výchozí barva",
            apply: "Použít",
        },
        beforeDashboard: {
            welcome: "Vítejte v administraci!",
            nextSteps: "Doporučené další kroky:",
            openSite: "Otevřete web",
            reviewContent: " a zkontrolujte publikovaný obsah.",
            edit: "Upravte ",
            collections: "kolekce",
            addMore: " a podle potřeby přidejte další ",
            fields: "pole",
            docsIntro: ". Pokud s Payload začínáte, doporučujeme také projít ",
            docs: "úvodní dokumentaci",
            deploy: "Commitněte a pushněte změny do repozitáře, aby se spustil nový deployment projektu.",
            tip: "Tip: Tento blok je ",
            customComponent: "vlastní komponenta",
            removeHint: ", kterou můžete kdykoliv odebrat úpravou",
        },
        beforeLogin: {
            welcome: "Vítejte v administraci!",
            description: " Zde se správci webu přihlašují ke správě obsahu.",
        },
    },
};

export type CsfAdminTexts = typeof csfAdminCs;
