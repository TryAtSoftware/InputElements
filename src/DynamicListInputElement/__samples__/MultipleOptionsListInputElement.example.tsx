import { DynamicListInputElement, IDynamicListInputElement, UpdateCallback } from '@try-at-software/input-elements';
import { Button } from '@fluentui/react-components';
import { ChevronCircleDownRegular, TextboxRegular } from '@fluentui/react-icons';
import * as React from 'react';
import { createDropdown, createTextField } from './DynamicListInputElementSamplesHelper';

interface IListInputElementSampleState {
    isValid: boolean;
    hasChanges: boolean;
}

export default class MultipleOptionsListInputElementSample extends React.Component<unknown, IListInputElementSampleState> {
    private _inputElement: IDynamicListInputElement<string>;

    public constructor(props: unknown) {
        super(props);

        this._inputElement = new DynamicListInputElement(
            {
                isRequired: true,
                canInsertValues: true,
                canRemoveValues: true,
                canRemoveAllInputs: true
            },
            [
                {
                    name: 'Dropdown',
                    icon: <ChevronCircleDownRegular />,
                    createInput: createDropdown(this.updateForm)
                },
                {
                    name: 'Text field',
                    icon: <TextboxRegular />,
                    createInput: createTextField(this.updateForm)
                }
            ],
            this.updateForm
        );

        this.state = {
            isValid: this._inputElement.isValid,
            hasChanges: this._inputElement.hasChanges
        };
    }

    private updateForm: UpdateCallback = (): void => {
        if (this._inputElement.isValid === this.state.isValid && this._inputElement.hasChanges === this.state.hasChanges) return;

        this.setState({
            isValid: this._inputElement.isValid,
            hasChanges: this._inputElement.hasChanges
        });
    };

    public render(): JSX.Element {
        return (
            <div className="sample-group dynamic-list-input-element">
                {this._inputElement.render()}
                <Button appearance="primary" disabled={!this._inputElement.isValid} onClick={this.printValues}>
                    Submit
                </Button>
            </div>
        );
    }

    private printValues = (): void => {
        console.log(this._inputElement.value);
    };
}
