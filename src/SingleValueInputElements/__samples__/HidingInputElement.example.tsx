import { IHidingInputElement, ITextInputProps, SingleValueInputElement, TextInput, UpdateCallback } from '@try-at-software/input-elements';
import { Button, Checkbox } from '@fluentui/react-components';
import * as React from 'react';

interface IHidingInputElementSampleState {
    isValid: boolean;
    isVisible: boolean;
    hasChanges: boolean;
}

export default class HidingInputElementsSample extends React.Component<unknown, IHidingInputElementSampleState> {
    private _inputElement: IHidingInputElement;

    public constructor(props: unknown) {
        super(props);

        this._inputElement = new SingleValueInputElement<string, ITextInputProps>(
            { isRequired: true },
            TextInput,
            {
                label: 'Hiding required input element',
                placeholder: 'Enter some value and examine the behavior after pressing the buttons managing the visibility of the element.'
            },
            this.updateForm
        );

        this.state = {
            isValid: this._inputElement.isValid,
            hasChanges: this._inputElement.hasChanges,
            isVisible: this._inputElement.isVisible
        };
    }

    private updateForm: UpdateCallback = (): void => {
        if (
            this._inputElement.isValid === this.state.isValid &&
            this._inputElement.isVisible === this.state.isVisible &&
            this._inputElement.hasChanges === this.state.hasChanges
        )
            return;

        this.setState({
            isValid: this._inputElement.isValid,
            isVisible: this._inputElement.isVisible,
            hasChanges: this._inputElement.hasChanges
        });
    };

    public render(): JSX.Element {
        return (
            <div className="sample-group loading-input-elements">
                {this._inputElement.render()}
                {!this._inputElement.isVisible && <p>The input element is hidden right now</p>}
                <div className="sample-row">
                    <Button onClick={this.show} disabled={this._inputElement.isVisible}>
                        Show
                    </Button>
                    <Button onClick={this.hide} disabled={!this._inputElement.isVisible}>
                        Hide
                    </Button>
                </div>
                <Checkbox label="Is valid" checked={this.state.isValid} disabled={true} />
                <Checkbox label="Has changes" checked={this.state.hasChanges} disabled={true} />
                <Checkbox label="Is visible" checked={this.state.isVisible} disabled={true} />
            </div>
        );
    }

    private show = (): void => {
        this._inputElement.show();
    };

    private hide = (): void => {
        this._inputElement.hide();
    };
}
