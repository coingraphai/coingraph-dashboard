import { gallery } from 'Common/data'
import React from 'react'
import { Card, Tab } from 'react-bootstrap'
import { Link } from 'react-router-dom'

const Gallery = () => {
  return (
    <React.Fragment>
      <Tab.Pane id="gallery" eventKey="gallery">
        <h5 className="mb-4">Gallery</h5>

        <div className="row">
          {gallery.map((item : any, index : any) => (
            <div key={index} className="col-xl-3 col-lg-4 col-sm-6">
              <Card className="card-animate">
                <Card.Img src={item.imagePath} alt="" className="card-img-top" />
                <Card.Body>
                  <p className="text-muted mb-2">
                    <i className="bi bi-calendar-check me-1 align-baseline"></i> {item.date}
                  </p>
                  <Link to="#!">
                    <h5 className="fs-lg mb-0 lh-base text-truncate">{item.title}</h5>
                  </Link>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>

      </Tab.Pane>
    </React.Fragment>
  )
}

export default Gallery