import Footer from "./Footer"
// import Home from "./Home"
import Header from "./Header"
import { Outlet } from "react-router"


function Layout () {
    return (
        <>
        <Header/>

        <Outlet/>
        
        <Footer/>
        
        </>
    )
}

export default Layout