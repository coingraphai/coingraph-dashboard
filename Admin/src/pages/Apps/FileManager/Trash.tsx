import React from 'react'
import { Alert, Button, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Trash = () => {
    return (
        <Tab.Pane eventKey="trashTabs">
            <div className="d-flex flex-wrap gap-3 align-items-center mb-3">
                <div className="flex-grow-1">
                    <h5 className="mb-0">Trash for My Drive</h5>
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
            <Alert variant="warning" className="mb-4">
                <Link to="#!" className="float-end text-warning text-decoration-underline">
                    Empty trash
                </Link>
                Items in trash are deleted forever after <b>30 days</b>
            </Alert>
            <div className="text-center">
                <i className="bi bi-trash3 display-6 text-danger"></i>
                <h5 className="mt-3">No Items</h5>
                <p className="text-muted mb-0">Items moved to the trash will appear here</p>
            </div>
        </Tab.Pane>
    )
}

export default Trash