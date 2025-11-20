function Filter({dispatch}){
    const handleFilterChange=(e)=>{
        dispatch({type:"SET_FILTERS",payload:{[e.target.name]:e.target.value}});

        return (
            <>
                <div>
                    <select name="genre" onChange={handleFilterChange}>
                        <option value="">All</option>
                        <option value="Drama">Drama</option>
                        <option value="Comedy">Comedy</option>
                        <option value="Thriller">Thriller</option>
                        <option value="Sci-Fi">Sci-Fi</option>
                    </select>
                    <select name="language" onChange={handleFilterChange}>
                        <option value="">All</option>
                        <option value="English">English</option>
                        <option value="Spanish">Spanish</option>
                        <option value="French">French</option>
                        <option value="German">German</option>
                    </select>
                    <input
                        type="number"
                        name="rating"
                        placeholder="Minimum Rating"
                        onChange={handleFilterChange}
                    >
                    </input>
                </div>
            </>
        )
    }
}

export default Filter;