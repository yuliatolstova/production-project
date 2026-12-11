import { Meta, StoryObj } from '@storybook/react-webpack5'
import {PageLoader } from './PageLoader';
import {ThemeDecorator} from "shared/config/storybook/ThemeDecorator/ThemeDecorator";
import {Theme} from "app/providers/ThemeProvider";

const meta: Meta<typeof PageLoader> = {
    title: 'shared/PageLoader',
    component: PageLoader,
    args: {
        // children: 'Нажми меня',
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: StoryObj = {
    args: {},
};

export const Dark: Story = {
    args: {},
    decorators: [ThemeDecorator(Theme.DARK)]
};

