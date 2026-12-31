import type { CsfAdminTexts } from "./cs";

/** English admin texts; the type keeps the keys in step with Czech. */
export const csfAdminEn: CsfAdminTexts = {
    navigation: {
        globals: "Globals",
    },
    headers: {
        singular: "Header",
        plural: "Headers",
        description:
            "A page shows the header selected in its settings. System pages (post list, 404, customer zone) use the header from Site settings. Pages using a deleted header are shown without a header.",
        title: "Title",
        titleDescription:
            "Internal name used to pick the header on pages. Not shown on the website.",
        navItems: "Navigation items",
        navItem: "Navigation item",
        navItemRow: "Navigation item {{number}}: {{title}}",
        emptyRow: "Row",
        itemType: "Item type",
        itemTypeLink: "Link",
        itemTypeDropdown: "Dropdown menu",
        menuLabel: "Menu label",
        submenuLink: "Link",
        submenuLinks: "Links",
        submenuLinksLabel: "Submenu links",
        showOverviewLink: "Show overview link",
        overviewLink: "Overview link",
        customerZoneType: "Customer zone type",
        customerZoneLink: "Customer zone link",
        customerZoneMenu: "Customer zone menu",
        contactLink: "Contact button",
        usedBy: "Used on pages",
        systemPagesNotice:
            "This header is selected for system pages (post list, 404, customer zone) in Site settings. If you delete it, the system pages and the pages in “Used on pages” are shown without a header.",
    },
    footers: {
        singular: "Footer",
        plural: "Footers",
        description:
            "A page shows the footer selected in its settings. System pages (post list, 404, customer zone) use the footer from Site settings. Pages using a deleted footer are shown without a footer.",
        title: "Title",
        titleDescription:
            "Internal name used to pick the footer on pages. Not shown on the website.",
        columns: "Footer columns",
        column: "Column",
        columnsPlural: "Columns",
        columnsDescription:
            "Drag to reorder columns and their blocks. Columns stack in reverse order on mobile. An empty column reserves space only on wide screens.",
        columnRow: "Column {{number}}",
        columnRowWithHeading: "Column {{number}}: {{heading}}",
        columnHeading: "Column heading",
        columnContent: "Column content",
        usedBy: "Used on pages",
        systemPagesNotice:
            "This footer is selected for system pages (post list, 404, customer zone) in Site settings. If you delete it, the system pages and the pages in “Used on pages” are shown without a footer.",
        brand: {
            singular: "Logo and description",
            plural: "Logos and descriptions",
            logo: "Logo",
            logoDescription:
                "Uses the default CSF logo when no image is selected.",
            description: "Description below the logo",
        },
        contacts: {
            singular: "Contacts",
            plural: "Contact blocks",
            items: "Displayed contacts",
            item: "Contact",
            itemsPlural: "Contacts",
            itemsDescription:
                "Uses the Contact details section. Choose which contacts and social links appear here, their order and their icons.",
            kind: "Contact type",
            kindPhone: "Phone",
            kindEmail: "Email",
            kindSocialLink: "Social network / other link",
            kindDataBox: "Data box",
            kindLink: "Link",
            linkDescription:
                "A link to a site page or a custom URL. The link label is shown as the contact text.",
            socialLink: "Social network / link",
            socialLinkDescription:
                "Manage the available links in the separate Contact details section.",
            socialLinkRemoved: "The link was removed — choose another one",
            label: "Custom label",
            labelDescription:
                "Optional text before the contact value. Overrides the link name for a social network.",
        },
        text: {
            singular: "Text",
            plural: "Text blocks",
            text: "Text",
        },
        links: {
            singular: "Links",
            plural: "Link lists",
            links: "Links",
            link: "Link",
            linksPlural: "Links",
        },
        branchesMap: {
            singular: "Branches map",
            plural: "Branch maps",
            points: "Map points",
            point: "Point",
            pointsPlural: "Points",
            pointsDescription:
                "Choose branches and their order. Map positions, names and links come from each branch page. Unpublished branches and branches without a map position are hidden.",
            branch: "Branch page",
            duplicateBranch: "Each branch can be added to the map only once.",
        },
    },
    siteSettings: {
        label: "Site settings",
        open: "Open Site settings",
        systemHeader: "System pages header",
        systemHeaderDescription:
            "Used on pages not managed in Pages: the post list, the 404 page and the service customer zone. Without a selection these pages have no header.",
        systemFooter: "System pages footer",
        systemFooterDescription:
            "Used on pages not managed in Pages: the post list, the 404 page and the service customer zone. Without a selection these pages have no footer.",
    },
    pages: {
        header: "Header",
        headerDescription:
            "Manage headers in the Headers section. Applies to all language versions of the page.",
        headerMissing:
            "The page has no header selected and is shown without one on the website.",
        footer: "Footer",
        footerDescription:
            "Manage footers in the Footers section. Applies to all language versions of the page.",
        footerMissing:
            "The page has no footer selected and is shown without one on the website.",
    },
    blocks: {
        branchDetails: {
            singular: "Branch information",
            plural: "Branch information blocks",
            anchorId: {
                label: "Anchor ID",
            },
            contactHeading: {
                label: "Contact heading",
                description: "Default: Contact details",
            },
            hoursHeading: {
                label: "Opening hours heading",
                description: "Default: Opening hours",
            },
            thumbnailAlt: "Branch information",
        },
        branchesGrid: {
            singular: "Branches grid",
            plural: "Branch grids",
            anchorId: {
                label: "Anchor ID",
            },
            heading: {
                label: "Heading",
            },
            items: {
                singular: "Branch",
                plural: "Branches",
                label: "Branches",
                branch: {
                    label: "Branch",
                },
                width: {
                    label: "Card width",
                    options: {
                        standard: "Standard (1/3)",
                        wide: "Wide (1/2)",
                    },
                },
                showOpeningHours: {
                    label: "Show opening hours",
                },
            },
            thumbnailAlt: "Branch overview",
        },
        centeredCta: {
            theme: {
                label: "Color theme",
                options: {
                    light: "Light",
                    dark: "Dark",
                },
            },
            heading: {
                label: "Heading",
            },
            backgroundMedia: {
                description: "Optional decorative layer behind the content.",
                label: "Decorative background",
            },
            plural: "Calls to Action",
            singular: "Call to Action",
            thumbnailAlt: "Call to action",
        },
        clientService: {
            singular: "Client sign-in",
            plural: "Client sign-in blocks",
            eyebrow: {
                label: "Eyebrow",
            },
            heading: {
                label: "Heading",
            },
            descriptionField: {
                label: "Description",
            },
            loginLabel: {
                label: "Login label",
            },
            loginPlaceholder: {
                label: "Login placeholder",
            },
            passwordLabel: {
                label: "Password label",
            },
            passwordPlaceholder: {
                label: "Password placeholder",
            },
            submitButtonLabel: {
                label: "Button label",
            },
            thumbnailAlt: "Customer zone sign-in",
        },
        companyTimeline: {
            items: {
                singular: "Event",
                plural: "Events",
                year: {
                    label: "Year",
                },
                title: {
                    label: "Event title",
                },
                descriptionField: {
                    label: "Description",
                },
                label: "Events",
            },
            plural: "Company timelines",
            singular: "Company timeline",
            thumbnailAlt: "Company timeline",
        },
        computerAudience: {
            anchorId: {
                description: "Optional link target for the block.",
                label: "Anchor ID",
            },
            items: {
                singular: "Audience",
                plural: "Audiences",
                title: {
                    label: "Audience title",
                },
                summary: {
                    label: "Tab summary",
                },
                heading: {
                    label: "Content heading",
                },
                descriptionField: {
                    label: "Description",
                },
                label: "Audiences",
            },
            plural: "Audience selectors",
            singular: "Audience selector",
            thumbnailAlt: "Audience selector",
        },
        computerCatalog: {
            singular: "Workstation catalog",
            plural: "Workstation catalogs",
            anchorId: {
                label: "Anchor ID",
            },
            navigationHeading: {
                label: "Category selector heading",
            },
            audiences: {
                description:
                    "The first audience opens automatically. Each audience has its own categories and products.",
                label: "Audiences",
                singular: "Audience",
                plural: "Audiences",
            },
            thumbnailAlt: "Workstations by focus",
        },
        computerProductCatalog: {
            anchorId: {
                description: "Optional link target for the catalog.",
                label: "Anchor ID",
            },
            navigationHeading: {
                label: "Category selector heading",
            },
            plural: "Product catalogs",
            singular: "Product catalog",
            thumbnailAlt: "Product catalog",
        },
        documents: {
            singular: "Documents",
            plural: "Document blocks",
            heading: {
                label: "Heading",
            },
            documents: {
                label: "Documents",
                singular: "Document",
                plural: "Documents",
                labelField: {
                    label: "Link label",
                },
                file: {
                    label: "File",
                    description: "PDF, image or Office document.",
                },
                behavior: {
                    label: "On click",
                    options: {
                        open: "Open in a new tab",
                        download: "Download",
                    },
                    description:
                        "Only PDFs and images can open in a new tab. Other formats (DOCX, XLSX…) are always downloaded.",
                },
            },
        },
        editorialColumns: {
            anchorId: {
                label: "Anchor ID",
            },
            heading: {
                label: "Heading",
            },
            columns: {
                singular: "Column",
                plural: "Columns",
                richText: {
                    label: "Column content",
                },
                label: "Text columns",
            },
            plural: "Editorial column blocks",
            singular: "Editorial columns",
            thumbnailAlt: "Multi-column text block",
        },
        flexHeading: {
            singular: "Heading H3",
            plural: "Headings H3",
            heading: {
                label: "Heading",
            },
            thumbnailAlt: "Heading H3",
        },
        flexText: {
            singular: "Text",
            plural: "Texts",
            richText: {
                label: "Text",
            },
            thumbnailAlt: "Text",
        },
        flexButton: {
            singular: "Button",
            plural: "Buttons",
            thumbnailAlt: "Button",
        },
        flexMedia: {
            singular: "Image or video",
            plural: "Images and videos",
            media: {
                label: "Media",
            },
            aspectRatio: {
                label: "Aspect ratio",
                options: {
                    original: "Original",
                    square: "1:1",
                    landscape: "4:3",
                    wide: "16:9",
                },
            },
            fit: {
                label: "Media fit",
                options: {
                    cover: "Fill and crop (cover)",
                    contain: "Show entire media (contain)",
                },
            },
            position: {
                label: "Media position",
                options: {
                    topLeft: "Top left",
                    top: "Top center",
                    topRight: "Top right",
                    left: "Center left",
                    center: "Center",
                    right: "Center right",
                    bottomLeft: "Bottom left",
                    bottom: "Bottom center",
                    bottomRight: "Bottom right",
                },
            },
            thumbnailAlt: "Image or video",
        },
        flexHtml: {
            singular: "HTML / iframe",
            plural: "HTML / iframe",
            html: {
                description:
                    "HTML and embedded iframes. Scripts and event handler attributes are removed.",
                label: "HTML",
            },
            thumbnailAlt: "HTML / iframe",
        },
        flexibleContent: {
            singular: "Flexible content",
            plural: "Flexible content blocks",
            anchorId: {
                label: "Anchor ID",
            },
            theme: {
                label: "Color theme",
                options: {
                    light: "Light",
                    dark: "Dark",
                },
            },
            heading: {
                label: "Heading H2",
            },
            intro: {
                label: "Introductory text",
            },
            sections: {
                mobileLayout: "Mobile layout",
            },
            mobileColumnOrder: {
                label: "Mobile column order",
                description:
                    "Applies below 1024 px. Moves entire columns and preserves the order of elements within each column.",
                options: {
                    default: "Same as desktop",
                    reverse: "Reversed",
                },
            },
            columns: {
                label: "Columns",
                singular: "Column",
                plural: "Columns",
                description:
                    "One full-width column or two equal columns. Columns stack on mobile.",
                horizontalAlign: {
                    label: "Horizontal alignment",
                    options: {
                        left: "Left",
                        center: "Center",
                        right: "Right",
                    },
                },
                verticalAlign: {
                    label: "Vertical alignment",
                    options: {
                        top: "Top",
                        center: "Center",
                        bottom: "Bottom",
                    },
                },
                mobileHorizontalAlign: {
                    label: "Mobile horizontal alignment",
                    description: "Applies to the entire column below 1024 px.",
                    options: {
                        inherit: "Same as desktop",
                        left: "Left",
                        center: "Center",
                        right: "Right",
                    },
                },
                elements: {
                    singular: "Element",
                    plural: "Elements",
                    label: "Column elements",
                },
                required:
                    "Fill in the heading, the introductory text or at least one column.",
            },
            thumbnailAlt: "Flexible content",
        },
        formBlock: {
            anchorId: {
                label: "Anchor ID",
                description:
                    "Links to #<anchor> scroll to this form, e.g. kontakt.",
            },
            appearance: {
                label: "Appearance",
                options: {
                    default: "Default",
                    homepageDark: "Dark",
                },
            },
            eyebrow: {
                label: "Eyebrow",
            },
            largeText: {
                label: "Larger heading and field labels",
                description:
                    "Enlarges the heading and text-field labels in this block.",
            },
            form: {
                label: "Form",
            },
            enableEmployee: {
                label: "Show employee",
            },
            employee: {
                label: "Employee",
                description:
                    "Complete all employee details. The email is for display only; submission recipients are configured in the form.",
                photo: {
                    label: "Photo",
                },
                name: {
                    label: "Full name",
                },
                position: {
                    label: "Position",
                },
                phone: {
                    label: "Phone",
                },
                email: {
                    label: "Email",
                },
                address: {
                    label: "Address",
                },
            },
            enableIntro: {
                label: "Enable Intro Content",
            },
            introContent: {
                label: "Intro Content",
            },
            plural: "Form Blocks",
            singular: "Form Block",
            thumbnailAlt: "Form block",
        },
        gallery: {
            singular: "Gallery",
            plural: "Galleries",
            thumbnailAlt: "Image gallery",
        },
        hero: {
            singular: "Hero",
            plural: "Heroes",
            thumbnailAlt: "Hero",
        },
        homepageHero: {
            singular: "Homepage hero",
            plural: "Homepage heroes",
            slides: {
                singular: "Slide",
                plural: "Slides",
                label: "Hero slides",
            },
            autoplay: {
                label: "Autoplay slides",
            },
            autoplayInterval: {
                description: "Time between slides in milliseconds.",
                label: "Autoplay interval",
            },
            intro: {
                eyebrow: {
                    label: "Eyebrow",
                },
                heading: {
                    label: "Heading",
                },
                descriptionField: {
                    label: "Description",
                },
                label: "Quick links intro",
            },
            quickLinks: {
                singular: "Quick link",
                plural: "Quick links",
                image: {
                    label: "Image",
                },
                title: {
                    label: "Title",
                },
                label: "Quick links",
            },
            thumbnailAlt: "Homepage hero",
        },
        logoMarquee: {
            eyebrow: {
                label: "Eyebrow",
            },
            items: {
                singular: "Partner",
                plural: "Partners",
                logo: {
                    label: "Logo",
                },
                name: {
                    label: "Partner name",
                },
                url: {
                    label: "Partner URL",
                },
                label: "Partners",
            },
            staticRow: {
                label: "Static row (no animation)",
                description:
                    "Shows all logos in a centred row instead of a scrolling strip.",
            },
            duration: {
                description: "Duration of one complete pass in seconds.",
                label: "Animation duration",
            },
            pauseOnHover: {
                label: "Pause on hover",
            },
            plural: "Logo marquees",
            singular: "Logo marquee",
            thumbnailAlt: "Partner logo strip",
        },
        mediaFeatureGrid: {
            anchorId: {
                label: "Anchor ID",
            },
            heading: {
                label: "Heading",
            },
            descriptionField: {
                label: "Description",
            },
            items: {
                singular: "Feature",
                plural: "Features",
                media: {
                    description: "An image or video cropped from the center.",
                    label: "Media",
                },
                title: {
                    label: "Feature title",
                },
                descriptionField: {
                    label: "Description",
                },
                label: "Features",
            },
            plural: "Media feature grids",
            singular: "Media feature grid",
            thumbnailAlt: "Media feature overview",
        },
        metricsStrip: {
            heading: {
                label: "Heading",
            },
            items: {
                singular: "Metric",
                plural: "Metrics",
                prefix: {
                    label: "Prefix",
                },
                value: {
                    label: "Value",
                },
                showDecimals: {
                    label: "Show decimal numbers",
                    description:
                        "Show one decimal place during animation. The original value is always displayed at the end.",
                },
                suffix: {
                    label: "Suffix",
                },
                labelField: {
                    label: "Label",
                },
                label: "Metrics",
            },
            plural: "Metric strips",
            singular: "Metrics strip",
            thumbnailAlt: "Metrics strip",
        },
        postsGrid: {
            singular: "Posts grid",
            plural: "Posts grids",
            anchorId: {
                label: "Anchor ID",
            },
            theme: {
                label: "Theme",
                options: {
                    light: "Light",
                    dark: "Dark",
                },
            },
            heading: {
                label: "Heading",
            },
            pageSize: {
                label: "Posts per page",
            },
            thumbnailAlt: "Post overview with search and pagination",
        },
        processSteps: {
            plural: "Process steps (scroll)",
            singular: "Process steps (scroll)",
            items: {
                singular: "Step",
                plural: "Steps",
                title: {
                    label: "Step title",
                },
                descriptionField: {
                    label: "Description",
                },
                label: "Steps",
            },
            thumbnailAlt: "Process steps with scroll animation",
        },
        processStepsAuto: {
            singular: "Process steps (automatic)",
            plural: "Process steps (automatic)",
            thumbnailAlt: "Process steps with automatic animation",
        },
        productsGrid: {
            items: {
                singular: "Product",
                plural: "Products",
                image: {
                    label: "Image",
                },
                title: {
                    label: "Title",
                },
                descriptionField: {
                    label: "Description",
                },
                label: "Products",
            },
            plural: "Product grids",
            singular: "Products grid",
            thumbnailAlt: "Products grid",
        },
        relatedPosts: {
            singular: "Related posts",
            plural: "Related posts",
            heading: {
                label: "Heading",
                description:
                    "Choose posts in Related posts on the Meta tab. The block is hidden if no published posts are selected.",
            },
            thumbnailAlt: "Related posts",
        },
        serviceSectionIntro: {
            anchorId: {
                description:
                    "Optional link target, for example it-outsourcing.",
                label: "Anchor ID",
            },
            heading: {
                label: "Heading",
            },
            descriptionField: {
                label: "Description",
            },
            plural: "Headings and descriptions",
            singular: "Heading and description",
            thumbnailAlt: "Heading and description",
        },
        servicesGrid: {
            items: {
                singular: "Service",
                plural: "Services",
                title: {
                    label: "Title",
                },
                descriptionField: {
                    label: "Description",
                },
                label: "Services",
            },
            plural: "Service grids",
            singular: "Services grid",
            thumbnailAlt: "Services grid",
        },
        splitContent: {
            anchorId: {
                description: "Optional link target for the block.",
                label: "Anchor ID",
            },
            theme: {
                label: "Color theme",
                options: {
                    light: "Light",
                    dark: "Dark",
                },
            },
            sectionHeading: {
                label: "Section heading",
            },
            intro: {
                label: "Introductory text",
            },
            heading: {
                label: "Content heading",
            },
            richText: {
                label: "Content",
            },
            media: {
                description: "The media fills its area with centered cropping.",
                label: "Media",
            },
            mediaPosition: {
                label: "Media position",
                options: {
                    left: "Left",
                    right: "Right",
                },
            },
            plural: "Split content blocks",
            singular: "Split content block",
            thumbnailAlt: "Two-column content block",
        },
        technologySpotlight: {
            anchorId: {
                label: "Anchor ID",
            },
            heading: {
                label: "Heading",
            },
            descriptionField: {
                label: "Description",
            },
            logos: {
                singular: "Logo",
                plural: "Logos",
                logo: {
                    label: "Logo",
                },
                name: {
                    label: "Technology name",
                },
                label: "Technologies",
            },
            supportingMedia: {
                label: "Supporting media",
            },
            plural: "Technology spotlights",
            singular: "Technology spotlight",
            thumbnailAlt: "Technology spotlight",
        },
    },
    collections: {
        media: {
            alt: {
                label: "Alt text",
            },
            caption: {
                label: "Caption",
            },
            plural: "Media",
            singular: "Media",
            emptyUpload: "The uploaded file is empty. Please upload it again.",
        },
        pages: {
            title: {
                label: "Title",
            },
            sections: {
                content: "Content",
                branch: "Branch",
                seo: "SEO",
            },
            publishedAt: {
                label: "Published at",
            },
            plural: "Pages",
            singular: "Page",
        },
        users: {
            name: {
                label: "Name",
            },
            plural: "Users",
            singular: "User",
        },
    },
    fields: {
        blockSpacing: {
            description:
                "Auto takes adjacent blocks into account. A manual choice changes only this side of the block.",
            options: {
                auto: "Auto",
                none: "None",
                compact: "Compact",
                normal: "Normal",
                large: "Large",
            },
            spacingTop: {
                label: "Top spacing",
            },
            spacingBottom: {
                label: "Bottom spacing",
            },
        },
        branchInfo: {
            label: "Branch details",
            description:
                "These details are shared by the branch page and branch grids.",
            mapPosition: {
                label: "Highlighted map point",
                description:
                    "Point highlighted in the branch hero, shared across all languages. Leave empty to display the map without a highlighted point.",
            },
            address: {
                label: "Address",
            },
            phones: {
                singular: "Phone",
                plural: "Phones",
                label: "Phone numbers",
                number: {
                    label: "Phone number",
                },
            },
            email: {
                label: "Email",
            },
            companyName: {
                label: "Company name",
            },
            companyId: {
                label: "Company ID",
            },
            vatId: {
                label: "VAT ID",
            },
            openingHours: {
                singular: "Opening hours entry",
                plural: "Opening hours entries",
                label: "Opening hours",
                description:
                    "Optional. Each row can describe one day or a group of days.",
                days: {
                    label: "Day / days",
                },
                hours: {
                    label: "Hours or note",
                },
            },
            images: {
                description:
                    "Optional branch photos, shared across all languages. Drag to reorder. Each image uses the media's alt text in the current language.",
            },
            mapEmbedUrl: {
                label: "Google Maps embed URL",
                description:
                    "In Google Maps choose Share → Embed a map. Paste only the src URL, not the full HTML code.",
                invalid: "Enter a valid HTTPS Google Maps embed URL.",
            },
            icon: {
                label: "Branch card icon",
            },
        },
        computerCatalog: {
            categories: {
                singular: "Category",
                plural: "Categories",
                labelField: {
                    label: "Tab label",
                },
                heading: {
                    label: "Category heading",
                },
                products: {
                    singular: "Product",
                    plural: "Products",
                    image: {
                        label: "Product image",
                    },
                    name: {
                        label: "Product name",
                    },
                    summary: {
                        label: "Product description",
                    },
                    specifications: {
                        singular: "Specification",
                        plural: "Specifications",
                        labelField: {
                            label: "Specification",
                        },
                        value: {
                            label: "Value",
                        },
                        label: "Specifications",
                    },
                    label: "Products",
                },
                label: "Product categories",
            },
        },
        contentIcon: {
            label: "Icon",
            icon: {
                source: {
                    label: "Icon source",
                    options: {
                        image: "Image",
                        fontawesome: "Font Awesome Free",
                    },
                },
                image: {
                    label: "Icon image",
                    description:
                        "SVG or PNG without a background or excess transparent padding. The block controls the size and background.",
                },
                fontAwesome: {
                    label: "Font Awesome icon",
                    required: "Select an icon.",
                    invalid: "Select a valid free icon.",
                },
                imageColor: {
                    label: "Image colors",
                    options: {
                        original: "Keep original colors",
                        monochrome: "Monochrome icon",
                    },
                },
                sections: {
                    advancedSettings: "Advanced settings",
                },
                scale: {
                    label: "Artwork scale (%)",
                    description:
                        "Optical correction only. The icon slot stays the same size.",
                },
                preview: {
                    label: "Preview",
                },
            },
        },
        contentLayout: {
            layout: {
                singular: "Content block",
                plural: "Content blocks",
                label: "Content blocks",
            },
            validation: {
                required: "Add at least one content block.",
                singleHero: "A page can contain only one hero block.",
                heroFirst: "The hero block must be first.",
                branchDetailsPageType:
                    "Branch blocks can only be used on a Branch page.",
                branchDetailsOnce:
                    "Branch contacts and map can be added to a page only once.",
                relatedPostsPageType:
                    "Related posts can only be used on a Post page.",
                relatedPostsOnce:
                    "Related posts can be added to a page only once.",
            },
        },
        gallery: {
            images: {
                label: "Images",
                singular: "Image",
                plural: "Images",
                image: {
                    label: "Image",
                },
            },
            showControls: {
                label: "Show controls",
                description:
                    "Show arrows, indicators and the zoom button in the gallery preview. When hidden, clicking photos and swiping remain available, and enlarged-view controls stay visible.",
            },
            autoplay: {
                label: "Autoplay",
            },
            autoplayInterval: {
                label: "Autoplay interval (seconds)",
            },
        },
        heroBackground: {
            backgroundMedia: {
                label: "Background image",
                description:
                    "Upload an image without a gradient. It fills the hero and is cropped from the center; the gradient and shading are added automatically.",
            },
        },
        heroContent: {
            eyebrow: {
                label: "Subtitle above the title",
            },
            heading: {
                label: "Title",
            },
            descriptionField: {
                label: "Text",
            },
            links: {
                label: "Buttons",
            },
        },
        highlightedTexts: {
            description:
                "Each row contains an exact heading fragment highlighted in green. Every matching occurrence is highlighted.",
            text: {
                label: "Text",
            },
            label: "Highlighted fragments",
            plural: "Highlighted fragments",
            singular: "Highlighted fragment",
        },
        homepageSection: {
            eyebrow: {
                label: "Eyebrow",
            },
            heading: {
                label: "Heading",
            },
            descriptionField: {
                label: "Description",
            },
        },
        link: {
            appearance: {
                options: {
                    default: "Default",
                    outline: "Outline",
                },
                description: "Choose how the link should be rendered.",
                label: "Appearance",
            },
            label: "Link",
            type: {
                label: "Link type",
                options: {
                    reference: "Internal link",
                    custom: "Custom URL",
                },
            },
            newTab: {
                label: "Open in new tab",
            },
            reference: {
                label: "Document to link to",
            },
            url: {
                label: "Custom URL",
            },
            labelField: {
                label: "Label",
            },
        },
        linkGroup: {
            links: {
                singular: "Link",
                plural: "Links",
                label: "Links",
            },
        },
        pageType: {
            description:
                "The page type cannot be changed after the first save, including a draft.",
            label: "Page type",
            options: {
                post: "Post",
                branch: "Branch",
                standard: "Standard page",
                service: "Service",
                computer: "Product",
            },
            locked: "The page type cannot be changed after the first save. Create a new page of the required type.",
        },
        postTabs: {
            sections: {
                preview: "Preview",
                meta: "Meta",
            },
            heroImage: {
                label: "Preview image",
                description:
                    "Image for post cards. Build the page content with blocks.",
            },
            excerpt: {
                label: "Short description",
                description:
                    "Short text for post cards. Set the page heading in its content blocks.",
            },
            relatedPosts: {
                label: "Related posts",
            },
            authors: {
                label: "Authors",
            },
            populatedAuthors: {
                label: "Populated authors",
                name: {
                    label: "Name",
                },
            },
        },
        sectionDivider: {
            divider: {
                label: "Divider",
                description:
                    "A green line after the heading and introduction, from the content's left edge to the screen's right edge.",
                options: {
                    none: "Without divider",
                    line: "With divider",
                },
            },
        },
        seo: {
            metaImage: {
                label: "Meta image",
                description: "Recommended image file size is less than 500 kB.",
            },
            overview: {
                label: "Overview",
            },
            metaTitle: {
                label: "Title",
            },
            metaDescription: {
                label: "Description",
            },
            preview: {
                label: "Preview",
            },
        },
    },
    globals: {
        contactDetails: {
            label: "Contact details",
            description:
                "Shared contacts for the website and all languages. Footer contact blocks use these values automatically. Empty values are hidden.",
            headOffice: {
                label: "Head office",
                description:
                    "This branch supplies the address for the organization's structured data (SEO).",
            },
            phone: {
                label: "Phone",
            },
            dataBoxId: {
                label: "Data box ID",
            },
            socialLinks: {
                label: "Social networks and other links",
                singular: "Link",
                plural: "Links",
                description:
                    "Optional list. Add any network or contact link and change their order.",
                labelField: {
                    label: "Name",
                },
                url: {
                    label: "URL",
                    required: "Enter the link URL.",
                    invalid: "Enter a valid HTTP or HTTPS address.",
                },
                rowLabel: "Link {{number}}",
            },
            email: {
                label: "Email",
            },
        },
        cookieConsent: {
            label: "Cookies",
            description:
                "Cookie banner texts and the list of cookies in use. An empty field uses the default text. Buttons and categories are set in code. Contact a developer when adding a service: it must be connected to the consent and visitors must be asked again.",
            privacyPage: {
                label: "Privacy policy page",
                description:
                    "Linked from the banner and the settings. No link is shown until a page is selected.",
            },
            cookiePolicyPage: {
                label: "Cookie policy page",
                description:
                    "Add a link or button with the custom URL {{hash}} to the page: it opens the cookie settings. Without it, visitors cannot withdraw consent. The page must match the list of cookies below.",
            },
            bannerTitle: {
                label: "Banner title",
            },
            bannerDescription: {
                label: "Banner text",
            },
            preferencesDescription: {
                label: "Settings introduction",
            },
            necessaryDescription: {
                label: "Necessary cookies description",
            },
            analyticsDescription: {
                label: "Analytics description",
            },
            externalContentDescription: {
                label: "External content description",
            },
            cookies: {
                label: "Cookies and services",
                singular: "Item",
                plural: "Items",
                description: "Each language has its own list.",
                category: {
                    label: "Category",
                    options: {
                        necessary: "Necessary",
                        analytics: "Analytics",
                        external: "External content",
                    },
                },
                name: {
                    label: "Name",
                },
                provider: {
                    label: "Provider",
                },
                purpose: {
                    label: "Purpose",
                },
                duration: {
                    label: "Storage period",
                },
            },
        },
    },
    plugins: {
        formCheckbox: {
            richLabel: {
                label: "Label with links",
                description:
                    "Optional. Shown on the site instead of the label; emails use the label.",
            },
        },
        redirects: {
            plural: "Redirects",
            singular: "Redirect",
        },
        forms: {
            plural: "Forms",
            singular: "Form",
            placeholders: {
                emailTo: '"Recipient" <recipient@example.com>',
                replyTo: '"Reply to" <reply@example.com>',
                emailFrom: '"Sender" <sender@example.com>',
            },
            emails: {
                label: "Emails",
                singular: "Email",
                plural: "Emails",
            },
            message: {
                label: "Message",
            },
            subject: {
                defaultValue: "You've received a new message.",
            },
        },
        formSubmissions: {
            plural: "Form Submissions",
            singular: "Form Submission",
            form: {
                label: "Form",
                missing:
                    "The submission cannot be created because the form does not exist.",
            },
            submissionData: {
                label: "Submitted data",
                singular: "Entry",
                plural: "Entries",
                field: {
                    label: "Field",
                },
                value: {
                    label: "Value",
                },
            },
        },
    },
    livePreview: {
        mobile: "Mobile",
        tablet: "Tablet",
        desktop: "Desktop",
    },
    lexical: {
        orderedList: "Ordered List",
        unorderedList: "Unordered List",
    },
    components: {
        fontAwesomePicker: {
            styles: {
                solid: "Solid",
                regular: "Regular",
                brands: "Brands",
                all: "All styles",
            },
            noIcon: "No icon selected",
            choose: "Choose icon",
            remove: "Remove",
            title: "Font Awesome Free",
            close: "Close",
            search: "Search by English name",
            style: "Style",
            loading: "Loading icons…",
            loadError: "Could not load icons.",
            count: "{{count}} icons",
            retry: "Retry",
            previous: "Previous",
            next: "Next",
            license: "Font Awesome Free · Fonticons, Inc. · CC BY 4.0",
        },
        iconPreview: {
            title: "Preview",
            card: "Card · 32 px",
            hero: "Hero · 44 px",
        },
        pageTypeViews: {
            standard: "Standard pages",
            service: "Services",
            computer: "Products",
            branch: "Branches",
            post: "Posts",
            all: "All pages",
            navGroup: "Pages by type",
            groupLabel: "Page type",
        },
        textColor: {
            colors: {
                csfGreen: "CSF green",
                black: "Black",
                gray: "Gray",
                white: "White",
                red: "Red",
                orange: "Orange",
                yellow: "Yellow",
                green: "Green",
                blue: "Blue",
                purple: "Purple",
                pink: "Pink",
            },
            title: "Text color",
            customColor: "Custom color (HEX)",
            pickCustomColor: "Pick a custom color",
            invalidHex: "Enter a HEX value, for example #afcb08 or #abc.",
            defaultColor: "Default color",
            apply: "Apply",
        },
        beforeDashboard: {
            welcome: "Welcome to the admin panel!",
            nextSteps: "Recommended next steps:",
            openSite: "Open the website",
            reviewContent: " and review the published content.",
            edit: "Edit the ",
            collections: "collections",
            addMore: " and add more ",
            fields: "fields",
            docsIntro:
                ", if needed. If you are new to Payload, we also recommend reading the ",
            docs: "getting started docs",
            deploy: "Commit and push your changes to the repository to trigger a new deployment of the project.",
            tip: "Tip: This block is a ",
            customComponent: "custom component",
            removeHint: ", which you can remove at any time by editing",
        },
        beforeLogin: {
            welcome: "Welcome to the admin panel!",
            description:
                " Website administrators sign in here to manage content.",
        },
    },
};
