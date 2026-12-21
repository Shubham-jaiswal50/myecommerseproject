import { BrowserRouter,Route,Routes } from "react-router-dom"
import Layout from "./pages/Layout"
import Home from "./pages/home"
import Mens from "./pages/mens"
import Women from "./pages/women"
import Kids from "./pages/kids"
import Wislist from "./pages/wislist"
import Addtocart from "./pages/addtocart"
import Login from "./pages/login"
import Registration from "./pages/Registration"

const App=()=>{
  return(
    <>
    <BrowserRouter>
    <Routes>
      <Route  path="/"  element={<Layout/>} >
      <Route  index  element={<Home/>} />
      <Route  path="home"  element={<Home/>} />
      <Route  path="mens"  element={<Mens/>} />
      <Route  path="women"  element={<Women/>} />
      <Route  path="kids"  element={<Kids/>} />
      <Route path="wislist" element={<Wislist/>}/>
      <Route path="cart" element={<Addtocart/>}/>
      <Route path="login" element={<Login/>}/>
      <Route path="regis" element={<Registration/>}/>
      
      





      </Route>


    </Routes>
    
    
    </BrowserRouter>
    
    </>
  )
}
export default App 