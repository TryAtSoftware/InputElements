import * as React from 'react';
import { IDropdownInputOption } from './IDropdownInputOption';

export interface IDropdownComponentProps {
    'data-automationid'?: string;
    options: IDropdownInputOption[];
    selectedKeys: string[];
    onChange: (selectedKeys: string[]) => void;
    renderOption?: (optionId: string) => JSX.Element;
    placeholder?: string;
    disabled?: boolean;
    multiSelect?: boolean;
    multiSelectDelimiter?: string;
}

export interface IFluentUiDropdownInputProps {
    dropdownComponent?: React.ComponentType<IDropdownComponentProps>;
}
