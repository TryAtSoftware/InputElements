/** @jest-environment jsdom */
import { IdentityPicker, IIdentity, prepareInputElement } from '@try-at-software/input-elements';
import { act, fireEvent, screen } from '@testing-library/react';
import { enterText, renderElement } from './_renderingCommon';

describe('Identity picker', (): void => {
    it('should search, select and remove identities and hide the input when the limit is reached', async (): Promise<void> => {
        const identities: IIdentity[] = [
            { key: '1', text: 'Ann' },
            { key: '2', text: 'Bob' }
        ];
        const onResolveSuggestions = jest.fn((): Promise<IIdentity[]> => Promise.resolve(identities));
        const element = prepareInputElement<IIdentity[]>({ isRequired: false }, jest.fn()).materialize(IdentityPicker, {
            onResolveSuggestions,
            itemLimit: 1
        });
        renderElement(element.render());

        const input = screen.getByRole('combobox');
        act((): void => input.focus());
        enterText(input, 'b');
        fireEvent.click(await screen.findByRole('option', { name: /Bob/ }));

        expect(onResolveSuggestions).toHaveBeenCalledWith('b', []);
        expect(element.value).toEqual([identities[1]]);
        expect(screen.queryByRole('combobox')).toBeNull();

        fireEvent.click(screen.getByText('Bob'));
        expect(element.value).toEqual([]);
        expect(screen.queryByRole('combobox')).not.toBeNull();
    });
});
