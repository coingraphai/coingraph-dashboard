import BreadCrumb from 'Common/BreadCrumb'
import React, { useEffect, useState } from 'react'
import { Button, Col, Container, Form, Modal, Nav, Row, Tab } from 'react-bootstrap'
import Allcrypto from './Allcrypto'
import Favourite from './Favourite'
import Spotmarket from './Spotmarket'
import Newlisting from './Newlisting'
import FutureMarket from './FutureMarket'
import { useFormik } from 'formik'
import * as Yup from "yup";
import { addNewCrypto as onAddNewCrypto, updateCrypto as onUpdateCrypto, getCrypto as onGetCrypto } from 'slices/thunk'
import { useDispatch, useSelector } from 'react-redux'
import { ToastContainer } from 'react-toastify'
import { handleSearchData } from 'Common/Tabledata/SorttingData'
import { createSelector } from 'reselect'

const MarketPlace = () => {
    document.title = "Marketplace | Judia Admin & Dashboard Template";

    const dispatch = useDispatch<any>();

    // edit modal
    const [agencieslist, setAgencieslist] = useState<any>(null);
    const [editagencies, setEditagencies] = useState<boolean>(false);
    const handeleEditModal = () => setAddCoin(!addCoin);

    // opne modal
    const [addCoin, setAddCoin] = useState<boolean>(false);
    const handeleModal = () => { setAddCoin(!addCoin); setEditagencies(false); setAgencieslist(null) };

    // percent
    const currentPrice = (Math.random() * 100);
    // percent1h
    const previousPrice1 = currentPrice - 0.05;
    const change = currentPrice - previousPrice1;
    const percent1: any = ((change / previousPrice1) * 100).toFixed(2);
    //color
    const color1h: any = percent1 < 0.5 ? "success" : "danger";

    // percent24h
    const previousPrice24 = currentPrice - 0.17;
    const change24 = currentPrice - previousPrice24;
    const percent24: any = ((change24 / previousPrice24) * 100).toFixed(2);
    // color
    const color24h: any = percent24 >= 0.5 ? "danger" : "success";

    // percent7d
    const previousPrice7d = currentPrice - 3.17;
    const change7d = currentPrice - previousPrice7d;
    const percent7d: any = ((change7d / previousPrice7d) * 100).toFixed(2);
    // color
    const color7d: any = percent7d > 0.5 ? "success" : "danger";

    // marketCap
    const percentCaps = (((Math.random() * 100)) * 1000000).toFixed(0);

    // volume24h
    const previousPrice24h = (Math.random() * 100) - 0.17;
    const volume24h = (previousPrice24h * 1000000).toFixed(0);

    // validation 
    const validation: any = useFormik({
        enableReinitialize: true,

        initialValues: {
            id: (agencieslist && agencieslist.id) || "",
            name: (agencieslist && agencieslist.name) || "",
            price: (agencieslist && agencieslist.price) || "",
            symbol: (agencieslist && agencieslist.symbol) || ""
        },
        validationSchema: Yup.object({
            name: Yup.string().required("Please Enter a Name"),
            price: Yup.number().required("Please Enter a price no"),
            symbol: Yup.string().required("Please Select a Symbol")
        }),
        onSubmit: (values: any) => {
            if (agencieslist) {
                const updateMarketPlace = {
                    id: values.id,
                    name: values.name,
                    price: values.price,
                    symbol: values.symbol,
                    percent1h: percent1,
                    percent24h: percent24,
                    percent7d: percent7d,
                    marketCap: percentCaps,
                    volume24h: volume24h,
                    color1h: color1h,
                    color24h: color24h,
                    color7d: color7d
                };
                dispatch(onUpdateCrypto(updateMarketPlace))
                validation.resetForm();
            } else {
                const newMarketPlace = {
                    id: (Math.floor(Math.random() * (30 - 20)) + 20).toString(),
                    name: values['name'],
                    price: values['price'],
                    symbol: values['symbol'],
                    percent1h: percent1,
                    percent24h: percent24,
                    percent7d: percent7d,
                    marketCap: percentCaps,
                    volume24h: volume24h,
                    color1h: color1h,
                    color24h: color24h,
                    color7d: color7d
                };
                dispatch(onAddNewCrypto(newMarketPlace))
                validation.resetForm();
            }

            if (values === null) {
                setAddCoin(true)
            } else {
                setAddCoin(false)
            }
        },
    });

    // search 
    const selectCryptoList = createSelector(
        (state: any) => state.Crypto,
        (crypto) => ({
            cryptoList: crypto.cryptoList,
            loading: crypto.loading
        })
    );

    const { cryptoList, loading } = useSelector(selectCryptoList);
    const [crypto, setCrypto] = useState<any>([]);

    // get data
    useEffect(() => {
        dispatch(onGetCrypto())
    }, [dispatch]);

    useEffect(() => {
        setCrypto(cryptoList)
    }, [cryptoList])

    const handleSearch = (ele: any) => {
        let item = ele.target.value;
        if (item) {
            handleSearchData({ data: cryptoList, item: item, setState: setCrypto })
        } else {
            setCrypto(cryptoList)
        }
    }

    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb title='Marketplace' pageTitle='Crypto' iscustombreadcrumb={true} isMarketplace={true} isAppOne={true} handeleModal={handeleModal} />

                {/* Nav Tab */}
                <Row>
                    <Col lg={12}>
                        <Tab.Container defaultActiveKey="allCryptoList" >
                            <Nav variant="pills" as="ul" className="nav nav-pills crypto-marketplace-nav mb-3" id="pills-tab" >
                                <Nav.Item role="presentation" as="li">
                                    <Nav.Link as="button" eventKey="allCryptoList" tabIndex={1} href="#" style={{ cursor: "pointer" }} > All Cryptos </Nav.Link>
                                </Nav.Item>
                                <Nav.Item role="presentation" as="li">
                                    <Nav.Link as="button" eventKey="favorites" tabIndex={1} href="#" style={{ cursor: "pointer" }} > Favorites </Nav.Link>
                                </Nav.Item>
                                <Nav.Item role="presentation" as="li">
                                    <Nav.Link as="button" eventKey="spotMarkets" tabIndex={1} href="#" style={{ cursor: "pointer" }} > Spot Markets </Nav.Link>
                                </Nav.Item>
                                <Nav.Item role="presentation" as="li">
                                    <Nav.Link as="button" eventKey="futuresMarkets" tabIndex={1} href="#" style={{ cursor: "pointer" }} > Futures Markets </Nav.Link>
                                </Nav.Item>
                                <Nav.Item role="presentation" as="li">
                                    <Nav.Link as="button" eventKey="newListing" tabIndex={1} href="#" style={{ cursor: "pointer" }} > New Listing </Nav.Link>
                                </Nav.Item>
                            </Nav>


                            {/* Tab Content */}
                            <Tab.Content className="tab-content" id="pills-tabContent">

                                {/* All Crypto */}

                                <Allcrypto loading={loading} crypto={crypto} handleSearch={handleSearch} setEditagencies={setEditagencies} setAgencieslist={setAgencieslist} handeleEditModal={handeleEditModal} agencieslist={agencieslist} />

                                {/* Favourites */}

                                <Favourite loading={loading} crypto={crypto} handleSearch={handleSearch} handeleEditModal={handeleEditModal} setAgencieslist={setAgencieslist} setEditagencies={setEditagencies} />

                                {/* Spot Markets */}

                                <Spotmarket loading={loading} crypto={crypto} handleSearch={handleSearch} handeleEditModal={handeleEditModal} setAgencieslist={setAgencieslist} setEditagencies={setEditagencies} />

                                {/* Future Markets */}

                                <FutureMarket loading={loading} crypto={crypto} handleSearch={handleSearch} handeleEditModal={handeleEditModal} setAgencieslist={setAgencieslist} setEditagencies={setEditagencies} />

                                {/* New Listing */}

                                <Newlisting />

                            </Tab.Content>

                        </Tab.Container>
                    </Col>
                </Row>
                <ToastContainer />
            </Container>
            {/* add coin modal */}
            <Modal show={addCoin} onHide={handeleModal} className='zoomIn' contentClassName="border-0" centered>
                <Modal.Header className='p-3 bg-success-subtle' closeButton>
                    <Modal.Title>{editagencies === true ? "Edit Coin" : "Create Coin"}</Modal.Title>
                </Modal.Header>

                <Form id="add coin" autoComplete="off"
                    onSubmit={(e: any) => {
                        e.preventDefault();
                        validation.handleSubmit();
                        return false;
                    }}>
                    <Modal.Body>
                        <div className="mb-3">
                            <Form.Label htmlFor="Name-input">Coin Name</Form.Label>
                            <Form.Control
                                type="text"
                                id="Name-input"
                                placeholder="Enter Coin Name"
                                name="name"
                                value={validation.values.name || ''}
                                onChange={validation.handleChange}
                                isInvalid={!!validation.errors.name}
                            />
                            {validation.errors.name && validation.touched.name ? (
                                <Form.Control.Feedback type="invalid">{validation.errors.name}</Form.Control.Feedback>
                            ) : null}
                        </div>
                        <div className="mb-3">
                            <Form.Label htmlFor="symbol-input">Coin Tag</Form.Label>
                            <select
                                className={`form-control ${validation.errors.symbol && validation.touched.symbol ? 'is-invalid' : ''}`}
                                id="symbol-input"
                                name="symbol"
                                value={validation.values.symbol}
                                onChange={validation.handleChange}
                            >
                                <option value="Select Symbol" disabled>select Symbols</option>
                                <option value="BTC">BTC</option>
                                <option value="LTC">LTC</option>
                                <option value="SOL">SOL</option>
                                <option value="USDT">USDT</option>
                                <option value="ETH">ETH</option>
                                <option value="TRX">TRX</option>
                            </select>
                            {validation.errors.symbol && validation.touched.symbol ? (
                                <Form.Control.Feedback type="invalid">{validation.errors.symbol}</Form.Control.Feedback>
                            ) : null}
                        </div>
                        <div className="mb-3">
                            <Form.Label htmlFor="price-input">Coin Price</Form.Label>
                            <Form.Control
                                type="text"
                                id="price-input"
                                placeholder="Enter Coin price"
                                name="price"
                                value={validation.values.price || ''}
                                onChange={validation.handleChange}
                                isInvalid={!!validation.errors.price}
                            />
                            {validation.errors.price && validation.touched.price ? (
                                <Form.Control.Feedback type="invalid">{validation.errors.price}</Form.Control.Feedback>
                            ) : null}
                        </div>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="ghost-success" onClick={handeleModal}>
                            <i className='ri-close-line align-bottom'></i> Close
                        </Button>
                        <Button type='submit' variant="primary">
                            {editagencies === true ? "Update Changes" : "Create"}
                        </Button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </React.Fragment >
    )
}

export default MarketPlace