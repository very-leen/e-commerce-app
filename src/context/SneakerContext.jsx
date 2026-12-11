import { createContext } from "react";

export const SneakerContext = createContext(null)

export function SneakerProvider({ children }) {
    const [sneakers, setSneakers] = useState([])
    useEffect(() => {
        fetch("http://localhost:3001/sneakers")
            .then((response) => response.json())
            .then((sneakers) => setSneakers(sneakers))
    }, [])
}