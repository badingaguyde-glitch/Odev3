function SearchBox({dispatch}){
    return (
        <input
            type="text"
            placeholder="Search a serie..."
            onChange={(e)=>dispatch({type:"SET_QUERY",payload:e.target.value})}
        />
    );
}

export default SearchBox;