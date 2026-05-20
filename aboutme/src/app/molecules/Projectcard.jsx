import React from 'react'

export default function Projectcard({
  title,
  desc,
  image,
  github,
  live
}) {

  return (

    <div className='group border border-[#d4a017]/30 rounded-3xl overflow-hidden bg-white/5 hover:border-[#d4a017] duration-300'>

      <img
        src={image}
        alt=""
        className='w-full h-[320px] object-cover group-hover:scale-105 duration-500'
      />

      <div className='p-8 space-y-5'>

        <h3 className='text-3xl text-yellow-500 font-semibold'>
          {title}
        </h3>

        <p className='text-gray-500 leading-8'>
          {desc}
        </p>

        {/* buttons */}

        <div className='flex gap-4 pt-2'>

          <a
            href={live}
            target='_blank'
            className='px-5 py-2 rounded-full bg-[#d4a017] text-black font-medium'
          >
            Live Demo
          </a>

          <a
            href={github}
            target='_blank'
            className='px-5 py-2 rounded-full border border-[#d4a017] text-[#d4a017]'
          >
            GitHub
          </a>

        </div>

      </div>

    </div>
  )
}