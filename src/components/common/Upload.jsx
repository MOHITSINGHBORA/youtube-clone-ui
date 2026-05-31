import React from 'react'
import { FiUpload } from "react-icons/fi";


const Upload = React.memo(() => {
    return (
        <button className= ' text-xl rounded-4xl p-3 cursor-pointer hover:bg-gray-300'>
            <FiUpload />
        </button>
    )
})

export default Upload