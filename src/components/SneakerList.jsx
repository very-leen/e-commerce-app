import SneakerCard from "./SneakerCard.jsx"
function SneakerList({ sneakers }) {
    return (
        <ul className="cards">
            {sneakers.map((sneaker) => <SneakerCard key={sneaker.id} sneaker={sneaker} />)}
        </ul>
    )
}

export default SneakerList;