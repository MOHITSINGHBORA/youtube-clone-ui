import React from 'react'
import HeaderDesk from './HeaderDesk';
import HeaderMob from './HeaderMob';



const Header = ( ) => {
    return (
        <>
            <HeaderDesk/>
            <HeaderMob/>
        </>
    )
}

export default React.memo(Header)