import { useState } from "react";


const SearchForm = ({onSearch}) => {

    const [search, setSearch] = useState("");

    const handleSubmit = (e)=>{
        e.preventDefault();
        if(!search.trim()) return
        onSearch(search);
        setSearch("");
}
  return (
<form onSubmit={handleSubmit}>
    <input type="text"
    placeholder="Escribe tu zona"
    value={search}
    onChange={(e)=>setSearch(e.target.value)} />
    <button type="submit"> Buscar </button>
</form>
  )
    }

export default SearchForm