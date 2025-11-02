import React from "react";
import { Nav } from 'react-bootstrap';

interface Header {
    title: string,
    description: string
}
type AccordionsCodeProps = {
    accordionscodes: React.ReactElement; // Use React.ReactElement type for components
    height: number
};

const AccordionsHeader = ({ title, description }: Header) => {
    return (
        <React.Fragment>
            <div className="d-md-flex gap-3 card-header">
                <div className="flex-grow-1">
                    <h4 className="card-title mb-1">{title}</h4>
                    <p className="text-muted mb-0" dangerouslySetInnerHTML={{ __html: description }} />
                </div>
                <div className="flex-shrink-0 mt-3 mt-md-0">
                    <Nav variant="pills" className="code-menu bg-light p-1 rounded" role="tablist">
                        <Nav.Item>
                            <Nav.Link id="defaultAccordionPreview-tab" type="button" role="tab" eventKey="Preview">Preview</Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link id="defaultAccordionCode-tab" type="button" role="tab" eventKey="HTML">React</Nav.Link>
                        </Nav.Item>
                    </Nav>
                </div>
            </div>
        </React.Fragment>
    )
}

const AccordionsCode = ({ accordionscodes, height }: AccordionsCodeProps) => {
    return (
        <React.Fragment>
            <h5 className="fs-sm text-muted">HTML Preview</h5>
            <pre className="language-markup" style={{ height: height }}>
                <code>
                    {accordionscodes}
                </code>
            </pre>
        </React.Fragment>
    )
}

export { AccordionsHeader, AccordionsCode };