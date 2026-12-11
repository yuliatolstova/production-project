import { Meta, StoryObj } from '@storybook/react-webpack5'
import AboutPage from './AboutPage';
import {ThemeDecorator} from "shared/config/storybook/ThemeDecorator/ThemeDecorator";
import {Theme} from "app/providers/ThemeProvider";

const meta: Meta<typeof AboutPage> = {
    title: 'pages/AboutPage',
    component: AboutPage,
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

