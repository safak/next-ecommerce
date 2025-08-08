"use client";

import Link from "next/link";
import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Product 1",
    price: "400 ETB",
    image1:
      "https://images.pexels.com/photos/12093814/pexels-photo-12093814.jpeg",
    image2:
      "https://images.pexels.com/photos/33217640/pexels-photo-33217640.jpeg",
  },
  {
    id: 2,
    name: "Product 2",
    price: "350 ETB",
    image1:
      "https://images.pexels.com/photos/12906347/pexels-photo-12906347.jpeg",
    image2:
      "https://images.pexels.com/photos/33123984/pexels-photo-33123984.jpeg",
  },
  {
    id: 2,
    name: "Product 1",
    price: "400 ETB",
    image1:
      "https://images.pexels.com/photos/12093814/pexels-photo-12093814.jpeg",
    image2:
      "https://images.pexels.com/photos/33217640/pexels-photo-33217640.jpeg",
  },
  {
    id: 4,
    name: "Product 2",
    price: "350 ETB",
    image1:
      "https://images.pexels.com/photos/12906347/pexels-photo-12906347.jpeg",
    image2:
      "https://images.pexels.com/photos/33123984/pexels-photo-33123984.jpeg",
  },
  // Add more products as needed...
];

const ProductList = () => {
  return (
    <div className="mt-12 flex gap-x-8 gap-y-16 justify-between flex-wrap">
      {products.map((product) => (
        <Link
          key={product.id}
          href="/test"
          className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]"
        >
          <div className="relative w-full h-80">
            <Image
              src={product.image1}
              alt={product.name}
              fill
              sizes="25vw"
              className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity ease duration-500"
            />
            <Image
              src={product.image2}
              alt={product.name}
              fill
              sizes="25vw"
              className="absolute object-cover rounded-md"
            />
          </div>
          <div className="flex justify-between">
            <span className="font-medium">{product.name}</span>
            <span className="font-semibold">{product.price}</span>
          </div>
          <div className="text-sm text-gray-500">My description</div>
          <button className="rounded-2xl ring ring-prime text-prime w-max py-2 px-4 text-xs hover:bg-prime hover:text-white">
            Add to Cart
          </button>
        </Link>
      ))}
    </div>
  );
};

export default ProductList;
