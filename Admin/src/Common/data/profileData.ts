import ltc from '../../assets/images/svg/crypto-icons/ltc.svg'
import btc from '../../assets/images/svg/crypto-icons/btc.svg'
import eth from '../../assets/images/svg/crypto-icons/eth.svg'
import ast from '../../assets/images/svg/crypto-icons/ast.svg'

import logo1 from '../../assets/images/brands/gitlab.png'
import logo2 from '../../assets/images/brands/twitch.png'
import logo3 from '../../assets/images/brands/dropbox.png'
import logo4 from '../../assets/images/brands/shopify.png'
import logo5 from '../../assets/images/brands/slack.png'
import logo6 from '../../assets/images/brands/safari.png'

const TransactionData = [
    {
        id:1,
        date: "27 Feb, 2023",
        transaction: 250011,
        icon: btc,
        coin : 'BTC',
        type: "Exchange Currency",
        amount: "1.59 BTC",
        status: "Successfully",
        color: 'success',
    },
    {
        id:2,
        date: "16 Feb, 2023",
        transaction: 250010,
        icon: eth,
        coin : 'ETH',
        type: "Buy",
        amount: "352 USD",
        status: "Pending",
        color: 'warning',
    },
    {
        id:3,
        date: "30 Jan, 2023",
        transaction: 250009,
        icon: ltc,
        coin : 'LTC',
        type: "Buy",
        amount: "3.21 BTC",
        status: "Successfully",
        color: 'success',
    },
    {
        id:4,
        date: "25 Jan, 2023",
        transaction: 250008,
        icon: btc,
        coin : 'BTC',
        type: "Sell",
        amount: "4.59 BTC",
        status: "Cancelled",
        color: 'danger',
    },
    {
        id:5,
        date: "28 May, 2023",
        transaction: 250007,
        icon: ast,
        coin : 'AST',
        type: "Exchange Currency",
        amount: "178.39 USD",
        status: "Successfully",
        color: 'success',
    },
    {
        id:6,
        date: "11 April, 2023",
        transaction: 250006,
        icon: eth,
        coin : 'ETH',
        type: "Buy",
        amount: "36.19 ETH",
        status: "Pending",
        color: 'warning',
    },
];

const IntegrationData = [
    {
        id:1,
        color:"danger",
        img: logo1,
        title: "Gitlab",
        pera: "GitLab is an open source code repository and collaborative software development platform for large DevOps and DevSecOps projects.",
    },
    {
        id:2,
        color:"primary",
        img: logo2,
        title: "Twitch",
        pera: "Twitch is an American video live streaming service that focuses on video game live streaming, including broadcasts of esports competitions, in addition to offering.",
    },
    {
        id:3,
        color:"info",
        img: logo3,
        title: "Dropbox",
        pera: "Dropbox is a file hosting service operated by the American company Dropbox, Inc., headquartered in San Francisco, California, U.S. that offers cloud synchronization",
    },
    {
        id:4,
        color:"success",
        img: logo4,
        title: "Shopify",
        pera: "Shopify Inc. is a Canadian multinational e-commerce company headquartered in Ottawa, Ontario. Shopify is the name of its proprietary e-commerce platform.",
    },
    {
        id:5,
        color:"danger",
        img: logo5,
        title: "Slack",
        pera: "Slack is an instant messaging program designed by Slack Technologies and owned by Salesforce. Although Slack was professional and organizational.",
    },
    {
        id:6,
        color:"secondary",
        img: logo6,
        title: "Safari",
        pera: "Safari is a web browser developed by Apple. It is built into Apple's operating systems, including macOS, iOS, and iPadOS, and uses Apple's open-source browser engine.",
    }
];

const ChangePassData = [
    {
        id: 1,
        icon: "phone",
        mobile: "iPhone 12 Pro",
        ip: "192.44.234.160",
        date: "18 Dec, 2023",
        address: "Los Angeles, United States",
    },
    {
        id: 2,
        icon: "tablet",
        mobile: "Apple iPad Pro",
        ip: "192.44.234.162",
        date: "03 Jan, 2023",
        address: "Phoenix, United States",
    },
    {
        id: 3,
        icon: "phone",
        mobile: "Galaxy S21 Ultra 5G",
        ip: "192.45.234.54",
        date: "25 Feb, 2023",
        address: "Washington, United States",
    },
    {
        id: 4,
        icon: "laptop",
        mobile: "Dell Inspiron 14",
        ip: "192.40.234.32",
        date: "16 Oct, 2022",
        address: "Phoenix, United States",
    },
    {
        id: 5,
        icon: "phone",
        mobile: "iPhone 12 Pro",
        ip: "192.44.326.42",
        date: "22 May, 2022",
        address: "Conneticut, United States",
    },
    {
        id: 6,
        icon: "tablet",
        mobile: "Apple iPad Pro",
        ip: "190.44.182.33",
        date: "19 Nov, 2023",
        address: "Los Angeles, United States",
    },
    {
        id: 7,
        icon: "phone",
        mobile: "Galaxy S21 Ultra 5G",
        ip: "194.44.235.87",
        date: "30 Aug, 2022",
        address: "Conneticut, United States",
    },
]

export {TransactionData, IntegrationData, ChangePassData}