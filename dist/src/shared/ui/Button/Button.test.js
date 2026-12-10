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
import { render, screen } from '@testing-library/react';
import { Button, ButtonTheme } from 'shared/ui/Button/Button';
describe('Button', function () {
    test('should be in the document', function () {
        render(_jsx(Button, { children: "test" }));
        expect(screen.getByText('test')).toBeInTheDocument();
    });
    test('should have right class', function () {
        render(_jsx(Button, __assign({ theme: ButtonTheme.CLEAR }, { children: "test" })));
        expect(screen.getByText('test')).toHaveClass('clear');
    });
});
