import btc from 'assets/images/svg/crypto-icons/btc.svg'
import usdt from 'assets/images/svg/crypto-icons/usdt.svg'
import dcr from 'assets/images/svg/crypto-icons/dcr.svg'
import eth from 'assets/images/svg/crypto-icons/eth.svg'
import aave from 'assets/images/svg/crypto-icons/aave.svg'
import ltc from 'assets/images/svg/crypto-icons/ltc.svg'
import bnb from 'assets/images/svg/crypto-icons/bnb.svg'
import dash from 'assets/images/svg/crypto-icons/ltc.svg'


const WidgetData = [
    {
        id: 1,
        name: "Bitcoin",
        tag: "BTC/USD",
        persent: 0.18,
        color: "danger",
        icon: "arrow-down",
        end: 26807.45,
    },
    {
        id: 2,
        name: "Ethereum",
        tag: "ETH/USD",
        persent: 0.61,
        color: "success",
        icon: "arrow-up",
        end: 1819.98,
    },
    {
        id: 3,
        name: "Solana",
        tag: "SOL/USD",
        persent: 9.03,
        color: "success",
        icon: "arrow-up",
        end: 19.52,
    },
    {
        id: 4,
        name: "Litecoin",
        tag: "LTC/USD",
        persent: 5.51,
        color: "danger",
        icon: "arrow-down",
        end: 86.72,
    },
]

const Transaction1Data = [
    {
        id: 1,
        name: "Bitcoin (BTC)",
        tag: "Buy",
        color: "danger",
        price: 154.31,
        date: "21 June, 2023",
        img: btc,
    },
    {
        id: 2,
        name: "Tether (USDT)",
        tag: "Sell",
        color: "success",
        price: 2.5487,
        date: "19 June, 2023",
        img: usdt,
    },
    {
        id: 3,
        name: "Decred (DCR)",
        tag: "Buy",
        color: "danger",
        price: 136.97,
        date: "14 June, 2023",
        img: dcr,
    },
    {
        id: 4,
        name: "Ethereum (ETH)",
        tag: "Sell",
        color: "success",
        price: 324.15,
        date: "01 June, 2023",
        img: eth,
    },
    {
        id: 5,
        name: "Aave (AAVE)",
        tag: "Buy",
        color: "danger",
        price: 87.64,
        date: "27 May, 2023",
        img: aave,
    },
    {
        id: 6,
        name: "Litecoin (LTC)",
        tag: "Buy",
        color: "danger",
        price: 874.31,
        date: "17 May, 2023",
        img: ltc,
    },
]

const ActiveData = [
    {
        id: 1,
        title: "ETC",
        name: "Ethereum Classic",
        price: 16.90,
        number: 0.45,
        persent: -2.65,
        color: "success",
        activeli : "list-group-item-light",
    },
    {
        id: 2,
        title: "NEO",
        name: "NEO Cryptocurrency",
        price: 8.91,
        number: -0.59,
        persent: -6.32,
        color: "danger"
    },
    {
        id: 3,
        title: "MKR",
        name: "Maker Cryptocurrency",
        price: 621.00,
        number: -16,
        persent: -2.51,
        color: "danger"
    },
    {
        id: 4,
        title: "ZEC",
        name: "Zcash Cryptocurrency",
        price: 28.70,
        number: 1.2,
        persent: 4.01,
        color: "success"
    },
    {
        id: 5,
        title: "QNT",
        name: "Qaunt Cryptocurrency",
        price: 110.80,
        number: -5.7,
        persent: -4.90,
        color: "danger"
    }
]


const GainersData = [
    {
        id: 1,
        title: "BNB",
        name: "BNB Cryptocurrency",
        price: 260.70,
        number: -2.3,
        persent: -6.56,
        color: "danger",
        active: 'list-group-item-light'
    },
    {
        id: 2,
        title: "XMR",
        name: "Monero Cryptocurrency",
        price: 144.60,
        number: 0.47,
        persent: 1.57,
        color: "success"
    },
    {
        id: 3,
        title: "QNT",
        name: "Qaunt Cryptocurrency",
        price: 110.80,
        number: -5.7,
        persent: -4.90,
        color: "danger"
    },
    {
        id: 4,
        title: "EGLD",
        name: "MultiversX Cryptocurrency",
        price: 34.87,
        number: -1.51,
        persent: -4.15,
        color: "danger"
    },
    {
        id: 5,
        title: "NEO",
        name: "NEO Cryptocurrency",
        price: 8.91,
        number: -0.59,
        persent: -6.32,
        color: "danger"
    },
];

const CurrencyData = [
    {
        id:1,
        name: "Bitcoin",
        img: btc,
        price: "$48,568.025",
        change: 5.26,
        color: "success",
        coin: 1.25634801,
        action: "Trade"
    },
    {
        id:2,
        name: "Litecoin",
        img: ltc,
        price: "$87,142.027",
        change: 3.07,
        color: "danger",
        coin: 2.85472161,
        action: "Trade"
    },
    {
        id:3,
        name: "Ethereum",
        img: eth,
        price: "$33,847.961",
        change: 7.13,
        color: "success",
        coin: 1.45612347,
        action: "Trade"
    },
    {
        id:4,
        name: "Binance",
        img: bnb,
        price: "$73,654.421",
        change: 0.97,
        color: "success",
        coin: 0.35734601,
        action: "Trade"
    },
    {
        id:5,
        name: "Tether",
        img: usdt,
        price: "$66,742.077",
        change: 1.08,
        color: "danger",
        coin: 3.62912570,
        action: "Trade"
    },
    {
        id:6,
        name: "Dash",
        img: dash,
        price: "$34,736.209",
        change: 4.52,
        color: "success",
        coin: 1.85412740,
        action: "Trade"
    },
]

export {WidgetData, Transaction1Data, ActiveData, GainersData, CurrencyData}
