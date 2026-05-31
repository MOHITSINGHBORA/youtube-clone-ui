import React from 'react'
import { GrMicrophone } from "react-icons/gr";


const Microphone = () => {
  return (
    <button
      className=' rounded-4xl p-3 cursor-pointer hover:bg-gray-300 md:bg-gray-400 text-xl'
    >
      <GrMicrophone />
    </button>
  )
}

export default React.memo(Microphone)