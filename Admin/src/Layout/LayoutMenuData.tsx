import React, { useEffect, useState, useMemo } from "react";

const Navdata = () => {
    //state data
    const [isDashboard, setIsDashboard] = useState(false);
    const [isCustomer, setIsCustomer] = useState(false);
    const [isCrypto, setIsCrypto] = useState(false);
    const [isChat, setIsChat] = useState(false);
    const [isAuthentication, setIsAuthentication] = useState(false);
    const [isPages, setIsPages] = useState(false);
    const [isApp, setIsApp] = useState(false);

    // Components
    const [isBootstrapUi, setIsBootstrapUi] = useState(false);
    const [isAdvanceUi, setIsAdvanceUi] = useState(false);
    const [isWidgets, setIsWidgets] = useState(false);
    const [isForms, setIsForms] = useState(false);
    const [isTables, setIsTables] = useState(false);
    const [isCharts, setIsCharts] = useState(false);
    const [isIcons, setIsIcons] = useState(false);
    const [isMaps, setIsMaps] = useState(false);
    const [isOrder, setIsOrder] = useState(false);
    const [isInvoice, setIsInvoice] = useState(false);
    const [isShipping, setIsShipping] = useState(false);
    const [isLocalization, setIsLocalization] = useState(false);
    const [isAuth, setIsAuth] = useState(false);
    const [isMultiLevel, setIsMultiLevel] = useState(false);

    // Authentication
    const [isError, setIsError] = useState(false);

    // Multi Level
    const [isLevel1, setIsLevel1] = useState(false);
    const [isLevel2, setIsLevel2] = useState(false);

    const [iscurrentState, setIscurrentState] = useState('Dashboard');

    useEffect(() => {
        if (iscurrentState !== 'Dashboard') {
            setIsDashboard(false);
        }
        if (iscurrentState !== 'Apps') {
            setIsApp(false);
        }
        if (iscurrentState !== 'Pages') {
            setIsPages(false);
        }
        if (iscurrentState !== 'Bootstrap UI') {
            setIsBootstrapUi(false);
        }
        if (iscurrentState !== 'AdvanceUi') {
            setIsAdvanceUi(false);
        }
        if (iscurrentState !== 'Widgets') {
            setIsWidgets(false);
        }
        if (iscurrentState !== 'Forms') {
            setIsForms(false);
        }
        if (iscurrentState !== 'Tables') {
            setIsTables(false);
        }
        if (iscurrentState !== 'Charts') {
            setIsCharts(false);
        }
        if (iscurrentState !== 'Icons') {
            setIsIcons(false);
        }
        if (iscurrentState !== 'Maps') {
            setIsMaps(false);
        }
        if (iscurrentState !== 'Chat') {
            setIsChat(false);
        }
        if (iscurrentState !== 'Crypto') {
            setIsCrypto(false);
        }
        if (iscurrentState !== 'Customers') {
            setIsCustomer(false);
        }
        if (iscurrentState !== 'Authentication') {
            setIsAuthentication(false);
        }
        if (iscurrentState !== 'Orders') {
            setIsOrder(false);
        }
        if (iscurrentState !== 'Invoice') {
            setIsInvoice(false);
        }
        if (iscurrentState !== 'Shipping') {
            setIsShipping(false);
        }
        if (iscurrentState !== 'Localization') {
            setIsLocalization(false);
        }
        if (iscurrentState !== 'Auth') {
            setIsAuth(false);
        }
        if (iscurrentState !== 'MuliLevel') {
            setIsMultiLevel(false);
        }
        if (iscurrentState === "Authentication") {
            setIsPages(true);
        }
        if (iscurrentState === "Errors") {
            setIsPages(true);
        }
        if (iscurrentState === "Chat") {
            setIsApp(true);
        }
        if (iscurrentState === "Crypto") {
            setIsApp(true);
        }
        if (iscurrentState === "Customers") {
            setIsApp(true);
        }
        if (iscurrentState === "Invoice") {
            setIsApp(true);
        }
    }, [
        iscurrentState,
        isDashboard,
        isCrypto,
        isChat,
        isCustomer,
        isOrder,
        isInvoice,
        isShipping,
        isLocalization,
        isAuth,
        isMultiLevel,
        isAuthentication,
        isPages,
        isApp,
        isBootstrapUi,
        isAdvanceUi,
        isWidgets,
        isForms,
        isTables,
        isCharts,
        isIcons,
        isMaps
    ]);

    const menuItems: any = useMemo(
        () => [
            {
                label: "Menu",
                isHeader: true,
            },
            {
                id: "dashboard",
                label: "Dashboards",
                icon: "ph-gauge",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsDashboard(!isDashboard);
                    setIscurrentState('Dashboard');
                },
                stateVariables: isDashboard,
                subItems: [
                    {
                        id: "analytics",
                        label: "Analytics",
                        link: "/dashboard-analytics",
                        parentId: "dashboard",
                    },
                    {
                        id: "crypto",
                        label: "Crypto",
                        link: "/dashboard-crypto",
                        parentId: "dashboard",
                    },
                    {
                        id: "ecommerce",
                        label: "Ecommerce",
                        link: "/dashboard",
                        parentId: "dashboard",
                    },
                ],
            },

            // app
            {
                label: "Apps",
                isHeader: true,
            },
            {
                // id: "app",
                label: "Apps",
                icon: "ph-layout",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsApp(!isApp);
                    setIscurrentState('Apps');
                },
                stateVariables: isApp,
                subItems: [
                    {
                        id: "calendar",
                        label: "Calendar",
                        link: "/apps-calendar",
                        parentId: "app"
                    },
                    {
                        id: "chat",
                        label: "Chat",
                        link: "/#",
                        click: function (e: any) {
                            e.preventDefault();
                            setIsChat(!isChat);
                            setIscurrentState('Chat');
                        },
                        stateVariables: isChat,
                        subItems: [
                            { id: 1, label: "Single Chat", link: "/apps-chat", parentId: "chat" },
                            { id: 2, label: "Video Conference", link: "/apps-chat-video-conference", parentId: "chat" },
                        ],
                    },
                    {
                        id: "crypto",
                        label: "Crypto",
                        link: "/#",
                        click: function (e: any) {
                            e.preventDefault();
                            setIsCrypto(!isCrypto);
                            setIscurrentState('Crypto');
                        },
                        stateVariables: isCrypto,
                        subItems: [
                            { id: 1, label: "Marketplace", link: "/apps-crypto-marketplace", parentId: "crypto" },
                            { id: 2, label: "Exchange", link: "/apps-crypto-exchange", parentId: "crypto" },
                            { id: 3, label: "ICO", link: "/apps-crypto-ico", parentId: "crypto" },
                            { id: 4, label: "Transactions", link: "/apps-crypto-transactions", parentId: "crypto" },
                            { id: 5, label: "Coin Overview", link: "/apps-crypto-coin-overview", parentId: "crypto" },
                        ],
                    },
                    {
                        id: "customers",
                        label: "Customers",
                        link: "/#",
                        click: function (e: any) {
                            e.preventDefault();
                            setIsCustomer(!isCustomer);
                            setIscurrentState('Customers');
                        },
                        stateVariables: isCustomer,
                        subItems: [
                            { id: 1, label: "List View", link: "/apps-customers-list", parentId: "customers" },
                            { id: 2, label: "Overview", link: "/apps-customers-overview", parentId: "customers" },
                        ],
                    },
                    {
                        id: "file-manager",
                        label: "File Manager",
                        link: "/apps-file-manager",
                        parentId: "app"
                    },
                    {
                        id: "invoice",
                        label: "Invoice",
                        link: "/#",
                        click: function (e: any) {
                            e.preventDefault();
                            setIsInvoice(!isInvoice);
                            setIscurrentState('Invoice');
                        },
                        stateVariables: isInvoice,
                        subItems: [
                            {
                                id: "listview",
                                label: "List View",
                                link: "/apps-invoices-list",
                                parentId: "invoice",
                            },
                            {
                                id: "createinvoice",
                                label: "Create Invoice",
                                link: "/apps-invoices-create",
                                parentId: "invoice",
                            },
                            {
                                id: "overview",
                                label: "Overview",
                                link: "/apps-invoices-overview",
                                parentId: "invoice",
                            },
                        ],
                    },
                    {
                        id: "notes",
                        label: "Notes",
                        link: "/apps-notes",
                        parentId: "app"
                    },
                    {
                        id: "todo",
                        label: "To Do",
                        link: "/apps-to-do",
                        parentId: "app"
                    },
                ]
            },
            {
                label: "Pages",
                isHeader: true,
            },
            {
                label: "Pages",
                icon: "ph-address-book",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsPages(!isPages);
                    setIscurrentState('Pages');
                },
                stateVariables: isPages,
                subItems: [
                    {
                        id: "starter",
                        label: "Starter",
                        link: "/pages-starter",
                        parentId: "pages"
                    },
                    {
                        id: "profile",
                        label: "Profile",
                        link: "/pages-profile",
                        parentId: "pages"
                    },
                    {
                        id: "timeline",
                        label: "Timeline",
                        link: "/pages-timeline",
                        parentId: "pages"
                    },
                    {
                        id: "faqs",
                        label: "FAQs",
                        link: "/pages-faqs",
                        parentId: "pages"
                    },
                    {
                        id: "pricing",
                        label: "Pricing",
                        link: "/pages-pricing",
                        parentId: "pages"
                    },
                    {
                        id: "authentication",
                        label: "Authentication",
                        link: "/#",
                        click: function (e: any) {
                            e.preventDefault();
                            setIsAuthentication(!isAuthentication);
                            setIscurrentState('Authentication');
                        },
                        stateVariables: isAuthentication,
                        subItems: [
                            {
                                id: "signin",
                                label: "Sign In",
                                link: "/auth-signin",
                                parentId: "authentication"
                            },
                            {
                                id: "sign up",
                                label: "Sign Up",
                                link: "/auth-signup",
                                parentId: "authentication"
                            },
                            {
                                id: "password-reset",
                                label: "Password Reset",
                                link: "/auth-pass-reset",
                                parentId: "authentication"
                            },
                            {
                                id: "password-create",
                                label: "Password Create",
                                link: "/auth-pass-change",
                                parentId: "authentication"
                            },
                            {
                                id: "lockscreen",
                                label: "Lock Screen",
                                link: "/auth-lockscreen",
                                parentId: "authentication"
                            },
                            {
                                id: "logout",
                                label: "Logout",
                                link: "/auth-logout",
                                parentId: "authentication"
                            },
                            {
                                id: "successmessage",
                                label: "Success Message",
                                link: "/auth-success-msg",
                                parentId: "authentication"
                            },
                            {
                                id: "verification",
                                label: "Two Step Verification",
                                link: "/auth-twostep",
                                parentId: "authentication"
                            },

                        ],
                    },
                    {
                        id: "error",
                        label: "Errors",
                        link: "/#",
                        click: function (e: any) {
                            e.preventDefault();
                            setIsError(!isError);
                            setIscurrentState('Errors');
                        },
                        stateVariables: isError,
                        subItems: [
                            {
                                id: 1,
                                label: "404 Error",
                                link: "/auth-404",
                                parentId: "Errors"
                            },
                            {
                                id: 2,
                                label: "500",
                                link: "/auth-500",
                                parentId: "Errors"
                            },
                            {
                                id: 3,
                                label: "503",
                                link: "/auth-503",
                                parentId: "Errors"
                            },
                            {
                                id: 4,
                                label: "Offline Page",
                                link: "/auth-offline",
                                parentId: "Errors"
                            },
                        ]
                    },
                    {
                        id: "maintenace",
                        label: "Maintenance",
                        link: "/pages-maintenance",
                        parentId: "pages"
                    },
                    {
                        id: "comingsoon",
                        label: "Coming Soon",
                        link: "/pages-coming-soon",
                        parentId: "pages"
                    },
                    {
                        id: "privacypolicy",
                        label: "Privacy Policy",
                        link: "/pages-privacy-policy",
                        parentId: "pages"
                    },
                    {
                        id: "terms",
                        label: "Terms & Conditions",
                        link: "/pages-term-conditions",
                        parentId: "pages"
                    }
                ]
            },


            // Components
            {
                label: "Components",
                isHeader: true,
            },
            {
                id: "bootstrapui",
                label: "Bootstrap UI",
                icon: "ph-bandaids",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsBootstrapUi(!isBootstrapUi);
                    setIscurrentState('Bootstrap UI');
                },
                stateVariables: isBootstrapUi,
                subItems: [
                    { id: "accordion", label: "Accordions & Collapse", link: "/ui-accordions", parentId: "boostrapui" },
                    { id: 2, label: "Embed Video", link: "/ui-embed-video", parentId: "boostrapui" },
                    { id: 3, label: "Notifications", link: "/ui-notifications", parentId: "boostrapui" },
                    { id: 4, label: "Alerts", link: "/ui-alerts", parentId: "boostrapui", },
                    { id: 5, label: "General", link: "/ui-general", parentId: "boostrapui" },
                    { id: 6, label: "Offcanvas", link: "/ui-offcanvas", parentId: "boostrapui" },
                    { id: 7, label: "Badges", link: "/ui-badges", parentId: "boostrapui" },
                    { id: 8, label: "Grid", link: "/ui-grid", parentId: "boostrapui" },
                    { id: 9, label: "Placeholders", link: "/ui-placeholders", parentId: "boostrapui" },
                    { id: 10, label: "Buttons", link: "/ui-buttons", parentId: "boostrapui" },
                    { id: 11, label: "Images", link: "/ui-images", parentId: "boostrapui" },
                    { id: 12, label: "Progress", link: "/ui-progress", parentId: "boostrapui" },
                    { id: 13, label: "Cards", link: "/ui-cards", parentId: "boostrapui" },
                    { id: 14, label: "Links", link: "/ui-links", parentId: "boostrapui" },
                    { id: 15, label: "Scrollspy", link: "/ui-scrollspy  ", parentId: "boostrapui" },
                    { id: 16, label: "Carousel", link: "/ui-carousel", parentId: "boostrapui" },
                    { id: 17, label: "Lists", link: "/ui-lists", parentId: "boostrapui" },
                    { id: 18, label: "Tabs", link: "/ui-tabs", parentId: "boostrapui" },
                    { id: 19, label: "Colors", link: "/ui-colors", parentId: "boostrapui" },
                    { id: 20, label: "Media Object", link: "/ui-media", parentId: "boostrapui" },
                    { id: 21, label: "Typography", link: "/ui-typography", parentId: "boostrapui" },
                    { id: 22, label: "Dropdowns", link: "/ui-dropdowns", parentId: "boostrapui" },
                    { id: 23, label: "Modals", link: "/ui-modals", parentId: "boostrapui" },
                    { id: 24, label: "Utilities", link: "/ui-utilities", parentId: "boostrapui" },
                ],
            },
            {
                id: "advanceui",
                label: "Advance UI",
                icon: "ph-stack-simple",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsAdvanceUi(!isAdvanceUi);
                    setIscurrentState('AdvanceUi');
                },
                stateVariables: isAdvanceUi,
                subItems: [
                    { id: "cropimage", label: "Crop Images", link: "/advance-ui-crop-images", parentId: "advanceui" },
                    { id: 2, label: "Highlight", link: "/advance-ui-highlight", parentId: "advanceui" },
                    { id: 3, label: "Ratings", link: "/advance-ui-ratings", parentId: "advanceui" },
                    { id: 4, label: "Scrollbar", link: "/advance-ui-scrollbar", parentId: "advanceui" },
                    { id: 5, label: "Swiper Slider", link: "/advance-ui-swiper", parentId: "advanceui" },
                ],
            },
            {
                id: "widgets",
                label: "Widgets",
                icon: "ph-paint-brush-broad",
                link: "/widgets",
                click: function (e: any) {
                    e.preventDefault();
                    setIsWidgets(!isWidgets);
                    setIscurrentState('Widgets');
                },
            },
            {
                id: "forms",
                label: "Forms",
                icon: "ri-file-list-3-line",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsForms(!isForms);
                    setIscurrentState('Forms');
                },
                stateVariables: isForms,
                subItems: [
                    {
                        id: "basicElements",
                        label: "Basic Elements",
                        link: "/forms-elements",
                        parentId: "forms",
                    },
                    { id: 2, label: "Form Select", link: "/forms-select", parentId: "forms" },
                    { id: 3, label: "Checkboxes & Radios", link: "/forms-checkboxs-radios", parentId: "forms" },
                    { id: 4, label: "Pickers", link: "/forms-pickers", parentId: "forms" },
                    { id: 5, label: "Input Masks", link: "/forms-masks", parentId: "forms" },
                    { id: 6, label: "Advanced", link: "/forms-advanced", parentId: "forms" },
                    { id: 7, label: "Range Slider", link: "/forms-range-sliders", parentId: "forms" },
                    { id: 8, label: "Validation", link: "/forms-validation", parentId: "forms" },
                    { id: 9, label: "Wizard", link: "/forms-wizard", parentId: "forms" },
                    { id: 10, label: "Editors", link: "/forms-editors", parentId: "forms" },
                    { id: 11, label: "File Uploads", link: "/forms-file-uploads", parentId: "forms" },
                    { id: 12, label: "Form Layouts", link: "/forms-layouts", parentId: "forms" },
                ],
            },
            {
                id: "tables",
                label: "Tables",
                icon: "ph-table",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsTables(!isTables);
                    setIscurrentState('Tables');
                },
                stateVariables: isTables,
                subItems: [
                    {
                        id: "basicTables",
                        label: "Basic Tables",
                        link: "/tables-basic",
                        parentId: "tables",
                    },
                    { id: 2, label: "React Tables", link: "/tables-react", parentId: "tables" },
                ],
            },
            {
                id: "apexcharts",
                label: "Apexcharts",
                icon: "ph-chart-pie-slice",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsCharts(!isCharts);
                    setIscurrentState('Charts');
                },
                stateVariables: isCharts,
                subItems: [
                    { id: 1, label: "Area", link: "/charts-apex-area", parentId: "apexcharts" },
                    { id: 2, label: "Bar", link: "/charts-apex-bar", parentId: "apexcharts" },
                    { id: 3, label: "Boxplot", link: "/charts-apex-boxplot", parentId: "apexcharts" },
                    { id: 4, label: "Bubble", link: "/charts-apex-bubble", parentId: "apexcharts" },
                    { id: 5, label: "Candlestick", link: "/charts-apex-candlestick", parentId: "apexcharts" },
                    { id: 6, label: "Column", link: "/charts-apex-column", parentId: "apexcharts" },
                    { id: 7, label: "Heatmap", link: "/charts-apex-heatmap", parentId: "apexcharts" },
                    { id: 8, label: "Line", link: "/charts-apex-line", parentId: "apexcharts", },
                    { id: 9, label: "Mixed", link: "/charts-apex-mixed", parentId: "apexcharts" },
                    { id: 10, label: "Pie", link: "/charts-apex-pie", parentId: "apexcharts" },
                    { id: 11, label: "Polar Area", link: "/charts-apex-polar", parentId: "apexcharts" },
                    { id: 12, label: "Radar", link: "/charts-apex-radar", parentId: "apexcharts" },
                    { id: 13, label: "Radialbar", link: "/charts-apex-radialbar", parentId: "apexcharts" },
                    { id: 14, label: "Range Area", link: "/charts-apex-range-area", parentId: "apexcharts" },
                    { id: 15, label: "Scatter", link: "/charts-apex-scatter", parentId: "apexcharts" },
                    { id: 16, label: "Timeline", link: "/charts-apex-timeline", parentId: "apexcharts" },
                    { id: 17, label: "Treemap", link: "/charts-apex-treemap", parentId: "apexcharts" },
                ],
            },
            {
                id: "icons",
                label: "Icons",
                icon: "ph-traffic-cone",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsIcons(!isIcons);
                    setIscurrentState('Icons');
                },
                stateVariables: isIcons,
                subItems: [
                    { id: 1, label: "Bootstrap", link: "/icons-bootstrap", parentId: "icons" },
                    { id: 2, label: "BoxIcons", link: "/icons-boxicons", parentId: "icons" },
                    { id: 3, label: "Phosphor", link: "/icons-phosphor", parentId: "icons" },
                    { id: 4, label: "Remix", link: "/icons-remix", parentId: "icons" },
                ],
            },
            {
                id: "maps",
                label: "Maps",
                icon: "ph-map-trifold",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsMaps(!isMaps);
                    setIscurrentState('Maps');
                },
                stateVariables: isMaps,
                subItems: [
                    {
                        id: "googleMaps",
                        label: "Google",
                        link: "/maps-google",
                        parentId: "maps",
                    }
                ],
            },

            {
                id: "multilevel",
                label: "Multi Level",
                icon: "bi bi-share",
                link: "/#",
                click: function (e: any) {
                    e.preventDefault();
                    setIsMultiLevel(!isMultiLevel);
                    setIscurrentState('MuliLevel');
                },
                stateVariables: isMultiLevel,
                subItems: [
                    { id: "level1.1", label: "Level 1.1", link: "/#", parentId: "multilevel" },
                    {
                        id: "level1.2",
                        label: "Level 1.2",
                        link: "/#",
                        isChildItem: true,
                        click: function (e: any) {
                            e.preventDefault();
                            setIsLevel1(!isLevel1);
                        },
                        stateVariables: isLevel1,
                        childItems: [
                            { id: 1, label: "Level 2.1", link: "/#" },
                            {
                                id: "level2.2",
                                label: "Level 2.2",
                                link: "/#",
                                isChildItem: true,
                                click: function (e: any) {
                                    e.preventDefault();
                                    setIsLevel2(!isLevel2);
                                },
                                stateVariables: isLevel2,
                                childItems: [
                                    { id: 1, label: "Level 3.1", link: "/#" },
                                    { id: 2, label: "Level 3.2", link: "/#" },
                                ]
                            },
                        ]
                    },
                ],
            },

        ], [
        isError,
        isLevel1,
        isLevel2,
        isDashboard,
        isCrypto,
        isChat,
        isCustomer,
        isInvoice,
        isMultiLevel,
        isAuthentication,
        isPages,
        isApp,
        isBootstrapUi,
        isAdvanceUi,
        isWidgets,
        isForms,
        isTables,
        isCharts,
        isIcons,
        isMaps
    ]);
    return <React.Fragment>{menuItems}</React.Fragment>;
};

export default Navdata;