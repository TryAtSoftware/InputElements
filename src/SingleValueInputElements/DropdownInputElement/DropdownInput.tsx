import { Field } from '@fluentui/react-components';
import * as React from 'react';
import { useEffect, useMemo } from 'react';
import { materializeFormText } from '../../Components';
import { DropdownHelper } from '../../Utilities';
import { IBaseInputElementProps } from '../IBaseInputElementProps';
import { IDynamicProps } from '../IDynamicProps';
import { IOperativeProps } from '../IOperativeProps';
import { IInvalidationOptions, ISingleValueInputElementProps } from '../ISingleValueInputElementProps';
import { FluentUiDropdown } from './FluentUiDropdown';
import { IDropdownInputConfiguration } from './IDropdownInputConfiguration';
import { IDropdownInputProps } from './IDropdownInputProps';
import { IFluentUiDropdownInputProps } from './IFluentUiDropdownInputProps';

interface ISingleValueDropdownInputProps
    extends ISingleValueInputElementProps<string>,
        IDropdownInputConfiguration,
        IOperativeProps<IBaseInputElementProps>,
        IDynamicProps<IDropdownInputProps & IFluentUiDropdownInputProps> {}

const ConsistencyErrorMessage = 'The value is not present within the specified options.';

const DropdownInputComponent = (props: ISingleValueDropdownInputProps): JSX.Element => {
    const { dynamicProps, operativeProps } = props;
    const normalizedOptions = useMemo(
        () => DropdownHelper.getNormalizedOptions(dynamicProps.defaultOption, dynamicProps.options),
        [dynamicProps.defaultOption, dynamicProps.options]
    );

    useEffect(() => {
        if (!props.value || normalizedOptions.some((o) => o.key === props.value)) return;

        const invalidationOptions: IInvalidationOptions = { errorMessage: props.consistencyErrorMessage || ConsistencyErrorMessage };
        props.invalidateInput(invalidationOptions);
    }, [props.value, normalizedOptions, props.consistencyErrorMessage, props.invalidateInput]);

    const DropdownComponent = dynamicProps.dropdownComponent ?? FluentUiDropdown;
    const selectedKey = props.value || dynamicProps.defaultOption?.key;

    return (
        <Field
            label={materializeFormText(props.label)}
            required={!!props.renderRequiredIndicator}
            validationMessage={materializeFormText(props.errorMessage)}
        >
            <DropdownComponent
                data-automationid="dropdown-input"
                options={normalizedOptions}
                selectedKeys={selectedKey ? [selectedKey] : []}
                onChange={([newValue]): void => props.onChange?.(newValue)}
                renderOption={dynamicProps.renderOption}
                placeholder={operativeProps.placeholder}
                disabled={dynamicProps.isDisabled}
            />
        </Field>
    );
};

export const DropdownInput = React.memo(DropdownInputComponent);
