import PrismCode from "../../../../Common/Prism";

// Default Buttons
const defaultButtons =
    `
<!-- Base Buttons -->
<Button variant='primary'>Primary</Button>
<Button variant='secondary'>Secondary</Button>
<Button variant='success'>Success</Button>
<Button variant='info'>Info</Button>
<Button variant='warning'>Warning</Button>
<Button variant='danger'>Danger</Button>
<Button variant='dark'>Dark</Button>
<Button variant='link'>Link</Button>
<Button variant='light'>Light</Button>
`;

const DefaultButtonsExample = () => (
    <PrismCode
        code={defaultButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Outline Buttons
const outlineButtons =
    `
<!-- Outline Buttons -->
<Button variant='outline-primary'>Primary</Button>
<Button variant='outline-secondary'>Secondary</Button>
<Button variant='outline-success'>Success</Button>
<Button variant='outline-info'>Info</Button>
<Button variant='outline-warning'>Warning</Button>
<Button variant='outline-danger'>Danger</Button>
<Button variant='outline-dark'>Dark</Button>
<Button variant='outline-light'>Light</Button>
`;

const OutlineButtonsExample = () => (
    <PrismCode
        code={outlineButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Rounded Buttons
const roundedButtons =
    `
<!-- rounded Buttons -->
<Button variant='primary' className="rounded-pill">Primary</Button>
<Button variant='secondary' className="rounded-pill">Secondary</Button>
<Button variant='success' className="rounded-pill">Success</Button>
<Button variant='info' className="rounded-pill">Info</Button>
<Button variant='warning' className="rounded-pill">Warning</Button>
<Button variant='danger' className="rounded-pill">Danger</Button>
<Button variant='dark' className="rounded-pill">Dark</Button>
<Button variant='light' className="rounded-pill">Light</Button>
`;

const RoundedButtonsExample = () => (
    <PrismCode
        code={roundedButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Subtle Buttons
const subtleButtons =
    `
<!-- Subtle Buttons -->
<Button variant="subtle-primary">Primary</Button>
<Button variant="subtle-secondary">Secondary</Button>
<Button variant="subtle-success">Success</Button>
<Button variant="subtle-info">Info</Button>
<Button variant="subtle-warning">Warning</Button>
<Button variant="subtle-danger">Danger</Button>
<Button variant="subtle-dark">Dark</Button>
`;

const SubtleButtonsExample = () => (
    <PrismCode
        code={subtleButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Ghost Buttons
const ghostButtons =
    `
<!-- Ghost Buttons -->
<Button variant="ghost-primary">Primary</Button>
<Button variant="ghost-secondary">Secondary</Button>
<Button variant="ghost-success">Success</Button>
<Button variant="ghost-info">Info</Button>
<Button variant="ghost-warning">Warning</Button>
<Button variant="ghost-danger">Danger</Button>
<Button variant="ghost-dark">Dark</Button>
`;

const GhostButtonsExample = () => (
    <PrismCode
        code={ghostButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Gradient Buttons
const gradientButtons =
    `
<!-- Gradient Buttons -->
<Button className='bg-gradient' variant="primary">Primary</Button>
<Button className='bg-gradient' variant="secondary">Secondary</Button>
<Button className='bg-gradient' variant="success">Success</Button>
<Button className='bg-gradient' variant="info">Info</Button>
<Button className='bg-gradient' variant="warning">Warning</Button>
<Button className='bg-gradient' variant="danger">Danger</Button>
<Button className='bg-gradient' variant="dark">Dark</Button>
<Button className='bg-gradient' variant="light">Light</Button>
`;

const GradientButtonsExample = () => (
    <PrismCode
        code={gradientButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Buttons with Label
const labelButtons =
    `
<!-- Buttons with Label -->
<Button className="btn-label" variant='primary'><i className="ri-user-smile-line label-icon align-middle fs-lg me-2"></i>Primary</Button>
<Button className="btn-label" variant='success'><i className="ri-check-double-line label-icon align-middle fs-lg me-2"></i>sSuccess</Button>
<Button className="btn-label" variant='warning'><i className="ri-error-warning-line label-icon align-middle fs-lg me-2 "></i>Warning</Button>

<!-- Rounded with Label -->
<Button type="button" variant="primary" className="btn-label rounded-pill"><i className="ri-user-smile-line label-icon align-middle rounded-pill fs-lg me-2"></i> Primary</Button>
<Button type="button" variant="success" className="btn-label rounded-pill"><i className="ri-check-double-line label-icon align-middle rounded-pill fs-lg me-2"></i> Success</Button>
<Button type="button" variant="warning" className="btn-label rounded-pill"><i className="ri-error-warning-line label-icon align-middle rounded-pill fs-lg me-2 "></i> Warning</Button>

<!-- Buttons with Label Right -->
<Button type="button" variant="primary" className="btn-label right"><i className="ri-user-smile-line label-icon align-middle fs-lg ms-2"></i> Primary</Button>
<Button type="button" variant="success" className="btn-label right rounded-pill"><i className="ri-check-double-line label-icon align-middle rounded-pill fs-lg ms-2"></i> Success</Button>
`;

const LabelButtonsExample = () => (
    <PrismCode
        code={labelButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Load More Buttons
const loadMoreButtons =
    `
<!-- Load More Buttons -->
<div className="hstack flex-wrap gap-2 mb-3 mb-lg-0">
    <Button variant="outline-primary" className="btn-load">
        <span className="d-flex align-items-center">
            <span className="spinner-border flex-shrink-0" role="status">
                <span className="visually-hidden">Loading...</span>
            </span>
            <span className="flex-grow-1 ms-2">
                Loading...
            </span>
        </span>
    </Button>
    <Button variant="success" type="button" className="btn-load">
        <span className="d-flex align-items-center">
            <span className="spinner-border flex-shrink-0" role="status">
                <span className="visually-hidden">Loading...</span>
            </span>
            <span className="flex-grow-1 ms-2">
                Loading...
            </span>
        </span>
    </Button>
    <Button variant="outline-secondary" type="button" className="btn-load">
        <span className="d-flex align-items-center">
            <span className="spinner-grow flex-shrink-0" role="status">
                <span className="visually-hidden">Loading...</span>
            </span>
            <span className="flex-grow-1 ms-2">
                Loading...
            </span>
        </span>
    </Button>
    <Button variant="danger" type="button" className="btn-load">
        <span className="d-flex align-items-center">
            <span className="spinner-grow flex-shrink-0" role="status">
                <span className="visually-hidden">Loading...</span>
            </span>
            <span className="flex-grow-1 ms-2">
                Loading...
            </span>
        </span>
    </Button>
</div>

<div className="d-flex flex-wrap gap-2 mb-3 mb-lg-0">
    <Button variant="outline-primary" className="btn-load">
        <span className="d-flex align-items-center">
            <span className="flex-grow-1 me-2">
                Loading...
            </span>
            <span className="spinner-border flex-shrink-0" role="status">
                <span className="visually-hidden">Loading...</span>
            </span>
        </span>
    </Button>
    <Button variant="success" type="button" className="btn-load">
        <span className="d-flex align-items-center">
            <span className="flex-grow-1 me-2">
                Loading...
            </span>
            <span className="spinner-border flex-shrink-0" role="status">
                <span className="visually-hidden">Loading...</span>
            </span>
        </span>
    </Button>
    <Button variant="outline-warning" type="button" className="btn-load">
        <span className="d-flex align-items-center">
            <span className="flex-grow-1 me-2">
                Loading...
            </span>
            <span className="spinner-grow flex-shrink-0" role="status">
                <span className="visually-hidden">Loading...</span>
            </span>
        </span>
    </Button>
    <Button variant="info" type="button" className="btn-load">
        <span className="d-flex align-items-center">
            <span className="flex-grow-1 me-2">
                Loading...
            </span>
            <span className="spinner-grow flex-shrink-0" role="status">
                <span className="visually-hidden">Loading...</span>
            </span>
        </span>
    </Button>
</div>
`;

const LoadMoreExample = () => (
    <PrismCode
        code={loadMoreButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Custom Toggle Buttons
const customToggleButtons =
    `
<!-- Custom Toggle Buttons -->
<Button variant="primary" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on"><i className="ri-alarm-line align-bottom"></i> Active</span>
    <span className="icon-off">Unactive</span>
</Button>

<Button variant="secondary" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on"><i className="ri-user-add-line align-bottom me-1"></i> Connect</span>
    <span className="icon-off"><i className="ri-check-fill align-bottom me-1"></i> Unconnect</span>
</Button>

<Button variant="success" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on"><i className="ri-thumb-up-line align-bottom me-1"></i> Yes</span>
    <span className="icon-off"><i className="ri-thumb-down-line align-bottom me-1"></i> No</span>
</Button>

<Button variant="warning" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on"><i className="ri-add-line align-bottom me-1"></i> Follow</span>
    <span className="icon-off"><i className="ri-user-unfollow-line align-bottom me-1"></i> Unfollow</span>
</Button>

<Button variant="danger" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on">On</span>
    <span className="icon-off">Off</span>
</Button>

<Button variant="dark" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on"><i className="ri-bookmark-line align-bottom me-1"></i> Bookmark</span>
    <span className="icon-off"><i className="ri-bookmark-3-fill align-bottom me-1"></i> Unbookmark</span>
</Button>

<Button variant="outline-primary" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on">Active</span>
    <span className="icon-off">Unactive</span>
</Button>

<Button variant="outline-secondary" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on"><i className="ri-add-line align-bottom me-1"></i> Follow</span>
    <span className="icon-off"><i className="ri-user-unfollow-line align-bottom me-1"></i> Unfollow</span>
</Button>

<Button variant="outline-success" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on">On</span>
    <span className="icon-off">Off</span>
</Button>

<Button variant="subtle-warning" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on">Follow</span>
    <span className="icon-off">Unfollow</span>
</Button>

<Button variant="subtle-danger" type="button" className="custom-toggle" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on">On</span>
    <span className="icon-off">Off</span>
</Button>

<Button variant="dark" type="button" className="custom-toggle active" onClick={(e) => toggleBtn(e.target)}>
    <span className="icon-on"><i className="ri-bookmark-line align-bottom"></i></span>
    <span className="icon-off"><i className="ri-bookmark-3-fill align-bottom"></i></span>
</Button>

`;

const CustomToggleExample = () => (
    <PrismCode
        code={customToggleButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Base class
const baseclass =
    `
<button type="button" className="btn">Base class</button>
`;

const BaseClassExample = () => (
    <PrismCode
        code={baseclass}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Custom sizing
const customsizing =
    `
<Button type="button" variant="primary" style={{ padding: ".25rem .5rem", fontSize: ".75rem" }}>Custom button</Button>
`;

const CustomsizingExample = () => (
    <PrismCode
        code={customsizing}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Buttons Sizes
const buttonsSizes =
    `
<!-- Large Button -->
<Button size='lg' variant='primary'>Large button</Button>
<Button size='lg' variant='light'>Large button</Button>

<!-- Small Button -->
<Button size='sm' variant='primary'>Small button</Button>
<Button size='sm' variant='light'>Small button</Button>
`;

const ButtonsSizesExample = () => (
    <PrismCode
        code={buttonsSizes}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Buttons Width
const buttonsWidth =
    `
<!-- Width Button -->
<Button variant='primary' className="w-xs">Xs</Button>
<Button variant='danger' className="w-sm">Small</Button>
<Button variant='warning' className="w-md">Medium</Button>
<Button variant='success' className="w-lg">Large</Button>
`;

const ButtonsWidthExample = () => (
    <PrismCode
        code={buttonsWidth}
        language={("html")}
        plugins={["line-numbers"]}
    />

);

// Buttons Tag
const tagButtons =
    `
<!-- Tag Buttons -->
<Button as="a" className="btn btn-primary" href="#" role="button">Link</Button>
<Button variant='success' value="Submit" type="submit">Button</Button>
<Button as='input' variant='info' type="button" value="Input" />
<Button as='input' variant='danger' type="submit" value="Submit" />
<Button as='input' variant='warning' type="reset" value="Reset" />
`;

const TagButtonsExample = () => (
    <PrismCode
        code={tagButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />

);

// Buttons Toggle Status
const buttonsToggleStatus =
    `
<!-- Buttons Toggle Status -->
<Button variant="primary" type="button" data-bs-toggle="button" aria-pressed="false">Single toggle</Button>
`;

const ButtonsToggleStatusExample = () => (
    <PrismCode
        code={buttonsToggleStatus}
        language={("html")}
        plugins={["line-numbers"]}
    />

);

// Buttons Grid
const buttonsGrid =
    `
<!-- Buttons Grid -->
<div className="d-grid gap-2">
    <Button variant="subtle-primary" type="button">Button</Button>
    <Button variant="subtle-primary" type="button">Button</Button>
</div>
`;

const ButtonsGridExample = () => (
    <PrismCode
        code={buttonsGrid}
        language={("html")}
        plugins={["line-numbers"]}
    />

);


// Checkbox & Radio Buttons
const checkboxRadioButtons =
    `
<!-- Checkbox Buttons -->
<ButtonGroup aria-label="Basic checkbox toggle button group">
    <input type="checkbox" className="btn-check" id="btncheck1" defaultChecked />
    <Button as='label' variant='primary' className="mb-0" htmlFor="btncheck1">Checkbox 1</Button>

    <input type="checkbox" className="btn-check" id="btncheck2" />
    <Button as='label' variant='primary' className="mb-0" htmlFor="btncheck2">Checkbox 2</Button>

    <input type="checkbox" className="btn-check" id="btncheck3" />
    <Button as='label' variant='primary' className="mb-0" htmlFor="btncheck3">Checkbox 3</Button>
</ButtonGroup>

<!-- Radio Buttons -->
<ButtonGroup aria-label="Basic radio toggle button group">
    <input type="radio" className="btn-check" name="btnradio" id="btnradio1" defaultChecked />
    <Button as='label' variant='outline-secondary' className="mb-0" htmlFor="btnradio1">Radio 1</Button>

    <input type="radio" className="btn-check" name="btnradio" id="btnradio2" />
    <Button as='label' variant='outline-secondary' className="mb-0" htmlFor="btnradio2">Radio 2</Button>

    <input type="radio" className="btn-check" name="btnradio" id="btnradio3" />
    <Button as='label' variant='outline-secondary' className="mb-0" htmlFor="btnradio3">Radio 3</Button>
</ButtonGroup>
`;

const CheckboxRadioButtonsExample = () => (
    <PrismCode
        code={checkboxRadioButtons}
        language={("html")}
        plugins={["line-numbers"]}
    />

);

// Buttons Group
const buttonsGroup =
    `
<!-- Buttons Group -->
<ButtonGroup aria-label="Basic example">
    <Button variant="primary">Left</Button>
    <Button variant="primary">Middle</Button>
    <Button variant="primary">Right</Button>
</ButtonGroup>

<ButtonGroup className="mt-4 mt-sm-0" aria-label="Basic example">
    <Button variant='light' className="btn-icon"><i className="ri-align-right"></i></Button>
    <Button variant='light' className="btn-icon"><i className="ri-align-center"></i></Button>
    <Button variant='light' className="btn-icon"><i className="ri-align-left"></i></Button>
</ButtonGroup>

`;

const ButtonsGroupExample = () => (
    <PrismCode
        code={buttonsGroup}
        language={("html")}
        plugins={["line-numbers"]}
    />

);

// Icon Group
const iconGroup =
    `
<!-- Buttons Group -->
<Button variant='primary' className='btn-icon'><i className="ri-map-pin-line"></i></Button>
<Button variant='danger' className='btn-icon'><i className="ri-delete-bin-5-line"></i></Button>
<Button variant='success' className='btn-icon'><i className="ri-check-double-line"></i></Button>
<Button variant='light' className='btn-icon'><i className="ri-brush-2-fill"></i></Button>

<Button variant='outline-primary' className='btn-icon'><i className="ri-24-hours-fill"></i></Button>
<Button variant='outline-danger' className='btn-icon'><i className="ri-customer-service-2-line"></i></Button>
<Button variant='outline-success' className='btn-icon'><i className="ri-mail-send-line"></i></Button>
<Button variant='outline-warning' className='btn-icon'><i className="ri-menu-2-line"></i></Button>

`;

const IconGroupExample = () => (
    <PrismCode
        code={iconGroup}
        language={("html")}
        plugins={["line-numbers"]}
    />

);

// Buttons Toolbar
const buttonsToolbar =
    `
<!-- Buttons Toolbar -->
<ButtonToolbar aria-label="Toolbar with button groups">
    <ButtonGroup className="me-2" aria-label="First group">
        <Button variant='light'>1</Button>
        <Button variant='light'>2</Button>
        <Button variant='light'>3</Button>
        <Button variant='light'>4</Button>
    </ButtonGroup>
    <ButtonGroup className="me-2" aria-label="Second group">
        <Button variant="light">5</Button>
        <Button variant="light">6</Button>
        <Button variant="light">7</Button>
    </ButtonGroup>
    <ButtonGroup aria-label="Third group">
        <Button variant="light">8</Button>
    </ButtonGroup>
</ButtonToolbar>

`;

const ButtonsToolbarExample = () => (
    <PrismCode
        code={buttonsToolbar}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Buttons Toolbar
const groupButtonsSizing =
    `
<!-- Group Buttons Sizing -->
<ButtonGroup size='lg' aria-label="Basic example">
    <Button variant="primary">Left</Button>
    <Button variant="primary">Middle</Button>
    <Button variant="primary">Right</Button>
</ButtonGroup>
<ButtonGroup className="mt-2" aria-label="Basic example">
    <Button variant="light">Left</Button>
    <Button variant="light">Middle</Button>
    <Button variant="light">Right</Button>
</ButtonGroup>
<ButtonGroup size='sm' className="mt-2" aria-label="Basic example">
    <Button variant="secondary">Left</Button>
    <Button variant="secondary">Middle</Button>
    <Button variant="secondary">Right</Button>
</ButtonGroup>

`;

const GroupButtonsSizingExample = () => (
    <PrismCode
        code={groupButtonsSizing}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Buttons Toolbar
const verticalVariation =
    `
<!-- Vertical Variation -->
<ButtonGroup aria-label="Button group with nested dropdown">
    <Button variant="primary">1</Button>
    <Button variant="primary">2</Button>
    <Dropdown bsPrefix="btn-group">
        <Dropdown.Toggle id="btnGroupDrop1" variant="primary" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown
        </Dropdown.Toggle>
        <Dropdown.Menu as="ul" aria-labelledby="btnGroupDrop1">
            <li><Dropdown.Item href="#">Dropdown link</Dropdown.Item></li>
            <li><Dropdown.Item href="#">Dropdown link</Dropdown.Item></li>
        </Dropdown.Menu>
    </Dropdown>
</ButtonGroup>

<ButtonGroup vertical role="group" aria-label="Vertical button group">
    <Button variant="light">Button</Button>
    <Dropdown>
        <Dropdown.Toggle id="btnGroupDrop1" variant="light">
            Dropdown
        </Dropdown.Toggle>
        <Dropdown.Menu as="ul" className="dropdown-menu" aria-labelledby="btnGroupVerticalDrop1">
            <li><Dropdown.Item href="#">Dropdown link</Dropdown.Item></li>
            <li><Dropdown.Item href="#">Dropdown link</Dropdown.Item></li>
        </Dropdown.Menu>
    </Dropdown>
    <Button variant='light'>Button</Button>
    <Button variant='light'>Button</Button>
</ButtonGroup>

<ButtonGroup vertical aria-label="Vertical radio toggle button group">
    <input type="radio" className="btn-check" name="vbtn" id="vbtn-radio1" defaultChecked />
    <Button as='label' variant="outline-secondary" htmlFor="vbtn-radio1">Radio 1</Button>
    <input type="radio" className="btn-check" name="vbtn" id="vbtn-radio2" />
    <Button as='label' variant="outline-secondary" htmlFor="vbtn-radio2">Radio 2</Button>
    <input type="radio" className="btn-check" name="vbtn" id="vbtn-radio3" />
    <Button as='label' variant="outline-secondary" htmlFor="vbtn-radio3">Radio 3</Button>
</ButtonGroup>

`;

const VerticalVariationExample = () => (
    <PrismCode
        code={verticalVariation}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Focus Rin
const focusRin =
    `
<Link to="#!"
className="d-inline-flex focus-ring py-1 px-2 text-decoration-none border rounded-2">
Focus ring</Link>

<!--custom focus ring color-->
<Link to="#!"
className="d-inline-flex focus-ring-primary focus-ring py-1 px-2 text-decoration-none border rounded-2">
Custom focus ring</Link>

<!---custom blurry offset focus ring-->
<Link to="#!"
className="d-inline-flex focus-ring py-1 px-2 text-decoration-none border rounded-2">
Blurry offset focus ring</Link>

`;

const FocusRinExample = () => (
    <PrismCode
        code={focusRin}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Focus Ring Utilities
const focusRingUtilities =
    `
<p><Link to="#!"className="d-inline-flex focus-ring focus-ring-primary py-1 px-2 text-decoration-none border rounded-2">Primary focus</Link></p>
<p><Link to="#!"className="d-inline-flex focus-ring focus-ring-secondary py-1 px-2 text-decoration-none border rounded-2">Secondary focus</Link></p>
<p><Link to="#!"className="d-inline-flex focus-ring focus-ring-success py-1 px-2 text-decoration-none border rounded-2">Success focus</Link></p>
<p><Link to="#!"className="d-inline-flex focus-ring focus-ring-danger py-1 px-2 text-decoration-none border rounded-2">Danger focus</Link></p>

<p><Link to="#!"className="d-inline-flex focus-ring focus-ring-warning py-1 px-2 text-decoration-none border rounded-2">Warning focus</Link></p>
<p><Link to="#!"className="d-inline-flex focus-ring focus-ring-info py-1 px-2 text-decoration-none border rounded-2">Info focus</Link></p>
<p><Link to="#!"className="d-inline-flex focus-ring focus-ring-light py-1 px-2 text-decoration-none border rounded-2">Light focus</Link></p>
<p><Link to="#!"className="d-inline-flex focus-ring focus-ring-dark py-1 px-2 text-decoration-none border rounded-2">Dark focus</Link></p>

`;

const FocusRingUtilitiesExample = () => (
    <PrismCode
        code={focusRingUtilities}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

export {
    DefaultButtonsExample, OutlineButtonsExample, RoundedButtonsExample, SubtleButtonsExample, GhostButtonsExample,
    GradientButtonsExample, LabelButtonsExample, LoadMoreExample, CustomToggleExample, BaseClassExample, ButtonsSizesExample,
    ButtonsWidthExample, TagButtonsExample, ButtonsToggleStatusExample, ButtonsGridExample, CheckboxRadioButtonsExample,
    ButtonsGroupExample, IconGroupExample, ButtonsToolbarExample, GroupButtonsSizingExample, VerticalVariationExample,
    FocusRinExample, FocusRingUtilitiesExample, CustomsizingExample
};