function TVCard({show,dispatch}){
    return(
        <div>
            <img src={show.image?.medium} alt={show.name}></img>
            <h3>{show.name}</h3>
            <p>Language: {show.language}</p>
            <p>Genre: {show.genres.join(", ")}</p>
            <p>Rating: {show.rating?.average || "N/A"}</p>
            <button onClick={()=>dispatch({type:"ADD_WATCHLIST",payload:show})}>Add to Watchlist</button>
        </div>
    )
}

export default TVCard;