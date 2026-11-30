export default function Product({name, prize, description}){
    return(
        <>
        <div className="student">
        <h1>{name}</h1>
        <h2>{prize}</h2>
        <p>{description}</p>
        </div>
        </>
    )
}