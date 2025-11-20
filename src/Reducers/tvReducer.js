export const initialState={
    shows:[],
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
            return {...state, loading:false,shows:action.payload,error:null};
        case 'FETCH_FAILURE':
            return {...state,loding:false,error:"Something went wrong !!!"};
        case 'SET_QUERY':
            return {...state,query:action.payload};
        case 'SET_FILTERS':
            return {...state,filters:{...state.filters,...action.payload}};
        case 'ADD_WATCHLIST':
            return {...state,watchlist:[...state.watchlist,action.payload]};
        case 'REMOVE_WATCHLIST':
            return {...state,watchlist:state.watchlist.filter(show=>show.id!==action.payload)};
        case 'clear_WATCHLIST':
            return {...state,watchlist:[]};
        case 'SET_PAGE':
            return {...state,page:action.payload};
        default:
            return state;
    }
}export default tvReducer;