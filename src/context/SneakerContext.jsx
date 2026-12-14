import { useState, useEffect, createContext } from "react";

export const SneakerContext = createContext(null)

export function SneakerProvider({ children }) {
    const sneakUrl = "https://sneaked-in-backend.vercel.app/sneakers"
    const localUrl = "http://localhost:3001/sneakers" //no 500 errors when using localhost
    const [sneakers, setSneakers] = useState([])
    const [error, setError] = useState("")
    useEffect(() => {
        fetch(sneakUrl)
            .then((response) => response.json())
            .then((sneakers) => setSneakers(sneakers))
            .catch((err) => {
                setError(`Unable to load sneakers: ${err.message}`)
            })
    }, [])

    async function onAddSneaker(newSneaker) {
        setError("")
        try {
            const response = await fetch(sneakUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: newSneaker.name,
                    image: newSneaker.image,
                    price: newSneaker.price
                })
            })
            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`)
            }
            const newSsneaker = await response.json()
            setSneakers((currentSneakers) => [...currentSneakers, newSsneaker])
        } catch (requestError) {
            setError(`Unable to add sneaker ${requestError}`)
            throw requestError;
        }
    }
    async function onDeleteSneaker(sneakerId) {
        setError("")
        try {
            const response = await fetch(`${sneakUrl}/${encodeURIComponent(sneakerId)}`, {
                method: "DELETE"
            })
            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`)
            }

            setSneakers((currentSneakers) => currentSneakers.filter((sneaker) => sneaker.id !== sneakerId))
        } catch (requestError) {
            setError(`unable to delete sneaker : ${requestError.message}`)
            throw requestError;
        }
    }
    async function onUpdateSneaker(sneaker) {
        setError("")
        try {
            const response = await fetch(`${sneakUrl}/${encodeURIComponent(sneaker.id)}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: sneaker.name,
                    image: sneaker.image,
                    price: sneaker.price
                })
            });

            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            const savedSneaker = await response.json()
            setSneakers((currentSneakers) => currentSneakers.map((sneaker) => sneaker.id === savedSneaker.id ? savedSneaker : sneaker))
        } catch (requestError) {
            setError(`Unable to update sneaker ${requestError.message}`)
            throw requestError;
        }
    }

    return (
        <SneakerContext.Provider value={{ sneakers, error, onAddSneaker, onDeleteSneaker, onUpdateSneaker }}>
            {children}
        </SneakerContext.Provider>
    )
}