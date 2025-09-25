
import { useState } from 'react';
import './App.css'
import axios from 'axios'
function App() { 
  let [username , setUsername]=useState(null)
  let [age , setAge]=useState(null)
  let [city , setCity]=useState(null)
  
  function getRes(){
  axios.post("http://localhost:8000/",{
    username:username,
    city:city,
    age:age
  })
  .then((e)=>{
    console.log(e.data);
    
  })
  .catch((e)=>{
    console.log(e);  
  })
}

  return (
    <>
    
    <input type="text" placeholder='username' value={username} onChange={(e)=>setUsername(e.target.value)}/>
    <input type="text" placeholder='city' value={city} onChange={(e)=>setCity(e.target.value)}/>
    <input type="text" placeholder='age' value={age} onChange={(e)=>setAge(e.target.value)}/>
    <button onClick={()=>getRes()}>send</button>

   
   
    </>
  )
}

export default App
