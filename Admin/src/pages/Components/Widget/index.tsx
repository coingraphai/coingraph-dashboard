import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Container, Row } from 'react-bootstrap'
import Tilebox1 from './Tilebox1'
import Tilebox2 from './Tilebox2'
import Tilebox3 from './Tilebox3'
import Otherwidget from './Otherwidget'
import Chartandmap1 from './Chartandmap1'
import ChartMap2 from './ChartMap2'

const WidgetComponent = () => {

    document.title = "Widgets | Judia - Admin & Dashboard Template"

    return (
        <React.Fragment>
            <Container fluid={true}>
                <BreadCrumb iscustombreadcrumb={true} title='Widgets' pageTitle='Judia' isCustomizer={true} />

                <Row>
                    <div className="col-12">
                        <h5 className="page-title text-decoration-underline mb-3 pb-1">Tile Boxs</h5>
                    </div>
                </Row>

                {/* Tilebox - 1 */}

                <Tilebox1 />

                {/* Tilebox - 2 */}

                <Tilebox2 />

                {/* Tilebox - 3 */}

                <Tilebox3 />

                {/* Other widgets */}

                <Otherwidget />

                <Row>
                    <div className="col-12">
                        <h5 className="text-decoration-underline mb-3 mt-2 pb-3">Chart & Map Widgets</h5>
                    </div>
                </Row>

                {/* Chart & Map - 1 */}

                <Chartandmap1 />

                {/* Chart & Map - 2 */}

                <ChartMap2 />

            </Container>
        </React.Fragment>
    )
}

export default WidgetComponent