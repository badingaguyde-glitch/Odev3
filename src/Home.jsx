import React from "react";
import { tvReducer, initialState } from "./reducers/tvReducer";
import SearchBox from "./Components/SearchBox";
import TVList from "./Components/TVList";
import Pagination from "./Components/Pagination";
import WatchListPanel from "./Components/WatchListPanel";
import Filter from "./Components/Filter";
import { searchShows } from "./api/tvmaze";

function Home() {
    const [state, dispatch] = useReducer(tcReducer, initialState);

    useEffect(() => {
        const fetchData = async () => {
            dispatch({ type: "FETCH_INIT" });
            try {
                const res = await searchShows(state.query);
                dispatch({ type: "FETCH_SUCCESS", payload: res });
            } catch (error) {
                dispatch({ type: "FETCH_FAILURE", payload: error.message });
            }
        }; fetchData();
    }, [state.query]);

    const { shows, loading, error, query, filters, watchlist, page, pageSize } = state;
    const start = (page - 1) * pageSize;
    const pagedShows = shows.slice(start, startpageSize);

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
                    <SearchBox dispatch={dispatch} query={state.query} />
                    <Filter filters={filters} dispatch={dispatch} />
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
                        <Pagination currentPage={page} totalPages={Math.ceil(shows.length / pageSize)} dispatch={dispatch} />
                    </>
                )}
                <WatchListPanel watchList={watchlist} dispatch={dispatch} />
            </div>
        </div>
    )
}

export default Home;