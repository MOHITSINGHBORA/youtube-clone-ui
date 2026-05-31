import React from 'react'
import { useState } from 'react'
import Menu from '../common/Menu'
import UserIcon from '../common/UserIcon'
import SearchBar from '../common/SearchBar'
import Microphone from '../common/Microphone'
import Upload from '../common/Upload'
import UserSetting from '../common/UserSetting'
import NotificationIcon from '../common/NotificationIcon'
import BackIcon from '../common/BackIcon'

const HeaderDesk = () => {
    const [MenuBar, setMenuBar] = useState(true)

    const searchBarClick = () => {
        setMenuBar(false);
    }

    const BackButton = () => {
        setMenuBar(true);
    }
    return (
        <div className=' hidden md:flex gap-5 items-center justify-between px-5 fixed top-0 z-10 bg-white w-full max-w-7xl m-auto p-1'>
            {
                MenuBar ?
                    <div className='flex gap-10'>
                        <Menu />
                        <UserIcon />
                    </div> :
                    <BackIcon onClick={BackButton} />

            }

            <div className='flex gap-10 justify-center items-center flex-1 min-w-0 '>
                <SearchBar onClick={searchBarClick} />
                <Microphone />
            </div>
            <div className='flex justify-center items-center'>
                <Upload />
                <NotificationIcon />
                <UserSetting />
            </div>
        </div>
    )
}

export default React.memo(HeaderDesk)