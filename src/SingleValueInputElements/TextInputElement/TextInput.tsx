import { Field, Input, InputOnChangeData, InputProps } from '@fluentui/react-components';
import * as React from 'react';
import { LabelRenderer, materializeErrorMessage } from '../../Components';
import { IBaseInputElementDynamicProps } from '../IBaseInputElementDynamicProps';
import { IDynamicProps } from '../IDynamicProps';
import { IOperativeProps } from '../IOperativeProps';
import { ISingleValueInputElementProps } from '../ISingleValueInputElementProps';
import { ITextInputProps } from './ITextInputProps';

export class TextInput extends React.Component<
    ISingleValueInputElementProps<string> & IOperativeProps<ITextInputProps> & IDynamicProps<IBaseInputElementDynamicProps>
> {
    public render(): JSX.Element {
        if (!this.props) return null;

        const { dynamicProps, operativeProps } = this.props;
        const { isDisabled } = dynamicProps;
        const { autoFocus, contentType, placeholder } = operativeProps;

        return (
            <>
                <LabelRenderer label={this.props.label} required={!!this.props.renderRequiredIndicator} />
                <Field validationMessage={materializeErrorMessage(this.props.errorMessage)}>
                    <Input
                        data-automationid="text-input"
                        value={this.props.value || ''}
                        onChange={this.handleChange}
                        type={contentType as InputProps['type']}
                        placeholder={placeholder}
                        disabled={isDisabled}
                        autoFocus={autoFocus}
                    />
                </Field>
            </>
        );
    }

    private handleChange = (_event: React.ChangeEvent<HTMLInputElement>, data: InputOnChangeData): void => {
        const { onChange } = this.props;
        onChange?.(data.value);
    };
}
