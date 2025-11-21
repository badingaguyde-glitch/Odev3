function Pagination({currentPage,totalPages,dispatch}){
    return(
        <div>
            <button onClick={()=>dispatch({type:"SET_PAGE",payload: 1 })}>⏮️</button>
            <button onClick={()=>dispatch({type:"SET_PAGE",payload:Math.max(1,currentPage-1)})}>◀️</button>
            <span> Page {currentPage} of {totalPages} </span>
            <button onClick={()=>dispatch({type:"SET_PAGE",payload:Math.min(totalPages,currentPage+1)})}>▶️</button>
            <button onClick={()=>dispatch({type:"SET_PAGE",payload: totalPages })}>⏭️</button>
        </div>
    )
}

export default Pagination;