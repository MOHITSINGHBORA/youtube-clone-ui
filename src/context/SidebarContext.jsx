import React from 'react'
import { createContext, useState} from 'react'

export const SidebarContext = createContext()

const SidebarProvider = ({children}) => {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    const toggleSidebar = ()=>{
        setSidebarOpen((prev)=>!prev)
    }

  return (
     <SidebarContext.Provider value={{sidebarOpen, toggleSidebar}}>
        {children}
     </SidebarContext.Provider>
  )
}

export default SidebarProvider