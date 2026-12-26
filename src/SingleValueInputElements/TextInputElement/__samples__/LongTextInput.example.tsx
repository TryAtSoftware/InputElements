import * as React from 'react';
import { ILongTextInputProps, ISingleValueInputElement, LongTextInput, SingleValueInputElement } from '@try-at-software/input-elements';

export default class LongTextInputSample extends React.Component {
    private _longTextInput: ISingleValueInputElement<string, ILongTextInputProps> = new SingleValueInputElement<
        string,
        ILongTextInputProps
    >(
        { isRequired: false },
        LongTextInput,
        {
            placeholder: 'The height will be adjusted and the label will change while you are typing.',
            autoAdjustHeight: true,
            resizable: false
        },
        (): void => this.forceUpdate()
    );

    public render(): JSX.Element {
        const length = this._longTextInput.value?.length ?? 0;
        return (
            <div className="sample-group long-text-input">
                {this._longTextInput.render({ label: `Long text input with a label that changes over time (${length} characters)` })}
            </div>
        );
    }
}
