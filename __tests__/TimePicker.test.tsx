/** @jest-environment jsdom */
import { prepareInputElement, TimePicker } from '@try-at-software/input-elements';
import { fireEvent, screen } from '@testing-library/react';
import { renderElement } from './_renderingCommon';

describe('Time picker', (): void => {
    it('should empty its value when it is cleared', (): void => {
        const element = prepareInputElement<Date>({ isRequired: false }, jest.fn()).materialize(TimePicker, {
            formatDate: (date: Date): string => date.getFullYear().toString()
        });
        element.setInitialValue(new Date(2026, 0, 5));
        renderElement(element.render());
        const input = screen.getByRole<HTMLInputElement>('combobox');
        expect(input.value).toBe('2026');

        fireEvent.click(screen.getByRole('button', { name: 'Clear' }));

        expect(input.value).toBe('');
        expect(element.value).toBeNull();
    });
});
