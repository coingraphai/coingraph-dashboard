import PrismCode from "../../../../Common/Prism";

// Default Alerts
const alerts =
    `

<!-- Primary Alert -->
<Alert variant="primary" role="alert">
    <strong> Hi! </strong> A simple <b>Primary alert</b> —check it out!
 </Alert>

 <!-- Secondary Alert -->
<Alert variant="secondary" role="alert">
    <strong> How are you! </strong> A simple <b>secondary alert</b> —check it out!
 </Alert>

 <!-- Success Alert -->
<Alert variant="success" role="alert">
    <strong> Yey! Everything worked! </strong> A simple <b>success alert</b> —check it out!
 </Alert>

 <!-- Danger Alert -->
<Alert variant="danger" className="mb-xl-0" role="alert">
    <strong> Something is very wrong! </strong> A simple <b>danger alert</b> —check it out!
 </Alert>

 <!-- Warning Alert -->l   
<Alert variant="warning" role="alert">
    <strong> Uh oh, something went wrong </strong> A simple <b>warning alert</b> —check it out!
 </Alert>

 <!-- Info Alert -->
<Alert variant="info" role="alert">
    <strong>Don't forget' it !</strong> A simple <b>info alert</b> —check it out!
 </Alert>

 <!-- Light Alert -->
<Alert variant="light" role="alert">
    <strong>Mind Your Step!</strong> A simple <b>light alert</b> —check it out!
 </Alert>

 <!-- Dark Alert -->
<Alert variant="dark" className="text-body mb-0" role="alert">
    <strong>Did you know?</strong> A simple <b>dark alert</b> —check it out!
 </Alert>

`;

const AlertsExample = () => (
    <PrismCode
        code={alerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Borderless Alerts
const borderlessAlerts =
    `

<!-- Primary Alert -->
<Alert variant="primary" role="alert" className="border-0">
    <strong> Hi! </strong> A simple <b>Primary alert</b> —check it out!
 </Alert>

 <!-- Secondary Alert -->
<Alert variant="secondary" role="alert" className="border-0">
    <strong> How are you! </strong> A simple <b>secondary alert</b> —check it out!
 </Alert>

 <!-- Success Alert -->
<Alert variant="success" role="alert" className="border-0">
    <strong> Yey! Everything worked! </strong> A simple <b>success alert</b> —check it out!
 </Alert>

 <!-- Danger Alert -->
<Alert variant="danger" className="mb-xl-0 border-0" role="alert">
    <strong> Something is very wrong! </strong> A simple <b>danger alert</b> —check it out!
 </Alert>

 <!-- Warning Alert -->l   
<Alert variant="warning" role="alert" className="border-0">
    <strong> Uh oh, something went wrong </strong> A simple <b>warning alert</b> —check it out!
 </Alert>

 <!-- Info Alert -->
<Alert variant="info" role="alert" className="border-0">
    <strong>Don't forget' it !</strong> A simple <b>info alert</b> —check it out!
 </Alert>

 <!-- Light Alert -->
<Alert variant="light" role="alert" className="border-0">
    <strong>Mind Your Step!</strong> A simple <b>light alert</b> —check it out!
 </Alert>

 <!-- Dark Alert -->
<Alert variant="dark" className="text-body mb-0 border-0" role="alert">
    <strong>Did you know?</strong> A simple <b>dark alert</b> —check it out!
 </Alert>

`;

const BorderlessAlertsExample = () => (
    <PrismCode
        code={borderlessAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Dismissing Alerts
const dismissingAlerts =
    `

<!-- Primary Alert -->
<Alert variant="primary" role="alert" className="alert-dismissible">
    <strong> Hi! </strong> A simple <b>Dismissible Primary alert</b> —check it out!
    <button type="button" className="btn-close" />
 </Alert>

 <!-- Secondary Alert -->
<Alert variant="secondary" role="alert" className="alert-dismissible">
    <strong> How are you! </strong> A simple <b>Dismissible secondary alert</b> —check it out!
    <button type="button" className="btn-close" />
 </Alert>

 <!-- Success Alert -->
<Alert variant="success" role="alert" className="alert-dismissible">
    <strong> Yey! Everything worked! </strong> A simple <b>Dismissible success alert</b> —check it out!
    <button type="button" className="btn-close" />
 </Alert>

 <!-- Danger Alert -->
<Alert variant="danger" className="mb-xl-0 alert-dismissible" role="alert">
    <strong> Something is very wrong! </strong> A simple <b>Dismissible danger alert</b> —check it out!
    <button type="button" className="btn-close" />
 </Alert>

 <!-- Warning Alert -->l   
<Alert variant="warning" role="alert" className="alert-dismissible">
    <strong> Uh oh, something went wrong </strong> A simple <b>Dismissible warning alert</b> —check it out!
    <button type="button" className="btn-close" />
 </Alert>

 <!-- Info Alert -->
<Alert variant="info" role="alert" className="alert-dismissible">
    <strong>Don't forget' it !</strong> A simple <b>Dismissible info alert</b> —check it out!
    <button type="button" className="btn-close" />
 </Alert>

 <!-- Light Alert -->
<Alert variant="light" role="alert" className="alert-dismissible">
    <strong>Mind Your Step!</strong> A simple <b>Dismissible light alert</b> —check it out!
    <button type="button" className="btn-close" />
 </Alert>

 <!-- Dark Alert -->
<Alert variant="dark" className="text-body mb-0 alert-dismissible" role="alert">
    <strong>Did you know?</strong> A simple <b>Dismissible dark alert</b> —check it out!
    <button type="button" className="btn-close" />
 </Alert>

`;

const DismissingAlertsExample = () => (
    <PrismCode
        code={dismissingAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Link Color Alerts
const linkColorAlerts =
    `
<!-- Primary Alert -->
<Alert variant="primary" role="alert">
    A simple Primary alert with <Alert.Link href="#">an example link</Alert.Link>. Give it a click if you like    
 </Alert>

 <!-- Secondary Alert -->
<Alert variant="secondary" role="alert">
    A simple Secondary alert with <Alert.Link href="#">an example link</Alert.Link>. Give it a click if you like.    
 </Alert>

 <!-- Success Alert -->
<Alert variant="success" role="alert">
    A simple Success alert with <Alert.Link href="#">an example link</Alert.Link>. Give it a click if you like    
 </Alert>

 <!-- Danger Alert -->
<Alert variant="danger" role="alert">
    A simple Danger alert with <Alert.Link href="#">an example link</Alert.Link>. Give it a click if you like    
 </Alert>

 <!-- Warning Alert -->l   
<Alert variant="warning" role="alert">
    A simple Warning alert with <Alert.Link href="#">an example link</Alert.Link>. Give it a click if you like    
 </Alert>

 <!-- Info Alert -->
<Alert variant="info" role="alert">
    A simple Info alert with <Alert.Link href="#">an example link</Alert.Link>. Give it a click if you like    
 </Alert>

 <!-- Light Alert -->
<Alert variant="light" role="alert">
    A simple Light alert with <Alert.Link href="#">an example link</Alert.Link>. Give it a click if you like    
 </Alert>

 <!-- Dark Alert -->
<Alert variant="dark" className="text-body" role="alert">
    A simple Dark alert with <Alert.Link href="#" className="text-reset">an example link</Alert.Link>. Give it a click if you like.  
 </Alert>

`;

const LinkColorAlertsExample = () => (
    <PrismCode
        code={linkColorAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Live Alert Example
const liveAlert =
    `
<div id="liveAlertPlaceholder"></div>
<button type="button" className="btn btn-primary" id="liveAlertBtn">Show live alert</button>
`;

const LiveAlertExample = () => (
    <PrismCode
        code={liveAlert}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Outline Alerts
const outlineAlerts =
    `
<!-- Primary Alert -->
<h6>Primary Outline Alert</h6>
<Alert variant="primary" className="bg-body-secondary" role="alert" dismissible>
    <strong> Hi! </strong> - Outline <b>primary alert</b> example
</Alert>

<!-- Secondary Alert -->
<h6>Secondary Outline Alert</h6>
<Alert variant="secondary"  className="bg-body-secondary" role="alert" dismissible>
    <strong> How are you! </strong> - Outline <b>secondary alert</b> example
</Alert>

<!-- Success Alert -->
<h6>Success Outline Alert</h6>
<Alert variant="success" className="bg-body-secondary" role="alert" dismissible>
    <strong> Yey! Everything worked! </strong> - Outline <b>success alert</b> example
</Alert>

<!-- Danger Alert -->
<h6>Danger Outline Alert</h6>
<Alert variant="danger" className="bg-body-secondary mb-xl-0" role="alert" dismissible>
    <strong> Something is very wrong! </strong> - Outline <b>danger alert</b> example
</Alert>

<!-- Warning Alert -->
<h6>Warning Outline Alert</h6>
<Alert variant="warning" className="bg-body-secondary" role="alert" dismissible>
    <strong> Uh oh, something went wrong! </strong> - Outline <b>warning alert</b> example
</Alert>

<!-- Info Alert -->
<h6>Info Outline Alert</h6>
<Alert variant="info" className="bg-body-secondary" role="alert" dismissible>
    <strong>Don't forget' it !</strong> - Outline <b>info alert</b> example
</Alert>

<!-- Dark Alert -->
<h6>Dark Alert</h6>
<Alert variant="dark" className="text-body bg-body-secondary mb-0" role="alert" dismissible>
    <strong>Did you know?</strong> - Outline <b>dark alert</b> example
</Alert>

`;

const OutlineAlertsExample = () => (
    <PrismCode
        code={outlineAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Left Border Alerts
const leftBorderAlerts =
    `
< !--Primary Alert --> 
<h6>Primary Alert</h6>
<Alert variant="primary" className="alert-border-left" role="alert" dismissible>
    <i className="ri-user-smile-line me-3 align-middle fs-lg"></i>
    <strong> Primary </strong>- Left border alert
</Alert>

<!-- Secondary Alert -->
<h6>Secondary Alert</h6>
<Alert variant="secondary" className="alert-border-left" role="alert" dismissible>
    <i className="ri-check-double-line me-3 align-middle fs-lg"></i><strong>Secondary</strong> - Left border alert
</Alert>

<!-- Success Alert -->
<h6>Success Alert</h6>
<Alert variant="success" className="alert-border-left" role="alert" dismissible>
    <i className="ri-notification-off-line me-3 align-middle fs-lg"></i><strong>Success</strong> - Left border alert
</Alert>

<!-- Danger Alert -->
<h6>Danger Alert</h6>
<Alert variant="danger" className="alert-border-left mb-xl-0" role="alert" dismissible>
    <i className="ri-error-warning-line me-3 align-middle fs-lg"></i><strong>Danger</strong> - Left border alert
</Alert>

<!-- Warning Alert -->
<h6>Warning Alert</h6>
<Alert variant="warning" className="alert-border-left" role="alert" dismissible>
    <i className="ri-alert-line me-3 align-middle fs-lg"></i><strong>Warning</strong> - Left border alert
</Alert>

<!-- Info Alert -->
<h6>Info Alert</h6>
<Alert variant="info" className="alert-border-left" role="alert" dismissible>
    <i className="ri-airplay-line me-3 align-middle fs-lg"></i><strong>Info</strong> - Left border alert
</Alert>

<!-- Light Alert -->
<h6>Light Alert</h6>
<Alert variant="light" className="alert-border-left" role="alert" dismissible>
    <i className="ri-mail-line me-3 align-middle fs-lg"></i><strong>Light</strong>
    - Left border alert
</Alert>

<!-- Dark Alert -->
<h6>Dark Alert</h6>
<Alert variant="dark" className="text-body alert-border-left mb-0" role="alert" dismissible>
    <i className="ri-refresh-line me-3 align-middle fs-lg"></i><strong>Dark</strong>- Left border alert
</Alert>

`;

const LeftBorderAlertsExample = () => (
    <PrismCode
        code={leftBorderAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Label Icon Alerts
const labelIconAlerts =
    `
< !--Primary Alert --> 
<h6>Primary Alert</h6>
<Alert variant="primary" className="text-white bg-primary alert-label-icon" role="alert" closeVariant="white" dismissible>
    <i className="ri-user-smile-line label-icon"></i><strong>Primary</strong> -
    Label icon alert
</Alert>

< !--Secondary Alert --> 
<h6>Secondary Alert</h6>
<Alert variant="secondary" className="text-white bg-secondary alert-label-icon" role="alert" dismissible>
    <i className="ri-check-double-line label-icon"></i><strong>Secondary</strong>-Label icon alert
</Alert>

< !--Success Alert --> 
<h6>Success Alert</h6>
<Alert variant="success" className="text-white bg-success alert-label-icon" role="alert" dismissible>
    <i className="ri-notification-off-line label-icon"></i><strong>Success</strong>-Label icon alert
</Alert>

< !--Danger Alert --> 
<h6>Danger Alert</h6>
<Alert variant="danger" className="text-white bg-danger alert-label-icon mb-xl-0" role="alert" dismissible>
    <i className="ri-error-warning-line label-icon"></i><strong>Danger</strong>-Label icon alert
</Alert>

< !--Warning Alert --> 
<h6>Warning Alert</h6>
<Alert variant="warning" className="text-white bg-warning alert-label-icon" role="alert" dismissible>
    <i className="ri-alert-line label-icon"></i><strong>Warning</strong> - Label icon alert
</Alert>

< !--Info Alert --> 
<h6>Info Alert</h6>
<Alert variant="info" className="text-white bg-info alert-label-icon" role="alert" dismissible>
    <i className="ri-airplay-line label-icon"></i><strong>Info</strong> - Label icon alert
</Alert>

< !--Light Alert --> 
<h6>Light Alert</h6>
<Alert variant="light" className="text-body bg-light alert-label-icon" role="alert" dismissible>
    <i className="ri-mail-line label-icon"></i><strong>Light</strong> - Label icon alert
</Alert>

< !--Dark Alert --> 
<h6>Dark Alert</h6>
<Alert variant="dark" className="text-white bg-dark alert-label-icon mb-0" role="alert" dismissible>
    <i className="ri-refresh-line label-icon"></i><strong>Dark</strong> -Label icon alert
</Alert>

`;

const LabelIconAlertsExample = () => (
    <PrismCode
        code={labelIconAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Additional Content Alerts
const additionalContentAlerts =
    `
< !--Primary Alert -->
<h6>Primary Alert</h6>
<Alert variant="primary" className="alert-additional" role="alert" dismissible>
    <div className="alert-body">
        <div className="d-flex">
            <div className="flex-shrink-0 me-3">
                <i className="ri-error-warning-line fs-lg align-middle"></i>
            </div>
            <div className="flex-grow-1">
                <Alert.Heading as="h5">Well done !</Alert.Heading>
                <p className="mb-0">Aww yeah, you successfully read this important alert message. </p>
            </div>
        </div>
    </div>
    <div className="alert-content">
        <p className="mb-0">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>
    </div>
</Alert>

< !--Danger Alert -->     
<h6>Danger rolt</h6>
<Alert variant="danger" className="alert-additional mb-xl-0" role="alert" dismissible>
    <div className="alert-body">
        <div className="d-flex">
            <div className="flex-shrink-0 me-3">
                <i className="ri-alert-line fs-lg align-middle"></i>
            </div>
            <div className="flex-grow-1">
                <Alert.Heading as="h5">Something is very wrong!</Alert.Heading>
                <p className="mb-0">Change a few things up and try submitting again.</p>
            </div>
        </div>
    </div>
    <div className="alert-content">
        <p className="mb-0">Whenever you need to, be sure to use margin
            utilities to keep things nice and tidy.</p>
    </div>
</Alert>

< !--Success Alert --> 
<h6>Success Alert</h6>
<Alert variant="success" role="alert" className="alert-additional" dismissible>
    <div className="alert-body">
        <div className="d-flex">
            <div className="flex-shrink-0 me-3">
                <i className="ri-notification-off-line fs-lg align-middle"></i>
            </div>
            <div className="flex-grow-1">
                <Alert.Heading as="h5">Yey! Everything worked!</Alert.Heading>
                <p className="mb-0">This alert needs your attention, but it's not super important.</p>
            </div>
        </div>
    </div>
    <div className="alert-content">
        <p className="mb-0">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>
    </div>
</Alert>

< !--Warning Alert --> 
<h6>Warning Alert</h6>
<Alert variant="warning" className="alert-additional mb-0" role="alert" dismissible>
    <div className="alert-body">
        <div className="d-flex">
            <div className="flex-shrink-0 me-3">
                <i className="ri-alert-line fs-lg align-middle"></i>
            </div>
            <div className="flex-grow-1">
                <Alert.Heading as="h5">Uh oh, something went wrong!</Alert.Heading>
                <p className="mb-0">Better check yourself, you're not looking too good.</p>
            </div>
        </div>
    </div>
    <div className="alert-content">
        <p className="mb-0">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>
    </div>
</Alert>

`;

const AdditionalContentAlertsExample = () => (
    <PrismCode
        code={additionalContentAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Top Border with Outline Alerts
const topBorderwithOutlineAlerts =
    `
< !--Primary Alert -->
<h6>Primary Alert</h6>
<Alert variant="primary" className="alert-top-border" role="alert" dismissible>
    <i className="me-3 align-middle fs-lg text-primary ri-user-smile-line label-icon"></i><strong>Primary</strong> -
    Top border alert
</Alert>

< !--Secondary Alert -->
<h6>Secondary Alert</h6>
<Alert variant="secondary" className="alert-top-border" role="alert" dismissible>
    <i className="me-3 align-middle fs-lg text-secondary ri-check-double-line label-icon"></i><strong>Secondary</strong>-Top border alert
</Alert>

< !--Success Alert -->
<h6>Success Alert</h6>
<Alert variant="success" className="alert-top-border" role="alert" dismissible>
    <i className="me-3 align-middle fs-lg text-success ri-notification-off-line label-icon"></i><strong>Success</strong>-Top border alert
</Alert>

< !--Danger Alert -->
<h6>Danger Alert</h6>
<Alert variant="danger" className="alert-top-border mb-xl-0" role="alert" dismissible>
    <i className="me-3 align-middle fs-lg text-danger ri-error-warning-line label-icon"></i><strong>Danger</strong>-Top border alert
</Alert>

< !--Warning Alert -->
<h6>Warning Alert</h6>
<Alert variant="warning" className="alert-top-border" role="alert" dismissible>
    <i className="me-3 align-middle fs-lg text-warning ri-alert-line label-icon"></i><strong>Warning</strong> -Top border alert
</Alert>

< !--Info Alert -->
<h6>Info Alert</h6>
<Alert variant="info" className="alert-top-border" role="alert" dismissible>
    <i className="me-3 align-middle fs-lg text-info ri-airplay-line label-icon"></i><strong>Info</strong> -Top border alert
</Alert>

< !--Light Alert -->
<h6>Light Alert</h6>
<Alert variant="light" className="alert-top-border" role="alert" dismissible>
    <i className="me-3 align-middle fs-lg text-light ri-mail-line label-icon"></i><strong>Light</strong> -Top border alert
</Alert>

< !--Dark Alert -->
<h6>Dark Alert</h6>
<Alert variant="dark" className="alert-top-border mb-0" role="alert" dismissible>
    <i className="me-3 align-middle fs-lg text-dark ri-refresh-line label-icon"></i><strong>Dark</strong> -Top border alert
</Alert>

`;

const TopBorderwithOutlineAlertsExample = () => (
    <PrismCode
        code={topBorderwithOutlineAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Label Icon Arrow Alerts
const labelIconArrowAlerts =
    `
< !--Primary Alert -->
<h6>Primary Alert</h6>
<Alert variant="primary" className="alert-label-icon label-arrow" dismissible role="alert">
    <i className="ri-user-smile-line label-icon"></i><strong>Primary</strong> -
    Label icon arrow alert
</Alert>

< !--Secondary Alert -->
<h6>Secondary Alert</h6>
<Alert variant="secondary" className="alert-label-icon label-arrow" role="alert" dismissible>
    <i className="ri-check-double-line label-icon"></i><strong>Secondary</strong>-Top border alert
</Alert>

< !--Success Alert -->
<h6>Success Alert</h6>
<Alert variant="success" className="alert-label-icon label-arrow" role="alert" dismissible>
    <i className="ri-notification-off-line label-icon"></i><strong>Success</strong>-Top border alert
</Alert>

< !--Danger Alert -->
<h6>Danger Alert</h6>
<Alert variant="danger" className="alert-label-icon label-arrow mb-xl-0" role="alert" dismissible>
    <i className="ri-error-warning-line label-icon"></i><strong>Danger</strong>-Top border alert
</Alert>

< !--Warning Alert -->
<h6>Warning Alert</h6>
<Alert variant="warning" className="alert-label-icon label-arrow" role="alert" dismissible>
    <i className="ri-alert-line label-icon"></i><strong>Warning</strong> -Top border alert
</Alert>

< !--Info Alert -->
<h6>Info Alert</h6>
<Alert variant="info" className="alert-label-icon label-arrow" role="alert" dismissible>
    <i className="ri-airplay-line label-icon"></i><strong>Info</strong> -Top border alert
</Alert>

< !--Light Alert -->
<h6>Light Alert</h6>
<Alert variant="light" className="alert-label-icon label-arrow" role="alert" dismissible>
    <i className="ri-mail-line label-icon"></i><strong>Light</strong> -Top border alert
</Alert>

< !--Dark Alert -->
<h6>Dark Alert</h6>
<Alert variant="dark" className="alert-label-icon label-arrow mb-0" role="alert" dismissible>
    <i className="ri-refresh-line label-icon"></i><strong>Dark</strong> -Top border alert
</Alert>
`;

const LabelIconArrowAlertsExample = () => (
    <PrismCode
        code={labelIconArrowAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Rounded Label Icon Alerts
const roundedLabelIconAlerts =
    `
< !--Primary Alert -->
<h6>Primary Alert</h6>
<Alert variant="primary" className="alert-label-icon rounded-label" role="alert" dismissible>
    <i className="ri-user-smile-line label-icon"></i><strong>Primary</strong> -
    Rounded label alert
</Alert>

< !--Secondary Alert -->
<h6>Secondary Alert</h6>
<Alert variant="secondary" className="alert-label-icon rounded-label" role="alert" dismissible>
    <i className="ri-check-double-line label-icon"></i><strong>Secondary</strong>-Top border alert
</Alert>

< !--Success Alert -->
<h6>Success Alert</h6>
<Alert variant="success" className="alert-label-icon rounded-label" role="alert" dismissible>
    <i className="ri-notification-off-line label-icon"></i><strong>Success</strong>-Top border alert
</Alert>

< !--Danger Alert -->
<h6>Danger Alert</h6>
<Alert variant="danger" className="alert-label-icon rounded-label mb-xl-0" role="alert" dismissible>
    <i className="ri-error-warning-line label-icon"></i><strong>Danger</strong>-Top border alert
</Alert>

< !--Warning Alert -->
<h6>Warning Alert</h6>
<Alert variant="warning" className="alert-label-icon rounded-label" role="alert" dismissible>
    <i className="ri-alert-line label-icon"></i><strong>Warning</strong> -Top border alert
</Alert>

< !--Info Alert -->
<h6>Info Alert</h6>
<Alert variant="info" className="alert-label-icon rounded-label" role="alert" dismissible>
    <i className="ri-airplay-line label-icon"></i><strong>Info</strong> -Top border alert
</Alert>

< !--Light Alert -->
<h6>Light Alert</h6>
<Alert variant="light" className="alert-label-icon rounded-label" role="alert" dismissible>
    <i className="ri-mail-line label-icon"></i><strong>Light</strong> -Top border alert
</Alert>

< !--Dark Alert -->
<h6>Dark Alert</h6>
<Alert variant="dark" className="alert-label-icon rounded-label mb-0" role="alert" dismissible>
    <i className="ri-refresh-line label-icon"></i><strong>Dark</strong> -Top border alert
</Alert>
`;

const RoundedLabelIconAlertsExample = () => (
    <PrismCode
        code={roundedLabelIconAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Solid Alerts
const solidAlerts =
    `
< !--Primary Alert -->
<h6>Primary Solid Alert</h6>
<Alert variant="primary" className="border-primary bg-primary text-white" role="alert">
    <strong>Hi!</strong> - Solid <b>primary alert</b> example
</Alert>

< !--Secondary Alert -->
<h6>Secondary Solid Alert</h6>
<Alert variant="secondary" className="border-secondary bg-secondary text-white" role="alert">
    <strong>How are you!</strong> - Solid <b>secondary alert</b> example
</Alert>

< !--Success Alert -->
<h6>Success Solid Alert</h6>
<Alert variant="success" className="border-success bg-success text-white" role="alert">
    <strong>Yey! Everything worked! </strong> - Solid <b>success alert</b> example
</Alert>

< !--Danger Alert -->
<h6>Danger Solid Alert</h6>
<Alert variant="danger" className="border-danger bg-danger text-white mb-xl-0" role="alert">
    <strong>Something is very wrong!</strong> - Solid <b>danger alert</b> example
</Alert>
</Col>

<Col xl={6}>
< !--Warning Alert -->
<h6>Warning Solid Alert</h6>
<Alert variant="warning" className="border-warning bg-warning text-white" role="alert">
    <strong>Uh oh, something went wrong!</strong> - Solid <b>warning alert</b> example
</Alert>

< !--Info Alert -->
<h6>Info Solid Alert</h6>
<Alert variant="info" className="border-info bg-info text-white" role="alert">
    <strong>Don't forget' it !</strong> - Solid <b>info alert</b> example
</Alert>


< !--Light Alert -->
<h6>Light Solid Alert</h6>
<Alert variant="light" className="border-light bg-light text-body" role="alert">
    <strong>Mind Your Step!</strong> - Solid <b>secondary alert</b> example
</Alert>

< !--Dark Alert -->
<h6>Dark Solid Alert</h6>
<Alert variant="dark" className="border-dark bg-dark text-white mb-0" role="alert">
    <strong>Did you know?</strong> - Solid <b>dark alert</b> example
</Alert>
`;

const SolidAlertsExample = () => (
    <PrismCode
        code={solidAlerts}
        language={("html")}
        plugins={["line-numbers"]}
    />
);



export {
    AlertsExample, BorderlessAlertsExample, DismissingAlertsExample, LinkColorAlertsExample, LiveAlertExample, OutlineAlertsExample,
    LeftBorderAlertsExample, LabelIconAlertsExample, AdditionalContentAlertsExample, TopBorderwithOutlineAlertsExample,
    LabelIconArrowAlertsExample, RoundedLabelIconAlertsExample, SolidAlertsExample
};