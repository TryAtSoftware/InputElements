import { Dropdown, Field, Option, OptionGroup } from '@fluentui/react-components';
import * as React from 'react';
import { FormText, FormTextRenderer } from '../../Components';
import { DropdownOptionType, IDropdownInputOption } from './IDropdownInputOption';
import { IDropdownComponentProps } from './IFluentUiDropdownInputProps';

interface IOptionsGroup {
    key: string;
    label?: FormText;
    options: IDropdownInputOption[];
}

const getPlainText = (option: IDropdownInputOption): string => (typeof option.text === 'string' ? option.text : option.key);

const groupOptions = (options: IDropdownInputOption[]): IOptionsGroup[] => {
    const groups: IOptionsGroup[] = [{ key: '', options: [] }];

    for (const option of options) {
        if (option.type === DropdownOptionType.Header) groups.push({ key: option.key, label: option.text, options: [] });
        else if (option.type === DropdownOptionType.Divider) groups.push({ key: option.key, options: [] });
        else groups[groups.length - 1].options.push(option);
    }

    return groups.filter((g) => g.label || g.options.length > 0);
};

export const FluentUiDropdown = (props: IDropdownComponentProps): JSX.Element => {
    const { disabled, multiSelect, multiSelectDelimiter = ', ', onChange, options, placeholder, renderOption, selectedKeys } = props;
    const selectedOptions = options.filter((o) => selectedKeys.indexOf(o.key) >= 0);

    const renderOptions = (optionsToRender: IDropdownInputOption[]): JSX.Element[] =>
        optionsToRender.map((o) => (
            <Option key={o.key} value={o.key} text={getPlainText(o)} disabled={o.disabled}>
                {renderOption ? renderOption(o.key) : <FormTextRenderer text={o.text} />}
            </Option>
        ));

    const groups = groupOptions(options);
    const hasSingleGroup = groups.length === 1 && !groups[0].label;

    return (
        <Field>
            <Dropdown
                data-automationid={props['data-automationid']}
                button={{
                    children:
                        selectedOptions.length > 0
                            ? selectedOptions.map((o, index) => (
                                  <React.Fragment key={o.key}>
                                      {index > 0 && multiSelectDelimiter}
                                      <FormTextRenderer text={o.text} />
                                  </React.Fragment>
                              ))
                            : placeholder
                }}
                value={selectedOptions.map(getPlainText).join(multiSelectDelimiter)}
                selectedOptions={selectedKeys}
                onOptionSelect={(_event, data): void => onChange(data.selectedOptions)}
                placeholder={placeholder}
                disabled={disabled}
                multiselect={multiSelect}
            >
                {hasSingleGroup
                    ? renderOptions(groups[0].options)
                    : groups.map((g) => (
                          <OptionGroup key={g.key} label={g.label && <FormTextRenderer text={g.label} />}>
                              {renderOptions(g.options)}
                          </OptionGroup>
                      ))}
            </Dropdown>
        </Field>
    );
};
