import React from "react";
import { Container, Row, Card, Col } from "react-bootstrap";
import BreadCrumb from "Common/BreadCrumb";
import { CssHighlightExample, HtmlHighlightExample, JavaScriptExample } from "./UiHighlightCode";


const Highlight = () => {
    document.title = "Highlight | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Advance UI" title="Highlight" />
                <Row>
                    <Col lg={12}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-1">HTML Highlight</h4>
                                <p className="text-muted mb-0">HTML highlight is used to mark or highlight text that is of property, relevance, or special interest to an HTML document. here is the example shown below.</p>
                            </Card.Header>
                            <Card.Body>
                                <HtmlHighlightExample />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Row>
                    <Col lg={12}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-1">CSS Highlight</h4>
                                <p className="text-muted mb-0">CSS highlight is used to mark or highlight text that is of property, relevance, or special interest to a CSS document. Here is the example shown below.</p>
                            </Card.Header>
                            <Card.Body>
                                <CssHighlightExample />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>

                <Row>
                    <Col lg={12}>
                        <Card>
                            <Card.Header>
                                <h4 className="card-title mb-1">Javascript Highlight</h4>
                                <p className="text-muted mb-0">Javascript highlight is used to mark or highlight text that is of property, relevance, or special interest to a Javascript document. Here is the example shown below.</p>
                            </Card.Header>
                            <Card.Body>
                                <JavaScriptExample />
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </React.Fragment >
    )
}

export default Highlight;