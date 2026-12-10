import { classNames } from './classNames';
describe('classNames', function () {
    test('should return the correct class name', function () {
        expect(classNames('test', {}, ['test2', 'test3'])).toBe('test test2 test3');
    });
});
