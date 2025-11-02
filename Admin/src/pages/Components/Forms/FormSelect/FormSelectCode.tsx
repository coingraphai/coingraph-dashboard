import PrismCode from 'Common/Prism'
import React from 'react'

const DefaultSelectCode = () => {
    const code = `<Form.Select className="mb-3" aria-label="Default select example">
    <option defaultValue="Select your Status">Select your Status </option>
    <option value="1">Declined Payment</option>
    <option value="2">Delivery Error</option>
    <option value="3">Wrong Amount</option>
</Form.Select>
<Form.Select className="rounded-pill mb-3" aria-label="Default select example">
    <option defaultValue="Search for services">Search for services</option>
    <option value="1">Information Architecture</option>
    <option value="2">UI/UX Design</option>
    <option value="3">Back End Development</option>
</Form.Select>
<Form.Select aria-label="Disabled select example" disabled>
    <option defaultValue="Open this select menu (Disabled)">Open this select menu (Disabled)</option>
    <option value="1">One</option>
    <option value="2">Two</option>
    <option value="3">Three</option>
</Form.Select>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>

    )
};

const MenuSizeCode = () => {
    const code = `<Form.Select multiple aria-label="multiple select example">
    <option defaultValue="Open this select menu (multiple select option)">Open this select menu (multiple select option)</option>
    <option value="1">One</option>
    <option value="2">Two</option>
    <option value="3">Three</option>
</Form.Select>
<Form.Select multiple aria-label="multiple select example">
        <option defaultValue="Open this select menu (select menu size)">Open this select menu (select menu size)</option>
        <option value="1">One</option>
        <option value="2">Two</option>
        <option value="3">Three</option>
        <option value="4">Four</option>
        <option value="5">Five</option>
</Form.Select>`
return (
    <React.Fragment>
        <PrismCode
            code={code}
            language={'html'} />
    </React.Fragment>

)
};

const SelectSizeCode = () => {
    const code = `<Form.Select className="form-select-sm" aria-label=".form-select-sm example">
    <option defaultValue="Open this select menu">Open this select menu</option>
    <option value="1">One</option>
    <option value="2">Two</option>
    <option value="3">Three</option>
</Form.Select>
<Form.Select aria-label=".form-select-sm example">
    <option defaultValue="Open this select menu">Open this select menu</option>
    <option value="1">One</option>
    <option value="2">Two</option>
    <option value="3">Three</option>
</Form.Select>
<Form.Select className="form-select-lg" aria-label=".form-select-lg example">
    <option defaultValue="Open this select menu">Open this select menu</option>
    <option value="1">One</option>
    <option value="2">Two</option>
    <option value="3">Three</option>
</Form.Select>`
return (
    <React.Fragment>
        <PrismCode
            code={code}
            language={'html'} />
    </React.Fragment>

)
}

export { DefaultSelectCode, MenuSizeCode, SelectSizeCode }