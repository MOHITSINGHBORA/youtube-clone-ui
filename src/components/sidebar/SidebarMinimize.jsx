import React from 'react'
import { GoHome } from "react-icons/go";
import { RxLoop } from "react-icons/rx";
import { MdOutlineSubscriptions } from "react-icons/md";
import { LuLibrary } from "react-icons/lu";
<LuLibrary />


const SidebarMinimize = React.memo(() => {
    return (
        <div className='flex flex-col gap-5 items-start '>
            <section className='flex flex-col justify-center items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
                <GoHome className='text-2xl' />
                <h1 className='text-sm'>Home</h1>
            </section>

            <section className='flex flex-col justify-center items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
                <RxLoop className='text-2xl'/>
                <h1 className='text-sm'>Shorts</h1>
            </section>

            <section className='flex flex-col justify-center items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
                <MdOutlineSubscriptions className='text-2xl'/>
                <h1 className='text-10'>Subs</h1>
            </section>

            <section className='flex flex-col justify-center items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
                <LuLibrary className='text-2xl'/>
                <h1 className='text-sm'>Library</h1>
            </section>
        </div>
    )
})

export default SidebarMinimize