import React from 'react'
import { Card, Col, Dropdown, Image } from 'react-bootstrap'

import us from 'assets/images/flags/us.svg'
import de from 'assets/images/flags/de.svg'
import fr from 'assets/images/flags/fr.svg'
import ru from 'assets/images/flags/ru.svg'
import br from 'assets/images/flags/br.svg'
import se from 'assets/images/flags/se.svg'
import CountUp from 'react-countup'
import CustomDropdownToggle from 'Common/CustomDropdownToggle';


const TopCountry = () => {
    return (
        <React.Fragment>
            <Col xl={4} lg={6}>
                <Card className="card-height-100">
                    <Card.Header className="d-flex">
                        <h5 className="card-title mb-0 flex-grow-1">Top Country</h5>
                        <div className="flex-shrink-0">
                            <Dropdown className="card-header-dropdown">
                                <Dropdown.Toggle as={CustomDropdownToggle} className="text-reset dropdown-btn">
                                    <span className="text-muted fs-lg">
                                        <i className="bi bi-three-dots-vertical"></i>
                                    </span>
                                </Dropdown.Toggle>

                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#">This Years</Dropdown.Item>
                                    <Dropdown.Item href="#">Last Years</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                    </Card.Header>
                    <Card.Body>
                        <div className="p-3 text-center bg-light bg-opacity-50 mb-4 rounded">
                            <h4 className="mb-0">$<CountUp className="counter-value" start={0} end={314.57} decimals={2}></CountUp>M <span className="text-muted fw-normal fs-sm"><span className="text-success fw-medium"><i className="bi bi-arrow-up"></i> +23.57%</span> Last Month</span></h4>
                        </div>
                        <ul className="list-unstyled vstack gap-2 mb-0">
                            <li className="d-flex align-items-center gap-2">
                                <Image src={us} alt="" height="16" className="rounded-circle object-fit-cover" />
                                <h6 className="flex-grow-1 mb-0">United States</h6>
                                <p className="text-muted mb-0">39.41%</p>
                            </li>
                            <li className="d-flex align-items-center gap-2">
                                <Image src={de} alt="" height="16" className="rounded-circle object-fit-cover" />
                                <h6 className="flex-grow-1 mb-0">Germany</h6>
                                <p className="text-muted mb-0">16.84%</p>
                            </li>
                            <li className="d-flex align-items-center gap-2">
                                <Image src={fr} alt="" height="16" className="rounded-circle object-fit-cover" />
                                <h6 className="flex-grow-1 mb-0">France</h6>
                                <p className="text-muted mb-0">12.54%</p>
                            </li>
                            <li className="d-flex align-items-center gap-2">
                                <Image src={ru} alt="" height="16" className="rounded-circle object-fit-cover" />
                                <h6 className="flex-grow-1 mb-0">Russia</h6>
                                <p className="text-muted mb-0">11.13%</p>
                            </li>
                            <li className="d-flex align-items-center gap-2">
                                <Image src={br} alt="" height="16" className="rounded-circle object-fit-cover" />
                                <h6 className="flex-grow-1 mb-0">Brazil</h6>
                                <p className="text-muted mb-0">9.17%</p>
                            </li>
                            <li className="d-flex align-items-center gap-2">
                                <Image src={se} alt="" height="16" className="rounded-circle object-fit-cover" />
                                <h6 className="flex-grow-1 mb-0">Sweden</h6>
                                <p className="text-muted mb-0">1.25%</p>
                            </li>
                        </ul>
                    </Card.Body>
                </Card>
            </Col>
        </React.Fragment>
    )
}

export default TopCountry