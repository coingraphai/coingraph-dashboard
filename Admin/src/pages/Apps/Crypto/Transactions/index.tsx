import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Container } from 'react-bootstrap'
import TableTransaction from './Table'

const Transaction = () => {

    document.title = "Transactions | Judia Admin & Dashboard Template"

    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb iscustombreadcrumb={true} title='Transactions' pageTitle='Crypto' isCustomizer={true} />

                {/* table */}
                <TableTransaction />

            </Container>
        </React.Fragment>
    )
}

export default Transaction