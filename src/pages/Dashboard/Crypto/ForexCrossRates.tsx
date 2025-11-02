import React from 'react'
import { Card, Col, Image, Table } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import eu from 'assets/images/flags/eu.svg'
import us from 'assets/images/flags/us.svg'
import jp from 'assets/images/flags/jp.svg'
import gb from 'assets/images/flags/gb.svg'
import ch from 'assets/images/flags/ch.svg'
import au from 'assets/images/flags/au.svg'
import ca from 'assets/images/flags/ca.svg'
import nz from 'assets/images/flags/nz.svg'

const ForexCrossRates = () => {
    return (
        <React.Fragment>
            <Col xl={8}>
                <Card className="card-height-100">
                    <Card.Header className="align-items-center d-flex">
                        <h6 className="card-title mb-0 flex-grow-1">Forex Cross Rates</h6>
                        <div className="flex-shrink-0">
                            <Link to="#!" className="btn btn-sm btn-subtle-primary icon-link">View More <i className="bi bi-arrow-right"></i></Link>
                        </div>
                    </Card.Header>
                    <Card.Body className='mb-0'>
                        <div className="table-responsive table-card mb-0">
                            <Table className="table-bordered align-middle mb-0 text-center">
                                <thead>
                                    <tr>
                                        <th scope="col"></th>
                                        <th scope="col"><Image src={eu} height="16" alt="" className="rounded-circle me-1" /> EUR</th>
                                        <th scope="col"><Image src={us} height="16" alt="" className="rounded-circle me-1" /> USD</th>
                                        <th scope="col"><Image src={jp} height="16" alt="" className="rounded-circle me-1" /> JPY</th>
                                        <th scope="col"><Image src={gb} height="16" alt="" className="rounded-circle me-1" /> GBP</th>
                                        <th scope="col"><Image src={ch} height="16" alt="" className="rounded-circle me-1" /> CHF</th>
                                        <th scope="col"><Image src={au} height="16" alt="" className="rounded-circle me-1" /> AUD</th>
                                        <th scope="col"><Image src={ca} height="16" alt="" className="rounded-circle me-1" /> CAD</th>
                                        <th scope="col"><Image src={nz} height="16" alt="" className="rounded-circle me-1" /> NZD</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <th scope="col" className="text-start"><Link to="apps-crypto-coin-overview.html" className="text-reset"><Image src={eu} height="16" alt="" className="rounded-circle me-1" /> EUR</Link></th>
                                        <td></td>
                                        <td className="bg-success-subtle">1.07085</td>
                                        <td className="bg-danger-subtle">149.807</td>
                                        <td>0.86052</td>
                                        <td>0.974080</td>
                                        <td>1.60809</td>
                                        <td>1.43090</td>
                                        <td>1.771710</td>
                                    </tr>
                                    <tr>
                                        <th scope="col" className="text-start"><Link to="apps-crypto-coin-overview.html" className="text-reset"><Image src={us} height="16" alt="" className="rounded-circle me-1" /> USD</Link></th>
                                        <td className="bg-danger-subtle">1.07085</td>
                                        <td></td>
                                        <td>149.807</td>
                                        <td>0.86052</td>
                                        <td className="bg-success-subtle">0.974080</td>
                                        <td>1.60809</td>
                                        <td className="bg-danger-subtle">1.43090</td>
                                        <td>1.771710</td>
                                    </tr>
                                    <tr>
                                        <th scope="col" className="text-start"><Link to="apps-crypto-coin-overview.html" className="text-reset"><Image src={jp} height="16" alt="" className="rounded-circle me-1" /> JPY</Link></th>
                                        <td>1.07085</td>
                                        <td>149.807</td>
                                        <td></td>
                                        <td className="bg-danger-subtle">0.86052</td>
                                        <td>0.974080</td>
                                        <td className="bg-success-subtle">1.60809</td>
                                        <td>1.43090</td>
                                        <td>1.771710</td>
                                    </tr>
                                    <tr>
                                        <th scope="col" className="text-start"><Link to="apps-crypto-coin-overview.html" className="text-reset"><Image src={us} height="16" alt="" className="rounded-circle me-1" /> GBP</Link></th>
                                        <td>1.07085</td>
                                        <td>149.807</td>
                                        <td className="bg-danger-subtle">0.86052</td>
                                        <td></td>
                                        <td>0.974080</td>
                                        <td>1.60809</td>
                                        <td>1.43090</td>
                                        <td>1.771710</td>
                                    </tr>
                                    <tr>
                                        <th scope="col" className="text-start"><Link to="apps-crypto-coin-overview.html" className="text-reset"><Image src={ch} height="16" alt="" className="rounded-circle me-1" /> CHF</Link></th>
                                        <td className="bg-success-subtle">1.07085</td>
                                        <td>149.807</td>
                                        <td>0.86052</td>
                                        <td>0.974080</td>
                                        <td></td>
                                        <td className="bg-success-subtle">1.60809</td>
                                        <td>1.43090</td>
                                        <td>1.771710</td>
                                    </tr>
                                    <tr>
                                        <th scope="col" className="text-start"><Link to="apps-crypto-coin-overview.html" className="text-reset"><Image src={au} height="16" alt="" className="rounded-circle me-1" /> AUD</Link></th>
                                        <td>1.07085</td>
                                        <td className="bg-danger-subtle">149.807</td>
                                        <td className="bg-success-subtle">0.86052</td>
                                        <td>0.974080</td>
                                        <td className="bg-danger-subtle">1.60809</td>
                                        <td></td>
                                        <td className="bg-success-subtle">1.43090</td>
                                        <td>1.771710</td>
                                    </tr>
                                    <tr>
                                        <th scope="col" className="text-start"><Link to="apps-crypto-coin-overview.html" className="text-reset"><Image src={ca} height="16" alt="" className="rounded-circle me-1" /> CAD</Link></th>
                                        <td className="bg-danger-subtle">1.07085</td>
                                        <td>149.807</td>
                                        <td className="bg-success-subtle">0.86052</td>
                                        <td>0.974080</td>
                                        <td>1.60809</td>
                                        <td>1.43090</td>
                                        <td></td>
                                        <td className="bg-success-subtle">1.771710</td>
                                    </tr>
                                    <tr>
                                        <th scope="col" className="text-start"><Link to="apps-crypto-coin-overview.html" className="text-reset"><Image src={nz} height="16" alt="" className="rounded-circle me-1" /> NZD</Link></th>
                                        <td>1.07085</td>
                                        <td className="bg-success-subtle">149.807</td>
                                        <td>0.86052</td>
                                        <td>0.974080</td>
                                        <td className="bg-danger-subtle">1.60809</td>
                                        <td className="bg-success-subtle">1.43090</td>
                                        <td>1.771710</td>
                                        <td></td>
                                    </tr>
                                </tbody>
                            </Table>
                        </div>
                        <div className="alert alert-warning mt-3 mb-0">
                            Judia Will Support the Bitcoin (btc) Network <Link to="/pages-pricing" className="alert-link text-decoration-underline">Upgrade Now</Link>
                        </div>
                    </Card.Body>
                </Card>
            </Col>

        </React.Fragment>
    )
}

export default ForexCrossRates