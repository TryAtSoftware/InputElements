/** @jest-environment jsdom */
import { NumberInput, prepareInputElement } from '@try-at-software/input-elements';
import { fireEvent, screen } from '@testing-library/react';
import { enterText, renderElement } from './_renderingCommon';

describe('Number input', (): void => {
    it('should step from the typed value and show an error when the maximum is exceeded', (): void => {
        const element = prepareInputElement<number>({ isRequired: false }, jest.fn()).materialize(NumberInput, { max: 100 });
        renderElement(element.render());
        const input = screen.getByRole<HTMLInputElement>('spinbutton');
        const incrementButton = screen.getByRole('button', { name: 'Increment value' });

        enterText(input, '99');
        fireEvent.mouseDown(incrementButton);
        fireEvent.mouseUp(incrementButton);
        expect(input.value).toBe('100');
        expect(element.value).toBe(100);
        expect(element.isValid).toBe(true);

        fireEvent.mouseDown(incrementButton);
        fireEvent.mouseUp(incrementButton);
        expect(input.value).toBe('101');
        expect(element.isValid).toBe(false);
        expect(screen.queryByText('The maximum value is 100')).not.toBeNull();
    });

    it('should normalize the decimal separator', (): void => {
        const element = prepareInputElement<number>({ isRequired: false }, jest.fn()).materialize(NumberInput, {
            handleDecimalValues: true
        });
        renderElement(element.render());
        const input = screen.getByRole<HTMLInputElement>('spinbutton');

        enterText(input, '1,5');
        expect(input.value).toBe('1.5');
        expect(element.value).toBe(1.5);
    });
});
