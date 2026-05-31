import React, { useMemo } from 'react'
import { useState, useContext } from 'react'
import { videos } from '../constant/Videos'
import VideoCard from '../components/VideoCard'
import Categories from '../components/Categories'
import { SearchContext } from '../context/SearchContext'


const Home = () => {

  const { searchQuery } = useContext(SearchContext)
  const [selectCategory, setSelectCategory] = useState("All");

  const filteredVideos = useMemo(
    ()=>
    videos.filter(video => {

    const matchesCategory = selectCategory === "All" ||
      video.tags?.some(
        tag =>
          tag.toLowerCase() === selectCategory.toLowerCase()
      )

      const matchesSearch =
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.channel.name.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesCategory && matchesSearch
  })
  ,[selectCategory, searchQuery])


  return (

    <div className='flex flex-col'>
      <Categories selectCategory={selectCategory} setSelectCategory={setSelectCategory} />
      <div className='grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 pt-3 '>
        {
          filteredVideos.length > 0 ? (
            filteredVideos.map((video, index) => (
              <VideoCard data={video} key={video.id} />
            ))) :
            (
              <div className="col-span-full text-center py-10">
                <h2 className="text-xl font-semibold">No results found</h2>
                <p className="text-gray-500">
                  Try a different search term or category.
                </p>
              </div>
            )
        }
      </div>
    </div>

  )
}

export default Home