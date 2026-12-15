export default function GithubProfile({name, github}){
  return(
    <>
      {github && <p>: Github: {name} </p>}
      {!github && <p>Nincs Github Profile</p>}
    </>
  )
}