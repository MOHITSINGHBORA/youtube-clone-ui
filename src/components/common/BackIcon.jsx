import React from 'react'
import { IoIosArrowBack } from "react-icons/io";


const BackIcon = ({onClick}) => {
    return (
        <button
        onClick={onClick}
            className='bg-gray-300 rounded-4xl p-2 cursor-pointer hover:bg-gray-200'>
            <IoIosArrowBack />
        </button>

    )
}

export default React.memo(BackIcon)