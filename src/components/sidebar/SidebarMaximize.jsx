import React from 'react'
import { useState } from 'react';
import { GoHome } from "react-icons/go";
import { RxLoop } from "react-icons/rx";
import { MdOutlineSubscriptions } from "react-icons/md";
import { LuLibrary } from "react-icons/lu";
import { RiArrowDropDownLine } from "react-icons/ri";
import { RiArrowDropUpLine } from "react-icons/ri";
import { FaHistory } from "react-icons/fa";
import { BiLike } from "react-icons/bi";
import { AiOutlineDownload } from "react-icons/ai";
import { MdOutlinePlaylistPlay } from "react-icons/md";
import { GrGamepad } from "react-icons/gr";
import { CgMediaLive } from "react-icons/cg";
import { IoTrophyOutline } from "react-icons/io5";
import { HiOutlineNewspaper } from "react-icons/hi2";
import { GiFilmStrip } from "react-icons/gi";
import { CiMusicNote1 } from "react-icons/ci";
import { MdOutlineShop2 } from "react-icons/md";



const SidebarMaximize = React.memo(() => {
  const [showMore, setShowMore] = useState(false)
  const showMoreToggle = () => {
    setShowMore(!showMore)
  }

  return (
    <div className=' h-screen flex flex-col gap-4 pl-2 overflow-y-auto pb-20'>
      <button className='flex gap-2  items-center p-1 rounded hover:bg-gray-300 cursor-pointer'>
        <GoHome className='text-2xl' />
        <h1 className='text-sm'>Home</h1>
      </button>

      <button className='flex gap-2  items-center p-1 rounded hover:bg-gray-300 cursor-pointer'>
        <RxLoop className='text-2xl' />
        <h1 className='text-sm'>Shorts</h1>
      </button>

      <button className='flex gap-2  items-center p-1 rounded hover:bg-gray-300 cursor-pointer'>
        <MdOutlineSubscriptions className='text-2xl' />
        <h1 className='text-sm'>Sub</h1>
      </button>

      <button className='flex gap-2  items-center p-1 rounded hover:bg-gray-300 cursor-pointer'>
        <LuLibrary className='text-2xl' />
        <h1 className='text-sm'>Library</h1>
      </button>

      <button
        onClick={showMoreToggle}
        className='text-sm'
      >
        {
          showMore ? (
            <div className='flex items-center  hover:bg-gray-300 cursor-pointer'><RiArrowDropUpLine className='text-3xl' /><span> show less</span> </div>
          ) : (
            <div className='flex items-center  hover:bg-gray-300 cursor-pointer rounded'><RiArrowDropDownLine className='text-3xl' /> show more </div>
          )
        }
      </button>

      {
        showMore &&
        <div>
          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <FaHistory className='text-2sm' />
            <h1 className='text-sm'>History</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <BiLike className='text-2sm' />
            <h1 className='text-sm'>liked</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <AiOutlineDownload className='text-xl' />
            <h1 className='text-sm'>Downloads</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <MdOutlinePlaylistPlay className='text-xl' />
            <h1 className='text-sm'>play List</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <FaHistory className='text-2sm' />
            <h1 className='text-sm'>History</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <MdOutlineShop2 className='text-2sm' />
            <h1 className='text-sm'>Shoping</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <CiMusicNote1  className='text-xl' />
            <h1 className='text-sm'>Music</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <GiFilmStrip className='text-xl' />
            <h1 className='text-sm'>Films</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <HiOutlineNewspaper  className='text-2sm' />
            <h1 className='text-sm'>News</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <IoTrophyOutline className='text-2sm' />
            <h1 className='text-sm'>Sports</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <CgMediaLive className='text-xl' />
            <h1 className='text-sm'>Live</h1>
          </button>

          <button className='flex gap-2  items-center p-2 rounded hover:bg-gray-300 cursor-pointer'>
            <GrGamepad className='text-xl' />
            <h1 className='text-sm'>Gaming</h1>
          </button>
        </div>
      }

    </div>
  )
})

export default SidebarMaximize