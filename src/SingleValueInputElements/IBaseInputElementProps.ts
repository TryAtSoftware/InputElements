import { FormText } from '../Components';

export interface ICommonInputElementProps {
    /**
     * The label associated with the input element.
     * It should not be too long and should give enough information for the end user.
     * Some input elements may not use this value if they should not.
     */
    label?: FormText;

    /**
     * A class name that should be used while rendering the input element.
     */
    className?: string;
}

export interface IBaseInputElementProps extends ICommonInputElementProps {
    placeholder?: string;
    autoFocus?: boolean;
}
