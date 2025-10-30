import Footer from "@/module/Footer";
import Header from "@/module/Header";
import { Outlet } from "react-router";

function FrontLayout() {
    return (<div className="flex flex-col min-h-screen">
        <Header />
        <div className="flex-1">
            <Outlet />
        </div>
        <Footer/>


    </div>);
}

export default FrontLayout;