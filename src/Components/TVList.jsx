import TVCard from "./TVCard";

function TVList({shows,dispatch}){
    return(
        <div className="row">
            {
                shows.map(item=>(
                    <TVCard key={item.show.id} show={item.show} dispatch={dispatch}/>
                ))
            }
        </div>
    )
}

export default TVList;