import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'
import { renderWithProviders, mockSneaker } from './testUtils'

describe('App routing', () => {
    it('shows SneakerPage on /home', () => {
        renderWithProviders(<App />, {
            route: '/home',
            sneakers: [mockSneaker({ name: 'Route Shoe' })],
        })
        expect(screen.getByText('Route Shoe')).toBeInTheDocument()
    })

    it('shows SneakerForm on /add', () => {
        renderWithProviders(<App />, { route: '/add' })
        expect(
            screen.getByRole('heading', { name: /new sneaker/i })
        ).toBeInTheDocument()
    })

    it('navigates between pages via header links', async () => {
        const user = userEvent.setup()
        renderWithProviders(<App />, { route: '/home' })

        await user.click(screen.getByRole('link', { name: /add new sneaker/i }))
        expect(
            screen.getByRole('heading', { name: /new sneaker/i })
        ).toBeInTheDocument()

        await user.click(screen.getByRole('link', { name: /home/i }))
        expect(screen.getByRole('list')).toBeInTheDocument()
    })
})