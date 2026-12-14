import React, { useState, useEffect, useContext } from 'react'
import { SneakerContext } from '../context/SneakerContext.jsx'
import SneakerList from "./SneakerList.jsx"
function SneakerPage() {
    const { sneakers, error } = useContext(SneakerContext)

    return (
        <main>
            <SneakerList sneakers={sneakers} />
            {error && (
                <div className="error-banner" role="alert">
                    <span className="error-icon">⚠</span> {error}
                </div>
            )}
        </main>
    )
}

export default SneakerPage;