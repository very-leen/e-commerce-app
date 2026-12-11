import React, { useState, useEffect } from 'react'
import SneakerList from "./SneakerList.jsx"
function SneakerPage() {
    const [sneakers, setSneakers] = useState([])
    useEffect(() => {
        fetch("http://localhost:3001/sneakers")
            .then((response) => response.json())
            .then((sneakers) => setSneakers(sneakers))
    }, [])
    return (
        <main>
            <SneakerList sneakers={sneakers} />
        </main>
    )
}

export default SneakerPage;