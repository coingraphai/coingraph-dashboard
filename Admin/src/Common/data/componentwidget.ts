import chrome from "assets/images/brands/chrome.png";
import fire from "assets/images/brands/firefox.png";
import safari from "assets/images/brands/safari.png";
import opera from "assets/images/brands/opera.png";
import micro from "assets/images/brands/microsoft.png";
import micro2 from "assets/images/brands/microsoft2.png";
import cloud from "assets/images/brands/cloud-computing.png"


import avatar2 from "assets/images/users/avatar-2.jpg"
import avatar3 from "assets/images/users/avatar-3.jpg"
import avatar4 from "assets/images/users/avatar-4.jpg"
import avatar5 from "assets/images/users/avatar-5.jpg"
import avatar6 from "assets/images/users/avatar-6.jpg"


import product1 from "assets/images/products/img-1.png"
import product3 from "assets/images/products/img-3.png"
import product4 from "assets/images/products/img-4.png"
import product6 from "assets/images/products/img-6.png"
import product7 from "assets/images/products/img-7.png"
import product8 from "assets/images/products/img-8.png"
import product10 from "assets/images/products/img-10.png"



const tilebox2 = [
  {
    name: 'Bitcoin',
    symbol: 'BTC/USD',
    percent: 0.18,
    price: 26807.45,
    icon: "down",
    color: "danger"
  },
  {
    name: 'Ethereum',
    symbol: 'ETH/USD',
    percent: 0.61,
    price: 1819.98,
    icon: "up",
    color: "success"
  },
  {
    name: 'Solana',
    symbol: 'SOL/USD',
    percent: 9.03,
    price: 19.52,
    icon: "up",
    color: "success"
  },
  {
    name: 'Litecoin',
    symbol: 'LTC/USD',
    percent: 5.51,
    price: 86.72,
    icon: "down",
    color: "danger"
  },
];

const tilebox3 = [
  {
    icon: "bi bi-activity",
    title: "Total Sessions",
    value: 154.79,
    unit: "k",
    change: "06.41% Last Month",
    color: "success",
    counterTarget: "154.79",
    iconcolor: "success",
    arrow: "up"
  },
  {
    icon: "bi bi-magnet",
    title: "Avg. Visit Duration",
    value: 1.57,
    unit: "sec",
    change: "17.52% Last Month",
    color: "success",
    counterTarget: "01.57",
    iconcolor: "primary",
    arrow: "up"
  },
  {
    icon: "bi bi-optical-audio",
    title: "Impressions",
    value: 1784,
    change: "07.26% Last Week",
    color: "danger",
    counterTarget: "1784",
    iconcolor: "info",
    arrow: "down"
  },
  {
    icon: "bi bi-eye",
    title: "Total Views",
    value: 136.19,
    unit: "k",
    change: "09.33% Last Month",
    color: "success",
    counterTarget: "136.19",
    iconcolor: "warning",
    arrow: "up"
  },
];

const otherwidgetbrowser = [
  {
    name: "Google Chrome",
    click: 640,
    pageview: "86.01%",
    pic: chrome
  },
  {
    name: "Firefox",
    click: 274,
    pageview: "59.22%",
    pic: fire
  },
  {
    name: "Safari",
    click: 591,
    pageview: "71.36%",
    pic: safari
  },
  {
    name: "Opera",
    click: 456,
    pageview: "63.82%",
    pic: opera
  },
  {
    name: "Microsoft Edge",
    click: 312,
    pageview: "57.48%",
    pic: micro
  },
  {
    name: "Internet Explorer",
    click: 164,
    pageview: "77.21%",
    pic: micro2
  },
  {
    name: "cloud-computing",
    click: 36,
    pageview: "18.90%",
    pic: cloud
  }
];

const customerfeedback = [
  {
    avatar: avatar2,
    time: "04:47 PM",
    name: "Josefa Weissnat",
    padding: "pt-0",
    description: "Themebrand used Anydesk to fix the bug in Flask and Django version. I highly recommend this product!"
  },
  {
    avatar: avatar3,
    time: "11:24 AM",
    name: "Ophelia Steuber",
    padding: "pt-3",
    description: "Thank you for this awesome admin panel. I'm very happy with it, it's a pleasure to work with it!"
  },
  {
    avatar: avatar4,
    time: "03:19 PM",
    name: "Dianna Bogan",
    padding: "pt-3",
    description: "High theme quality. Very good support, they spent almost an hour remotely to fix a problem. I hope this theme will have long-term support."
  },
  {
    avatar: avatar5,
    time: "06:39 AM",
    name: "Jerry Emard",
    padding: "pt-3",
    description: "There is a lot packed into this template. The savings in time and energy are so worth it."
  },
  {
    avatar: avatar6,
    time: "09:18 AM",
    name: "Axel Kozey",
    padding: "pt-3",
    description: "Works like a component library, a crazy amount of design elements already built and given."
  }
];

const selling = [
  {
    picture: product6,
    name: "The short sleeved",
    star: 487,
    cart: 936,
    amount: "$154.00"
  },
  {
    picture: product1,
    name: "Aster t-shirt 2XL / Royal Blue",
    star: 487,
    cart: 936,
    amount: "$15.99"
  },
  {
    picture: product3,
    name: "Unique Men's Wrist Watch",
    star: 452,
    cart: 1420,
    amount: "$84.99"
  },
  {
    picture: product7,
    name: "Twiala Floral Dress",
    star: 562,
    cart: 1348,
    amount: "$149.99"
  },
  {
    picture: product8,
    name: "Tokyo Fancy Bomber Jacket",
    star: 644,
    cart: 1540,
    amount: "$245.00"
  },
  {
    picture: product10,
    name: "Aster Dress 2XL / Royal Blue",
    star: 841,
    cart: 985,
    amount: "$74.63"
  },
  {
    picture: product4,
    name: "Unique bluetooth headphone",
    star: 763,
    cart: 763,
    amount: "$245.74"
  }
]

export { tilebox2, tilebox3, otherwidgetbrowser, customerfeedback, selling }