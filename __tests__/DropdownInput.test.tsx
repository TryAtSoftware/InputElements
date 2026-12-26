/** @jest-environment jsdom */
import {
    DropdownInput,
    IDropdownComponentProps,
    IDropdownInputOption,
    MultiValueDropdownInput,
    prepareInputElement
} from '@try-at-software/input-elements';
import { act, fireEvent, screen } from '@testing-library/react';
import * as React from 'react';
import { renderElement } from './_renderingCommon';

const options: IDropdownInputOption[] = [
    { key: 'a', text: 'Apple' },
    { key: 'b', text: (): JSX.Element => <strong>Banana</strong> }
];

function openDropdown(): HTMLElement {
    const dropdown = screen.getByRole('combobox');
    act((): void => dropdown.focus());
    fireEvent.click(dropdown);
    return dropdown;
}

describe('Dropdown input', (): void => {
    it('should update its value and support components as text', (): void => {
        const element = prepareInputElement<string>({ isRequired: false }, jest.fn()).materialize(DropdownInput, {});
        element.changeDynamicProps({ options });
        renderElement(element.render());

        const dropdown = openDropdown();
        fireEvent.click(screen.getByText('Banana'));

        expect(element.value).toBe('b');
        expect(dropdown.querySelector('strong')?.textContent).toBe('Banana');
    });

    it('should show an error when the value is not present within the options', (): void => {
        const element = prepareInputElement<string>({ isRequired: false, renderErrors: true }, jest.fn()).materialize(DropdownInput, {});
        element.changeDynamicProps({ options });
        element.setInitialValue('unknown');
        renderElement(element.render());

        expect(element.isValid).toBe(false);
        expect(screen.queryByText('The value is not present within the specified options.')).not.toBeNull();
    });
});

describe('Multi-value dropdown input', (): void => {
    it('should add and remove options', (): void => {
        const element = prepareInputElement<string[]>({ isRequired: false }, jest.fn()).materialize(MultiValueDropdownInput, {});
        element.changeDynamicProps({ options });
        renderElement(element.render());

        const dropdown = openDropdown();
        const [apple, banana] = screen.getAllByRole('menuitemcheckbox');

        fireEvent.click(apple);
        fireEvent.click(banana);
        expect(element.value).toEqual(['a', 'b']);
        expect(dropdown.textContent).toBe('Apple, Banana');

        fireEvent.click(apple);
        expect(element.value).toEqual(['b']);
    });

    it('should use the provided `dropdownComponent`', (): void => {
        const CustomDropdown = (props: IDropdownComponentProps): JSX.Element => (
            <button onClick={(): void => props.onChange(['a'])}>{`Selected: ${props.selectedKeys.join()}`}</button>
        );
        const element = prepareInputElement<string[]>({ isRequired: false }, jest.fn()).materialize(MultiValueDropdownInput, {});
        element.changeDynamicProps({ options, dropdownComponent: CustomDropdown });
        renderElement(element.render());

        fireEvent.click(screen.getByText('Selected:'));

        expect(element.value).toEqual(['a']);
        expect(screen.queryByText('Selected: a')).not.toBeNull();
    });
});
