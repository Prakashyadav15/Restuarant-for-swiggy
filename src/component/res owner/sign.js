import {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import './sign.css'
function Sign(){
    const [name,setname]=useState('')
    const [email,setemail]=useState('')
    const [password,setpassword]=useState('')
    const navigate=useNavigate()
    const handlesign=async(e)=>{
     e.preventDefault()
     try{
      let url="http://localhost:3000/owner"
      let option={
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({name,email,password})
      }
        const response=await fetch(url,option)
        const data=response.json()
        console.log(data)
        if(response.ok){
          navigate("/restaurant")
        }
     }catch{

     }
    }
    return(
        <div className='bg'>
             
            <form className='form-card'>
              <h2>Owner Registration</h2>
              <label>Owner Name</label>
              <input type="text" placeholder='Owner Name' className='input' value={name} onChange={(e)=>{setname(e.target.value)}}/>
               <label>Email</label>
              <input type="text" placeholder='Email' className='input' value={email} onChange={(e)=>{setemail(e.target.value)}}/>
               <label>Password</label>
              <input type="password" placeholder='Password' className='input' value={password} onChange={(e)=>{setpassword(e.target.value)}}/>
              <div className='signbut'>
                <button type="submit" onClick={handlesign} className='sign'>Signup</button>
              </div>
            </form>
        </div>
    )
}
export default Sign