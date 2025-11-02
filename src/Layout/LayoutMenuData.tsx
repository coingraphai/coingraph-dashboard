import React, { useMemo } from "react";

const Navdata = () => {

    const menuItems: any = useMemo(
        () => [
            {
                label: "Menu",
                isHeader: true,
            },
            {
                id: "cryptocurrencies",
                label: "Cryptocurrencies",
                icon: "ph-currency-circle-dollar",
                link: "/dashboard",
            },
            {
                id: "blockchain",
                label: "Blockchains",
                icon: "bi bi-currency-bitcoin",
                link: "/blockchain-crypto",
            },
            {
                id: "exchanges",
                label: "Exchanges",
                icon: "ph-swap",
                link: "/exchanges",
            },
            {
                id: "predictionmarkets",
                label: "Prediction Markets",
                icon: "ph-chart-line-up",
                link: "/prediction-markets",
            },

        ], []);
    return <React.Fragment>{menuItems}</React.Fragment>;
};

export default Navdata;