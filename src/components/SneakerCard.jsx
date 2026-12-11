function SneakerCard({ sneaker }) {
    return (
        <li className="card">
            <img src={sneaker.image} />
            <h4>{sneaker.name}</h4>
            <p>{sneaker.price}</p>
        </li>
    )
}

export default SneakerCard;