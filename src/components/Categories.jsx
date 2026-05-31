
import React, { useRef, useState, useEffect, useCallback, useContext} from 'react'
import { FaAngleLeft } from "react-icons/fa6";
import { FaChevronRight } from "react-icons/fa";
import { categories } from "../constant/Videos"
import { SearchContext } from '../context/SearchContext';

const Categories = React.memo(({selectCategory, setSelectCategory}) => {

    const{setSearchQuery} = useContext(SearchContext)

    const scrollRef = useRef(null)
    const [showLeft, setShowLeft] = useState(false)
    const [showRight, setShowRight] = useState(false)

    const updateButtons = useCallback(() => {
        const el = scrollRef.current
        if (!el) return
        setShowLeft(el.scrollLeft > 0)
        setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
    },[])

    useEffect(() => {
        updateButtons() // check on mount
        const el = scrollRef.current
        el?.addEventListener('scroll', updateButtons)
        window.addEventListener('resize', updateButtons)
        return () => {
            el?.removeEventListener('scroll', updateButtons)
            window.removeEventListener('resize', updateButtons)
        }
    }, [])

    const scrollLeft = () => {
        scrollRef.current?.scrollBy({ left: -300, behavior: "smooth" })
    }

    const scrollRight = () => {
        scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" })
    }

    return (
        <div className='relative flex items-center'>

            {showLeft && (
                <button
                    onClick={scrollLeft}
                    className='absolute left-0 z-9 bg-white shadow-md rounded-full p-2'
                >
                    <FaAngleLeft />
                </button>
            )}

            <div
                ref={scrollRef}
                className='flex flex-1 gap-3 overflow-x-auto min-w-0 no-scrollbar px-8'
            >
                {categories.map((value, index) => (
                    <h1
                        key={index}
                        onClick={()=>{setSelectCategory(value) 
                            setSearchQuery("")}}
                        className={`px-3 py-1 rounded-2xl shrink-0 cursor-pointer ${selectCategory===value? 'bg-gray-400':'bg-gray-300'}`}
                    >
                        {value}
                    </h1>
                ))}
            </div>

            {showRight && (
                <button
                    onClick={scrollRight}
                    className='absolute right-0 z-10 bg-white shadow-md rounded-full p-2'
                >
                    <FaChevronRight />
                </button>
            )}

        </div>
    )
})

export default Categories