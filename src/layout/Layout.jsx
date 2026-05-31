// Layout.jsx
import React, { useContext } from 'react'
import HeaderMain from '../components/header/HeaderMain'
import Home from '../pages/Home'
import { SidebarContext } from '../context/SidebarContext'
import SidebarMaximize from '../components/sidebar/SidebarMaximize'
import SidebarMinimize from '../components/sidebar/SidebarMinimize'
 

const Layout = () => {
    const { sidebarOpen } = useContext(SidebarContext)
    
    return (
        <div className='w-full h-screen max-w-7xl flex flex-col p-2 m-auto  '>
            <HeaderMain />

            <div className='flex-1 flex gap-4 pt-5 justify-center md:mt-8 overflow-hidden'>

                <div className='hidden md:block'>
                    {sidebarOpen ? <SidebarMaximize /> : <SidebarMinimize />}
                </div>
                
                {sidebarOpen && (
                    <div className='md:hidden fixed left-0 top-15 inset-0 bg-white bg-opacity-50 z-10'>
                        <SidebarMaximize className='h-full w-64' />
                    </div>
                )}

                <div className='flex-1 min-w-0  overflow-y-auto'>
                <Home/>
                </div>

            </div>
        </div>
    )
}

export default Layout