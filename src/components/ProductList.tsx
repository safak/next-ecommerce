import Link from "next/link";
import Image from "next/image";
const ProductList = () => {
  return (
    <div className="mt-12 flex gap-x-8 gap-y-16 justify-between flex-wrap">
      <Link href="/test" className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]">
        <div className="relative w-full h-80">
        <Image
          src="https://www.pexels.com/photo/a-person-wearing-denim-jacket-12093814/"
          alt=""
          fill
          sizes="25vw"
            className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity easy duration-500"
        />
        <Link href="/test" className="relative w-full h-80">
        <Image
          src="https://www.pexels.com/photo/graceful-woman-dancing-in-a-field-of-green-33217640/"
          alt=""
          fill
          sizes="25vw"
            className="absolute object-cover rounded-md"
        />
        </div>
        <div className="flex justify-between">
            <span className="font-medium">Product Name</span>
            <span className="font-semibold">400 ETB</span>
        </div>
        <div className="text-sm text-gray-500">My description</div>
        <button className="rounded-2xl ring ring-prime text-prime w-max py-2 px-4 text-xs hover:bg-prime hover:text-white">Add to Cart</button>
      </Link>
      <Link href="/test" className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]">
        <div className="relative w-full h-80">
        <Image
          src="https://www.pexels.com/photo/a-person-wearing-denim-jacket-12093814/"
          alt=""
          fill
          sizes="25vw"
            className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity easy duration-500"
        />
        <Link href="/test" className="relative w-full h-80">
        <Image
          src="https://www.pexels.com/photo/graceful-woman-dancing-in-a-field-of-green-33217640/"
          alt=""
          fill
          sizes="25vw"
            className="absolute object-cover rounded-md"
        />
        </div>
        <div className="flex justify-between">
            <span className="font-medium">Product Name</span>
            <span className="font-semibold">400 ETB</span>
        </div>
        <div className="text-sm text-gray-500">My description</div>
        <button className="rounded-2xl ring ring-prime text-prime w-max py-2 px-4 text-xs hover:bg-prime hover:text-white">Add to Cart</button>
      </Link>
      <Link href="/test" className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]">
        <div className="relative w-full h-80">
        <Image
          src="https://www.pexels.com/photo/a-person-wearing-denim-jacket-12093814/"
          alt=""
          fill
          sizes="25vw"
            className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity easy duration-500"
        />
        <Link href="/test" className="relative w-full h-80">
        <Image
          src="https://www.pexels.com/photo/graceful-woman-dancing-in-a-field-of-green-33217640/"
          alt=""
          fill
          sizes="25vw"
            className="absolute object-cover rounded-md"
        />
        </div>
        <div className="flex justify-between">
            <span className="font-medium">Product Name</span>
            <span className="font-semibold">400 ETB</span>
        </div>
        <div className="text-sm text-gray-500">My description</div>
        <button className="rounded-2xl ring ring-prime text-prime w-max py-2 px-4 text-xs hover:bg-prime hover:text-white">Add to Cart</button>
      </Link>
      <Link href="/test" className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]">
        <div className="relative w-full h-80">
        <Image
          src="https://www.pexels.com/photo/a-person-wearing-denim-jacket-12093814/"
          alt=""
          fill
          sizes="25vw"
            className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity easy duration-500"
        />
        <Link href="/test" className="relative w-full h-80">
        <Image
          src="https://www.pexels.com/photo/graceful-woman-dancing-in-a-field-of-green-33217640/"
          alt=""
          fill
          sizes="25vw"
            className="absolute object-cover rounded-md"
        />
        </div>
        <div className="flex justify-between">
            <span className="font-medium">Product Name</span>
            <span className="font-semibold">400 ETB</span>
        </div>
        <div className="text-sm text-gray-500">My description</div>
        <button className="rounded-2xl ring ring-prime text-prime w-max py-2 px-4 text-xs hover:bg-prime hover:text-white">Add to Cart</button>
      </Link>
  );
};

export default ProductList;
