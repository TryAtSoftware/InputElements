import {
    DropdownInput,
    DropdownHelper,
    IInputElement,
    IBaseInputElementProps,
    IDropdownInputProps,
    ISingleValueInputElement,
    SingleValueInputElement,
    UpdateCallback,
    getFormState
} from '@try-at-software/input-elements';
import { Button } from '@fluentui/react-components';
import * as React from 'react';

interface INonRequiredDependentInputSampleState {
    isValid: boolean;
    hasChanges: boolean;
}

export default class NonRequiredDependentInputSample extends React.Component<unknown, INonRequiredDependentInputSampleState> {
    private readonly _principalInput: ISingleValueInputElement<string>;
    private readonly _dependentInput: ISingleValueInputElement<string>;
    private readonly _allInputs: IInputElement[];

    public constructor(props: unknown) {
        super(props);

        const options: string[] = [];
        for (let i = 0; i < 10; i++) options.push(i.toString());

        this._principalInput = new SingleValueInputElement<string, IBaseInputElementProps, IDropdownInputProps>(
            { isRequired: true, renderRequiredIndicator: true },
            DropdownInput,
            {
                label: 'Principal dropdown with non-required dependency (required, without error handling)',
                placeholder: 'When you change the value, the dependent dropdown will appear.'
            },
            this.updateForm
        );
        this._principalInput.changeDynamicProps({
            options: DropdownHelper.mapToDropdownOptions(options)
        });

        this._dependentInput = new SingleValueInputElement<string, IBaseInputElementProps, IDropdownInputProps>(
            { isRequired: false },
            DropdownInput,
            {
                label: 'Dependent dropdown (not required, without error handling)',
                placeholder: 'This input element is not required, so the button is already enabled.'
            },
            this.updateForm
        );

        this._allInputs = [this._principalInput, this._dependentInput];

        this._principalInput.subscribeToValueChange((newPrincipalValue: string): void => {
            if (!this._dependentInput.isVisible) this._dependentInput.show();

            const dependentOptions: string[] = [];
            for (let i = 0; i < 10; i++) dependentOptions.push(newPrincipalValue + i);

            this._dependentInput.changeDynamicProps({
                options: DropdownHelper.mapToDropdownOptions(dependentOptions)
            });

            // Here you should avoid revalidating the dependent input since that would lead to an error.
            this._dependentInput.resetValue();
        });
        this._principalInput.subscribeToInvalidValueChange((): void => {
            if (this._dependentInput.isVisible) this._dependentInput.hide();
        });
        this._dependentInput.hide();

        const initialFormStatus = getFormState(this._allInputs);
        this.state = {
            ...initialFormStatus
        };
    }

    private updateForm: UpdateCallback = (): void => {
        const formStatus = getFormState(this._allInputs);
        if (formStatus.isValid === this.state.isValid && formStatus.hasChanges === this.state.hasChanges) return;

        this.setState({
            isValid: formStatus.isValid,
            hasChanges: formStatus.hasChanges
        });
    };

    public render(): JSX.Element {
        return (
            <div className="sample-group basic-dropdown-input">
                {this._principalInput.render()}
                {this._dependentInput.render()}
                <Button appearance="primary" disabled={!this.state.isValid || !this.state.hasChanges} onClick={this.printValues}>
                    Submit
                </Button>
            </div>
        );
    }

    private printValues = (): void => {
        console.log('Principal value: ' + this._principalInput.value);
        console.log('Dependent value: ' + this._dependentInput.value);
    };
}
