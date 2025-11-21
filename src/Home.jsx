import React, { useEffect, useReducer } from "react";
import { tvReducer, initialState } from "./reducers/tvReducer";
import SearchBox from "./Components/SearchBox";
import TVList from "./Components/TVList";
import Pagination from "./Components/Pagination";
import WatchListPanel from "./Components/WatchListPanel";
import Filter from "./Components/Filter";
import { searchShows } from "./api/tvmaze";

function Home() {
    const [state, dispatch] = useReducer(tvReducer, initialState);

    useEffect(() => {
    const fetchData = async () => {
        dispatch({ type: "FETCH_INIT" });
        try {
            const res = await searchShows(state.query);
            dispatch({ type: "FETCH_SUCCESS", payload: res });
        } catch (error) {
            console.error(error);
            dispatch({ type: "FETCH_FAILURE", payload: error.message });
        }
    };
    fetchData();
}, [state.query]);


    const { shows, loading, error, query, filters, watchlist, page, pageSize,filteredShows } = state;
    const start = (page ) * pageSize;
    const pagedShows = filteredShows.slice(start, start + pageSize);

    return (
        <div>
            <div>
                <div>
                    <h1>TV SHOW EXPLORER</h1>
                </div>
                <nav>
                    <h1>Home</h1>
                </nav>
            </div>
            <div className="row">
                <div className="grid">
                    <div>
                        <SearchBox dispatch={dispatch} query={state.query} />
                        <Filter filters={filters} dispatch={dispatch} />
                    </div>
                </div>
                {loading ? (
                    <p>Loading...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : shows.length === 0 ? (
                    <p>No shows found.</p>
                ) : (
                    <>
                        <TVList shows={pagedShows} dispatch={dispatch} />
                        <Pagination currentPage={page} totalPages={Math.ceil(filteredShows.length / pageSize)} dispatch={dispatch} />
                    </>
                )}
                <WatchListPanel watchList={watchlist} dispatch={dispatch} />
            </div>
        </div>
    )
}

export default Home;