import {Outlet} from "react-router-dom"
import Topnav from "./Header"

const Layout=()=>{
    return(
        <>

        <Topnav/>
        <Outlet/>
        
        
        
        </>
    )
}

export  default Layout