import PrismCode from 'Common/Prism';
import React from 'react';

const InputExampleCode = () => {
    const code = `<Form>
                        <Form.Group>
                            <Form.Label>Basic Input</Form.Label>
                            <Form.Control type="password" id="basiInput" autoComplete='off' />
                        </Form.Group>
                    </Form>
                </Col>

                <Col xxl={3} md={6}>
                    <Form>
                        <Form.Group>
                            <Form.Label>Input with Label</Form.Label>
                            <Form.Control type="password" id="labelInput" autoComplete="off" />
                        </Form.Group>
                    </Form>
                </Col>

                <Col xxl={3} md={6}>
                    <Form>
                        <Form.Group>
                            <Form.Label>Input with Placeholder</Form.Label>
                            <Form.Control type="password" id="placeholderInput" placeholder="Placeholder" autoComplete='off' />
                        </Form.Group>
                    </Form>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Input with Value</Form.Label>
                        <Form.Control type="text" id="valueInput" defaultValue="Input value" />
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Readonly Plain Text Input</Form.Label>
                        <Form.Control type="text" className="form-control-plaintext" id="readonlyPlaintext" defaultValue="Readonly input" readOnly />
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Readonly Input</Form.Label>
                        <Form.Control type="text" id="readonlyInput" defaultValue="Readonly input" readOnly />
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Disabled Input</Form.Label>
                        <Form.Control type="text" id="disabledInput" defaultValue="Disabled input" disabled />
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Input with Icon</Form.Label>
                        <div className="form-icon">
                            <Form.Control type="email" className="form-control form-control-icon" id="iconInput" placeholder="example@gmail.com" />
                            <i className="ri-mail-unread-line"></i>
                        </div>
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Input with Icon Right</Form.Label>
                        <div className="form-icon right">
                            <Form.Control type="email" className="form-control form-control-icon" id="iconrightInput" placeholder="example@gmail.com" />
                            <i className="ri-mail-unread-line"></i>
                        </div>
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Input Date</Form.Label>
                        <Form.Control type="date" id="exampleInputdate" />
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Input Time</Form.Label>
                        <Form.Control type="time" id="exampleInputtime" />
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Input Password</Form.Label>
                        <Form.Control type="password" id="exampleInputpassword" defaultValue="44512465" />
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Example Textarea</Form.Label>
                        <textarea className="form-control" id="exampleFormControlTextarea5" rows={3}></textarea>
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form>
                        <Form.Group>
                            <Form.Label>Form Text</Form.Label>
                            <Form.Control type="password" id="formtextInput" autoComplete='off' />
                            <div id="passwordHelpBlock" className="form-text">
                                Must be 8-20 characters long.
                            </div>
                        </Form.Group>
                    </Form>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Color Picker</Form.Label>
                        <Form.Control type="color" className="form-control-color w-100" id="colorPicker" defaultValue="#364574" />
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Input Border Style</Form.Label>
                        <Form.Control type="text" className="border-dashed" id="borderInput" placeholder="Enter your name" />
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Label className='arrow-none'>Datalist example</Form.Label>
                    <Form.Select id="datalistOptions" placeholder="Search your country..." >
                        <option value="1">Switzerland</option>
                        <option value="2">New York</option>
                        <option value="3">France</option>
                        <option value="4">Spain</option>
                        <option value="5">Chicago</option>
                        <option value="6">Bulgaria</option>
                        <option value="7">Hong Kong</option>
                    </Form.Select>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group>
                        <Form.Label>Rounded Input</Form.Label>
                        <Form.Control type="text" className="rounded-pill" id="exampleInputrounded" placeholder="Enter your name" />
                    </Form.Group>
                </Col>

                <Col xxl={3} md={6}>
                    <Form.Group className="form-floating">
                        <Form.Control placeholder="Enter your firstname" />
                        <Form.Label htmlFor="firstnamefloatingInput">Floating Input</Form.Label>
                    </Form.Group>
                </Col>
            </Row>
        </Card.Body>

    </Card>
</Col>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const InputSizingCode = () => {
    const code = `<Col lg={4}>
    <Form.Control className="form-control-sm" type="text" placeholder=".form-control-sm" />
</Col>
<Col lg={4}>
    <Form.Control type="text" placeholder=".form-control" />
</Col>
<Col lg={4}>
    <Form.Control className="form-control-lg" type="text" placeholder=".form-control-lg" />
</Col>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const FileInputCode = () => {
    const code = `<!-- Default File Input Example -->
    <Form.Group>
        <Form.Label>Default File Input Example</Form.Label>
        <p className="text-muted">Use <code>input</code> attribute with <code>type=&quot;file&quot;</code> tag for default file input</p>
        <Form.Control type="file" id="formFile" />
    </Form.Group>

    <!-- Multiple Files Input Example -->

    <Form.Group>
        <Form.Label>Multiple Files Input Example</Form.Label>
        <p className="text-muted">Use <code>multiple</code> attribute within the input attribute to select multiple files.</p>
        <Form.Control type="file" id="formFileMultiple" multiple />
    </Form.Group>

    <!-- Disabled File Input Example -->

    <Form.Group>
        <Form.Label>Disabled File Input Example</Form.Label>
        <p className="text-muted">Use <code>disabled</code> attribute within the input attribute to disable the file input.</p>
        <Form.Control type="file" id="formFileDisabled" disabled />
    </Form.Group>

    <!-- File Input Sizing Small -->

    <Form.Group>
        <Form.Label>Small Size File Input Example</Form.Label>
        <p className="text-muted">Use <code>form-control-sm</code> class within the form-control class to set a small size file input.</p>
        <Form.Control className="form-control-sm" id="formSizeSmall" type="file" />
    </Form.Group>

    <!-- File Input Sizing Default -->

    <Form.Group>
        <Form.Label>Default Size File Input Example</Form.Label>
        <p className="text-muted">Use <code>form-control </code>class and <code>type=&quot;file&quot;</code> attribute within the input attribute to set a default size file input.</p>
        <Form.Control id="formSizeDefault" type="file" />
    </Form.Group>

    <!-- File Input Sizing Large -->

    <Form.Group>
        <Form.Label>Large Size File Input Example</Form.Label>
        <p className="text-muted">Use <code>form-control-lg</code> class within the form-control class to set a large size file input.</p>

        <Form.Control className="form-control-lg" id="formSizeLarge" type="file" />
    </Form.Group>
`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const InputGroupCode = () => {
    const code = `<!-- Basic example -->
   <InputGroup>
        <span className="input-group-text" id="basic-addon1">@</span>
        <Form.Control type="text" placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
    </InputGroup>
    <InputGroup>
        <Form.Control type="text" placeholder="Recipient's username" aria-label="Recipient's username" aria-describedby="basic-addon2" />
        <span className="input-group-text" id="basic-addon2">@example.com</span>
    </InputGroup>
    <InputGroup>
        <span className="input-group-text">$</span>
        <Form.Control type="text" aria-label="Amount (to the nearest dollar)" />
        <span className="input-group-text">.00</span>
    </InputGroup>
    <InputGroup>
        <Form.Control type="text" placeholder="Username" aria-label="Username" />
        <span className="input-group-text">@</span>
        <Form.Control type="text" placeholder="Server" aria-label="Server" />
    </InputGroup>
    <InputGroup>
        <span className="input-group-text">With textarea</span>
        <textarea className="form-control" aria-label="With textarea" rows={2}></textarea>
    </InputGroup>
    <InputGroup>
        <span className="input-group-text" id="basic-addon3">https://example.com/users/</span>
        <Form.Control type="text" id="basic-url" aria-describedby="basic-addon3" />
    </InputGroup>

    <!-- Wrapping -->
    
    <div className="input-group flex-nowrap">
        <span className="input-group-text" id="addon-wrapping">@</span>
        <Form.Control type="text" placeholder="Username" aria-label="Username" aria-describedby="addon-wrapping" />
    </div>
    `
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
}

const InputGroupSizingCode = () => {
    const code = `<!-- Input Group Sizing -->
    <InputGroup className="input-group-sm">
        <span className="input-group-text" id="inputGroup-sizing-sm">Small</span>
        <Form.Control type="text" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-sm" />
    </InputGroup>
    <InputGroup>
        <span className="input-group-text" id="inputGroup-sizing-default">Default</span>
        <Form.Control type="text" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default" />
    </InputGroup>
    <InputGroup className="input-group-lg">
        <span className="input-group-text" id="inputGroup-sizing-lg">Large</span>
        <Form.Control type="text" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg" />
    </InputGroup>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
}


const MultipleInputCode = () => {
    const code = `<InputGroup className="mb-3">
    <span className="input-group-text">First and last name</span>
    <Form.Control type="text" aria-label="First name" />
    <Form.Control type="text" aria-label="Last name" />
</InputGroup>

<InputGroup className="mb-3">
    <span className="input-group-text">$</span>
    <span className="input-group-text">0.00</span>
    <Form.Control type="text" aria-label="Dollar amount (with dot and two decimal places)" />
</InputGroup>

<InputGroup>
    <Form.Control type="text" aria-label="Dollar amount (with dot and two decimal places)" />
    <span className="input-group-text">$</span>
    <span className="input-group-text">0.00</span>
</InputGroup>`
return (
    <React.Fragment>
        <PrismCode
            code={code}
            language={'html'} />
    </React.Fragment>
)
};

const ButtonCheckboxRadioCode = () => {
    const code = `<!-- Checkbox Input -->
    <InputGroup>
        <div className="input-group-text">
            <Form.Check className="mt-0" type="checkbox" defaultValue="" aria-label="Checkbox for following text input" />
        </div>
        <Form.Control type='checkbox' aria-label="Text input with checkbox" />
    </InputGroup>
    
    <!-- Radio Input -->
    
    <InputGroup>
        <div className="input-group-text">
            <Form.Check className="mt-0" type="radio" defaultValue="" aria-label="Radio button for following text input" />
        </div>
        <Form.Control type="radio" aria-label="Text input with radio button" />
    </InputGroup>
    
    <!-- Buttons Input -->
    
    <InputGroup>
        <Button variant="outline-primary" id="button-addon1">Button</Button>
        <Form.Control type="text" placeholder="" aria-label="Example text with button addon" aria-describedby="button-addon1" />
    </InputGroup>
    <InputGroup>
        <Form.Control type="text" aria-label="Recipient's username" aria-describedby="button-addon2" />
        <Button variant="outline-success" id="button-addon2">Button</Button>
    </InputGroup>
    <InputGroup>
        <Button variant="primary">Button</Button>
        <Button variant="success">Button</Button>
        <Form.Control type="text" placeholder="" aria-label="Example text with two button addons" />
    </InputGroup>
    <InputGroup>
        <Form.Control type="text" aria-label="Recipient's username with two button addons" />
        <Button variant="primary">Button</Button>
        <Button variant="success">Button</Button>
    </InputGroup>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const ButtonWithDropdownCode = () => {
    const code = `<!-- Buttons with dropdowns -->
    <InputGroup>
        <Dropdown>
            <Dropdow variant="primary">
                Dropdown
            </Dropdow>
            <Dropdown.Menu>
                <Dropdown.Item href="#" active> Action</Dropdown.Item>
                <Dropdown.Item href="#">Another action</Dropdown.Item>
                <Dropdown.Item href="#">Something else here</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
            </Dropdown.Menu>
        </Dropdown>
        <FormControl type="text" aria-label="Text input with dropdown button" />
    </InputGroup>
    <InputGroup>
        <input type="text" className="form-control" aria-label="Text input with dropdown button" />
        <Dropdown>
            <Dropdow variant="success">
                Dropdown
            </Dropdow
            <Dropdown.Menu>
                <Dropdown.Item href="#" active> Action</Dropdown.Item>
                <Dropdown.Item href="#">Another action</Dropdown.Item>
                <Dropdown.Item href="#">Something else here</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
            </Dropdown.Menu>
        </Dropdown>
    </InputGroup>
    <InputGroup>
        <Dropdown>
            <Dropdow variant="outline-secondary">
                Dropdown
            </Dropdow
            <Dropdown.Menu>
                <Dropdown.Item href="#" active> Action</Dropdown.Item>
                <Dropdown.Item href="#">Another action</Dropdown.Item>
                <Dropdown.Item href="#">Something else here</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
            </Dropdown.Menu>
        </Dropdown>
        <Form.Control type="text" className="form-control" aria-label="Text input with 2 dropdown buttons" />
        <Dropdown>
            <Dropdow variant="outline-secondary">
                Dropdown
            </Dropdow
            <Dropdown.Menu>
                <Dropdown.Item href="#" active> Action</Dropdown.Item>
                <Dropdown.Item href="#">Another action</Dropdown.Item>
                <Dropdown.Item href="#">Something else here</Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item eventKey="4">Separated link</Dropdown.Item>
            </Dropdown.Menu>
        </Dropdown>
    </InputGroup>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const CustomFormCode = () => {
    const code = `<!-- Select -->
    <InputGroup>
            <Form.Label className="input-group-text" htmlFor="inputGroupSelect01">Options</Form.Label>
            <Form.Select id="inputGroupSelect01">
                <option defaultValue="Choose...">Choose...</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
            </Form.Select>
        </InputGroup>
        <InputGroup>
            <Form.Select id="inputGroupSelect02">
                <option defaultValue="Choose...">Choose...</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
            </Form.Select>
            <Form.Label className="input-group-text" htmlFor="inputGroupSelect02">Options</Form.Label>
        </InputGroup>
        <InputGroup>
        <button className="btn btn-outline-primary" type="button">Button</button>
        <Form.Select id="inputGroupSelect03" aria-label="Example select with button addon">
            <option defaultValue="Choose...">Choose...</option>
            <option value="1">One</option>
            <option value="2">Two</option>
            <option value="3">Three</option>
        </Form.Select>
    </InputGroup>
    <InputGroup>
            <Form.Select id="inputGroupSelect04" aria-label="Example select with button addon">
                <option defaultValue="Choose...">Choose...</option>
                <option value="1">One</option>
                <option value="2">Two</option>
                <option value="3">Three</option>
            </Form.Select>
            <button className="btn btn-outline-secondary" type="button">Button</button>
        </InputGroup>
        <InputGroup>
                <Form.Label className="input-group-text" htmlFor="inputGroupFile01">Upload</Form.Label>
                <Form.Control type="file" id="inputGroupFile01" />
            </InputGroup>
            <InputGroup>
                <Form.Control type="file" id="inputGroupFile02" />
                <Form.Label className="input-group-text" htmlFor="inputGroupFile02">Upload</Form.Label>
            </InputGroup>
            <InputGroup>
                <button className="btn btn-outline-primary" type="button" id="inputGroupFileAddon03">Button</button>
                <Form.Control type="file" id="inputGroupFile03" aria-describedby="inputGroupFileAddon03" aria-label="Upload" />
            </InputGroup>
            <InputGroup>
                <Form.Control type="file" id="inputGroupFile04" aria-describedby="inputGroupFileAddon04" aria-label="Upload" />
                <button className="btn btn-outline-success" type="button" id="inputGroupFileAddon04">Button</button>
            </InputGroup>`
            return (
                <React.Fragment>
                    <PrismCode
                        code={code}
                        language={'html'} />
                </React.Fragment>
            )
}

export { InputExampleCode, InputSizingCode, FileInputCode, InputGroupCode, InputGroupSizingCode, MultipleInputCode, ButtonCheckboxRadioCode, ButtonWithDropdownCode,CustomFormCode }