import webpack from 'webpack';
import path from 'path';
import {buildCssLoader} from "../config/build/loaders/buildCssLoader";

export default ({ config }: { config: webpack.Configuration }) => {
    const paths = {
        src: path.resolve(__dirname, '..', 'src'),
    };

    // 1. Добавляем поддержку абсолютных импортов из папки src (shared/...)
    config.resolve!.modules!.push(paths.src);
    config.resolve!.extensions!.push('.ts', '.tsx');

    config.module!.rules! = config.module.rules.map((rule: webpack.RuleSetRule)=>{
        if(/svg/.test(rule.test as string)) {
            return {
                ...rule,
                exclude: /\.svg$/i
            }
        }
        return rule
    })

    config.module.rules.push({
        test: /\.svg$/,
        use: ['@svgr/webpack'],
    })

    // 2. Добавляем поддержку .scss и CSS-модулей (*.module.scss)
    config.module!.rules!.push(buildCssLoader(true));

    return config;
};
