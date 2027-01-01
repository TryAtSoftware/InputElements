import { Field } from '@fluentui/react-components';
import { DatePicker } from '@fluentui/react-datepicker-compat';
import * as React from 'react';
import { ClearButton, materializeFormText } from '../../Components';
import { combineClasses } from '../../Utilities';
import { IBaseInputElementDynamicProps } from '../IBaseInputElementDynamicProps';
import { IDynamicProps } from '../IDynamicProps';
import { IOperativeProps } from '../IOperativeProps';
import { ISingleValueInputElementProps } from '../ISingleValueInputElementProps';
import { ITimePickerProps } from './ITimePickerProps';
import './TimePicker.less';

const sunday = 0;
const monday = 1;

export class TimePicker extends React.Component<
    ISingleValueInputElementProps<Date> & IOperativeProps<ITimePickerProps> & IDynamicProps<IBaseInputElementDynamicProps>
> {
    public render(): JSX.Element {
        if (!this.props) return null;

        const { dynamicProps, operativeProps } = this.props;

        const clearButtonClassName = combineClasses('q-clear-button', operativeProps.clearButtonClassName);
        return (
            <Field
                data-automationid="time-input"
                label={materializeFormText(this.props.label)}
                required={!!this.props.renderRequiredIndicator}
                validationMessage={materializeFormText(this.props.errorMessage)}
            >
                {/* The date picker generates an id of its own, which the label would not point to. */}
                {({ id }): JSX.Element => (
                    <div className="tas-time-picker">
                        <DatePicker
                            id={id}
                            className="tas-time-picker-input"
                            input={{ className: operativeProps.inputClassName }}
                            placeholder={operativeProps.placeholder}
                            onSelectDate={this.onChange}
                            disabled={dynamicProps.isDisabled}
                            showGoToToday={!!operativeProps.showGoToToday}
                            formatDate={operativeProps.formatDate}
                            firstDayOfWeek={!!operativeProps.startWeekOnSunday ? sunday : monday}
                            isMonthPickerVisible={!!operativeProps.showMonthPicker}
                            highlightSelectedMonth={!!operativeProps.showMonthPicker}
                            value={this.props.value ?? null}
                        />
                        <ClearButton onClick={this.clearDate} className={clearButtonClassName} isDisabled={dynamicProps.isDisabled} />
                    </div>
                )}
            </Field>
        );
    }

    private onChange = (newValue: Date): void => {
        this.props?.onChange(newValue);
    };

    private clearDate = (): void => {
        this.onChange(null);
    };
}
