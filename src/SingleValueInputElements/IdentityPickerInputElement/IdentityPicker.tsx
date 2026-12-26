import * as React from 'react';
import {
    Avatar,
    Field,
    Spinner,
    Tag,
    TagPicker,
    TagPickerControl,
    TagPickerGroup,
    TagPickerInput,
    TagPickerList,
    TagPickerOnOpenChangeData,
    TagPickerOnOptionSelectData,
    TagPickerOption,
    TagPickerOptionGroup
} from '@fluentui/react-components';
import { ErrorRenderer, LabelRenderer } from '../../Components';
import { IBaseInputElementDynamicProps } from '../IBaseInputElementDynamicProps';
import { IDynamicProps } from '../IDynamicProps';
import { IOperativeProps } from '../IOperativeProps';
import { ISingleValueInputElementProps } from '../ISingleValueInputElementProps';
import { IIdentity, IIdentityPickerProps } from './IIdentityPickerProps';

interface IIdentityPickerState<TIdentity> {
    query: string;
    suggestions: TIdentity[];
    isLoading: boolean;
    isOpen: boolean;
}

export class IdentityPicker<TIdentity extends IIdentity = IIdentity> extends React.Component<
    ISingleValueInputElementProps<TIdentity[]> &
        IOperativeProps<IIdentityPickerProps<TIdentity>> &
        IDynamicProps<IBaseInputElementDynamicProps>,
    IIdentityPickerState<TIdentity>
> {
    private _latestRequestId = 0;
    private _resolveTimeout: number;

    public state: IIdentityPickerState<TIdentity> = { query: '', suggestions: [], isLoading: false, isOpen: false };

    public componentWillUnmount(): void {
        this.cancelPendingRequest();
    }

    public render(): JSX.Element {
        if (!this.props) return null;
        const { dynamicProps, operativeProps } = this.props;
        const { isOpen, query } = this.state;

        const selectedItems = this.getSelectedItems();
        const limitIsReached = selectedItems.length >= (operativeProps.itemLimit ?? Infinity);

        return (
            <>
                <LabelRenderer label={this.props.label} required={!!this.props.renderRequiredIndicator} />
                <Field data-automationid="identity-picker">
                    <TagPicker
                        selectedOptions={selectedItems.map((i) => i.key)}
                        onOptionSelect={this.handleOptionSelect}
                        open={isOpen && !limitIsReached && (!!query || !!operativeProps.onEmptyResolveSuggestions)}
                        onOpenChange={this.handleOpenChange}
                        disabled={dynamicProps.isDisabled}
                        noPopover={limitIsReached}
                    >
                        <TagPickerControl expandIcon={null}>
                            <TagPickerGroup>{selectedItems.map(this.renderSelectedItem)}</TagPickerGroup>
                            {!limitIsReached && (
                                <TagPickerInput
                                    value={query}
                                    onChange={this.handleInputChange}
                                    required={this.props.renderRequiredIndicator}
                                    placeholder={selectedItems.length > 0 ? '' : operativeProps.placeholder}
                                />
                            )}
                        </TagPickerControl>
                        {!limitIsReached && (
                            <TagPickerList
                                className={operativeProps.pickerCalloutClassName}
                                aria-label={operativeProps.suggestionProps?.suggestionsContainerAriaLabel}
                            >
                                {this.renderSuggestions(selectedItems)}
                            </TagPickerList>
                        )}
                    </TagPicker>
                </Field>
                <ErrorRenderer error={this.props.errorMessage} messageBarType="warning" />
            </>
        );
    }

    private renderSelectedItem = (item: TIdentity): JSX.Element => {
        return (
            <Tag key={item.key} value={item.key} shape="circular" media={this.renderAvatar(item)}>
                {this.getText(item)}
            </Tag>
        );
    };

    private renderSuggestions(selectedItems: TIdentity[]): JSX.Element {
        const { suggestionProps } = this.props.operativeProps;
        const { isLoading, suggestions } = this.state;
        if (isLoading) return <Spinner size="tiny" label={suggestionProps?.loadingText} />;

        const availableSuggestions = suggestions.filter((s) => selectedItems.every((i) => i.key !== s.key));
        return (
            <TagPickerOptionGroup label={suggestionProps?.suggestionsHeaderText}>
                {availableSuggestions.length > 0
                    ? availableSuggestions.map(this.renderSuggestion)
                    : suggestionProps?.noResultsFoundText || 'No results found'}
            </TagPickerOptionGroup>
        );
    }

    private renderSuggestion = (item: TIdentity): JSX.Element => {
        const { onRenderSuggestionItems, suggestionProps } = this.props.operativeProps;
        const commonProps = {
            className: suggestionProps?.suggestionsItemClassName,
            text: this.getText(item),
            value: item.key
        };

        if (onRenderSuggestionItems) {
            return (
                <TagPickerOption key={item.key} {...commonProps}>
                    {onRenderSuggestionItems(item)}
                </TagPickerOption>
            );
        }

        return (
            <TagPickerOption key={item.key} {...commonProps} media={this.renderAvatar(item)} secondaryContent={item.secondaryText}>
                {commonProps.text}
            </TagPickerOption>
        );
    };

    private renderAvatar(item: TIdentity): JSX.Element {
        return (
            <Avatar
                aria-hidden
                color="colorful"
                name={this.getText(item)}
                image={item.imageUrl ? { src: item.imageUrl } : undefined}
                badge={item.presence ? { status: item.presence } : undefined}
            />
        );
    }

    private handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const { onInputChange, resolveDelay } = this.props.operativeProps;
        const input = event.target.value;
        const query = onInputChange?.(input) ?? input;

        this.setState({ query, isOpen: true });
        this.resolveSuggestions(query, resolveDelay);
    };

    private handleOpenChange = (_event: unknown, data: TagPickerOnOpenChangeData): void => {
        this.setState({ isOpen: data.open });
        if (data.open) this.resolveSuggestions(this.state.query);
    };

    private handleOptionSelect = (_event: unknown, data: TagPickerOnOptionSelectData): void => {
        const knownItems = [...this.getSelectedItems(), ...this.state.suggestions];
        this.setState({ query: '', isOpen: false });
        this.props.onChange(data.selectedOptions.map((key) => knownItems.find((i) => i.key === key)));
    };

    private resolveSuggestions(query: string, delay?: number): void {
        this.cancelPendingRequest();

        const { onEmptyResolveSuggestions, onResolveSuggestions } = this.props.operativeProps;
        if (!query && !onEmptyResolveSuggestions) {
            this.setState({ suggestions: [], isLoading: false });
            return;
        }

        const requestId = this._latestRequestId;
        this.setState({ isLoading: true });
        this._resolveTimeout = window.setTimeout(async (): Promise<void> => {
            const selectedItems = this.getSelectedItems();
            let suggestions: TIdentity[];
            try {
                suggestions = await (query ? onResolveSuggestions(query, selectedItems) : onEmptyResolveSuggestions(selectedItems));
            } finally {
                if (requestId === this._latestRequestId) this.setState({ suggestions: suggestions ?? [], isLoading: false });
            }
        }, delay);
    }

    private cancelPendingRequest(): void {
        window.clearTimeout(this._resolveTimeout);
        this._latestRequestId++;
    }

    private getSelectedItems(): TIdentity[] {
        return this.props.value ?? [];
    }

    private getText(item: TIdentity): string {
        return this.props.operativeProps.getTextFromItem?.(item, this.state.query) ?? item.text ?? '';
    }
}
