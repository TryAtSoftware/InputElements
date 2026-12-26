import { MessageBar, MessageBarBody } from '@fluentui/react-components';
import * as React from 'react';
import { FormTextRenderer } from './FormTextRenderer';
import { ErrorSeverity, FormText } from './Types';

interface IErrorRendererProps {
    error: FormText;
    messageBarType: ErrorSeverity;
}

const ErrorRendererComponent = (props: IErrorRendererProps): JSX.Element => {
    const { error } = props;
    if (!error) return null;

    return (
        <MessageBar intent="warning" layout="multiline">
            <MessageBarBody>
                <FormTextRenderer text={error} />
            </MessageBarBody>
        </MessageBar>
    );
};

export const ErrorRenderer = React.memo(ErrorRendererComponent);
