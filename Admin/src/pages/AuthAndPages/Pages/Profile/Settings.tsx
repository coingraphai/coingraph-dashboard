import React, { useState } from 'react'
import { Button, Col, Form, Image, Row, Tab } from 'react-bootstrap'
import Flatpickr from "react-flatpickr";
import avatar1 from 'assets/images/users/avatar-1.jpg'
import Select from 'react-select';

const Settings = () => {

    const [selectImg, setSelectImg] = useState<any>(avatar1);

    const handleSelectImg = (event: any) => {
        const file = event.target.files[0];
        const reader = new FileReader();
        reader.onload = (e: any) => {
            setSelectImg(e.target.result)
        };
        reader.readAsDataURL(file);
    }

    const options = [
        { value: "illustrator", label: "Illustrator" },
        { value: "photoshop", label: "Photoshop" },
        { value: "css", label: "CSS" },
        { value: "html", label: "HTML" },
        { value: "javascript", label: "JavaScript" },
        { value: "python", label: "Python" },
        { value: "php", label: "PHP" },
    ]
    const customStyles = {
        multiValue: (styles: any, { data }: any) => {
            return {
                ...styles,
                backgroundColor: "#573ff7",
                borderRadius: "7px",
            };
        },
        multiValueLabel: (styles: any, { data }: any) => ({
            ...styles,
            backgroundColor: "#573ff7",
            color: "white",
            borderRadius: "7px",
        }),
        multiValueRemove: (styles: any, { data }: any) => ({
            ...styles,
            color: "white",
            backgroundColor: "#573ff7",
            borderRadius: "7px",
            ':hover': {
                backgroundColor: "#573ff7",
                color: 'white',
            },
        }),
    }
    return (
        <React.Fragment>
            <Tab.Pane eventKey="settings-tab" className="fade show">
                <h6 className="card-title mb-3">Profile Settings</h6>
                <div className="text-center">
                    <div className="profile-user position-relative d-inline-block mx-auto">
                        <Image src={selectImg} alt="" id="profile-img" className="avatar-lg rounded-circle object-fit-cover border-0 img-thumbnail user-profile-image" />
                        <div className="avatar-xs p-0 rounded-circle profile-photo-edit position-absolute end-0 bottom-0">
                            <input id="profile-img-file-input" type="file" className="profile-img-file-input d-none" defaultValue='' onChange={handleSelectImg} />
                            <label htmlFor="profile-img-file-input" className="profile-photo-edit avatar-xs">
                                <span className="avatar-title rounded-circle bg-light text-body cursor-pointer">
                                    <i className="bi bi-camera"></i>
                                </span>
                            </label>
                        </div>
                    </div>
                    <div className="mt-3">
                        <h5>Richard Marshall <i className="bi bi-patch-check-fill align-baseline text-info ms-1"></i></h5>
                        <p className="text-muted">Fashion & Graphic Designer</p>
                    </div>
                </div>
                <Form onSubmit={(e) => e.preventDefault()}>
                    <Row>
                        <Col lg={6}>
                            <div className="mb-3">
                                <Form.Label htmlFor="firstnameInput">First Name</Form.Label>
                                <Form.Control type="text" id="firstnameInput" placeholder="Enter your firstname" defaultValue="Sophia" />
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="mb-3">
                                <Form.Label htmlFor="lastnameInput">Last Name</Form.Label>
                                <Form.Control type="text" id="lastnameInput" placeholder="Enter your last name" defaultValue="Bethany" />
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="mb-3">
                                <Form.Label htmlFor="phonenumberInput">Phone Number</Form.Label>
                                <Form.Control type="text" id="phonenumberInput" placeholder="Enter your phone number" defaultValue="+(254) 617 219 6245" />
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="mb-3">
                                <Form.Label htmlFor="emailInput">Email Address</Form.Label>
                                <Form.Control type="email" id="emailInput" placeholder="Enter your email" defaultValue="sophiabethany@judia.com" />
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="mb-3">
                                <Form.Label htmlFor="birthDateInput">Birth of Date</Form.Label>
                                <Flatpickr className="form-control flatpickr-input" data-provider="flatpickr" id="birthDateInput" data-date-format="d M, Y" data-default-date="24 June, 1998" placeholder="Select date" />
                            </div>
                        </Col>
                        <Col lg={6}>
                            <div className="mb-3">
                                <Form.Label htmlFor="JoiningdatInput">Joining Date</Form.Label>
                                <Flatpickr className="form-control flatpickr-input" data-provider="flatpickr" id="JoiningdatInput" data-date-format="d M, Y" data-default-date="30 Oct, 2023" placeholder="Select date" />
                            </div>
                        </Col>

                        <Col lg={12}>
                            <div className="mb-3">
                                <Form.Label htmlFor="skillsInput">Skills</Form.Label>

                                <Select
                                    // className="form-control"
                                    name="skillsInput"
                                    closeMenuOnSelect={false}
                                    defaultValue={[options[1]]}
                                    isMulti
                                    options={options}
                                    styles={customStyles}
                                >
                                </Select>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="mb-3">
                                <Form.Label htmlFor="designationInput" className="form-label">Designation</Form.Label>
                                <Form.Control type="text" id="designationInput" placeholder="Designation" defaultValue="Fashion & Graphic Designer" />
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="mb-3">
                                <Form.Label htmlFor="websiteInput1" className="form-label">Website</Form.Label>
                                <Form.Control type="text" id="websiteInput1" placeholder="www.example.com" defaultValue="www.themesbrand.com" />
                            </div>
                        </Col>

                        <Col lg={4}>
                            <div className="mb-3">
                                <Form.Label htmlFor="cityInput" className="form-label">City</Form.Label>
                                <Form.Control type="text" id="cityInput" placeholder="City" defaultValue="Los Angeles" />
                            </div>
                        </Col>

                        <Col lg={4}>
                            <div className="mb-3">
                                <Form.Label htmlFor="countryInput" className="form-label">Country</Form.Label>
                                <Form.Control type="text" id="countryInput" placeholder="Country" defaultValue="California" />
                            </div>
                        </Col>

                        <Col lg={4}>
                            <div className="mb-3">
                                <Form.Label htmlFor="zipcodeInput" className="form-label">Zip Code</Form.Label>
                                <Form.Control type="text" minLength={5} maxLength={6} id="zipcodeInput" placeholder="Enter zipcode" defaultValue="00012" />
                            </div>
                        </Col>

                        <Col lg={12}>
                            <div className="mb-3 pb-2">
                                <Form.Label htmlFor="exampleFormControlTextarea" className="form-label">Description</Form.Label>
                                <textarea className="form-control" id="exampleFormControlTextarea" placeholder="Enter your description" rows={5} defaultValue='A Web Developer creates and designs different websites for clients. They are responsible for their aesthetic as well as their function. Professionals in this field may also need to be able to ensure sites are compatible with multiple types of media. Web Developers need to have a firm understanding of programming and graphical design. Having a strong resume that emphasizes these attributes makes it significantly easier to get hired as a Web Developer. As a web designer, my objective is to make a positive impact on clients, co-workers, and the Internet using my skills and experience to design compelling and attractive websites. Solving code problems. Editing &amp; Design with designing team in the company to build perfect web designs.'></textarea>
                            </div>
                        </Col>

                        <Col lg={12}>
                            <div className="hstack gap-2 justify-content-end">
                                <Button type="submit" className="btn btn-primary">Updates</Button>
                                <Button type="button" className="btn btn-subtle-danger">Cancel</Button>
                            </div>
                        </Col>

                    </Row>
                </Form>
            </Tab.Pane>
        </React.Fragment>
    )
}

export default Settings