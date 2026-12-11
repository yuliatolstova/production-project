import { Meta, StoryObj } from '@storybook/react-webpack5'
import { AppLink, AppLinkTheme } from './AppLink';
import {ThemeDecorator} from "shared/config/storybook/ThemeDecorator/ThemeDecorator";
import {Theme} from "app/providers/ThemeProvider";

const meta: Meta<typeof AppLink> = {
    title: 'shared/AppLink',
    component: AppLink,
    args: {
        children: 'Нажми меня',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: StoryObj = {
    args: {},
};

export const Secondary: Story = {
    args: {
        theme: AppLinkTheme.SECONDARY,
    },
};

export const PrimaryDark: StoryObj = {
    args: {},
    decorators: [ThemeDecorator(Theme.DARK)]
};

export const SecondaryDark: Story = {
    args: {
        theme: AppLinkTheme.SECONDARY,
    },
    decorators: [ThemeDecorator(Theme.DARK)]
};

