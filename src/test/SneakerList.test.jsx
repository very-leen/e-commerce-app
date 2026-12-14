import { screen } from '@testing-library/react'
import SneakerList from '../components/SneakerList'
import { renderWithProviders, mockSneaker } from './testUtils'

describe('SneakerList', () => {
    it('renders one card per sneaker', () => {
        const sneakers = [
            mockSneaker({ id: '1', name: 'Shoe A' }),
            mockSneaker({ id: '2', name: 'Shoe B' }),
            mockSneaker({ id: '3', name: 'Shoe C' }),
        ]
        renderWithProviders(<SneakerList sneakers={sneakers} />)

        expect(screen.getByText('Shoe A')).toBeInTheDocument()
        expect(screen.getByText('Shoe B')).toBeInTheDocument()
        expect(screen.getByText('Shoe C')).toBeInTheDocument()
        expect(screen.getAllByRole('listitem')).toHaveLength(3)
    })

    it('renders empty list when no sneakers', () => {
        renderWithProviders(<SneakerList sneakers={[]} />)
        const list = screen.getByRole('list')
        expect(list).toBeEmptyDOMElement()
    })
})