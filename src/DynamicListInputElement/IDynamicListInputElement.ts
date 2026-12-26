import { IChangingInputElement } from '../IChangingInputElement';
import { IHidingInputElement } from '../IHidingInputElement';
import { ILoadingInputElement } from '../ILoadingInputElement';
import { IValueInputElement } from '../IValueInputElement';
import { IDynamicListMenuOption } from './Menu';

export interface IDynamicListInputElementProps {
    /**
     * A class name that should be used while rendering the input element.
     */
    className?: string;
}

export interface IDynamicListInputElement<TValue>
    extends IValueInputElement<TValue[]>,
        IChangingInputElement<IDynamicValueChange<TValue>[]>,
        IHidingInputElement,
        ILoadingInputElement {
    inputOptions: IDynamicListMenuOption<TValue>[];
    inputs: InternalDynamicInput<TValue>[];

    render(props?: IDynamicListInputElementProps): JSX.Element;
}

export interface IDynamicValueChange<TValue> {
    value: TValue;
    inputCreationCallback: () => InternalDynamicInput<TValue>;
}

export type InternalDynamicInput<TValue> = IValueInputElement<TValue> & IChangingInputElement<TValue>;
