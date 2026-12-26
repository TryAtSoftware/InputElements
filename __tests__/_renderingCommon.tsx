import { FluentProvider, webLightTheme } from '@fluentui/react-components';
import { fireEvent, render } from '@testing-library/react';
import * as React from 'react';

// `jsdom` does not provide this API but Fluent UI relies on it.
global.ResizeObserver = class {
    public observe(): void {}
    public unobserve(): void {}
    public disconnect(): void {}
};

interface IRenderedElement {
    container: HTMLElement;
    rerender: (element: JSX.Element) => void;
}

export function renderElement(element: JSX.Element): IRenderedElement {
    const wrap = (content: JSX.Element): JSX.Element => <FluentProvider theme={webLightTheme}>{content}</FluentProvider>;
    const { container, rerender } = render(wrap(element));

    return { container, rerender: (newElement): void => rerender(wrap(newElement)) };
}

export function enterText(input: HTMLElement, value: string): void {
    fireEvent.change(input, { target: { value } });
}
