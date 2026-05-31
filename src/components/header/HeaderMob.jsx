import React from 'react'
import { useState } from 'react'
import BackIcon from '../common/BackIcon'
import Menu from '../common/Menu'
import UserIcon from '../common/UserIcon'
import SearchBar from '../common/SearchBar'
import Microphone from '../common/Microphone'
import Upload from '../common/Upload'
import NotificationIcon from '../common/NotificationIcon'
import UserSetting from '../common/UserSetting'

const HeaderMob = () => {
    const [MenuBar, setMenuBar] = useState(true)

    const SearchClick = () => {
        setMenuBar(false);
    }

    const BackButton = () => {
        setMenuBar(true);
    }
    return (
        <div className='flex md:hidden gap-5 items-center justify-between pl-2'>

            {
                MenuBar ?
                <Menu  />:
                <BackIcon onClick={BackButton} />

            }

            <div className='flex justify-center items-center'>
                <SearchBar onClick={SearchClick} toggleSideBar={MenuBar} />
                {MenuBar && <Microphone />}
                {MenuBar && <Upload />}
                {MenuBar && <NotificationIcon />}
                {MenuBar && <UserSetting />}
            </div>
        </div>
    )
}

export default React.memo(HeaderMob)