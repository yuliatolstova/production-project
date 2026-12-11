import { Meta, StoryObj } from '@storybook/react-webpack5'
import { Sidebar } from './Sidebar';
import {Theme} from "app/providers/ThemeProvider";
import {ThemeDecorator} from "shared/config/storybook/ThemeDecorator/ThemeDecorator";

const meta: Meta<typeof Sidebar> = {
    title: 'widgets/Sidebar',
    component: Sidebar,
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

