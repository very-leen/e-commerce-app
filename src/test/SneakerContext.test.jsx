import { renderHook, act, waitFor } from '@testing-library/react'
import { SneakerProvider, SneakerContext } from '../context/SneakerContext'
import { useContext } from 'react'
import { mockSneaker } from './testUtils'

const wrapper = ({ children }) => <SneakerProvider>{children}</SneakerProvider>
const useSneakerContext = () => useContext(SneakerContext)

describe('SneakerContext', () => {
    beforeEach(() => {
        global.fetch = vi.fn()
    })

    afterEach(() => {
        vi.resetAllMocks()
    })

    it('fetches sneakers on mount', async () => {
        const sneakers = [mockSneaker(), mockSneaker({ id: '2', name: 'Jordan 1' })]
        global.fetch.mockResolvedValueOnce({ ok: true, json: async () => sneakers })

        const { result } = renderHook(() => useSneakerContext(), { wrapper })

        await waitFor(() => expect(result.current.sneakers).toHaveLength(2))
        expect(global.fetch).toHaveBeenCalledTimes(1)
    })

    it('sets error when initial fetch fails', async () => {
        // Directly mock a rejected promise
        global.fetch.mockRejectedValueOnce(new Error('Network error'))

        const { result } = renderHook(() => useSneakerContext(), { wrapper })

        // Wait for the state to update based on the .catch() block
        await waitFor(() => {
            expect(result.current.error).toMatch(/Unable to load sneakers: Network error/)
        })
    })

    it('adds a sneaker on POST success', async () => {
        global.fetch
            .mockResolvedValueOnce({ ok: true, json: async () => [] }) // mount
            .mockResolvedValueOnce({ ok: true, json: async () => mockSneaker({ id: '99', name: 'New Shoe' }) }) // add

        const { result } = renderHook(() => useSneakerContext(), { wrapper })
        await waitFor(() => expect(result.current.sneakers).toEqual([]))

        await act(async () => {
            await result.current.onAddSneaker({ name: 'New Shoe', image: 'img', price: 100 })
        })

        expect(result.current.sneakers).toHaveLength(1)
        expect(result.current.sneakers[0].name).toBe('New Shoe')
        expect(global.fetch).toHaveBeenLastCalledWith(
            'https://sneaked-in-backend.vercel.app/sneakers',
            expect.objectContaining({ method: 'POST' })
        )
    })

    it('sets error and throws when add request fails', async () => {
        global.fetch
            .mockResolvedValueOnce({ ok: true, json: async () => [] }) // mount
            .mockResolvedValueOnce({ ok: false, status: 500 }) // add fail

        const { result } = renderHook(() => useSneakerContext(), { wrapper })
        await waitFor(() => expect(result.current.sneakers).toEqual([]))

        await act(async () => {
            await expect(
                result.current.onAddSneaker({ name: 'X', image: 'y', price: 1 })
            ).rejects.toThrow('Request failed with status 500')
        })

        expect(result.current.error).toMatch(/Unable to add sneaker/)
        expect(result.current.sneakers).toHaveLength(0)
    })

    it('deletes a sneaker on DELETE success', async () => {
        const existing = mockSneaker({ id: '5' })
        global.fetch
            .mockResolvedValueOnce({ ok: true, json: async () => [existing] }) // mount
            .mockResolvedValueOnce({ ok: true, json: async () => ({}) }) // delete

        const { result } = renderHook(() => useSneakerContext(), { wrapper })
        await waitFor(() => expect(result.current.sneakers).toHaveLength(1))

        await act(async () => {
            await result.current.onDeleteSneaker('5')
        })

        await waitFor(() => expect(result.current.sneakers).toHaveLength(0))
        expect(global.fetch).toHaveBeenLastCalledWith(
            'https://sneaked-in-backend.vercel.app/sneakers/5',
            expect.objectContaining({ method: 'DELETE' })
        )
    })

    it('updates a sneaker on PATCH success', async () => {
        const existing = mockSneaker({ id: '7', name: 'Old Name' })
        const updated = { ...existing, name: 'New Name', price: 200 }

        global.fetch
            .mockResolvedValueOnce({ ok: true, json: async () => [existing] }) // mount
            .mockResolvedValueOnce({ ok: true, json: async () => updated }) // patch

        const { result } = renderHook(() => useSneakerContext(), { wrapper })
        await waitFor(() => expect(result.current.sneakers).toHaveLength(1))

        await act(async () => {
            await result.current.onUpdateSneaker(updated)
        })

        expect(result.current.sneakers[0].name).toBe('New Name')
    })
})