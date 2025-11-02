import BreadCrumb from 'Common/BreadCrumb';
import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap';

import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

const Editors = () => {
    
    document.title = "Editors | Judia - Admin & Dashboard Template";
    return (
        <React.Fragment>
            <Container fluid>
                <BreadCrumb iscustombreadcrumb={true} isCustomizer={true} pageTitle="Forms" title="Editors" />
            <Row>
                <Col lg={12}>
                    <Card>
                        <Card.Header>
                            <h4 className="card-title mb-0">Ckeditor Classic Editor</h4>
                        </Card.Header>
                        <Card.Body>
                            <p className="text-muted">Use <code>ckeditor-classic</code> class to set ckeditor classic editor.</p>
                            <CKEditor editor={ClassicEditor} id="ckeditor-classic" />

                            {/* <div className="snow-editor" style={{ height: 300 }}>
                                        <div ref={quillRef} />
                                    </div> */}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
            </Container>
        </React.Fragment>
    )
}

export default Editors