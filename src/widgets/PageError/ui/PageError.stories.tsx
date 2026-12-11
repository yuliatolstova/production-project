import { Meta, StoryObj } from '@storybook/react-webpack5'
import { PageError } from './PageError';
import {Theme} from "app/providers/ThemeProvider";
import {ThemeDecorator} from "shared/config/storybook/ThemeDecorator/ThemeDecorator";

const meta: Meta<typeof PageError> = {
    title: 'widgets/PageError',
    component: PageError,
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

