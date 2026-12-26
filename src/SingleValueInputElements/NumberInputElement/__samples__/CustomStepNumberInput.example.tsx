import {
    INumberInputProps,
    IValueInputElement,
    NumberInput,
    SingleValueInputElement,
    UpdateCallback,
    ZeroIsValidComparator
} from '@try-at-software/input-elements';
import { Button } from '@fluentui/react-components';
import * as React from 'react';

interface ICustomStepNumberInputSampleState {
    isValid: boolean;
    hasChanges: boolean;
}

export default class CustomStepNumberInputSample extends React.Component<unknown, ICustomStepNumberInputSampleState> {
    private _numberInput: IValueInputElement<number>;

    public constructor(props: unknown) {
        super(props);

        this._numberInput = new SingleValueInputElement<number, INumberInputProps>(
            { isRequired: true, renderRequiredIndicator: true, comparator: new ZeroIsValidComparator() },
            NumberInput,
            {
                label: 'Numeric input with custom step (required, without error handling)',
                placeholder: 'When you enter some number, the button will become enabled.',
                step: 10
            },
            this.updateForm
        );

        this.state = {
            isValid: this._numberInput.isValid,
            hasChanges: this._numberInput.hasChanges
        };
    }

    private updateForm: UpdateCallback = (): void => {
        if (this._numberInput.isValid === this.state.isValid && this._numberInput.hasChanges === this.state.hasChanges) return;

        this.setState({
            isValid: this._numberInput.isValid,
            hasChanges: this._numberInput.hasChanges
        });
    };

    public render(): JSX.Element {
        return (
            <div className="sample-group custom-step-numeric-input">
                {this._numberInput.render()}
                <Button
                    appearance="primary"
                    disabled={!this.state.isValid || !this.state.hasChanges}
                    onClick={(): void => console.log(this._numberInput.value)}
                >
                    Submit
                </Button>
            </div>
        );
    }
}
