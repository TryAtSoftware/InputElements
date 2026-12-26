import * as React from 'react';
import { Button } from '@fluentui/react-components';
import { DismissRegular } from '@fluentui/react-icons/lib/atoms/svg/dismiss';

interface IClearButtonProps {
    className?: string;
    isDisabled?: boolean;
    onClick: () => void;
}

export class ClearButton extends React.Component<IClearButtonProps> {
    public render(): JSX.Element {
        const { className, isDisabled, onClick } = this.props;
        return (
            <Button
                className={className}
                appearance="subtle"
                aria-label="Clear"
                disabled={isDisabled}
                icon={<DismissRegular />}
                onClick={onClick}
            />
        );
    }
}
