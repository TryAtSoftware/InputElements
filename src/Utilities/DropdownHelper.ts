import { IDropdownInputOption } from '../SingleValueInputElements';

export class DropdownHelper {
    public static getNormalizedOptions(defaultOption: IDropdownInputOption, allOptions: IDropdownInputOption[]): IDropdownInputOption[] {
        return [defaultOption, ...(allOptions ?? [])].filter((o): boolean => !!o);
    }

    public static mapToDropdownOptions(values: string[]): IDropdownInputOption[] {
        if (!values || !Array.isArray(values)) return [];

        return values
            .filter((x): boolean => !!x)
            .map((o): IDropdownInputOption => {
                return {
                    key: o,
                    text: o
                };
            });
    }
}
