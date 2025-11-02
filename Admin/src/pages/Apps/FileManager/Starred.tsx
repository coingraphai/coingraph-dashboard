import React from 'react'
import { Button, Tab } from 'react-bootstrap'

const Starred = () => {
    return (
        <React.Fragment>
            <Tab.Pane eventKey="starredTbas">
                <div className="d-flex flex-wrap gap-3 align-items-center mb-3">
                    <div className="flex-grow-1">
                        <h5 className="mb-0">Starred</h5>
                    </div>
                    <div className="flex-shrink-0">
                        <Button variant="ghost-primary" className="btn-icon me-1">
                            <i className="bi bi-funnel"></i>
                        </Button>
                        <Button variant="ghost-primary" className="btn-icon me-1">
                            <i className="bi bi-list-task"></i>
                        </Button>
                        <Button variant="ghost-primary" className="btn-icon">
                            <i className="bi bi-exclamation-circle-fill"></i>
                        </Button>
                    </div>
                </div>
                <div className="text-center">
                    <i className="ph ph-star display-6 text-warning"></i>
                    <h5 className="mt-3">No starred files or folders</h5>
                    <p className="text-muted mb-0">Add stars to things that you want to easily find later</p>
                </div>
            </Tab.Pane>
        </React.Fragment>
    )
}

export default Starred