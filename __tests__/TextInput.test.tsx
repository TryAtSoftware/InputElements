/** @jest-environment jsdom */
import { prepareInputElement, restrictMinimumLength, TextInput } from '@try-at-software/input-elements';
import { act, screen } from '@testing-library/react';
import { enterText, renderElement } from './_renderingCommon';

describe('Text input', (): void => {
    it('should update its value and show the message of a failing rule', (): void => {
        const element = prepareInputElement<string>(
            { isRequired: false, renderErrors: true },
            jest.fn(),
            restrictMinimumLength(3, 'Too short')
        ).materialize(TextInput, {});
        renderElement(element.render());
        const input = screen.getByRole<HTMLInputElement>('textbox');

        enterText(input, 'ab');
        expect(input.value).toBe('ab');
        expect(element.isValid).toBe(false);
        expect(screen.queryByText('Too short')).not.toBeNull();

        enterText(input, 'abc');
        expect(element.value).toBe('abc');
        expect(element.isValid).toBe(true);
        expect(screen.queryByText('Too short')).toBeNull();
    });

    it('should allow the operative props to be overridden on every render', (): void => {
        const element = prepareInputElement<string>({ isRequired: false }, jest.fn()).materialize(TextInput, {
            label: 'Default',
            placeholder: 'Placeholder'
        });

        const { rerender } = renderElement(element.render());
        expect(screen.queryByText('Default')).not.toBeNull();

        rerender(element.render({ label: 'First' }));
        expect(screen.queryByText('Default')).toBeNull();
        expect(screen.queryByText('First')).not.toBeNull();

        rerender(element.render({ label: 'Second' }));
        expect(screen.queryByText('First')).toBeNull();
        expect(screen.queryByText('Second')).not.toBeNull();
        expect(screen.queryByPlaceholderText('Placeholder')).not.toBeNull();
    });

    it('should execute the validation rules of an optional input element only when it has a value', (): void => {
        const rule = jest.fn((): string => 'Invalid');
        const element = prepareInputElement<string>({ isRequired: false }, jest.fn(), rule).materialize(TextInput, {});
        renderElement(element.render());

        act((): void => element.validate());
        expect(rule).not.toHaveBeenCalled();
        expect(element.isValid).toBe(true);

        enterText(screen.getByRole('textbox'), 'a');
        expect(rule).toHaveBeenCalledWith('a');
        expect(element.isValid).toBe(false);
    });
});
