import { Field } from '@fluentui/react-components';
import * as React from 'react';
import { materializeFormText } from '../../Components';
import { DropdownHelper } from '../../Utilities';
import { IBaseInputElementProps } from '../IBaseInputElementProps';
import { IDynamicProps } from '../IDynamicProps';
import { IOperativeProps } from '../IOperativeProps';
import { ISingleValueInputElementProps } from '../ISingleValueInputElementProps';
import { FluentUiDropdown } from './FluentUiDropdown';
import { IFluentUiDropdownInputProps } from './IFluentUiDropdownInputProps';
import { IMultiValueDropdownInputProps } from './IMultiValueDropdownInputProps';

export class MultiValueDropdownInput extends React.Component<
    ISingleValueInputElementProps<string[]> &
        IOperativeProps<IBaseInputElementProps> &
        IDynamicProps<IMultiValueDropdownInputProps & IFluentUiDropdownInputProps>
> {
    public render(): JSX.Element {
        if (!this.props) return null;

        const { dynamicProps, operativeProps } = this.props;
        const { defaultOption } = dynamicProps;
        const DropdownComponent = dynamicProps.dropdownComponent ?? FluentUiDropdown;

        return (
            <Field
                label={materializeFormText(this.props.label)}
                required={!!this.props.renderRequiredIndicator}
                validationMessage={materializeFormText(this.props.errorMessage)}
            >
                <DropdownComponent
                    data-automationid="multi-value-dropdown-input"
                    options={DropdownHelper.getNormalizedOptions(defaultOption, dynamicProps.options)}
                    selectedKeys={this.props.value || (defaultOption ? [defaultOption.key] : [])}
                    onChange={(newValue): void => this.props.onChange?.(newValue)}
                    renderOption={dynamicProps.renderOption}
                    placeholder={operativeProps.placeholder}
                    disabled={dynamicProps.isDisabled}
                    multiSelect
                    multiSelectDelimiter={dynamicProps.multiSelectDelimiter}
                />
            </Field>
        );
    }
}
