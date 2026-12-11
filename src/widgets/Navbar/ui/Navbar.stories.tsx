import { Meta, StoryObj } from '@storybook/react-webpack5'
import { Navbar } from './Navbar';
import {Theme} from "app/providers/ThemeProvider";
import {ThemeDecorator} from "shared/config/storybook/ThemeDecorator/ThemeDecorator";

const meta: Meta<typeof Navbar> = {
    title: 'widgets/Navbar',
    component: Navbar,
    args: {
        // children: 'Нажми меня',
    },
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

