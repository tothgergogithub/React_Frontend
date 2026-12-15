import ControlPanel from "./ControlPanel";

export default function Admin(props){
    if (props.IsAdmin){

    
    return(
        <>
            <ControlPanel/>
            <UserModifcations/>
        </>
    )

    }
    else{
        return <p>Nincs jogosultságod</p>
    }
}