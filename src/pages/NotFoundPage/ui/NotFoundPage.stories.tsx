import { Meta, StoryObj } from '@storybook/react-webpack5'
import { NotFoundPage } from './NotFountPage';
import {ThemeDecorator} from "shared/config/storybook/ThemeDecorator/ThemeDecorator";
import {Theme} from "app/providers/ThemeProvider";

const meta: Meta<typeof NotFoundPage> = {
    title: 'pages/NotFoundPage',
    component: NotFoundPage,
    args: {},
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: StoryObj = {
    args: {},
};

export const PrimaryDark: StoryObj = {
    args: {},
    decorators: [ThemeDecorator(Theme.DARK)]
};

