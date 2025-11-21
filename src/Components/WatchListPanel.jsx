function WatchListPanel({ watchList, dispatch }) {
    return (
        <div>
            <h3>WATCHLIST</h3>
            {watchList.length === 0 ? (
                <p>Your watchlist is empty.</p>
            ) : (
                <ul>
                    {watchList.map((show) => (
                        <li key={show.id}>
                            {show.name}
                            <button
                                onClick={() =>
                                    dispatch({ type: "REMOVE_WATCHLIST", payload: show.id })
                                }
                            >
                                X
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <button onClick={()=>dispatch({type:"CLEAR_WATCHLIST"})}>Clear Watchlist</button>
        </div>
    )
}

export default WatchListPanel;