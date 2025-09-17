import { useState,useEffect } from "react"
import Cookies from "js-cookie"
import "./profile.css"
function Profile(){
    const [pro,setpro]=useState([])
    const [res,setres]=useState([])
    const handleout=()=>{
        Cookies.remove("token res")
    }
    useEffect(()=>{
        const fetchingprofile=async()=>{
        const token=Cookies.get("token res")
        try{
            let url="http://localhost:3000/profile"
            let options={
                headers:{
                    "Authorization":`Bearer ${token}`
                }
            }
            const response=await fetch(url,options)
            if(response.ok){
                const data=await response.json()
                setpro(data)
                console.log("profile",data)
            }
            else {
                    console.error("Failed to fetch profile");
                }


            //fetching res
            let resurl="http://localhost:3000/res-details"
            let resoptions={
                headers:{
                    "Authorization":`Bearer ${token}`
                }
            }
            const Resresponse=await fetch(resurl,resoptions)
            if(Resresponse.ok){
                const Resdata= await Resresponse.json()
                setres(Resdata)
                console.log("restaurant",Resdata)
             }
             else {
                    console.error("Failed to fetch restaurant details");
                }
    }
        catch(err){
            alert("An error occurred during data fetching:",err)
        }
        }
        
        fetchingprofile()
    },[])
    return(
        <div className="pro">
            <h3>Profile</h3>
            <div className="pro-cont">
                <ul>
                    {pro.map((details,id)=>(
                    <li key={id}>
                        <p className="details-pro">Owner : {details.name}</p>
                        <p className="details-pro">Email  :{details.email}</p>
                    </li>
                    ))}
                </ul>
                <ul>
                    {res.map((resDetails)=>(
                        <li key={resDetails.res_id}>
                            <p className="details-pro">Restaurant : {resDetails.res_name}</p>
                            <p className="details-pro">Location : {resDetails.place}</p>
                        </li>
                    ))}
                </ul>
                <div className="but-logout">
                    <button className="logout-pro" onClick={handleout} >Logout</button>
                </div>
            </div>
            
        </div>
    )

}export default Profile