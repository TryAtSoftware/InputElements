# Input elements

This package will provide you a set of different input elements that you can reuse across all your react-based projects.

## Requirements

The input elements are built with Fluent UI React v9, so the following packages should be installed next to this one:

```shell
npm install @try-at-software/input-elements @fluentui/react-components @fluentui/react-datepicker-compat @fluentui/react-icons
```

They should be rendered within a `FluentProvider`:

```tsx
import { FluentProvider, webLightTheme } from '@fluentui/react-components';

<FluentProvider theme={webLightTheme}>
    <App />
</FluentProvider>;
```

## Migrating from 1.x to 2.0

Version 2.0 does not support Fluent UI v8 (`@fluentui/react`) and requires React 17 or newer.

### Input elements

-   `label` and `className` are no longer part of the configuration. They are operative props:

    ```tsx
    // 1.x
    new SingleValueInputElement({ isRequired: true, label: 'Name' }, TextInput, { placeholder: 'Enter a name' }, update);

    // 2.0
    new SingleValueInputElement({ isRequired: true }, TextInput, { label: 'Name', placeholder: 'Enter a name' }, update);
    ```

-   The operative props can be overridden on every render: `inputElement.render({ label: 'Another name' })`.
-   The `className` of a `DynamicListInputElement` is passed to its `render` method: `listInputElement.render({ className: 'my-list' })`.
-   `executeAllValidations` and `shouldExecuteValidation` are removed. The validation rules are executed when the input element is required or has a value.

### Dropdowns

-   The `text` of an `IDropdownInputOption` can be a component.
-   `MultiValueDropdownInput` supports `dropdownComponent`.
-   A custom `dropdownComponent` receives `IDropdownComponentProps` instead of the `IDropdownProps` of Fluent UI v8. The default implementation is exported as `FluentUiDropdown`.
-   When a `MultiValueDropdownInput` has a default option but no value, the default option is preserved in the value after another one is selected.
-   `DropdownHelper.getNormalizedOptions` returns `IDropdownInputOption[]` and `DropdownHelper.toNormalizedDropdownOption` is removed.
-   `styles.automaticHeight` is removed because the height of the options is always automatic.

### Identity picker

-   `IPersonaProps` is replaced by `IIdentity`. Its `key` is required and should be a unique string.
-   `suggestionProps` is of type `IIdentitySuggestionProps`.
-   `onRenderSuggestionItems` receives only the item.
-   `onRemoveSuggestion` is removed.
-   Identities that are already selected are not suggested.

### Others

-   `messageBarType` of `ErrorRenderer` is either `'error'` or `'warning'`.
-   The menu buttons and options of a `DynamicListInputElement` accept an `icon` element instead of the name of an icon.
-   The markup and class names of Fluent UI are different, so any styles that target `.ms-*` classes should be revised.
