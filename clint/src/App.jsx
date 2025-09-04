import { useState , useEffect } from 'react'
import axios from 'axios'
import './app.css'



function App() {
 const [users,setUsers]=useState([])

 useEffect(()=>{

  axios.get('http://localhost:5000/getUser')
  .then((users)=>{
    setUsers(users.data)
  })
  .catch(err=>
    console.log(err))}
    ,[])
  
  

  return (
 <div className='container'>
 <h1>Name and age</h1>
{
  users.map(user=>{
    
    return  <div >
      
      <div className='container'>
      <h3>{user.name}</h3>
       <h3>{user.age}</h3>
        </div></div>
  })
}

 </div>
  )
}

export default App
