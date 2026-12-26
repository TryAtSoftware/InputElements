import * as React from 'react';
import { Field, SpinButton, SpinButtonOnChangeData } from '@fluentui/react-components';
import { FormText } from '../../Components';
import { ErrorRenderer, LabelRenderer } from '../../Components';
import { IBaseInputElementDynamicProps } from '../IBaseInputElementDynamicProps';
import { IDynamicProps } from '../IDynamicProps';
import { IOperativeProps } from '../IOperativeProps';
import { ISingleValueInputElementProps } from '../ISingleValueInputElementProps';
import { INumberInputProps } from './INumberInputProps';

interface INumberInputState {
    intermediateValue: string;
    customWarning: FormText;
}

const delimiter = '.';
const precision = 10;

export class NumberInput extends React.Component<
    ISingleValueInputElementProps<number> & IOperativeProps<INumberInputProps> & IDynamicProps<IBaseInputElementDynamicProps>,
    INumberInputState
> {
    public state: INumberInputState = {
        intermediateValue: this.props.value?.toString(),
        customWarning: ''
    };

    public render(): JSX.Element {
        if (!this.props) return null;

        const { dynamicProps, errorMessage, operativeProps } = this.props;
        const { customWarning, intermediateValue } = this.state;

        return (
            <>
                <LabelRenderer label={this.props.label} required={!!this.props.renderRequiredIndicator} />
                <Field data-automationid="number-input">
                    <SpinButton
                        autoFocus={!!operativeProps.autoFocus}
                        placeholder={operativeProps.placeholder}
                        disabled={!!dynamicProps.isDisabled}
                        root={{ onInputCapture: this.handleInput, onChangeCapture: this.handleInput }}
                        value={intermediateValue ? NumberInput.getNumericValue(intermediateValue) : null}
                        displayValue={intermediateValue ?? ''}
                        step={operativeProps.step ?? 1}
                        precision={precision}
                        onChange={this.handleStep}
                    />
                </Field>
                <ErrorRenderer error={errorMessage} messageBarType="warning" />
                <ErrorRenderer error={customWarning} messageBarType="warning" />
            </>
        );
    }

    private handleInput = (event: React.FormEvent<HTMLElement>): void => {
        // `SpinButton` steps from an outdated value if it tracks the typed text on its own, so its handlers should not be reached.
        event.stopPropagation();

        const value = NumberInput.normalizeData((event.target as HTMLInputElement).value);

        const { isRequired } = this.props;

        if (!isRequired && !value) {
            this.setState({ intermediateValue: '', customWarning: '' });
            this.props.onChange(undefined);
            return;
        }

        if (!value || isNaN(Number(value))) {
            this.setState({ intermediateValue: value, customWarning: 'The provided value is not a valid number.' });
            this.props.invalidateInput();
            return;
        }

        const numericValue = NumberInput.getNumericValue(value);
        this.handleUserInput(numericValue, value);
    };

    private handleStep = (_event: unknown, data: SpinButtonOnChangeData): void => {
        this.handleUserInput(data.value, data.value.toString());
    };

    private handleUserInput(value: number, intermediateValue: string): void {
        const consistencyWarning = this.ensureValueConsistency(value);
        this.setState({ customWarning: consistencyWarning, intermediateValue: intermediateValue });

        if (consistencyWarning === undefined) this.props.onChange(value);
        else this.props.invalidateInput();
    }

    private ensureValueConsistency(value: number): FormText | undefined {
        const { operativeProps } = this.props;

        const maxValue = this.getMaxValue();
        const minValue = this.getMinValue();

        if (value > maxValue) return operativeProps.getMaxErrorMessage?.(minValue, maxValue) ?? `The maximum value is ${maxValue}`;
        if (value < minValue) return operativeProps.getMinErrorMessage?.(minValue, maxValue) ?? `The minimum value is ${minValue}`;
        if (!operativeProps.handleDecimalValues && value % 1 !== 0)
            return operativeProps.decimalErrorMessage ?? 'Decimal values are not allowed';

        return undefined;
    }

    private getMaxValue(): number {
        const { operativeProps } = this.props;
        return operativeProps.max ?? Number.MAX_SAFE_INTEGER;
    }

    private getMinValue(): number {
        const { operativeProps } = this.props;
        return operativeProps.min ?? Number.MIN_SAFE_INTEGER;
    }

    private static getNumericValue(value: string): number {
        const number = Number(NumberInput.normalizeData(value));
        if (Number.isNaN(number)) return 0;

        return number;
    }

    private static normalizeData(value: string): string {
        return value?.replace(',', delimiter);
    }
}
