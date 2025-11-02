import React from 'react'
import { Nav, Tab } from 'react-bootstrap'
import Follower from './Follower'
import Following from './Following'
import Gallery from './Gallery'

const Navtab = () => {
    return (
        <React.Fragment>
            <Tab.Container defaultActiveKey="followers">
                <Nav variant="pills" className="nav-success mb-3" role="tablist">
                    <Nav.Item>
                        <Nav.Link eventKey="followers"> Followers </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="following" tabIndex={1}> Following </Nav.Link>
                    </Nav.Item>
                    <Nav.Item>
                        <Nav.Link eventKey="gallery" tabIndex={1}> Gallery </Nav.Link>
                    </Nav.Item>
                </Nav>

                <Tab.Content>

                    {/* Followers */}

                    <Follower />

                    {/* Following */}

                    <Following />

                    {/* Gallery */}

                    <Gallery />

                </Tab.Content>

            </Tab.Container>
        </React.Fragment>
    )
}

export default Navtab