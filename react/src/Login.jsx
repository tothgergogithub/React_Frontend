export default function Login({LoggedIn}){
    return(
        <>
        <p>{LoggedIn? "Üdvözöljük" : "Jelentkezz be!"}</p>
        </>
    )
}