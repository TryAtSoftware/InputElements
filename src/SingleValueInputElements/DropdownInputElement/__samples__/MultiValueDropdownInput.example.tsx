import * as React from 'react';
import { Button } from '@fluentui/react-components';
import {
    ArrayComparator,
    DropdownOptionType,
    IBaseInputElementProps,
    IMultiValueDropdownInputProps,
    ISingleValueInputElement,
    MultiValueDropdownInput,
    SingleValueInputElement
} from '@try-at-software/input-elements';

export default class MultiValueDropdownInputSample extends React.Component {
    private _dropdownInput: ISingleValueInputElement<string[], IBaseInputElementProps, IMultiValueDropdownInputProps>;

    public constructor(props: unknown) {
        super(props);

        this._dropdownInput = new SingleValueInputElement<string[], IBaseInputElementProps, IMultiValueDropdownInputProps>(
            { isRequired: true, renderRequiredIndicator: true, comparator: new ArrayComparator<string>() },
            MultiValueDropdownInput,
            {
                label: 'Multi-value dropdown input with grouped options (required, without error handling)',
                placeholder: 'Choose any values'
            },
            (): void => this.forceUpdate()
        );

        this._dropdownInput.changeDynamicProps({
            options: [
                { key: 'fruits', text: 'Fruits', type: DropdownOptionType.Header },
                { key: 'apple', text: 'Apple' },
                { key: 'banana', text: (): JSX.Element => <strong>Banana</strong> },
                { key: 'grape', text: 'Grape', disabled: true },
                { key: 'divider', text: '-', type: DropdownOptionType.Divider },
                { key: 'other', text: 'Something else' }
            ]
        });
    }

    public render(): JSX.Element {
        return (
            <div className="sample-group multi-value-dropdown-input">
                {this._dropdownInput.render()}
                <Button
                    appearance="primary"
                    disabled={!this._dropdownInput.isValid || !this._dropdownInput.hasChanges}
                    onClick={(): void => console.log(this._dropdownInput.value)}
                >
                    Submit
                </Button>
            </div>
        );
    }
}
