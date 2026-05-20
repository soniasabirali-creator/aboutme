import React from 'react'

export default function Experiencecard({
  image,
  title,
  desc,
  
}) {

  return (

    <div className='border border-[#d4a017]/30 rounded-3xl p-4 bg-white/5 hover:border-[#d4a017] duration-300 hover:shadow-[0_0_30px_rgba(212,160,23,0.25)]'>

      <img
        src={image}
        alt=""
        className='w-14 h-13 rounded-4xl object-contain mb-1'
      />

      <h3 className='text-white underline decoration-yellow-500 decoration-1 underline-offset-4'>
        {title}
      </h3>

      <p className='text-gray-500  '>
        {desc}
      </p>
      

    </div>

  )
}