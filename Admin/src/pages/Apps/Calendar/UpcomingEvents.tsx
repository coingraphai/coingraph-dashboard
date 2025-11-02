import React from 'react'
import { Card, Col, Form, ListGroup, Row } from 'react-bootstrap'

import plan from "assets/images/dashboard-plan.png"
import { Link } from 'react-router-dom'
import Select from 'react-select';

interface CalenderSelectorType {
  label: string;
  value: string
}

const UpcomingEvents = ({ setSelectedLanguage, setSelectedDirection, setSelectFiler, setCheck, selectFiler, ischeck }: any) => {

  const locale: CalenderSelectorType[] = [
    { label: "English", value: "en" },
    { label: "Español", value: "es" },
    { label: "Français", value: "fr" },
    { label: "Italiana", value: "it" },
    { label: "русский", value: "ru" },
  ];

  const direction: CalenderSelectorType[] = [
    { label: "LTR", value: "ltr" },
    { label: "RTL", value: "rtl" },
  ];

  const changeLocale = (ele: any) => {
    setSelectedLanguage(ele.value)
  }
  const changeDirection = (ele: any) => {
    setSelectedDirection(ele.value)
  }

  const handleSelectAllChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const checked = event.target.checked;
    setCheck(checked);
    setSelectFiler(checked ? ['Personal', 'Business', 'Family', 'Holiday'] : []);
  };

  const handleFilterChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const checked = event.target.checked;

    if (checked) {
      setSelectFiler((prevFilters: string[]) => [...prevFilters, value]);
    } else {
      setSelectFiler((prevFilters: string[]) => prevFilters.filter((filter) => filter !== value));
    }

    setCheck(selectFiler.length + 1 === 4);
  };

  return (
    <React.Fragment>
      <Card>
        <Card.Body className="vstack">
          <Row className="g-2 mb-3">
            <Col lg={6}>
              <div>
                <Form.Label htmlFor="locale-select">Locale:</Form.Label>
                <Select
                  data-choices
                  onChange={(e: any) => changeLocale(e)}
                  options={locale}
                  id="locale-select-select"
                  defaultValue={locale[0]}
                />
              </div>
            </Col>
            <Col lg={6}>
              <div>
                <Form.Label htmlFor="direction-select">Direction:</Form.Label>
                <Select
                  data-choices
                  onChange={(e: any) => changeDirection(e)}
                  options={direction}
                  defaultValue={direction[0]}
                  id="direction-select"
                />
              </div>
            </Col>
          </Row>
          <div className="mb-2">
            <h5 className="fs-lg mb-2">Filter</h5>
            <Form.Check className="mb-2">
              <Form.Check.Input
                className="select-all"
                type="checkbox"
                id="selectAll"
                value="all"
                checked={ischeck}
                onChange={handleSelectAllChange}
              />
              <Form.Check.Label htmlFor="selectAll">View All</Form.Check.Label>
            </Form.Check>
            <div className="app-calendar-events-filter">
              <Form.Check className="form-check-danger mb-2">
                <Form.Check.Input
                  className="input-filter"
                  type="checkbox"
                  id="select-personal"
                  value="Personal"
                  checked={selectFiler.includes("Personal")}
                  onChange={handleFilterChange}
                />
                <Form.Check.Label htmlFor="select-personal">Personal</Form.Check.Label>
              </Form.Check>
              <Form.Check className="mb-2">
                <Form.Check.Input
                  className="input-filter"
                  type="checkbox"
                  id="select-business"
                  value="Business"
                  checked={selectFiler.includes("Business")}
                  onChange={handleFilterChange}
                />
                <Form.Check.Label htmlFor="select-business">Business</Form.Check.Label>
              </Form.Check>
              <Form.Check className="form-check-warning mb-2">
                <Form.Check.Input
                  className="input-filter"
                  type="checkbox"
                  id="select-family"
                  value="Family"
                  checked={selectFiler.includes("Family")}
                  onChange={handleFilterChange}
                />
                <Form.Check.Label htmlFor="select-family">Family</Form.Check.Label>
              </Form.Check>
              <Form.Check className="form-check-success mb-2">
                <Form.Check.Input
                  className="input-filter"
                  type="checkbox"
                  id="select-holiday"
                  value="Holiday"
                  checked={selectFiler.includes("Holiday")}
                  onChange={handleFilterChange}
                />
                <Form.Check.Label htmlFor="select-holiday">Holiday</Form.Check.Label>
              </Form.Check>
            </div>
          </div>
          <div>
            <h5 className="fs-lg mb-1">This Month Holidays</h5>
            <ListGroup variant="flush" className="mb-2">
              <ListGroup.Item>
                <p className="text-muted mb-2">
                  <i className="bi bi-app-indicator fs-2xs text-success me-1"></i> 5 June, 2023
                </p>
                <h6>World Environment Day</h6>
              </ListGroup.Item>
              <ListGroup.Item>
                <p className="text-muted mb-2">
                  <i className="bi bi-app-indicator fs-2xs text-success me-1"></i> 8 Mar, 2024
                </p>
                <h6>International Women's Days</h6>
              </ListGroup.Item>
            </ListGroup>
          </div>
          <div>
            <h5 className="fs-lg mb-3">
              Upcoming Event  <span className="badge bg-primary">03</span>
            </h5>
            <div className="vstack gap-3 mb-3">
              <div className="p-2 border-start border-2 d-flex align-items-center gap-2">
                <div className="avatar-sm flex-shrink-0">
                  <div className="avatar-title bg-body-secondary text-primary fs-2 rounded">
                    <i className="bi bi-wechat"></i>
                  </div>
                </div>
                <div>
                  <h6 className="text-truncate mb-2">Discuss project with client</h6>
                  <p className="text-muted mb-0">
                    <i className="bi bi-calendar-event fs-2xs text-success me-1"></i> 19 June, 2023
                  </p>
                </div>
              </div>
              <div className="p-2 border-start border-2 d-flex align-items-center gap-2">
                <div className="avatar-sm flex-shrink-0">
                  <div className="avatar-title bg-body-secondary text-primary fs-2 rounded">
                    <i className="bi bi-bezier2"></i>
                  </div>
                </div>
                <div>
                  <h6 className="mb-2">Update design system victory</h6>
                  <p className="text-muted mb-0">
                    <i className="bi bi-calendar-event fs-2xs text-success me-1"></i> 30 May, 2023
                  </p>
                </div>
              </div>
              <div className="p-2 border-start border-2 d-flex align-items-center gap-2">
                <div className="avatar-sm flex-shrink-0">
                  <div className="avatar-title bg-body-secondary text-primary fs-2 rounded">
                    <i className="bi bi-envelope"></i>
                  </div>
                </div>
                <div>
                  <h6 className="mb-2">Traffic page mailing</h6>
                  <p className="text-muted mb-0">
                    <i className="bi bi-calendar-event fs-2xs text-success me-1"></i> 22 May, 2023
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card bg="primary" className="mb-0 mt-auto">
            <Card.Body>
              <div className="d-flex gap-2 align-items-center">
                <div className="flex-grow-1">
                  <h5 className="text-white fs-lg">Upgrade to Pro</h5>
                  <p className="text-white-50">Event that applications book will appear here.</p>

                  <Link to="/pages-pricing" className="text-white text-opacity-75">
                    Upgrade <i className="bi bi-arrow-right align-baseline"></i>
                  </Link>
                </div>

                <div className="flex-shrink-0">
                  <img src={plan} alt="" className="avatar-md" />
                </div>
              </div>
            </Card.Body>
          </Card>
        </Card.Body>
      </Card>
    </React.Fragment>
  )
}

export default UpcomingEvents