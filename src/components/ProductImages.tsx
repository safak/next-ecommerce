"use client"

import {useState} from "react"
import Image from "next/image"

const images=[
    {
        id:1,
        url:"https://www.pexels.com/video/a-table-and-chair-under-a-tree-with-a-typewriter-27440765/"
    },
    {
        id:2,
        url:"https://www.pexels.com/photo/graceful-woman-dancing-in-a-field-of-green-33217640/"
    },
    {
        id:3,
        url:"https://www.pexels.com/photo/elegant-south-asian-woman-in-red-veil-33123984/"
    },
    {
        id:4,
        url:"https://www.pexels.com/photo/fun-shopping-cart-ride-in-urban-setting-32585268/"
    },
]
const ProductImages = () => {
    const [index, setIndex] = useState(0)
  return (
<div className="">
    <div className="h-[500px] relative">
        <Image src="te={images[index].url}/>
    </div>
    <div className="flex justify-between gap-4 mt-8">
        {images.map(img, i) => (
        <div className="w-1/2 h-32 relative gap-4 mt-8 cursor-pointer" key={images.id} onClick={()=>setIndex(i)}>
            
                <Image src={img.url}/>
           
        </div>
         )}
</div>
    </div>
  </div>;)
};

export default ProductImages;
