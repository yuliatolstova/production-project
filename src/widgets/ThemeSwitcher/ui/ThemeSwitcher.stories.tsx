import { Meta, StoryObj } from '@storybook/react-webpack5'
import { ThemeSwitcher } from './ThemeSwitcher';
import {Theme} from "app/providers/ThemeProvider";
import {ThemeDecorator} from "shared/config/storybook/ThemeDecorator/ThemeDecorator";

const meta: Meta<typeof ThemeSwitcher> = {
    title: 'widgets/ThemeSwitcher',
    component: ThemeSwitcher,
    args: {},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Dark: StoryObj = {
    args: {},
    decorators: [ThemeDecorator(Theme.DARK)]
};

export const Light: Story = {
    args: {},
};

