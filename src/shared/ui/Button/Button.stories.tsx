import { Meta, StoryObj } from '@storybook/react-webpack5'
import { Button, ButtonTheme } from './Button';
import {Theme} from "app/providers/ThemeProvider";
import {ThemeDecorator} from "shared/config/storybook/ThemeDecorator/ThemeDecorator";

const meta: Meta<typeof Button> = {
    title: 'shared/Button',
    component: Button,
    args: {
        children: 'Нажми меня',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Dark: StoryObj = {
    args: {
        theme: ''
    },
    decorators: [ThemeDecorator(Theme.DARK)]
};

export const Clear: Story = {
    args: {
        theme: ButtonTheme.CLEAR,
    },
};

export const Outline: Story = {
    args: {
        theme: ButtonTheme.OUTLINE,
    },
};