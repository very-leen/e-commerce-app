import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Header from '../components/Header'

function renderHeader() {
    return render(
        <MemoryRouter>
            <Header />
        </MemoryRouter>
    )
}

describe('Header', () => {
    it('renders the logo text', () => {
        renderHeader()
        expect(screen.getByText('SneakedIn')).toBeInTheDocument()
    })

    it('applies the animate-slide class after mount', () => {
        renderHeader()
        const logo = screen.getByText('SneakedIn')
        expect(logo).toHaveClass('animate-slide')
    })

    it('renders navigation links with correct hrefs', () => {
        renderHeader()
        const home = screen.getByRole('link', { name: /home/i })
        const add = screen.getByRole('link', { name: /add new sneaker/i })
        expect(home).toHaveAttribute('href', '/home')
        expect(add).toHaveAttribute('href', '/add')
    })
})