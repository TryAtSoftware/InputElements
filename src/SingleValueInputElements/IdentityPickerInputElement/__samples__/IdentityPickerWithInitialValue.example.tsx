import * as React from 'react';
import {
    ArrayComparator,
    IChangingInputElement,
    IdentityPicker,
    IIdentity,
    IIdentityPickerProps,
    IValueInputElement,
    SingleValueInputElement,
    UpdateCallback
} from '@try-at-software/input-elements';
import { Button, Checkbox } from '@fluentui/react-components';
import { people } from './ExampleData';

interface IIdentityPickerWithInitialValueSampleState {
    isValid: boolean;
    hasChanges: boolean;
}

export default class IdentityPickerWithInitialValueSample extends React.Component<unknown, IIdentityPickerWithInitialValueSampleState> {
    private _identityPicker: IValueInputElement<IIdentity[]> & IChangingInputElement<IIdentity[]>;

    public constructor(props: unknown) {
        super(props);

        this._identityPicker = new SingleValueInputElement<IIdentity[], IIdentityPickerProps>(
            { isRequired: true, comparator: new ArrayComparator<IIdentity>() },
            IdentityPicker,
            {
                getTextFromItem: this._getTextFromItem,
                onEmptyResolveSuggestions: this._returnMostRecentlyUsed,
                onResolveSuggestions: this._onFilterChanged,
                placeholder: 'Basic identity picker input with initial value (required, without error handling)'
            },

            this.updateForm
        );

        this._identityPicker.setInitialValue([people[0], people[7], people[16]]);

        this.state = {
            isValid: this._identityPicker.isValid,
            hasChanges: this._identityPicker.hasChanges
        };
    }

    private updateForm: UpdateCallback = (): void => {
        if (this._identityPicker.isValid === this.state.isValid && this._identityPicker.hasChanges === this.state.hasChanges) return;

        this.setState({
            isValid: this._identityPicker.isValid,
            hasChanges: this._identityPicker.hasChanges
        });
    };

    public render(): JSX.Element {
        return (
            <div className="sample-group identity-picker-with-initial-value-input">
                {this._identityPicker.render()}
                <Checkbox label="Is valid" checked={this._identityPicker.isValid} disabled={true} />
                <Checkbox label="Has changes" checked={this._identityPicker.hasChanges} disabled={true} />
                <Button
                    appearance="primary"
                    disabled={!this._identityPicker.isValid || !this._identityPicker.hasChanges}
                    onClick={(): void => console.log(this._identityPicker.value)}
                >
                    Submit
                </Button>
            </div>
        );
    }

    private _returnMostRecentlyUsed = (currentPersonas: IIdentity[]): Promise<IIdentity[]> => {
        return Promise.resolve(this._removeDuplicates(people, currentPersonas));
    };

    private _onFilterChanged = (filterText: string, currentPersonas: IIdentity[]): Promise<IIdentity[]> => {
        let personas: IIdentity[] = [];

        if (filterText) {
            let filteredPersonas: IIdentity[] = this._filterPersonasByText(filterText);

            filteredPersonas = this._removeDuplicates(filteredPersonas, currentPersonas);
            personas = filteredPersonas;
        }

        return Promise.resolve(personas);
    };

    private _filterPersonasByText = (filterText: string): IIdentity[] => {
        return people.filter((item): boolean => item.text.toLowerCase().indexOf(filterText.toLowerCase()) === 0);
    };

    private _removeDuplicates = (personas: IIdentity[], possibleDupes: IIdentity[]): IIdentity[] => {
        return personas.filter((persona): boolean => !this._listContainsPersona(persona, possibleDupes));
    };

    private _listContainsPersona = (persona: IIdentity, personas: IIdentity[]): boolean => {
        if (!personas || !personas.length || personas.length === 0) return false;

        return personas.filter((item): boolean => item.text === persona.text).length > 0;
    };

    private _getTextFromItem = (item: IIdentity): string => {
        return item?.text;
    };
}
