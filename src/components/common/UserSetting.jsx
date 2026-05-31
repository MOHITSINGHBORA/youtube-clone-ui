import React from 'react'
import { VscAccount } from "react-icons/vsc";


const UserSetting = React.memo(() => {
    return (
        <button
            className='text-xl rounded-4xl p-3 cursor-pointer hover:bg-gray-300'
        >
            <VscAccount />
        </button>
    )
})

export default UserSetting