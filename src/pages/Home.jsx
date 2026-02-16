import { useEffect, useState } from "react"
import SearchForm from "../features/pets/components/SearchForm"

const Home = () => {
    const [zona, setZona] = useState("");

const handleSearch = (valor)=>{
    setZona(valor)

    useEffect(()=>{
        if(!zona) return
        console.log("buscar en Api:",zona)
    },[zona])
}

  return (
    <div>
        <h1>Buscador de Pet Shops</h1>
        <SearchForm onSearch={handleSearch} />
    
    </div>
  )
}

export default Home