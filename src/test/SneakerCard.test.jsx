import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SneakerCard from '../components/SneakerCard'
import { renderWithProviders, mockSneaker } from './testUtils'

describe('SneakerCard', () => {
    it('renders sneaker details', () => {
        renderWithProviders(<SneakerCard sneaker={mockSneaker()} />)
        expect(screen.getByText('Air Max 90')).toBeInTheDocument()
        expect(screen.getByText('129.99')).toBeInTheDocument()
        expect(screen.getByRole('img')).toHaveAttribute(
            'src',
            'data:image/png;base64,abc123'
        )
    })

    it('calls onDeleteSneaker when Delete clicked', async () => {
        const user = userEvent.setup()
        const onDeleteSneaker = vi.fn()
        renderWithProviders(<SneakerCard sneaker={mockSneaker({ id: '42' })} />, {
            onDeleteSneaker,
        })

        await user.click(screen.getByRole('button', { name: /delete/i }))

        expect(onDeleteSneaker).toHaveBeenCalledWith('42')
    })

    it('switches to edit form when Edit clicked', async () => {
        const user = userEvent.setup()
        renderWithProviders(<SneakerCard sneaker={mockSneaker()} />)

        await user.click(screen.getByRole('button', { name: /edit/i }))

        expect(
            screen.getByRole('heading', { name: /edit sneaker/i })
        ).toBeInTheDocument()
        expect(
            screen.getByRole('button', { name: /cancel/i })
        ).toBeInTheDocument()
    })

    it('toggles back to display when Cancel clicked', async () => {
        const user = userEvent.setup()
        renderWithProviders(<SneakerCard sneaker={mockSneaker()} />)

        await user.click(screen.getByRole('button', { name: /edit/i }))
        await user.click(screen.getByRole('button', { name: /cancel/i }))

        expect(screen.getByText('Air Max 90')).toBeInTheDocument()
    })

    it('calls onUpdateSneaker and closes form on successful submit', async () => {
        const user = userEvent.setup()
        const onUpdateSneaker = vi.fn().mockResolvedValue({})

        renderWithProviders(
            <SneakerCard sneaker={mockSneaker({ id: '7', name: 'Old' })} />,
            { onUpdateSneaker }
        )

        await user.click(screen.getByRole('button', { name: /edit/i }))

        const nameInput = screen.getByPlaceholderText(/sneaker name/i)
        await user.clear(nameInput)
        await user.type(nameInput, 'Updated Name')

        await user.click(screen.getByRole('button', { name: /save changes/i }))

        await waitFor(() => {
            expect(onUpdateSneaker).toHaveBeenCalledWith(
                expect.objectContaining({ id: '7', name: 'Updated Name' })
            )
        })

        // Form should close on success
        await waitFor(() => {
            expect(screen.getByRole('button', { name: /edit/i })).toBeInTheDocument()
        })
    })

    it('keeps edit form open when update fails', async () => {
        const user = userEvent.setup()
        const onUpdateSneaker = vi.fn().mockRejectedValue(new Error('nope'))

        renderWithProviders(
            <SneakerCard sneaker={mockSneaker({ id: '9' })} />,
            { onUpdateSneaker }
        )

        await user.click(screen.getByRole('button', { name: /edit/i }))

        // Submit without changes (will fail based on mock)
        await user.click(screen.getByRole('button', { name: /save changes/i }))

        // Ensure it still shows the Cancel button (meaning it's still in editing mode)
        await waitFor(() => {
            expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument()
        })
    })
})