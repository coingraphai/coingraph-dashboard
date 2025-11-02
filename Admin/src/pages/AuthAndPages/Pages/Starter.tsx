import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Container } from 'react-bootstrap'

const Starter = () => {
  document.title = "Starter | Judia - Admin & Dashboard Template"
  return (
  <React.Fragment>
    <Container fluid>
        
          <BreadCrumb iscustombreadcrumb={true} title='Starter' pageTitle='Pages' isCustomizer={true}/>
        
        </Container>
  </React.Fragment>
  )
}

export default Starter