import PrismCode from "../../../../Common/Prism";

// Default Badges
const defaultBadges =
    `
<Badge bg="primary">Primary</Badge>
<Badge bg="secondary">Secondary</Badge>
<Badge bg="success">Success</Badge>
<Badge bg="info">Info</Badge>
<Badge bg="warning">Warning</Badge>
<Badge bg="danger">Danger</Badge>
<Badge bg="dark">Dark</Badge>
<Badge bg="light" className=" text-body">Light</Badge>
`;

const DefaultBadgesExample = () => (
    <PrismCode
        code={defaultBadges}
        language={("html")}
        plugins={["line-numbers"]}
    />
);


// Rounded Pill Badges
const roundedPillBadges =
    `
<Badge pill bg="primary">Primary</Badge>
<Badge pill bg="secondary">Secondary</Badge>
<Badge pill bg="success">Success</Badge>
<Badge pill bg="info">Info</Badge>
<Badge pill bg="warning">Warning</Badge>
<Badge pill bg="danger">Danger</Badge>
<Badge pill bg="dark">Dark</Badge>
<Badge pill bg="light" className="text-body">Light</Badge>
`;

const RoundedPillBadgesExample = () => (
    <PrismCode
        code={roundedPillBadges}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Subtle Badges
const subtleBadges =
    `
<Badge text="primary" bg="primary-subtle">Primary</Badge>
<Badge text="secondary" bg="secondary-subtle">Secondary</Badge>
<Badge text="success" bg="success-subtle">Success</Badge>
<Badge text="info" bg="info-subtle">Info</Badge>
<Badge text="warning" bg="warning-subtle">Warning</Badge>
<Badge text="danger" bg="danger-subtle">Danger</Badge>
<Badge text="dark" bg="dark-subtle">Dark</Badge>
<Badge text="light" bg="light-subtle" className=" text-body">Light</Badge>
`;

const SubtleBadgesExample = () => (
    <PrismCode
        code={subtleBadges}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Rounded Pill Badges with subtle effect
const roundedPillBadgeswithsubtleeffect =
    `
<Badge pill text="primary" bg="primary-subtle">Primary</Badge>
<Badge pill text="secondary" bg="secondary-subtle">Secondary</Badge>
<Badge pill text="success" bg="success-subtle">Success</Badge>
<Badge pill text="info" bg="info-subtle">Info</Badge>
<Badge pill text="warning" bg="warning-subtle">Warning</Badge>
<Badge pill text="danger" bg="danger-subtle">Danger</Badge>
<Badge pill text="dark" bg="dark-subtle">Dark</Badge>
<Badge pill text="light" bg="light-subtle" className=" text-body">Light</Badge>
`;

const RoundedPillBadgeswithsubtleeffectExample = () => (
    <PrismCode
        code={roundedPillBadgeswithsubtleeffect}
        language={("html")}
        plugins={["line-numbers"]}
    />
);


// Outline Badges
const outlineBadges =
    `
<Badge bg="body-secondary" text="primary" className="border border-primary">Primary</Badge>
<Badge bg="body-secondary" text="secondary" className="border border-secondary">Secondary</Badge>
<Badge bg="body-secondary" text="success" className="border border-success">Success</Badge>
<Badge bg="body-secondary" text="info" className="border border-info">Info</Badge>
<Badge bg="body-secondary" text="warning" className="border border-warning">Warning</Badge>
<Badge bg="body-secondary" text="danger" className="border border-danger">Danger</Badge>
<Badge bg="body-secondary" className="border border-dark text-body">Dark</Badge>
<Badge bg="body-secondary" className="border border-light text-body">Light</Badge>
`;

const OutlineBadgesExample = () => (
    <PrismCode
        code={outlineBadges}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Outline Pill Badges
const outlinePillBadges =
    `
<Badge pill bg="body-secondary" text="primary" className="border border-primary">Primary</Badge>
<Badge pill bg="body-secondary" text="secondary" className="border border-secondary">Secondary</Badge>
<Badge pill bg="body-secondary" text="success" className="border border-success">Success</Badge>
<Badge pill bg="body-secondary" text="info" className="border border-info">Info</Badge>
<Badge pill bg="body-secondary" text="warning" className="border border-warning">Warning</Badge>
<Badge pill bg="body-secondary" text="danger" className="border border-danger">Danger</Badge>
<Badge pill bg="body-secondary" className="border border-dark text-body">Dark</Badge>
<Badge pill bg="body-secondary" className="border border-light text-body">Light</Badge>
`;

const OutlinePillBadgesExample = () => (
    <PrismCode
        code={outlinePillBadges}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Subtle Border Badges
const subtleBorderBadges =
    `
<Badge bg="primary-subtle" text="primary" className="badge-border">Primary</Badge>
<Badge bg="secondary-subtle" text="secondary" className="badge-border">Secondary</Badge>
<Badge bg="success-subtle" text="success" className="badge-border">Success</Badge>
<Badge bg="info-subtle" text="info" className="badge-border">Info</Badge>
<Badge bg="warning-subtle" text="warning" className="badge-border">Warning</Badge>
<Badge bg="danger-subtle" text="danger" className="badge-border">Danger</Badge>
<Badge bg="dark-subtle" className="badge-border text-body">Dark</Badge>
<Badge bg="light-subtle" className="badge-border text-body">Light</Badge>
`;

const SubtleBorderBadgesExample = () => (
    <PrismCode
        code={subtleBorderBadges}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Gradient Badges
const gradientBadges =
    `
<Badge className="badge-gradient-primary">Primary</Badge>
<Badge className="badge-gradient-secondary">Secondary</Badge>
<Badge className="badge-gradient-success">Success</Badge>
<Badge className="badge-gradient-danger">Danger</Badge>
<Badge className="badge-gradient-warning">Warning</Badge>
<Badge className="badge-gradient-info">Info</Badge>
<Badge className="badge-gradient-dark">Dark</Badge>
`;

const GradientBadgesExample = () => (
    <PrismCode
        code={gradientBadges}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Button Position Badges
const buttonPositionBadges =
    `
<Button type="button" variant="primary" className="position-relative">Mails
    <Badge pill bg="success" className="position-absolute top-0 start-100 translate-middle">+99
        <span className="visually-hidden">unread messages</span></Badge>
</Button>

<Button type="button" variant="light" className="position-relative">
    Alerts <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle border border-light rounded-circle p-1"><span className="visually-hidden">unread messages</span></Badge>
</Button>

<Button type="button" variant="primary" className="position-relative p-0 avatar-xs rounded">
    <span className="avatar-title bg-transparent">
        <i className="bx bxs-envelope"></i>
    </span>
    <Badge bg="danger" className="position-absolute top-0 start-100 translate-middle border border-light rounded-circle p-1"><span className="visually-hidden">unread messages</span></Badge>
</Button>

<Button type="button" variant="light" className="position-relative p-0 avatar-xs rounded-circle">
    <span className="avatar-title bg-transparent text-reset">
        <i className="bx bx-menu"></i>
    </span>
    <Badge bg="success" className="position-absolute top-0 start-100 translate-middle border border-light rounded-circle p-1"><span className="visually-hidden">unread messages</span></Badge>
</Button>
`;

const ButtonPositionBadgesExample = () => (
    <PrismCode
        code={buttonPositionBadges}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Badges With Button
const badgesWithButton =
    `
<div className="d-flex flex-wrap gap-2">
    <Button variant="primary" type="button">
        Notifications <Badge bg="success" className="ms-1">4</Badge>
    </Button>
    <Button variant="success" type="button">
        Messages <Badge bg="danger" className="ms-1">2</Badge>
    </Button>
    <Button variant="outline-secondary" type="button">
        Draft <Badge bg="success" className="ms-1">2</Badge>
    </Button>
</div>
`;

const BadgesWithButtonExample = () => (
    <PrismCode
        code={badgesWithButton}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

// Badges with Heading
const badgeswithHeading =
    `
<h1>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h1>
<h2>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h2>
<h3>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h3>
<h4>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h4>
<h5>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h5>
<h6>Example heading <Badge bg="secondary" className="align-middle">New</Badge></h6>
`;

const BadgeswithHeadingExample = () => (
    <PrismCode
        code={badgeswithHeading}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

export {
    DefaultBadgesExample, RoundedPillBadgesExample, SubtleBadgesExample, RoundedPillBadgeswithsubtleeffectExample,
    OutlineBadgesExample, OutlinePillBadgesExample, SubtleBorderBadgesExample, GradientBadgesExample,
    ButtonPositionBadgesExample, BadgesWithButtonExample, BadgeswithHeadingExample
};