export default function AgeCheck({props}){
    return(
        <>
        <p>Belépés {props.AgeCheck>18? "engedélyezve": "nincs engedélyezve"}</p>
        </>
    )
}