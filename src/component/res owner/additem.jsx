import { useState } from "react"
import Cookies from "js-cookie"
import "./item.css"
function Additemsform(){
    const [item,setitem]=useState("")
    const [price,setprice]=useState("")
    const [description,setdesc]=useState("")
    const [photo, setPhoto] = useState(null);
    
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    
    const handleFileChange = (event) => {
    if (event.target.files && event.target.files.length > 0) {
            setPhoto(event.target.files[0]);
        } // Get the first file selected
    };

    const handlesubmit=async(e)=>{
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const token = Cookies.get('token res');
    console.log(token)
    if (!token) {
      setError("Authentication error. Please log in again.");
      setIsLoading(false);
      return;
    }

    if (!photo) {
      setError("Please select an image to upload.");
      setIsLoading(false);
      return;
    }

    const formdata=new FormData()
        formdata.append('name',item)
        formdata.append('price', price);
        formdata.append('description', description);
        formdata.append('photo', photo);
    
        try{
            let url="http://localhost:3000/items"
            let options={
                method:'POST',
                headers:{
                    'Authorization': `Bearer ${token}`,
                },
                body:formdata
            }
            const response=await fetch(url,options)
            const data=await response.json()
            console.log(data)
            if (!response.ok){
                alert("something went wrong")
            }
            setError('Item added successfully!');
            // Reset form fields
            setitem('');
            setprice('');
            setdesc('');
            setPhoto(null);
           
        }
        catch(err){
           setError(err.message); 
        }
        finally{
           setIsLoading(false);  
        }

    }
     return(
        <div className="item">
            <form className="form-item">
                <h4>Add New Menu Item</h4>
                <label>Item name</label>
                <input className="item-int" type="text" onChange={(e)=>setitem(e.target.value)} value={item}/>
                 <label>Price</label>
                <input className="item-int" type="text" onChange={(e)=>setprice(e.target.value)} value={price}/>
                 <label>Description</label>
                <textarea className="item-des"rows="4" type="text" onChange={(e)=>setdesc(e.target.value)} value={description}/>
                <label>item photo</label>
                <input
                type="file"
                onChange={handleFileChange}
                required
                accept="image/png, image/jpeg, image/gif"
                className="form-file-input"
                />
                {error && <p className="error-message">{error}</p>}
                <div className="buttons">
                    <button className="cancel" onClick={oncancel} disabled={isLoading}>Cancel</button>
                    <button className="adding" type="submit" disabled={isLoading} onClick={handlesubmit}>Add item</button>
                </div>
            </form>
        </div>
     )
}
export default Additemsform