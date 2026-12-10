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
import cls from './Button.module.scss';
import { classNames } from 'shared/lib/classNames/classNames';
export var ButtonTheme;
(function (ButtonTheme) {
    ButtonTheme["CLEAR"] = "clear";
    ButtonTheme["OUTLINE"] = "outline";
    ButtonTheme["BACKGROUND"] = "background";
    ButtonTheme["BACKGROUND_INVERTED"] = "backgroundInverted";
})(ButtonTheme || (ButtonTheme = {}));
export var Button = function (_a) {
    var children = _a.children, onClick = _a.onClick, className = _a.className, disabled = _a.disabled, _b = _a.theme, theme = _b === void 0 ? ButtonTheme.CLEAR : _b;
    return (_jsx("button", __assign({ onClick: onClick, className: classNames(cls.Button, {}, [className, cls[theme]]), disabled: disabled }, { children: children })));
};
