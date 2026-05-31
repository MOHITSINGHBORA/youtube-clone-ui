import React from 'react'
import { FaRegBell } from "react-icons/fa";


const NotificationIcon =  () => {
    return (
        <button
            className=' text-xl rounded-4xl p-3 cursor-pointer hover:bg-gray-300'
        >
            <FaRegBell />
        </button>
    )
}

export default React.memo(NotificationIcon)