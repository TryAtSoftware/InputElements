/** @jest-environment jsdom */
import { DynamicListInputElement, ISingleValueInputElement, prepareInputElement, TextInput } from '@try-at-software/input-elements';
import { fireEvent, screen } from '@testing-library/react';
import { renderElement } from './_renderingCommon';

describe('Dynamic list input element', (): void => {
    it('should add and remove items', (): void => {
        const createInput = (): ISingleValueInputElement<string> =>
            prepareInputElement<string>({ isRequired: false }, jest.fn()).materialize(TextInput, {});
        const element = new DynamicListInputElement<string>(
            { isRequired: false, canRemoveValues: true, canRemoveAllInputs: true },
            [{ name: 'Text', createInput }],
            jest.fn()
        );
        renderElement(element.render());
        expect(screen.queryAllByRole('textbox')).toHaveLength(0);

        fireEvent.click(screen.getByRole('button', { name: 'Add new element' }));
        expect(screen.queryAllByRole('textbox')).toHaveLength(1);

        fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
        expect(screen.queryAllByRole('textbox')).toHaveLength(0);
    });
});
