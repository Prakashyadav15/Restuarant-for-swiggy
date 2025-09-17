import { useState,useEffect } from "react"
import "./item.css"
import Cookies from "js-cookie"
function Itemview(){
    const [displayItem,setdisplayItem]=useState([])
    useEffect(()=>{
    const fetching=async()=>{
       try{ const token=Cookies.get('token res')
        let url="http://localhost:3000/getItems"
        let option={
            headers:{
                "Authorization":`Bearer ${token}`
            }
        }
        
            const response=await fetch(url,option);
            const data=await response.json()
            if(response.ok){
                   const itemsToDisplay = Array.isArray(data) ? data : [data];
                setdisplayItem(itemsToDisplay)
                console.log(itemsToDisplay)
            }        

        }catch(err){
            console.log('fetch items',err)
        }
    }
    fetching()
    },[])
    return(
        <div className="item-cont">       
                  
                <h4 className="menu-manage">Menu Management</h4>
                <h6>Existing Menu</h6>
                {displayItem.map((item,id)=>(
                <ul className="box">
                    <li key={id} className="item-list">
                        <img src={`http://localhost:3000${item.photo}`} className="item-img" alt='img'/>
                        <div className="item-desc">
                            <p className="name">{item.name}</p>
                            <p className="desc">{item.description}</p>
                        </div>
                        <div>
                            {/* <button>🗑️</button> */}
                            <p className="price">₹ {item.price}</p>
                        </div>
                    </li>

                </ul>
            ))}
        
            
        </div>
    )
}
export default Itemview
