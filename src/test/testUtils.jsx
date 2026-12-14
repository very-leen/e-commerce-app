import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { SneakerContext } from '../context/SneakerContext'

// Render with router + optionally a mocked context
export function renderWithProviders(
    ui,
    {
        sneakers = [],
        error = "",
        onAddSneaker = vi.fn(),
        onDeleteSneaker = vi.fn(),
        onUpdateSneaker = vi.fn(),
        route = '/',
    } = {}
) {
    const contextValue = {
        sneakers,
        error,
        onAddSneaker,
        onDeleteSneaker,
        onUpdateSneaker,
    }

    return {
        contextValue,
        ...render(
            <SneakerContext.Provider value={contextValue}>
                <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
            </SneakerContext.Provider>
        ),
    }
}

export const mockSneaker = (overrides = {}) => ({
    id: '1',
    name: 'Air Max 90',
    image: 'data:image/png;base64,abc123',
    price: 129.99,
    ...overrides,
})