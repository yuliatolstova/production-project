var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
import { jsx as _jsx } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import cls from './AppLink.module.scss';
import { classNames } from 'shared/lib/classNames/classNames';
export var AppLinkTheme;
(function (AppLinkTheme) {
    AppLinkTheme["PRIMARY"] = "primary";
    AppLinkTheme["SECONDARY"] = "secondary";
})(AppLinkTheme || (AppLinkTheme = {}));
export var AppLink = function (_a) {
    var className = _a.className, to = _a.to, _b = _a.theme, theme = _b === void 0 ? AppLinkTheme.PRIMARY : _b, children = _a.children;
    return (_jsx(Link, __assign({ to: to, className: classNames(cls.appLink, {}, [className, cls[theme]]) }, { children: children })));
};
