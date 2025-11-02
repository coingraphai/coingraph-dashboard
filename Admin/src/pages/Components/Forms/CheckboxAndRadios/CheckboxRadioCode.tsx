import PrismCode from 'Common/Prism'
import React from 'react'

const CheckboxsCode = () => {
    const code = `<!-- Base Example -->
    <Form.Check type="checkbox" id="formCheck1" />
     <label className="form-check-label" htmlFor="formCheck1">
         Default checkbox
     </label>
    <Form.Check type="checkbox" id="formCheck2" defaultChecked />
     <label className="form-check-label" htmlFor="formCheck1">
         Checked checkbox
     </label>

     <!-- Disabled Checkbox -->

     <Form.Check type="checkbox" value="" id="flexCheckDisabled" disabled />
        <label className="form-check-label text-muted" htmlFor="flexCheckDisabled">
            Disabled checkbox
        </label>
    <Form.Check type="checkbox" id="flexCheckCheckedDisabled" defaultValue="" disabled defaultChecked />
        <label className="form-check-label text-muted" htmlFor="flexCheckCheckedDisabled">
            Disabled checked checkbox
        </label>
        <Form.Check type="checkbox" name="formCheckboxRight" id="formCheckboxRight1" defaultChecked />
            <label className="form-check-label" htmlFor="formCheckboxRight1">
                Form Radio Right
            </label>
        <Form.Check type="checkbox" value="" id="flexCheckCheckedRightDisabled" defaultChecked disabled />
                <label className="form-check-label text-muted" htmlFor="flexCheckCheckedRightDisabled">
                    Disabled checked checkbox
                </label>
     
    <!-- Indeterminate -->
    
    <Form.Check type="checkbox" value="" id="defaultIndeterminateCheck" />
        <label className="form-check-label" htmlFor="defaultIndeterminateCheck">
            Indeterminate checkbox
        </label>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const CustomCheckboxCode = () => {
    const code = `<!-- Custom Checkboxes Color -->
    <div className="form-check mb-3">
        <Form.Check type="checkbox" id="formCheck6" defaultChecked />
        <label htmlFor="formCheck6">
            Checkbox Primary
        </label>
    </div>
    <div className="form-check form-check-secondary mb-3">
        <Form.Check type="checkbox" id="formCheck7" defaultChecked />
        <label htmlFor="formCheck7">
            Checkbox Secondary
        </label>
    </div>
    <div className="form-check form-check-success mb-3">
        <Form.Check type="checkbox" id="formCheck8" defaultChecked />
        <label htmlFor="formCheck8">
            Checkbox Success
        </label>
    </div>
    <div className="form-check form-check-warning mb-3">
        <Form.Check type="checkbox" id="formCheck9" defaultChecked />
        <label htmlFor="formCheck9">
            Checkbox Warning
        </label>
    </div>
    <div className="form-check form-check-danger mb-3">
        <Form.Check type="checkbox" id="formCheck10" defaultChecked />
        <label htmlFor="formCheck10">
            Checkbox Danger
        </label>
    </div>
    <div className="form-check form-check-info mb-3">
        <Form.Check type="checkbox" id="formCheck11" defaultChecked />
        <label htmlFor="formCheck11">
            Checkbox Info
        </label>
    </div>
    <div className="form-check form-check-dark">
        <Form.Check type="checkbox" id="formCheck12" defaultChecked />
        <label htmlFor="formCheck12">
            Checkbox Dark
        </label>
    </div>
    
    <!-- Custom Outline Checkboxes -->
    
    <div className="form-check form-check-outline form-check-primary mb-3">
        <Form.Check type="checkbox" id="formCheck13" defaultChecked />
        <label className="form-check-label" htmlFor="formCheck13">
            Checkbox Outline Primary
        </label>
    </div>
    <div className="form-check form-check-outline form-check-secondary mb-3">
        <Form.Check type="checkbox" id="formCheck14" defaultChecked />
        <label className="form-check-label" htmlFor="formCheck14">
            Checkbox Outline Secondary
        </label>
    </div>
    <div className="form-check form-check-outline form-check-success mb-3">
        <Form.Check type="checkbox" id="formCheck15" defaultChecked />
        <label className="form-check-label" htmlFor="formCheck15">
            Checkbox Outline Success
        </label>
    </div>
    <div className="form-check form-check-outline form-check-warning mb-3">
        <Form.Check type="checkbox" id="formCheck16" defaultChecked />
        <label className="form-check-label" htmlFor="formCheck16">
            Checkbox Outline Warning
        </label>
    </div>
    <div className="form-check form-check-outline form-check-danger mb-3">
        <Form.Check type="checkbox" id="formCheck17" defaultChecked />
        <label className="form-check-label" htmlFor="formCheck17">
            Checkbox Outline Danger
        </label>
    </div>
    <div className="form-check form-check-outline form-check-info mb-3">
        <Form.Check type="checkbox" id="formCheck18" defaultChecked />
        <label className="form-check-label" htmlFor="formCheck18">
            Checkbox Outline Info
        </label>
    </div>
    <div className="form-check form-check-outline form-check-dark">
        <Form.Check type="checkbox" id="formCheck19" defaultChecked />
        <label className="form-check-label" htmlFor="formCheck19">
            Checkbox Outline Dark
        </label>
    </div>
    </label>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const RadiosCode = () => {
    const code = `<!-- Base Radios -->
    <Form.Check type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
        <label htmlFor="flexRadioDefault1">
            Default radio
        </label>
        <Form.Check type="radio" name="flexRadioDefault" id="flexRadioDefault2" defaultChecked />
            <label htmlFor="flexRadioDefault2">
                Default checked radio
            </label>
            
            <!-- Disabled Radios -->
            
            <Form.Check type="radio" name="flexRadioDisabled" id="flexRadioDisabled" disabled />
                <label htmlFor="flexRadioDisabled" className='text-muted'>
                    Disabled radio
                </label>
            <Form.Check type="radio" name="flexRadioDisabled" id="flexRadioCheckedDisabled" defaultChecked disabled />
                <label htmlFor="flexRadioCheckedDisabled" className='text-muted'>
                    Disabled checked radio
                </label>
                
                <!-- Form Radio Right -->
                
                <Form.Check type="radio" name="formradioRight" id="formradioRight1" />
                    <label htmlFor="formradioRight1">
                        Form Radio Right
                    </label>
                <Form.Check type="radio" value="" name="formradioRight" id="flexCheckCheckedDisabled2" defaultChecked disabled />
                    <label htmlFor="flexCheckCheckedDisabled2" className='text-muted'>
                        Disabled checked radio
                    </label>
                    `
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const CustomRadioCode = () => {
    const code = `<!-- Custom Radio Color -->
    <div className="form-check form-radio-primary mb-3">
        <Form.Check type="radio" name="formradiocolor1" id="formradioRight5" defaultChecked />
        <label htmlFor="formradioRight5">
            Radio Primary
        </label>
    </div>

    <div className="form-check form-radio-secondary mb-3">
        <Form.Check type="radio" name="formradiocolor2" id="formradioRight6" defaultChecked />
        <label htmlFor="formradioRight6">
            Radio Secondary
        </label>
    </div>

    <div className="form-check form-radio-success mb-3">
        <Form.Check type="radio" name="formradiocolor3" id="formradioRight7" defaultChecked />
        <label htmlFor="formradioRight7">
            Radio Success
        </label>
    </div>

    <div className="form-check form-radio-warning mb-3">
        <Form.Check type="radio" name="formradiocolor4" id="formradioRight8" defaultChecked />
        <label htmlFor="formradioRight8">
            Radio Warning
        </label>
    </div>

    <div className="form-check form-radio-danger mb-3">
        <Form.Check type="radio" name="formradiocolor5" id="formradioRight9" defaultChecked />
        <label htmlFor="formradioRight9">
            Radio Danger
        </label>
    </div>

    <div className="form-check form-radio-info mb-3">
        <Form.Check type="radio" name="formradiocolor6" id="formradioRight10" defaultChecked />
        <label htmlFor="formradioRight10">
            Radio Info
        </label>
    </div>

    <div className="form-check form-radio-dark">
        <Form.Check type="radio" name="formradiocolor7" id="formradioRight11" defaultChecked />
        <label htmlFor="formradioRight11">
            Radio Dark
        </label>
    </div>
    `
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const SwitchesCode = () => {
    const code = `<!-- Base Switches -->
    <Form.Check type="checkbox" role="switch" id="flexSwitchCheckDefault" />
        <label htmlFor="flexSwitchCheckDefault">Default switch input</label>
        
    <Form.Check type="checkbox" role="switch" id="flexSwitchCheckChecked" defaultChecked />
        <label htmlFor="flexSwitchCheckChecked">Checked switch input</label>
        
        
    <!-- Disabled Switches -->

    <Form.Check type="checkbox" role="switch" id="flexSwitchCheckDisabled" disabled />
        <label className="form-check-label text-muted" htmlFor="flexSwitchCheckDisabled">Switch input</label>
        
    <Form.Check type="checkbox" role="switch" id="flexSwitchCheckCheckedDisabled1" defaultChecked disabled />
        <label className="form-check-label text-muted" htmlFor="flexSwitchCheckCheckedDisabled1">Disabled checked switch input</label>
        
        
    <!-- Form Switch Right -->

    <Form.Check type="switch" role="switch" id="flexSwitchCheckRightDisabled" defaultChecked />
        <label htmlFor="flexSwitchCheckRightDisabled">Switch Right input</label>

    <Form.Check type="switch" role="switch" id="flexSwitchCheckCheckedDisabled2" disabled />
        <label htmlFor="flexSwitchCheckCheckedDisabled2" className='text-muted'>Disabled checked switch input</label>

        <div className="form-check form-switch mb-3" dir="ltr">
            <Form.Check id="customSwitchsizesm" defaultChecked />
            <label htmlFor="customSwitchsizesm">Small Size Switch</label>
        </div>

        <div className="form-check form-switch form-switch-md mb-3" dir="ltr">
            <Form.Check id="customSwitchsizemd" />
            <label htmlFor="customSwitchsizemd">Medium Size Switch</label>
        </div>

        <div className="form-check form-switch form-switch-lg" dir="ltr">
            <Form.Check id="customSwitchsizelg" defaultChecked />
            <label htmlFor="customSwitchsizelg">Large Size Switch</label>
        </div>
`
return (
    <React.Fragment>
        <PrismCode
            code={code}
            language={'html'} />
    </React.Fragment>
)
};

const SwithchesColorCode = () => {
    const code = `<!-- Switches Color -->
    <div className="form-check form-switch mb-3">
            <Form.Check type="checkbox" role="switch" id="SwitchCheck1" defaultChecked />
            <label htmlFor="SwitchCheck1">Switch Default</label>
    </div>

    <div className="form-check form-switch form-switch-secondary mb-3">
        <Form.Check type="checkbox" role="switch" id="SwitchCheck2" defaultChecked />
        <label htmlFor="SwitchCheck2">Switch Secondary</label>
    </div>

    <div className="form-check form-switch form-switch-success mb-3">
        <Form.Check type="checkbox" role="switch" id="SwitchCheck3" defaultChecked />
        <label htmlFor="SwitchCheck3">Switch Success</label>
    </div>

    <div className="form-check form-switch form-switch-warning mb-2 mb-md-0">
        <Form.Check type="checkbox" role="switch" id="SwitchCheck4" defaultChecked />
        <label htmlFor="SwitchCheck4">Switch Warning</label>
    </div>

    <div className="form-check form-switch form-switch-danger mb-3">
        <Form.Check type="checkbox" role="switch" id="SwitchCheck5" defaultChecked />
        <label htmlFor="SwitchCheck5">Switch Danger</label>
    </div>

    <div className="form-check form-switch form-switch-info mb-3">
        <Form.Check type="checkbox" role="switch" id="SwitchCheck6" defaultChecked />
        <label htmlFor="SwitchCheck6">Switch Info</label>
    </div>

    <div className="form-check form-switch form-switch-dark mb-3">
        <Form.Check type="checkbox" role="switch" id="SwitchCheck7" defaultChecked />
        <label htmlFor="SwitchCheck7">Switch Dark</label>
    </div>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const InlineCheckboxRadiosCode = () => {
    const code = `<!-- Inline Checkbox -->
    <div className="form-check form-check-inline">
        <Form.Check type="checkbox" id="inlineCheckbox6" value="option1" />
        <label htmlFor="inlineCheckbox6">1</label>
    </div>
    <div className="form-check form-check-inline">
        <Form.Check type="checkbox" id="inlineCheckbox7" value="option2" />
        <label htmlFor="inlineCheckbox7">2</label>
    </div>
    <div className="form-check form-check-inline">
        <Form.Check type="checkbox" id="inlineCheckbox8" value="option3" disabled />
        <label htmlFor="inlineCheckbox8" className='text-muted'>3 (disabled)</label>
    </div>
    
    
    <!-- Inline Radios -->

    <div className="form-check form-check-inline">
        <Form.Check type="radio" name="inlineRadioOptions1" id="inlineRadio1" value="option1" />
        <label htmlFor="inlineRadio1">1</label>
    </div>
    <div className="form-check form-check-inline">
        <Form.Check type="radio" name="inlineRadioOptions2" id="inlineRadio2" value="option2" />
        <label htmlFor="inlineRadio2">2</label>
    </div>
    <div className="form-check form-check-inline">
        <Form.Check type="radio" name="inlineRadioOptions3" id="inlineRadio3" value="option3" disabled />
        <label htmlFor="inlineRadio3" className='text-muted'>3 (disabled)</label>
    </div>
    
    
    <!-- Inline Switches -->
    
    <div className="form-check form-switch form-check-inline" dir="ltr">
        <Form.Check type="checkbox" id="inlineswitch5" />
        <label htmlFor="inlineswitch5">1</label>
    </div>
    <div className="form-check form-switch form-check-inline" dir="ltr">
        <Form.Check type="checkbox" id="inlineswitch6" />
        <label htmlFor="inlineswitch6">2</label>
    </div>
    <div className="form-check form-switch form-check-inline" dir="ltr">
        <Form.Check type="checkbox" id="inlineswitchdisabled2" disabled />
        <label htmlFor="inlineswitchdisabled2" className='text-muted'>2</label>
    </div>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const WithoutLabelCode = () => {
    const code = `<!-- Without labels Checkbox -->
    <div className="form-check form-check-inline">
        <Form.Check type="checkbox" id="inlineCheckbox1" value="option1" />
    </div>
    <div className="form-check form-check-inline">
        <Form.Check type="checkbox" id="inlineCheckbox2" value="option2" />
    </div>
    <div className="form-check form-check-inline">
        <Form.Check type="checkbox" id="inlineCheckbox3" value="option3" disabled />
    </div>
    
    
    <!-- Without labels Radios -->
    
    <div className="form-check form-check-inline">
        <Form.Check type="radio" name="inlineRadioOptions" id="WithoutinlineRadio1" value="option1" />
    </div>
    <div className="form-check form-check-inline">
        <Form.Check type="radio" name="inlineRadioOptions" id="WithoutinlineRadio2" value="option2" />
    </div>
    <div className="form-check form-check-inline">
        <Form.Check type="radio" name="inlineRadioOptions" id="WithoutinlineRadio3" value="option3" disabled />
    </div>
    
    
    <!-- Without labels Switches -->
    
    <div className="form-check form-switch form-check-inline" dir="ltr">
        <Form.Check type="checkbox" id="inlineswitch" />
    </div>
    <div className="form-check form-switch form-check-inline" dir="ltr">
        <Form.Check type="checkbox" id="inlineswitch1" />
    </div>
    <div className="form-check form-switch form-check-inline" dir="ltr">
        <Form.Check type="checkbox" id="inlineswitchdisabled" disabled />
    </div>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const ToggleCode = () => {
    const code = `
    <input type="radio" className="btn-check" name="options" id="option1" defaultChecked />
    <label className="btn btn-secondary" htmlFor="option1">Checked</label>

    <input type="radio" className="btn-check" name="options" id="option2" />
    <label className="btn btn-secondary" htmlFor="option2">Radio</label>

    <input type="radio" className="btn-check" name="options" id="option3" disabled />
    <label className="btn btn-secondary" htmlFor="option3">Disabled</label>

    <input type="radio" className="btn-check" name="options" id="option4" />
    <label className="btn btn-secondary" htmlFor="option4">Radio</label>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
};

const OutlineCode = () => {
    const code = `<input type="checkbox" className="btn-check" id="btn-check-outlined" />
    <label className="btn btn-outline-primary" htmlFor="btn-check-outlined">Single toggle</label>

    <input type="checkbox" className="btn-check" id="btn-check-2-outlined" defaultChecked />
    <label className="btn btn-outline-secondary" htmlFor="btn-check-2-outlined">Checked</label>

    <input type="radio" className="btn-check" name="options-outlined" id="success-outlined" defaultChecked />
    <label className="btn btn-outline-success" htmlFor="success-outlined">Checked success radio</label>

    <input type="radio" className="btn-check" name="options-outlined" id="danger-outlined" />
    <label className="btn btn-outline-danger" htmlFor="danger-outlined">Danger radio</label>`
    return (
        <React.Fragment>
            <PrismCode
                code={code}
                language={'html'} />
        </React.Fragment>
    )
}

export { CheckboxsCode, CustomCheckboxCode, RadiosCode, CustomRadioCode, SwitchesCode, SwithchesColorCode, InlineCheckboxRadiosCode, WithoutLabelCode, ToggleCode, OutlineCode }