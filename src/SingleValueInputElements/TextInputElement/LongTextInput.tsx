import { Field, Textarea, TextareaOnChangeData } from '@fluentui/react-components';
import * as React from 'react';
import { materializeErrorMessage } from '../../Components';
import { LabelRenderer } from '../../Components';
import { IBaseInputElementDynamicProps } from '../IBaseInputElementDynamicProps';
import { IDynamicProps } from '../IDynamicProps';
import { IOperativeProps } from '../IOperativeProps';
import { ISingleValueInputElementProps } from '../ISingleValueInputElementProps';
import { ILongTextInputProps } from './ILongTextInputProps';

export class LongTextInput extends React.Component<
    ISingleValueInputElementProps<string> & IOperativeProps<ILongTextInputProps> & IDynamicProps<IBaseInputElementDynamicProps>
> {
    private readonly _textarea = React.createRef<HTMLTextAreaElement>();

    public componentDidMount(): void {
        this.adjustHeight();
    }

    public componentDidUpdate(): void {
        this.adjustHeight();
    }

    public render(): JSX.Element {
        if (!this.props) return null;

        const { dynamicProps, operativeProps } = this.props;
        const { isDisabled } = dynamicProps;
        const { autoAdjustHeight, autoFocus, placeholder, resizable } = operativeProps;

        return (
            <>
                <LabelRenderer label={this.props.label} required={!!this.props.renderRequiredIndicator} />
                <Field validationMessage={materializeErrorMessage(this.props.errorMessage)}>
                    <Textarea
                        ref={this._textarea}
                        data-automationid="long-text-input"
                        value={this.props.value || ''}
                        onChange={this.handleChange}
                        placeholder={placeholder}
                        resize={resizable === false ? 'none' : 'both'}
                        textarea={{ style: autoAdjustHeight ? { maxHeight: 'none' } : undefined }}
                        disabled={isDisabled}
                        autoFocus={autoFocus}
                    />
                </Field>
            </>
        );
    }

    private adjustHeight(): void {
        const textarea = this._textarea.current;
        if (!textarea || !this.props.operativeProps.autoAdjustHeight) return;

        textarea.style.height = 'auto';
        textarea.style.height = `${textarea.scrollHeight}px`;
    }

    private handleChange = (_event: React.ChangeEvent<HTMLTextAreaElement>, data: TextareaOnChangeData): void => {
        const { onChange } = this.props;
        onChange?.(data.value);
    };
}
