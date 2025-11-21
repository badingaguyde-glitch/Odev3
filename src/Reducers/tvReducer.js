export const initialState={
    shows:[],
    filteredShows:[],
    loading:false,
    error:null,
    query:"",
    filters:{genre:"",language:"",rating:0},
    watchlist:[],
    page:1,
    pageSize:10,
};

function tvReducer(state,action){
    switch(action.type){
        case 'FETCH_INIT':
            return {...state,loading:true,error:null};
        case 'FETCH_SUCCESS':
            return {...state, loading:false,shows:action.payload,error:null,filteredShows:action.payload};
        case 'FETCH_FAILURE':
            return {...state,loading:false,error:"Something went wrong !!!"};
        case 'SET_QUERY':
            return {...state,query:action.payload};
        case "SET_FILTERS":
      const newFilters = { ...state.filters, ...action.payload };
      // filtrage dynamique
      const filtered = state.shows.filter(show => {
        const matchQuery = show.name.toLowerCase().includes(state.query.toLowerCase());
        const matchGenre = newFilters.genre === "" || show.genres.includes(newFilters.genre);
        const matchLanguage = newFilters.language === "" || show.language === newFilters.language;
        const matchRating = newFilters.rating <= (show.rating?.average || 0);
        return matchQuery && matchGenre && matchLanguage && matchRating;
      });
      return { ...state, filters: newFilters, filteredShows: filtered };
    case "FILTER_SHOWS": // si on veut filtrer après avoir changé query
      const filteredByQuery = state.shows.filter(show => {
        const matchQuery = show.name.toLowerCase().includes(state.query.toLowerCase());
        const matchGenre = state.filters.genre === "" || show.genres.includes(state.filters.genre);
        const matchLanguage = state.filters.language === "" || show.language === state.filters.language;
        const matchRating = state.filters.rating <= (show.rating?.average || 0);
        return matchQuery && matchGenre && matchLanguage && matchRating;
      });
      return { ...state, filteredShows: filteredByQuery };
        case 'ADD_WATCHLIST':
            return {...state,watchlist:[...state.watchlist,action.payload]};
        case 'REMOVE_WATCHLIST':
            return {...state,watchlist:state.watchlist.filter(show=>show.id!==action.payload)};
        case 'CLEAR_WATCHLIST':
            return {...state,watchlist:[]};
        case 'SET_PAGE':
            return {...state,page:action.payload};
        default:
            return state;
    }
}

export {tvReducer};