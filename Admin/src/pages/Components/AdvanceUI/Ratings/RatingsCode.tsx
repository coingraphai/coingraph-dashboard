import PrismCode from "Common/Prism";
// Basic Rater	

const basicRaterCode =
    `
<Rating initialValue={3} size={25} allowFraction />
`;

const BasicRaterExample = () => (
    <PrismCode
        code={basicRaterCode}
        language={("html")}
        plugins={["line-numbers"]}
    />
);


const customMsgCode =
    `
<Rating size={25} />
`;

const CustomMsgExample = () => (
    <PrismCode
        code={customMsgCode}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

const onHoverCode =
    `
<Rating size={25} initialValue={1} onPointerEnter={
    (customize:any) => setcustomize(customize)} 
    />`;

const OnHoverExample = () => (
    <PrismCode
        code={onHoverCode}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

const raterWithStepCode =
    `
<Rating initialValue={1.5} size={25} />
`;

const RaterWithStepExample = () => (
    <PrismCode
        code={raterWithStepCode}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

const readOnlyRaterCode =

    `<Rating size={25} initialValue={4.5} readonly iconsCount={16}/>`
    ;

const ReadOnlyRaterExample = () => (
    <PrismCode
        code={readOnlyRaterCode}
        language={("html")}
        plugins={["line-numbers"]}
    />
);


const reasetRaterCode =
    `
<div id="raterreset" className="align-middle d-inline">
    <Rating onClick={handleRating} initialValue={rating} size={25}/>
</div>
<span className="clear-rating"></span>
<Button id="raterreset-button" variant='light' size="sm" className="ms-2" onClick={handleReset}>
    Reset
</Button>

`;

const ResetRaterExample = () => (
    <PrismCode
        code={reasetRaterCode}
        language={("html")}
        plugins={["line-numbers"]}
    />
);

export { BasicRaterExample, CustomMsgExample, OnHoverExample, RaterWithStepExample, ReadOnlyRaterExample, ResetRaterExample };