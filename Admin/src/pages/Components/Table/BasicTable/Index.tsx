import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Container } from 'react-bootstrap';
import DefaultTable from './DefaultTable';
import StripedRow from './StripedRow';
import Stripedcolumns from './Stripedcolumns';
import TablesColors from './TablesColors';
import HoverableRows from './HoverableRows';
import CardTables from './CardTables';
import ActiveTables from './ActiveTables';
import BorderedTables from './BorderedTables';
import TablesBorderColors from './TablesBorderColors';
import TablesWithoutBorders from './TablesWithoutBorders';
import SmallTables from './SmallTables';
import TableHead from './TableHead';
import TableFoot from './TableFoot';
import Captions from './Captions';
import TableNesting from './TableNesting';
import Variants from './Variants';
import Verticalalignment from './Verticalalignment';
import ResponsiveTables from './ResponsiveTables';



const BasicTables = () => {
    document.title = "Basic Tables | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Tables" title="Basic Tables" />
                <DefaultTable />
                <StripedRow />
                <Stripedcolumns />
                <TablesColors />
                <HoverableRows />
                <CardTables />
                <ActiveTables />
                <BorderedTables />
                <TablesBorderColors />
                <TablesWithoutBorders />
                <SmallTables />
                <TableHead />
                <TableFoot />
                <Captions />
                <TableNesting />
                <Variants />
                <Verticalalignment />
                <ResponsiveTables />
            </Container>
        </React.Fragment>
    )
}

export default BasicTables