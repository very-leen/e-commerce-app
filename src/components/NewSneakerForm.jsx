function NewSneakerForm() {
    return (
        <div >
            <h2>New Sneaker</h2>
            <form >
                <input type="text" name="name" placeholder="Sneaker name" />
                <input type="text" name="image" placeholder="Image URL" />
                <input type="number" name="price" step="0.01" placeholder="Price" />
                <button type="submit">Add Sneaker</button>
            </form>
        </div>
    )
}

export default NewSneakerForm