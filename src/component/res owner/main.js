import { useState,useEffect} from "react";
import "./main.css"
import Itemview from "./itemview";
import Addon from "./addon";
import Currentorder from "./currentorder";
import Completedorder from "./completed";
import Profile from "./profile";
import Cookies from "js-cookie"
function Main(){
    const [ismenuopen,setismenuopen]=useState(false)
    const [activeNav, setActiveNav] = useState('currentorder');
    const [activeSubMenu, setActiveSubMenu] = useState('items');
    const [res,setres]=useState([]);

    useEffect(()=>{
        const fetchinngres=async()=>{
            const token=Cookies.get("token res")
            try{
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
                console.log(err,"while fetching res")
            }
        }
        fetchinngres()
    },[])

    const handleNavClick =(navItem)=>{
         setActiveNav(navItem)
          if(navItem==='menu'){
            setismenuopen(!ismenuopen)
          }else{
            setismenuopen(false)
          }
    }
  
   const handleSubMenuClick = (subMenuItem) => {
        setActiveSubMenu(subMenuItem);
    };

     const renderDynamicView = () => {
        switch (activeNav) {
            case 'currentorder':
                return <Currentorder/>;
            case 'profile':
                return <Profile />;
            case 'completedorder':
                return <Completedorder/>;
            case 'menu':
                switch (activeSubMenu) {
                    case 'items': return <Itemview />;
                    case 'addons': return <Addon/>;
                    default: return null;
                }
            default:
                return <Currentorder/>;
        }
    };
     const dynamicView = renderDynamicView();
    const dynamicTitle = activeNav.charAt(0).toUpperCase() + activeNav.slice(1);
     return(
        <div className="main-bg">
            <div className="dash">
                 <h6>Orders</h6>
                 <h3>Dashboard</h3>
                 <div className="menu-div">
                   <div className="setting-dash">
                      <div className={`nav-item ${activeNav === 'menu' ? 'active' : ''}`} onClick={() => handleNavClick ('menu')}>Menu</div>
                      {ismenuopen&& (
                          <div className="submenu">
                              <div className={`submenu-item ${activeSubMenu === 'items' ? 'active' : ''}`} onClick={() => handleSubMenuClick('items')}>Items</div>
                              <div className={`submenu-item ${activeSubMenu === 'addons' ? 'active' : ''}`} onClick={() => handleSubMenuClick('addons')}>Add-ons</div>
                          </div>
                      )}
                      <div className={`nav-item ${activeNav === 'currentorder' ? 'active' : ''}`} onClick={() => handleNavClick ('currentorder')}>Currentorders</div>
                      <div className={`nav-item ${activeNav === 'completedorder' ? 'active' : ''}`} onClick={() => handleNavClick ('completedorder')}>Completedorders</div>

                   </div>
                     <div className={`nav-item  ${activeNav === 'profile' ? 'active' : ''}`} onClick={() => handleNavClick ('profile')}>Profile</div>

                 </div>
            </div>
            <div className="overview">
                
                {res.map((details)=>(
                    <h1>Hey,{details.res_name}</h1>
                ))}
                    
                  <div className="overview-content">
                    
                     {dynamicView && (
                      <>
                        <h6>{dynamicTitle}</h6>
                        <div className="overview-content">
                            {dynamicView}
                        </div>
                      </>
                       )}
                  </div>
                  
            </div>
            
        </div>
     )
}
export default Main