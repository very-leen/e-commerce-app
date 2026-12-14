import { render, screen, waitFor, fireEvent, act } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import SneakerForm from '../components/SneakerForm'
import { renderWithProviders } from './testUtils'

describe('SneakerForm', () => {
    it('renders all input fields for adding', () => {
        renderWithProviders(<SneakerForm />)
        expect(screen.getByPlaceholderText(/sneaker name/i)).toBeInTheDocument()
        expect(screen.getByPlaceholderText(/price/i)).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /add sneaker/i })).toBeInTheDocument()
    })

    it('focuses the name input on mount', () => {
        renderWithProviders(<SneakerForm />)
        expect(screen.getByPlaceholderText(/sneaker name/i)).toHaveFocus()
    })

    it('adds a sneaker on valid submit', async () => {
        const user = userEvent.setup()
        const onAddSneaker = vi.fn().mockResolvedValue({})

        renderWithProviders(<SneakerForm />, { onAddSneaker })

        await user.type(screen.getByPlaceholderText(/sneaker name/i), 'Zoom Fly')
        await user.type(screen.getByPlaceholderText(/price/i), '150')
        await user.click(screen.getByRole('button', { name: /add sneaker/i }))

        expect(onAddSneaker).toHaveBeenCalledWith({
            name: 'Zoom Fly',
            image: '',
            price: '150',
        })
    })

    it('does not submit when name is empty', async () => {
        const user = userEvent.setup()
        const onAddSneaker = vi.fn()

        renderWithProviders(<SneakerForm />, { onAddSneaker })

        const priceInput = screen.getByPlaceholderText(/price/i)
        const submitBtn = screen.getByRole('button', { name: /add sneaker/i })

        // 1. Type the price
        await user.type(priceInput, '150')

        // 2. Wrap the fireEvent in act() to flush React state updates
        await act(async () => {
            fireEvent.submit(submitBtn)
        })

        // 3. The validation check should have stopped it
        expect(onAddSneaker).not.toHaveBeenCalled()
    })

    it('calls submitEdit instead of onAddSneaker when in edit mode', async () => {
        const user = userEvent.setup()
        const submitEdit = vi.fn().mockResolvedValue({})
        const onAddSneaker = vi.fn()

        renderWithProviders(
            <SneakerForm
                initialData={{ name: 'Edit Me', image: 'img', price: '50' }}
                submitEdit={submitEdit}
            />,
            { onAddSneaker }
        )

        await user.click(screen.getByRole('button', { name: /save changes/i }))

        expect(submitEdit).toHaveBeenCalled()
        expect(onAddSneaker).not.toHaveBeenCalled()
    })

    it('shows "Adding..." and disables inputs/button while submitting (add mode)', async () => {
        const user = userEvent.setup()
        let resolveAdd;
        const onAddSneaker = vi.fn(() => new Promise((res) => { resolveAdd = res }))

        renderWithProviders(<SneakerForm />, { onAddSneaker })

        await user.type(screen.getByPlaceholderText(/sneaker name/i), 'Slow Shoe')
        await user.type(screen.getByPlaceholderText(/price/i), '10')
        await user.click(screen.getByRole('button', { name: /add sneaker/i }))

        const button = screen.getByRole('button', { name: /adding/i })
        expect(button).toBeDisabled()
        expect(screen.getByPlaceholderText(/sneaker name/i)).toBeDisabled()

        resolveAdd()
        await waitFor(() => expect(onAddSneaker).toHaveBeenCalledTimes(1))
    })

    it('does not navigate or clear form when add fails', async () => {
        const user = userEvent.setup()
        const onAddSneaker = vi.fn().mockRejectedValue(new Error('Server down'))

        renderWithProviders(<SneakerForm />, { onAddSneaker })

        await user.type(screen.getByPlaceholderText(/sneaker name/i), 'Fail Shoe')
        await user.type(screen.getByPlaceholderText(/price/i), '10')
        await user.click(screen.getByRole('button', { name: /add sneaker/i }))

        await waitFor(() => {
            expect(screen.getByRole('button', { name: /add sneaker/i })).not.toBeDisabled()
        })
        // Now passes because handleSubmit doesn't clear the form on error
        expect(screen.getByPlaceholderText(/sneaker name/i)).toHaveValue('Fail Shoe')
    })
})