import PrismCode from 'Common/Prism'
import React from 'react'

const GridCode = () => {
    const code = `<Col md={6}>
    <div className="mb-3">
        <Form.Label htmlFor="firstNameinput">First Name</Form.Label>
        <Form.Control type="text" placeholder="Enter your firstname" id="firstNameinput" />
    </div>
</Col>

<Col md={6}>
    <div className="mb-3">
        <Form.Label htmlFor="lastNameinput">Last Name</Form.Label>
        <Form.Control type="text" placeholder="Enter your lastname" id="lastNameinput" />
    </div>
</Col>

<Col md={12}>
    <div className="mb-3">
        <Form.Label htmlFor="compnayNameinput">Company Name</Form.Label>
        <Form.Control type="text" placeholder="Enter company name" id="compnayNameinput" />
    </div>
</Col>

<Col md={6}>
    <div className="mb-3">
        <Form.Label htmlFor="phonenumberInput">Phone Number</Form.Label>
        <Form.Control type="tel" placeholder="+(245) 451 45123" id="phonenumberInput" />
    </div>
</Col>

<Col md={6}>
    <div className="mb-3">
        <Form.Label htmlFor="emailidInput">Email Address</Form.Label>
        <Form.Control type="email" placeholder="example@gamil.com" id="emailidInput" />
    </div>
</Col>

<Col md={12}>
    <div className="mb-3">
        <Form.Label htmlFor="address1ControlTextarea">Address</Form.Label>
        <Form.Control type="text" placeholder="Address 1" id="address1ControlTextarea" />
    </div>
</Col>

<Col md={6}>
    <div className="mb-3">
        <Form.Label htmlFor="citynameInput">City</Form.Label>
        <Form.Control type="email" placeholder="Enter your city" id="citynameInput" />
    </div>
</Col>

<Col md={6}>
    <div className="mb-3">
        <Form.Label htmlFor="ForminputState">State</Form.Label>
        <Form.Select id="ForminputState" data-choices data-choices-sorting="true">
            <option defaultValue="">Choose...</option>
            <option>...</option>
        </Form.Select>
    </div>
</Col>

<Col lg={12}>
    <div className="text-end">
        <Button type="submit" variant="primary">Submit</Button>
    </div>
</Col>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
}

const GutterCode = () => {
    const code = `<Col md={12}>
    <Form.Label htmlFor="fullnameInput">Name</Form.Label>
    <Form.Control type="text" id="fullnameInput" placeholder="Enter your name" />
</Col>
<Col md={6}>
    <Form.Label htmlFor="inputEmail4">Email</Form.Label>
    <Form.Control type="email" id="inputEmail4" placeholder="admin@Themesdesign.com" />
</Col>
<Col md={6}>
    <Form.Label htmlFor="inputPassword4">Password</Form.Label>
    <Form.Control type="password" id="inputPassword4" placeholder="Password" autoComplete='off' />
</Col>
<Col className="col-12">
    <Form.Label htmlFor="inputAddress">Address</Form.Label>
    <Form.Control type="text" id="inputAddress" placeholder="1234 Main St" />
</Col>
<Col className="col-12">
    <Form.Label htmlFor="inputAddress2">Address 2</Form.Label>
    <Form.Control type="text" id="inputAddress2" placeholder="Apartment, studio, or floor" />
</Col>
<Col md={6}>
    <Form.Label htmlFor="inputCity">City</Form.Label>
    <Form.Control type="text" id="inputCity" placeholder="Enter your city" />
</Col>
<Col md={4}>
    <Form.Label htmlFor="inputState">State</Form.Label>
    <Form.Select id="inputState" data-choices data-choices-sorting="true">
        <option defaultValue="">Choose...</option>
        <option>...</option>
    </Form.Select>
</Col>
<Col md={2}>
    <Form.Label htmlFor="inputZip">Zip</Form.Label>
    <Form.Control type="text" id="inputZip" placeholder="Zin code" />
</Col>
<Col className="col-12">
    <div className="form-check">
        <Form.Check type="checkbox" id="gridCheck" />
        <Form.Label className="form-check-label" htmlFor="gridCheck">
            Check me out
        </Form.Label>
    </div>
</Col>
<Col className="col-12">
    <div className="text-end">
        <Button type="button" variant="primary">Sign in</Button>
    </div>
</Col>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
}

const VerticalCode = () => {
    const code = `<div className="mb-3">
    <Form.Label htmlFor="employeeName">Employee Name</Form.Label>
    <Form.Control type="text" id="employeeName" placeholder="Enter emploree name" />
</div>
<div className="mb-3">
    <Form.Label htmlFor="employeeUrl">Employee Department URL</Form.Label>
    <Form.Control type="url" id="employeeUrl" placeholder="Enter emploree url" />
</div>
<div className="mb-3">
    <Form.Label htmlFor="StartleaveDate">Start Leave Date</Form.Label>
    <Flatpickr className="form-control" options={{ dateFormat: "d M, Y" }} />
</div>
<div className="mb-3">
    <Form.Label htmlFor="EndleaveDate">End Leave Date</Form.Label>
    <Flatpickr className="form-control" options={{ dateFormat: "d M, Y" }} />
</div>
<div className="mb-3">
    <Form.Label htmlFor="VertimeassageInput">Message</Form.Label>
    <textarea className="form-control" id="VertimeassageInput" rows={3} placeholder="Enter your message"></textarea>
</div>
<div className="text-end">
    <Button type="submit" variant="primary">Add Leave</Button>
</div>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
}

const HorizontalCode = () => {
    const code = `<Row className="mb-3">
    <Col lg={3}>
        <Form.Label htmlFor="nameInput" >Name</Form.Label>
    </Col>
    <Col lg={9}>
        <Form.Control type="text" id="nameInput" placeholder="Enter your name" />
    </Col>
</Row>
<Row className="mb-3">
    <Col lg={3}>
        <Form.Label htmlFor="websiteUrl">Website URL</Form.Label>
    </Col>
    <Col lg={9}>
        <Form.Control type="url" id="websiteUrl" placeholder="Enter your url" />
    </Col>
</Row>
<Row className="mb-3">
    <Col lg={3}>
        <Form.Label htmlFor="dateInput">Date</Form.Label>
    </Col>
    <Col lg={9}>
        <Flatpickr className="form-control" options={{ dateFormat: "d M, Y" }} />
    </Col>
</Row>
<Row className="mb-3">
    <Col lg={3}>
        <Form.Label htmlFor="timeInput">Time</Form.Label>
    </Col>
    <Col lg={9}>
        <Form.Control type="time" data-provider="timepickr" data-time-basic="true" id="timeInput" />
    </Col>
</Row>
<Row className="mb-3">
    <Col lg={3}>
        <Form.Label htmlFor="leaveemails">Email Id</Form.Label>
    </Col>
    <Col lg={9}>
        <Form.Control type="email" id="leaveemails" placeholder="Enter your email" />
    </Col>
</Row>
<Row className="mb-3">
    <Col lg={3}>
        <Form.Label htmlFor="contactNumber">Contact Number</Form.Label>
    </Col>
    <Col lg={9}>
        <Form.Control type="number" id="contactNumber" placeholder="+91 9876543210" />
    </Col>
</Row>
<Row className="mb-3">
    <Col lg={3}>
        <Form.Label htmlFor="meassageInput">Message</Form.Label>
    </Col>
    <Col lg={9}>
        <textarea className="form-control" id="meassageInput" rows={3} placeholder="Enter your message"></textarea>
    </Col>
</Row>
<div className="text-end">
    <Button type="button" variant="primary">Add Leave</Button>
</div>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
}


const HorizontalLabelSizeCode = () => {
    const code = `<Col xxl={4}>
    <Row>
        <label htmlFor="colFormLabelSm" className="col-sm-2 col-form-label col-form-label-sm">Email</label>
        <Col sm={10}>
            <Form.Control type="email" className="from-control form-control-sm" id="colFormLabelSm" placeholder="col-form-label-sm" />
        </Col>
    </Row>
</Col>
<Col xxl={4}>
    <Row>
        <label htmlFor="colFormLabel" className="col-sm-2 col-form-label">Email</label>
        <Col sm={10}>
            <Form.Control type="email" id="colFormLabel" placeholder="col-form-label" />
        </Col>
    </Row>
</Col>
<Col xxl={4}>
    <Row>
        <label htmlFor="colFormLabelLg" className="col-sm-2 col-form-label col-form-label-lg">Email</label>
        <Col sm={10}>
            <Form.Control type="email" className="form-control form-control-lg" id="colFormLabelLg" placeholder="col-form-label-lg" />
        </Col>
    </Row>
</Col>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const ColumnSizingCode = () => {
    const code = `<Col sm={6}>
    <Form.Control type="text" placeholder="Firstname" aria-label="First-Name" />
</Col>
<Col sm={6}>
    <Form.Control type="text" placeholder="Lastname" aria-label="Last-Name" />
</Col>
<Col sm={4}>
    <Form.Control type="text" placeholder="Email id" aria-label="admin@Themesdesign.com" />
</Col>
<Col sm={4}>
    <Form>
        <Form.Control type="password" placeholder="Password" aria-label="Password" autoComplete='off' />
    </Form>
</Col>
<Col sm={4}>
    <Form>
        <Form.Control type="password" placeholder="Confirm Password" aria-label="confirm-password" autoComplete='off' />
    </Form>
</Col>
<Col sm={7}>
    <Form.Control type="text" placeholder="City" aria-label="City" />
</Col>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
}

const AutoSizingCode = () => {
    const code =`<div className="col-sm-auto">
    <Form.Label className="visually-hidden" htmlFor="autoSizingInput">Name</Form.Label>
    <Form.Control type="text" id="autoSizingInput" placeholder="Jane Doe" />
</div>
<div className="col-sm-auto">
    <Form.Label className="visually-hidden" htmlFor="autoSizingInputGroup">Username</Form.Label>
    <div className="input-group">
        <div className="input-group-text">@</div>
        <Form.Control type="text" id="autoSizingInputGroup" placeholder="Username" />
    </div>
</div>
<div className="col-sm-auto">
    <Form.Label className="visually-hidden" htmlFor="autoSizingSelect">Preference</Form.Label>
    <Form.Select data-choices data-choices-sorting="true" id="autoSizingSelect">
        <option defaultValue="">Choose...</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
    </Form.Select>
</div>
<div className="col-sm-auto">
    <div className="form-check">
        <Form.Check type="checkbox" id="autoSizingCheck" />
        <label htmlFor="autoSizingCheck">
            Remember me
        </label>
    </div>
</div>
<div className="col-sm-auto">
    <Button type="button" variant="primary">Submit</Button>
</div>

<Col sm={3}>
                                        <Form.Label className="visually-hidden" htmlFor="specificSizeInputName">Name</Form.Label>
                                        <Form.Control type="text" id="specificSizeInputName" placeholder="Jane Doe" />
                                    </Col>
                                    <Col sm={3}>
                                        <Form.Label className="visually-hidden" htmlFor="specificSizeInputGroupUsername">Username</Form.Label>
                                        <div className="input-group">
                                            <div className="input-group-text">@</div>
                                            <Form.Control type="text" id="specificSizeInputGroupUsername" placeholder="Username" />
                                        </div>
                                    </Col>
                                    <Col sm={3}>
                                        <Form.Label className="visually-hidden" htmlFor="specificSizeSelect">Preference</Form.Label>
                                        <Form.Select data-choices data-choices-sorting="true" id="specificSizeSelect">
                                            <option defaultValue="">Choose...</option>
                                            <option value="1">One</option>
                                            <option value="2">Two</option>
                                            <option value="3">Three</option>
                                        </Form.Select>
                                    </Col>
                                    <div className="col-auto">
                                        <div className="form-check">
                                            <Form.Check type="checkbox" id="autoSizingCheck2" />
                                            <Form.Label htmlFor="autoSizingCheck2">
                                                Remember me
                                            </Form.Label>
                                        </div>
                                    </div>
                                    <div className="col-auto">
                                        <Button type="button" variant="primary">Submit</Button>
                                    </div>`
                                    return (
                                        <React.Fragment>
                                            <PrismCode
                                                code={code}
                                                language={'html'} />
                                        </React.Fragment>
                                    )
}

const InlineFormCode = () => {
    const code = `<Col className="col-12">
    <Form.Label className="visually-hidden" htmlFor="inlineFormInputGroupUsername">Username</Form.Label>
    <InputGroup>
        <div className="input-group-text">@</div>
        <Form.Control type="text" id="inlineFormInputGroupUsername" placeholder="Username" />
    </InputGroup>
</Col>
<Col className="col-12">
    <Form.Label className="visually-hidden" htmlFor="inlineFormSelectPref">Preference</Form.Label>
    <Form.Select data-choices data-choices-sorting="true" id="inlineFormSelectPref">
        <option defaultValue="">Choose...</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
    </Form.Select>
</Col>
<Col className="col-12">
    <div className="form-check">
        <Form.Check type="checkbox" id="inlineFormCheck" />
        <label htmlFor="inlineFormCheck">
            Remember me
        </label>
    </div>
</Col>`
return (
    <React.Fragment>
        <PrismCode
            code={code}
            language={'html'} />
    </React.Fragment>
)
}

const FloatinLabelCode = () => {
    const code = `<Col lg={6}>
    <div className="form-floating">
        <Form.Control type="text" id="firstnamefloatingInput" placeholder="Enter your firstname" />
        <label htmlFor="firstnamefloatingInput">First Name</label>
    </div>
</Col>
<Col lg={6}>
    <div className="form-floating">
        <Form.Control type="text" id="lastnamefloatingInput" placeholder="Enter your Lastname" />
        <label htmlFor="lastnamefloatingInput">Last Name</label>
    </div>
</Col>
<Col lg={4}>
    <div className="form-floating">
        <Form.Control type="email" id="emailfloatingInput" placeholder="Enter your email" />
        <label htmlFor="emailfloatingInput">Email Address</label>
    </div>
</Col>
<Col lg={4}>
    <div className="form-floating">
        <Form.Control type="password" id="passwordfloatingInput" placeholder="Enter your password"autoComplete='off' />
        <label htmlFor="passwordfloatingInput">Password</label>
    </div>
</Col>
<Col lg={4}>
    <div className="form-floating">
        <Form.Control type="password" id="passwordfloatingInput1" placeholder="Confirm password" autoComplete='off'/>
        <label htmlFor="passwordfloatingInput1">Confirm Password</label>
    </div>
</Col>
<Col lg={4}>
    <div className="form-floating">
        <Form.Control type="text" id="cityfloatingInput" placeholder="Enter your city" />
        <label htmlFor="cityfloatingInput">City</label>
    </div>
</Col>
<Col lg={4}>
    <div className="form-floating">
        <Form.Select id="floatingSelect" aria-label="Floating label select example">
            <option defaultValue="">Choose...</option>
            <option value="1">USA</option>
            <option value="2">Brazil</option>
            <option value="3">France</option>
            <option value="4">Germany</option>
        </Form.Select>
        <label htmlFor="floatingSelect">Country</label>
    </div>
</Col>
<Col lg={4}>
    <div className="form-floating">
        <Form.Control type="number" id="zipfloatingInput" placeholder="Enter your zipcode" />
        <label htmlFor="zipfloatingInput">Zipcode</label>
    </div>
</Col>
<Col lg={1}>
    <div className="text-end">
        <Button type="button" variant="primary">Submit</Button>
    </div>
</Col>`
return (
    <React.Fragment>
        <PrismCode
            code={code}
            language={'html'} />
    </React.Fragment>
)
}
export { GridCode, GutterCode, VerticalCode, HorizontalCode, HorizontalLabelSizeCode, ColumnSizingCode, AutoSizingCode, InlineFormCode, FloatinLabelCode } 