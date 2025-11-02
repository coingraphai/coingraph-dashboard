import img6 from 'assets/images/products/img-6.png';
import img1 from 'assets/images/products/img-1.png';
import img3 from 'assets/images/products/img-3.png';
import img7 from 'assets/images/products/img-7.png';
import img8 from 'assets/images/products/img-8.png';
import img10 from 'assets/images/products/img-10.png';
import img4 from 'assets/images/products/img-4.png';
import img2 from 'assets/images/products/img-2.png';
import img5 from 'assets/images/products/img-5.png';

import logo7 from 'assets/images/companies/img-7.png'
import logo1 from 'assets/images/companies/img-1.png'
import logo2 from 'assets/images/companies/img-2.png'
import logo3 from 'assets/images/companies/img-3.png'
import logo4 from 'assets/images/companies/img-4.png'
import logo5 from 'assets/images/companies/img-5.png'



const BestProduct = [
    {
        id: 1,
        name: "The short sleeved",
        img: img6,
        price: '$154.00',
        star: 487,
        cart: 936,
    },
    {
        id: 2,
        name: "Aster t-shirt 2XL / Royal Blue",
        img: img1,
        price: '$15.99',
        star: 487,
        cart: 936,
    },
    {
        id: 3,
        name: "Unique Men's Wrist Watch",
        img: img3,
        price: '$84.99',
        star: 452,
        cart: 1420,
    },
    {
        id: 4,
        name: "Twiala Floral Dress",
        img: img7,
        price: '$149.99',
        star: 562,
        cart: 1348,
    },
    {
        id: 5,
        name: "Tokyo Fancy Bomber Jacket",
        img: img8,
        price: '$245.00',
        star: 644,
        cart: 1540,
    },
    {
        id: 6,
        name: "Aster Dress 2XL / Royal Blue",
        img: img10,
        price: '$74.63',
        star: 841,
        cart: 985,
    },
    {
        id: 7,
        name: "Unique bluetooth headphone",
        img: img4,
        price: '$245.74',
        star: 763,
        cart: 763,
    },

]


const StockProductdata = [
    {
        id: 1,
        img: img1,
        label: "Branded T-Shirts",
        date: "24 Apr 2023",
        price: "29.00",
        orders: 62,
        stock: 510,
        amount: "1,798",
    },
    {
        id: 2,
        img: img2,
        label: "Bentwood Chair",
        date: "19 Mar 2023",
        price: "85.20",
        orders: 35,
        amount: "2982",
    },
    {
        id: 3,
        img: img3,
        label: "Borosil Paper Cup",
        date: "01 Mar 2023",
        price: "14.00",
        orders: 80,
        stock: 749,
        amount: "1120",
    },
    {
        id: 4,
        img: img4,
        label: "One Seater Sofa",
        date: "11 Feb 2023",
        price: "127.50",
        orders: 56,
        amount: "7140",
    },
    {
        id: 5,
        img: img5,
        label: "Stillbird Helmet",
        date: "17 Jan 2023",
        price: "54",
        orders: 74,
        stock: 805,
        amount: 3996,
    },
];

const Orderdata = [
    {
        id: 1,
        date: "15 Feb, 2023",
        orderid: "#TBS250011",
        shop: logo7,
        customer: "Alex Smith",
        product: "Clothes",
        amount: "$109.00",
        status: "New",
        color: "secondary",
        rating: "-",
    },
    {
        id: 2,
        date: "14 Feb, 2023",
        orderid: "#TBS250010",
        shop: logo1,
        customer: "Jansh Brown",
        product: "Kitchen Storage",
        amount: "$149.00",
        status: "Pending",
        color: "warning",
        rating: "4.5",
    },
    {
        id: 3,
        date: "30 Jan, 2023",
        orderid: "#TBS250009",
        shop: logo2,
        customer: "Ayaan Bowen",
        product: "Bike Accessories",
        amount: "$215.00",
        status: "Out of Delivered",
        color: "danger",
        rating: "4.9",
    },
    {
        id: 4,
        date: "25 Jan, 2023",
        orderid: "#TBS250008",
        shop: logo3,
        customer: "Prezy Mark",
        product: "Furniture",
        amount: "$199.00",
        status: "Shipping",
        color: "primary",
        rating: "4.3",
    },
    {
        id: 5,
        date: "19 Jan, 2023",
        orderid: "#TBS250007",
        shop: logo4,
        customer: "Vihan Hudda",
        product: "Bags and Wallets",
        amount: "$330.00",
        status: "Delivered",
        color: "success",
        rating: "4.7",
    },
    {
        id: 6,
        date: "16 Jan, 2023",
        orderid: "#TBS250006",
        shop: logo5,
        customer: "Vihan Hudda",
        product: "Bags and Wallets",
        amount: "$745.11",
        status: "Pending",
        color: "warning",
        rating: "4.6",
    },
]
export { BestProduct, StockProductdata, Orderdata }