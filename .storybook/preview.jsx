import 'app/styles/index.scss'
import {Theme} from "../src/app/providers/ThemeProvider";
import {ThemeDecorator} from "../src/shared/config/storybook/ThemeDecorator/ThemeDecorator";
import {RouterDecorator} from "../src/shared/config/storybook/RouterDecorator/RouterDecorator";
import 'loki/configure-react';

const preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },
  },
    decorators: [
        ThemeDecorator(Theme.LIGHT),
        RouterDecorator
    ],
};

export default preview;