import { useContext, useState } from 'react'
import { SneakerContext } from "../context/SneakerContext";
import SneakerForm from './SneakerForm'
function SneakerCard({ sneaker }) {
    const { onDeleteSneaker, onUpdateSneaker } = useContext(SneakerContext)
    const [isEditing, setIsEditing] = useState(false)

    async function handleSubmit(updatedData) {
        try {

            await onUpdateSneaker({ ...sneaker, ...updatedData })
            setIsEditing(false)
        } catch {
            // keep form open; error banner shows the message
        }

    }
    return (

        <li className="card">
            <img src={sneaker.image} alt={sneaker.name} />
            {isEditing ? (
                <SneakerForm
                    initialData={sneaker}
                    submitEdit={handleSubmit}
                />
            ) : (
                <>
                    <h4>{sneaker.name}</h4>
                    <p>{sneaker.price}</p>
                </>
            )}
            <button onClick={() => setIsEditing(!isEditing)}>{isEditing ? 'Cancel' : 'Edit'}</button>
            <button onClick={() => onDeleteSneaker(sneaker.id)}>Delete</button>
        </li>
    )
}

export default SneakerCard;