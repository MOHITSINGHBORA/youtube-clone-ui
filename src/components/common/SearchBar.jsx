import React from 'react'
import { FaSearch } from "react-icons/fa";
import  {useContext} from "react"
import {SearchContext} from '../../context/SearchContext'

const SearchBar = ({ onClick, toggleSideBar }) => {

    const {searchQuery, setSearchQuery} = useContext(SearchContext)

    return (
        <div className='md:border-2 border-gray-500 rounded-full md:w-3xl flex justify-between items-center p-1 border'>

            <input
                type="text"
                placeholder='search here'
                value={searchQuery}
                onChange={(e)=>
                    setSearchQuery(e.target.value)
                }
                onClick={onClick}
                className={ `${toggleSideBar?  'hidden' :'block' } md:block outline-none rounded-full px-2 flex-1 w-3xs `}
            />

            <button
                 onClick={onClick}
                className='md:rounded-full md:bg-gray-400 p-2 md:mr-1 cursor-pointer hover:bg-gray-300'
            >
                <FaSearch />
            </button>

        </div>
    )
}

export default React.memo(SearchBar)