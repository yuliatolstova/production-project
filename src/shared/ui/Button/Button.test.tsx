import {render, screen} from '@testing-library/react'
import {Button, ButtonTheme} from 'shared/ui/Button/Button';

describe('Button', () => {
    test('should be in the document', () => {
        render(<Button>test</Button>)
        expect(screen.getByText('test')).toBeInTheDocument()
    });
    test('should have right class', () => {
        render(<Button theme={ButtonTheme.CLEAR}>test</Button>)
        expect(screen.getByText('test')).toHaveClass('clear')
    });
});