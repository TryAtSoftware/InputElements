import { IBaseInputElementProps } from '../IBaseInputElementProps';

export interface IIdentity {
    /**
     * A value that uniquely identifies the identity.
     */
    key: string;
    text?: string;
    secondaryText?: string;
    imageUrl?: string;
    presence?: 'available' | 'away' | 'blocked' | 'busy' | 'do-not-disturb' | 'offline' | 'out-of-office' | 'unknown';
}

export interface IIdentitySuggestionProps {
    suggestionsHeaderText?: string;
    suggestionsItemClassName?: string;
    suggestionsContainerAriaLabel?: string;
    noResultsFoundText?: string;
    loadingText?: string;
}

export interface IIdentityPickerProps<TIdentity extends IIdentity = IIdentity> extends IBaseInputElementProps {
    onResolveSuggestions: (query: string, selectedItems?: TIdentity[]) => Promise<TIdentity[]>;
    getTextFromItem?: (item: TIdentity, currentValue?: string) => string;
    onEmptyResolveSuggestions?: (currentIdentities?: TIdentity[]) => Promise<TIdentity[]>;
    onRenderSuggestionItems?: (item: TIdentity) => JSX.Element;
    suggestionProps?: IIdentitySuggestionProps;
    onInputChange?: (input: string) => string;
    resolveDelay?: number;
    itemLimit?: number;
    pickerCalloutClassName?: string;
}
