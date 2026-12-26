import * as React from 'react';
import { Button, Menu, MenuButton, MenuItem, MenuList, MenuPopover, MenuTrigger } from '@fluentui/react-components';
import { AddRegular } from '@fluentui/react-icons/lib/atoms/svg/add';
import { SubtractRegular } from '@fluentui/react-icons/lib/atoms/svg/subtract';
import { FormTextRenderer } from '../../Components';
import { IDynamicListMenuOption } from './IDynamicListMenuOption';
import { IDynamicListMenuProps } from './IDynamicListMenuProps';

export class DynamicListMenu<TValue> extends React.Component<IDynamicListMenuProps<TValue>> {
    public render(): JSX.Element {
        if (!this.props) return null;

        return (
            <div className="tas-dynamic-list-menu">
                {this.props.insertButtonConfig?.show && this.renderInsertButton()}
                {this.props.removeButtonConfig?.show && this.renderRemoveButton()}
            </div>
        );
    }

    private renderInsertButton(): JSX.Element {
        const { insertButtonConfig, options } = this.props;
        const icon = insertButtonConfig?.icon ?? <AddRegular />;
        const content = <FormTextRenderer text={insertButtonConfig?.label || 'Insert'} />;

        if (!options || options.length <= 0) {
            return (
                <Button appearance="primary" icon={icon} disabled>
                    {content}
                </Button>
            );
        }

        if (options.length === 1) {
            return (
                <Button appearance="subtle" icon={icon} onClick={(): void => this.handleAdd(options[0])}>
                    {content}
                </Button>
            );
        }

        return (
            <Menu>
                <MenuTrigger disableButtonEnhancement>
                    <MenuButton appearance="subtle" icon={icon}>
                        {content}
                    </MenuButton>
                </MenuTrigger>
                <MenuPopover>
                    <MenuList>
                        {options.map((option, index): JSX.Element => {
                            return (
                                <MenuItem key={index} icon={option.icon} onClick={(): void => this.handleAdd(option)}>
                                    {option.name}
                                </MenuItem>
                            );
                        })}
                    </MenuList>
                </MenuPopover>
            </Menu>
        );
    }

    private renderRemoveButton(): JSX.Element {
        const { removeButtonConfig } = this.props;
        return (
            <Button
                appearance="subtle"
                icon={removeButtonConfig?.icon ?? <SubtractRegular />}
                disabled={!removeButtonConfig?.isEnabled}
                onClick={(): void => this.props.onRemoveClicked?.()}
            >
                <FormTextRenderer text={removeButtonConfig?.label || 'Remove'} />
            </Button>
        );
    }

    private handleAdd(option: IDynamicListMenuOption<TValue>): void {
        this.props.onAddClicked?.(option.createInput());
    }
}
