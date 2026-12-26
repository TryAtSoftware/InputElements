import { InternalDynamicInput } from '../IDynamicListInputElement';

export interface IDynamicListMenuOption<TValue> {
    name: string;
    icon?: JSX.Element;
    createInput: () => InternalDynamicInput<TValue>;
}
