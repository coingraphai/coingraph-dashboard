// images
import btc from "assets/images/svg/crypto-icons/btc.svg"
import ltc from "assets/images/svg/crypto-icons/ltc.svg"
import usdt from "assets/images/svg/crypto-icons/usdt.svg"
import sol from "assets/images/svg/crypto-icons/sol.svg"
import ada from "assets/images/svg/crypto-icons/ada.svg"

const widgetexchange = [
    {
        title: 'Bitcoin (BTC)',
        icon: 'ph-currency-btc',
        value: '$26,807.45 (USD)',
        color: 'warning',
    },
    {
        title: 'Ethereum (ETH)',
        icon: 'ph-currency-eth',
        value: '$1,818.98 (USD)',
        color: 'primary',
    },
    {
        title: 'Nigerian Naira (NGN)',
        icon: 'ph-currency-ngn',
        value: '$0.0022 (USD)',
        color: 'success',
    },
    {
        title: 'Dollar (USD)',
        icon: 'ph-currency-circle-dollar',
        value: '0.000038 (BTC)',
        color: 'secondary',
    },
];

const coinmarket = [
    {
        id: 1,
        name: 'BTCUSD',
        logo: btc,
        description: 'Bitcoin / U.S. Dollar',
        price: "84.60",
        change: "-1.56 ",
        changePercentage: -1.89,
    },
    {
        id: 2,
        name: 'LTCUSD',
        logo: ltc,
        description: 'Litecoin / U.S. Dollar',
        price: "1786.98",
        change: "-13.30 ",
        changePercentage: -0.73,
    },
    {
        id: 3,
        name: "USDT",
        logo: usdt,
        description: "Tether / U.S. Dollar",
        price: 0.9999,
        change: "+1.43 ",
        changePercentage: +5.51,
    },
    {
        id: 4,
        name: "SOLUSD",
        logo: sol,
        description: "Solana / U.S. Dollar",
        price: "19.52",
        change: "-1.26 ",
        changePercentage: -1.89
    },
    {
        id: 5,
        name: "ADABTC",
        logo: ada,
        description: "ADA / Bitcoin",
        price: "16.71",
        change: "0.84 ",
        changePercentage: 1.65
    }
];

const liveTradingData = [
    {
        id: 1,
        price: 2145.32,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: true,
    },
    {
        id: 2,
        price: 1235.12,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: true,
    },
    {
        id: 3,
        price: 2145.32,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: true
    },
    {
        id: 4,
        price: 2145.32,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: true
    },
    {
        id: 5,
        price: 2145.32,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: true
    },
    {
        id: 6,
        price: 2145.32,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: true
    },
    {
        id: 7,
        price: 2145.32,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: true
    },
    {
        id: 8,
        price: 2145.32,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: true
    },
    {
        id: 9,
        price: 2145.32,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: true
    }
];

const livetwo = [
    {
        id: 1,
        price: 1458.36,
        amount: 1.1548700,
        total: 1483.84,
        isPositive: false
    },
    {
        id: 2,
        price: 1348.97,
        amount: 1.154120,
        total: 1371.08,
        isPositive: false
    },
    {
        id: 3,
        price: 2145.32,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: false
    },
    {
        id: 4,
        price: 19852.63,
        amount: 2.362877,
        total: 0.050300,
        isPositive: false
    },
    {
        id: 5,
        price: 1458.36,
        amount: 1.1548700,
        total: 1483.84,
        isPositive: false
    },
    {
        id: 6,
        price: 1348.97,
        amount: 1.154120,
        total: 1371.08,
        isPositive: false
    },
    {
        id: 7,
        price: 2145.32,
        amount: 1.3460172,
        total: 1842.67,
        isPositive: false
    },
    {
        id: 8,
        price: 19852.63,
        amount: 2.362877,
        total: 0.050300,
        isPositive: false
    },
    {
        id: 8,
        price: 19852.63,
        amount: 2.362877,
        total: 0.050300,
        isPositive: false
    }
]

export { widgetexchange, coinmarket, liveTradingData, livetwo }