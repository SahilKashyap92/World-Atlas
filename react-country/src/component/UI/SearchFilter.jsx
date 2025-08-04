export const SearchFilter = ({search, setSearch, filter, setFilter, countries, setCountries})=>{

    const handleInputChange = (event)=>{
        event.preventDefault();
        setSearch(event.target.value);
    };

    const handleSelectChange = (event) =>{
        event.preventDefault();
        setSearch(event.target.value)
    }

    const sortCountries = (value) =>{
        const sortCountry = [...countries].sort((a,b)=>{
            return value==="asc"
            ? a.name.common.localeCompare(b.name.common)
            : b.name.common.localeCompare(a.name.common);
        });
        setCountries(sortCountry)
    }


    return( 
    <section className="section-searchFilter container">
        <div>
            <input type="text" placeholder="search" value={search} onChange={handleInputChange}/>
        </div>
        <div>
            <button onClick={()=> sortCountries("asc")}>Asc</button>
        </div>
        <div>
            <button onClick={()=> sortCountries("des")}>Desc</button>
        </div>
    </section>
)};