import { useState } from "react"
import { useNavigate } from "react-router-dom"
import "./restaruant.css"
import Cookies from "js-cookie"
function Restaurant(){
    const [resname,setresname]=useState("")
    const[place,setplace]=useState("")
    const[latitude,setlatitude]=useState("")
    const[longitude,setlongitude]=useState("")
    const [locationMessage, setLocationMessage] = useState('');
    const navigate=useNavigate()
    const handleGetLocation=()=>{
        if(navigator.geolocation){
            setLocationMessage('Fetching location...'); 
            navigator.geolocation.getCurrentPosition(
                (position)=>{
                    setlatitude(position.coords.latitude)
                    setlongitude(position.coords.longitude)
                    setLocationMessage('Location captured successfully! ✅');
                },
                (error)=>{
                
                    switch (error.code) {
                    case error.PERMISSION_DENIED:
                    setLocationMessage('Error: You denied the request for Geolocation.');
                    break;
                    case error.POSITION_UNAVAILABLE:
                    setLocationMessage('Error: Location information is unavailable.');
                    break;
                    case error.TIMEOUT:
                    setLocationMessage('Error: The request to get user location timed out.');
                    break;
                    default:
                    setLocationMessage('Error: An unknown error occurred.');
                    break;
                    }
                }
            );
        } else {
            setLocationMessage('Geolocation is not supported by this browser.');
            }
        
        
    }
    const handleres=async(e)=>{
        e.preventDefault()
        const token=Cookies.get("token res")
        console.log(token)
        if(!token){
            navigate("/")
        }
        try{
             if (!latitude || !longitude) {
                alert('Please capture the location before submitting.');
                return;
            }

            let url="http://localhost:3000/resname"
            let options={
                method:"POST",
                headers:{
                    "Content-Type":"application/json",
                    "Authorization": `Bearer ${token}`
                },
                body:JSON.stringify({resname,place,latitude,longitude})
            }
            const resposne=await fetch(url,options)
            const data=await resposne.json()
            console.log(data)
            if(resposne.ok){
                navigate("/main")
            }
        }catch(err){
        alert("submission failed"+err.message)
        }
    }

    return(
        <div className="res-bg">
               <div>
                    <img src="logo/Frame 275.png" alt="img" className='img'/>
                    <p className='tag'>pattern with Dragons</p>
                    <img src="logo/orangemark-removebg-preview.png" className='mark'alt="mark"/>
                    <h1 className="addyour">Add Your Restaurant</h1>
               </div>
            <form className="res-form">
                
                <label className="label">Restaurant Name</label>
                <input className="res-int" type="text" placeholder=" The Grand Eatery" value={resname} onChange={(e)=>{setresname(e.target.value)}}/>
                <label className="label">Place</label>
                 <input className="res-int" type="text" placeholder=" 123 Main St, Anytown" value={place} onChange={(e)=>{setplace(e.target.value)}}/>
                <div>
                    <div>
                        <label className="label">Restaurant's Exact Location</label>
                        <p className="text-pa">Click the button to automatically fill in the coordinates.</p>
                        <button type="button" className="location-button" onClick={handleGetLocation} >
                            📍 Get Current Location
                        </button>
                        {locationMessage && <p className="error-msg">{locationMessage}</p>}

                    </div>
                   
                    <label className="label">Latitude:</label>
                    <input className="res-int" type="text" placeholder="Latitude will appear here" value={latitude} onChange={(e)=>{setlatitude(e.target.value)}}/>
                    <label className="label">Longitude:</label>
                    <input className="res-int" type="text" placeholder="Longitude will appear here " value={longitude} onChange={(e)=>{setlongitude(e.target.value)}}/>

                </div>
                <button type="submit" onClick={handleres} className="save-but">Save Restaurant</button>
            </form>              

        </div>
    )
}
export default Restaurant