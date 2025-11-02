// imgaes
import adx from "assets/images/svg/crypto-icons/adx.svg"
import crw from 'assets/images/svg/crypto-icons/crw.svg'
import vibe from "assets/images/svg/crypto-icons/vibe.svg"
import fil from "assets/images/svg/crypto-icons/fil.svg"


// import btc from "assets/images/svg/crypto-icons/btc.svg"
import btc from "assets/images/svg/crypto-icons/btc.svg"
import eth from "assets/images/svg/crypto-icons/eth.svg"
import usdt from "assets/images/svg/crypto-icons/usdt.svg"
import sol from "assets/images/svg/crypto-icons/sol.svg"
import ltc from "assets/images/svg/crypto-icons/ltc.svg"
import trx from "assets/images/svg/crypto-icons/trx.svg"
import aave from "assets/images/svg/crypto-icons/aave.svg"
import dash from "assets/images/svg/crypto-icons/dash.svg"
import dcr from "assets/images/svg/crypto-icons/dcr.svg"
import zen from "assets/images/svg/crypto-icons/zen.svg"
import gas from "assets/images/svg/crypto-icons/gas.svg"


import avatar1 from "assets/images/users/avatar-1.jpg"

interface markettabledataType {
    id: number;
    name: string;
    symbol: string;
    price: number;
    percent1h: string;
    percent24h: string;
    percent7d: string;
    marketCap: string;
    volume24h: string;
    picture: string;
    color1h: string;
    color24h: string;
    color7d: string;
}


const marketData = [
    {
        icon: "bi-shop-window",
        title: "Change (24H)",
        percentage: "13.74%",
        sinceLastMonth: "14.57%",
        color: "success"
    },
    {
        icon: "bi-journals",
        title: "Maker Dominance",
        percentage: "-4.38%",
        sinceLastMonth: "2.19%",
        color: "danger"
    },
    {
        icon: "bi-recycle",
        title: "Top Loser (24H)",
        percentage: "-8.16%",
        sinceLastMonth: "1.33%",
        color: "success"
    },
    {
        icon: "bi-tags",
        title: "Top Gainer (24H)",
        percentage: "27.48%",
        sinceLastMonth: "7.19%",
        color: "success"
    },
];


const newlist = [
    {
        image: adx,
        title: "Healthy Olive Oil",
        status: "Active",
        stars: 4.5,
        currentAmount: "$14,584,985",
        totalAmount: "$15,000,000",
        completionPercentage: "87.5%",
        color: "success"
    },
    {
        image: crw,
        title: "Escrow Fomo Chronicles",
        status: "Upcoming",
        stars: 4.5,
        currentAmount: "$12,000,000",
        totalAmount: null,
        completionPercentage: null,
        color: "info"
    },
    {
        image: vibe,
        title: "GreatRiver Science",
        status: "Ended",
        stars: 4.5,
        currentAmount: "$5,154,584",
        totalAmount: "$10,000,000",
        completionPercentage: "50.2%",
        color: "danger"
    },
    {
        image: fil,
        title: "GreatRiver Science",
        status: "Active",
        stars: 3.5,
        currentAmount: "$2,154,584",
        totalAmount: "$10,000,000",
        completionPercentage: "29.32%",
        color: "success"
    },
];

const markettabledata: markettabledataType[] = [
    {
        id: 11,
        name: "Gas",
        symbol: "GAS",
        price: 2.82,
        percent1h: "0.05",
        percent24h: "0.17",
        percent7d: "3.17",
        marketCap: "28,546,843",
        volume24h: "10,548,431",
        picture: gas,
        color1h: "danger",
        color24h: "danger",
        color7d: "success"
    },
    {
        id: 10,
        name: "Horizen",
        symbol: "ZEN",
        price: 8.61,
        percent1h: "0.01",
        percent24h: "1.58",
        percent7d: "1.94",
        marketCap: "118,061,115",
        volume24h: "4,535,690",
        picture: zen,
        color1h: "danger",
        color24h: "danger",
        color7d: "success"
    },
    {
        id: 9,
        name: "Decred",
        symbol: "DCR",
        price: 16.52,
        percent1h: "0.84",
        percent24h: "1.65",
        percent7d: "5.25",
        marketCap: "247,283,803",
        volume24h: "980,916",
        picture: dcr,
        color1h: "success",
        color24h: "danger",
        color7d: "danger"
    },
    {
        id: 8,
        name: "Dash",
        symbol: "DASH",
        price: 42.03,
        percent1h: "0.18",
        percent24h: "4.76",
        percent7d: "6.73",
        marketCap: "474,405,043",
        volume24h: "50,392,655",
        picture: dash,
        color1h: "success",
        color24h: "danger",
        color7d: "danger"
    },
    {
        id: 7,
        name: "Aave",
        symbol: "AAVE",
        price: 64.09,
        percent1h: "0.04",
        percent24h: "2.22",
        percent7d: "2.25",
        marketCap: "922,658,515",
        volume24h: "29,377,273",
        picture: aave,
        color1h: "success",
        color24h: "danger",
        color7d: "success"
    },
    {
        id: 6,
        name: "TRON",
        symbol: "TRX",
        price: 0.07711,
        percent1h: "0.59",
        percent24h: "1.24",
        percent7d: "9.03",
        marketCap: "6,964,078,550",
        volume24h: "213,515,833",
        picture: trx,
        color1h: "danger",
        color24h: "danger",
        color7d: "success"
    },
    {
        id: 5,
        name: "Litecoin",
        symbol: "LTC",
        price: 86.72,
        percent1h: "0.25",
        percent24h: "5.57",
        percent7d: "6.27",
        marketCap: "6,329,627,132",
        volume24h: "589,392,797",
        picture: ltc,
        color1h: "success",
        color24h: "danger",
        color7d: "danger"
    },
    {
        id: 4,
        name: "Solana",
        symbol: "SOL",
        price: 19.52,
        percent1h: "0.15",
        percent24h: "1.43",
        percent7d: "5.51",
        marketCap: "7,733,266,613",
        volume24h: "239,223,676",
        picture: sol,
        color1h: "danger",
        color24h: "success",
        color7d: "danger"
    },
    {
        id: 3,
        name: "Tether",
        symbol: "USDT",
        price: 0.9999,
        percent1h: "0.01",
        percent24h: "0.02",
        percent7d: "0.02",
        marketCap: "83,020,592,698",
        volume24h: "20,074,570,094",
        picture: usdt,
        color1h: "success",
        color24h: "danger",
        color7d: "danger"
    },
    {
        id: 2,
        name: "Ethereum",
        symbol: "ETH",
        price: 1818.98,
        percent1h: "0.12",
        percent24h: "2.02",
        percent7d: "0.61",
        marketCap: "218,755,466,290",
        volume24h: "5,880,391,745",
        picture: eth,
        color1h: "success",
        color24h: "danger",
        color7d: "success"
    },
    {
        id: 1,
        name: "Bitcoin",
        symbol: "BTC",
        price: 26807.45,
        percent1h: "0.16",
        percent24h: "1.83",
        percent7d: "0.18",
        marketCap: "519,613,016,809",
        volume24h: "12,492,715,725",
        picture: btc,
        color1h: "success",
        color24h: "danger",
        color7d: "danger"
    },
];

const minichat = [
    {
        id: 1,
        text: "Good morning 😊",
        dir: "left",
        pic: avatar1,
        time: "09:07 am"
    },
    {
        id: 2,
        text: "Good morning, How are you? What about our next meeting?",
        dir: "right",
        time: "09:08 am"
    },
    {
        id: 3,
        text: "Yeah everything is fine. Our next meeting tomorrow at 10.00 AM",
        dir: "left",
        pic: avatar1,
        time: "09:10 am"
    },
    {
        id: 4,
        text: "Wow that's great",
        dir: "right",
        time: "09:12 am"
    }
];

const tabledata = [
    {
        id: 1,
        price: "95.3",
        amount: "0.25",
        total: "$4,782"
    },
    {
        price: "96.9",
        amount: "0.31",
        total: "$3,874"
    },
    {
        price: "97.2",
        amount: "0.49",
        total: "$9,367"
    },
    {
        price: "98.2",
        amount: "0.74",
        total: "$9,365"
    },
    {
        price: "99.6",
        amount: "0.80",
        total: "$1,989"
    },
    {
        price: "100.6",
        amount: "0.94",
        total: "$10,235"
    },
    {
        price: "101.9",
        amount: "0.33",
        total: "$11,775"
    },
    {
        price: "102.2",
        amount: "0.39",
        total: "$17,463"
    }
]

export { marketData, newlist, markettabledata, minichat, tabledata }