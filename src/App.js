import Owner from "./component/res owner/registration";
import Sign from "./component/res owner/sign";
import Main from "./component/res owner/main";
import Restaurant from "./component/res owner/restaurant";
import { BrowserRouter,Route,Routes} from "react-router-dom";

function App() {
  return (
   <BrowserRouter>
     <Routes>
      <Route path="/reg" element={<Sign/>}/>
      <Route path="/" element={<Owner/>}/>
      <Route path="/restaurant" element={<Restaurant/>}/>
      <Route path="/main" element={<Main/>}/>
     </Routes> 
   </BrowserRouter>
  );
}

export default App;
