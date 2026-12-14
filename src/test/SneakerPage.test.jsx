import { screen } from '@testing-library/react'
import SneakerPage from '../components/SneakerPage'
import { renderWithProviders, mockSneaker } from './testUtils'

describe('SneakerPage', () => {
    it('renders sneakers from context', () => {
        const sneakers = [
            mockSneaker({ id: '1', name: 'Page Shoe A' }),
            mockSneaker({ id: '2', name: 'Page Shoe B' }),
        ]
        renderWithProviders(<SneakerPage />, { sneakers })

        expect(screen.getByText('Page Shoe A')).toBeInTheDocument()
        expect(screen.getByText('Page Shoe B')).toBeInTheDocument()
    })

    it('renders an empty list when context has no sneakers', () => {
        renderWithProviders(<SneakerPage />, { sneakers: [] })
        expect(screen.getByRole('list')).toBeEmptyDOMElement()
    })

    it('renders error banner when context has an error', () => {
        renderWithProviders(<SneakerPage />, {
            sneakers: [],
            error: 'Something went wrong with the server'
        })

        const alert = screen.getByRole('alert')
        expect(alert).toBeInTheDocument()
        expect(alert).toHaveTextContent('Something went wrong with the server')
    })

    it('does not render error banner when there is no error', () => {
        renderWithProviders(<SneakerPage />, { sneakers: [], error: '' })
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })
})