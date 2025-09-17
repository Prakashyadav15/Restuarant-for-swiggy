import {useState,useEffect} from 'react'
import {Link,useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
import "./registration.css"

function Owner(){
    const [email,setemail]=useState("")
    const [password,setpassword]=useState("")
    const navigate=useNavigate()
    const [error,seterror]=useState('')
    
    useEffect(()=>{
        const token=Cookies.get("token res")
        if(token){
            navigate("/main")
        }
    },[navigate])

    const handlelogin=async(e)=>{
      e.preventDefault()
      try{
        let url="http://localhost:3000/ownerlog"
        let option={
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({email,password})
        }
        const response=await fetch(url,option)
        const data=await response.json()
        console.log(data)
        Cookies.set('token res',data.token, { expires: 7});
        if(!response.ok){
          
          seterror("login failed : invalid details")
          navigate("/")
        }
        else{
            const checkurl="http://localhost:3000/check-res"
            const checkoptions={
                headers:{
                    "Authorization":`Bearer ${data.token}`
                }
            };
            const checkresponse=await fetch(checkurl,checkoptions)
            const checkdata=await checkresponse.json()
            const responseData={checkdata}
            const datastring=JSON.stringify(responseData)
            console.log(datastring)
            localStorage.setItem('restaurantInfo', datastring);
            if(!response.ok){
                console.log("could not verify user status")
            }
            if(checkdata.hasrestaurant){
                navigate("/main")
            }else{
                navigate("/")
            }  
         }
        
        
      }catch(err){
           seterror("something went wrong"+err.message)
      }
    }
       
    return(
        <div className='main'>
            <div className='pic'>
                <div>
                    <img src="logo/Frame 275.png" alt="img" className='img'/>
                      <p className='tag'>partner with Dragons</p>
                      <img src="logo/orangemark-removebg-preview.png" className='mark'alt="mark"/>
                    <h1 className='quote'>Increase your online<br/> order</h1>
                </div>
                <form className='form'>
                    <h4 className='title'>Login</h4>
                    <label>Email</label>
                    <input className='int' type="text" placeholder='Email' value={email} onChange={(e)=>{setemail(e.target.value)}}/>
                    <label>Password</label>
                    <input className='int' type="password" placeholder='Password' value={password} onChange={(e)=>{setpassword(e.target.value)}}/>
                    <div className='button'>
                        <button className='login' type="submit" onClick={handlelogin}>Login</button>
                    </div>
                    <p>{error}</p>
                    <p>you can register if not?<Link to="/reg" className='link'>reg</Link></p>
                </form>
            </div>
            <div className='block'>
                <div>
                    <p className="three">just in 3 steps</p>
                    <h1 className='head'>Get your restaurant Delivery ready</h1>
                    <div className='steps-card'>  
                    <p className="steps"> STEP 1</p>
                    <h3 className="step">Login/Register using <br/>your Email</h3>
                    <p className="steps"> STEP 2</p>
                    <h3 className="step">Register your <br></br> restaurant</h3>
                    <p className="steps"> STEP 3</p>
                    <h3 className="step">Add items details</h3>
                    </div>
                </div>
                <div >
                    <img src="logo/animation.webp" alt="animi" className="animi"/>
                </div>

            </div>
            
        </div>
    )
}
export default Owner 