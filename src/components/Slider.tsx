"use client"


const slides = [
  {
    id: 1,
    title: "Autumn Sale Collections",
    description: "Sale! Up to 40% off!",
    img: "https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg",
    url: "/",
    bg: "bg-gradient-to-r from-orange-50 to-red-50",
  },
  {
    id: 2,
    title: "Winter Sale Collections",
    description: "Sale! Up to 50% off!",
    img: "https://images.pexels.com/photos/1021693/pexels-photo-1021693.jpeg",
    url: "/",
    bg: "bg-gradient-to-r from-pink-50 to-blue-50",
  },
  {
    id: 3,
    title: "Spring Sale Collections",
    description: "Sale! Up to 60% off!",
    img: "https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg",
    url: "/",
    bg: "bg-gradient-to-r from-blue-50 to-yellow-50",
  },
];



import Image from 'next/image';
import Link from 'next/link';
import React, { useState } from 'react'

function Slider() {
    const [current , setCurrent] = useState(0)
  return (
    <div className='h-[calc(100vh-80px)] overflow-hidden'>
      <div className='w-max h-full flex transition-all ease-in-out duration-1000'>
        {slides.map(slide=>(
           <div key={slide.id} className={`${slide.bg} w-screen h-full flex flex-col gap-16 xl:flex-row`}>
            {/* TEXT CONTAINER */}
             <div className='h-1/2 xl:w-1/2 flex items-center justify-center flex-col gap-8 2xl:gap-12 text-center xl:h-full'>
                <h2 className='text-xl lg:text-3xl 2xl:text-5xl font-semibold '>{slide.description}</h2>
                <h1 className='text-5xl lg:text-6xl 2xl:text-8xl font-semibold '>{slide.title}</h1>
                <Link href={slide.url}><button className='rounded-md bg-black text-white px-3 py-4'>Shop Now</button></Link>
             </div>
            {/* IMAGE CONTAINER */}
             <div className='relative h-1/2 xl:w-1/2 xl:h-full'>
                <Image src={slide.img} alt='' fill sizes='100%' className='object-cover'/>
             </div>
           </div>
        ))}
      </div>

      <div>{ slides.map((slide , index)=>(
             <div className={`w-3 h-3 rounded-full ring-1 ring-gray-600 cursor-pointer flex items-center justify-center ${current === index ? "scale-150" : ""}`} key={slide.id}>
                {current === index && (
                 <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                )}
             </div>
        ))
      }
      </div>
    </div>
  )
}

export default Slider
