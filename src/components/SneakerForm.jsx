import { useContext, useState, useRef, useEffect } from "react"
import { useNavigate } from "react-router"
import { SneakerContext } from "../context/SneakerContext"
function SneakerForm({ initialData, submitEdit }) {
    const [name, setName] = useState(initialData?.name || "")
    const [image, setImage] = useState(initialData?.image || "")
    const [price, setPrice] = useState(initialData?.price || "")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const inputRef = useRef(null)
    const navigator = useNavigate()
    const { onAddSneaker } = useContext(SneakerContext)

    useEffect(() => {
        inputRef.current.focus()
    }, [])


    function handleImageUpload(e) {
        const file = e.target.files[0]; // Get the first file selected
        if (!file) return;

        // Use FileReader to convert the image file to a Base64 text string
        const reader = new FileReader();
        reader.onloadend = () => {
            setImage(reader.result); // Save the Base64 string to state
        };
        reader.readAsDataURL(file);
    }


    async function handleSubmit(e) {
        e.preventDefault()
        if (!name.trim() || !price) return
        const newSneaker = {
            name,
            image,
            price
        }
        setIsSubmitting(true)

        try {
            if (submitEdit) {
                await submitEdit(newSneaker)
            } else {
                await onAddSneaker(newSneaker)
                navigator('/home')
                setName("")
                setImage("")
                setPrice("")
            }
        } catch {

            // Error is already in context and rendered by SneakerPage.
            // Keep the form open so the user can retry.
        } finally {
            setIsSubmitting(false)
        }


    }
    const label = isSubmitting
        ? (submitEdit ? 'Saving...' : 'Adding...')
        : (submitEdit ? 'Save Changes' : 'Add Sneaker')
    return (
        <div className="sneaker-form">
            <h2>{initialData ? "Edit Sneaker" : "New Sneaker"}</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="name"
                    placeholder="Sneaker name"
                    value={name}
                    ref={inputRef}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isSubmitting}
                /><br />
                <input
                    type="file"
                    name="image"
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isSubmitting}
                /><br />
                <input
                    type="number"
                    name="price"
                    step="0.01"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    disabled={isSubmitting}
                /><br />
                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting && <span className="spinner" aria-hidden="true" />}
                    {label}
                </button>
            </form>
        </div >
    )
}

export default SneakerForm