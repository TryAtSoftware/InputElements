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

interface IDecimalNumberInputSampleState {
    isValid: boolean;
    hasChanges: boolean;
}

export default class DecimalNumberInputSample extends React.Component<unknown, IDecimalNumberInputSampleState> {
    private _numberInput: IValueInputElement<number>;

    public constructor(props: unknown) {
        super(props);

        this._numberInput = new SingleValueInputElement<number, INumberInputProps>(
            { isRequired: true, renderRequiredIndicator: true, comparator: new ZeroIsValidComparator() },
            NumberInput,
            {
                label: 'Decimal numeric input (required, without error handling)',
                placeholder: 'When you enter some number, the button will become enabled.',
                handleDecimalValues: true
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
            <div className="sample-group decimal-numeric-input">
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
