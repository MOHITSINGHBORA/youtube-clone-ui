import { useContext } from "react";
import React from "react";
import { IoMdMenu } from "react-icons/io";
import { SidebarContext } from "../../context/SidebarContext";


const Menu = () => {
    const {toggleSidebar}=useContext(SidebarContext)
    return (
       <button 
       onClick={toggleSidebar}
       className="cursor-pointer text-3xl">
        <IoMdMenu />
       </button>
    )
}

export default React.memo(Menu)