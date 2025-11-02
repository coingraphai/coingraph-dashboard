import BreadCrumb from 'Common/BreadCrumb'
import React from 'react'
import { Container, Row } from 'react-bootstrap'
import SidebarTodo from './Sidebar'
import MainTable from './MainTable'

const TodoIndex = () => {

  document.title = "To Do | Judia - Admin & Dashboard Template"

  return (
    <React.Fragment>
      <Container fluid={true}>
        <BreadCrumb iscustombreadcrumb={true} title='To Do' pageTitle='Apps' isTodo={true} isAppOne={true} />

        <Row>
          
          {/* Sidebar */}

          <SidebarTodo />

          {/* Mainbar */}

          <MainTable />

        </Row>

      </Container>
    </React.Fragment>
  )
}

export default TodoIndex