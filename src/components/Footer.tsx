import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <div className="py-24 px-4 md:px-8 lg:px-16 xl:px-32 2xl:px-64 bg-gray-100 text-sm mt-24">
      {/*TOP*/}
      <div className="flex flex-col md:flex-row justify-between gap-24">
        {/*LEFT*/}
        <div className="w-full md:w-1/2 lg:W-1/4 flex flex-col gap-8">
          <Link href="/">
            <div className="text-2xl tracking-wide">PRIME</div>
          </Link>
          <p>Mexico, KKare bldg., Addis Ababa, Ethiopia</p>
          <span className="font-semibold">test.gmail.com</span>
          <span className="font-semibold">+25194..</span>
          <div className="flex gap-6">
            <Image src="/facebook.png" alt="" width={16} height={16} />
            <Image src="/instagram.png" alt="" width={16} height={16} />
            <Image src="/tiktok.png" alt="" width={16} height={16} />
            <Image src="/pinterest.png" alt="" width={16} height={16} />
            <Image src="/x.png" alt="" width={16} height={16} />
          </div>
        </div>
        {/*CENTER*/}
        <div className="hidden lg:flex justify-between W-1/2">
          <div className="flex flex-col justify-between">
            <h1 className="font-medium text-lg">COMPANY</h1>
            <div className="flex flex-col gap-6">
              <Link href="">About Us</Link>
              <Link href="">Careers</Link>
              <Link href="">Affiliates</Link>
              <Link href="">Blog</Link>
              <Link href="">Contact Us</Link>
            </div>
          </div>
          <div className="flex flex-col justify-between">
            <h1 className="font-medium text-lg">SHOP</h1>
            <div className="flex flex-col gap-6">
              <Link href="">New Arrivals</Link>
              <Link href="">Accessories</Link>
              <Link href="">Men</Link>
              <Link href="">Women</Link>
              <Link href="">All Products</Link>
            </div>
          </div>
          <div className="flex flex-col justify-between">
            <h1 className="font-medium text-lg">HELP</h1>
            <div className="flex flex-col gap-6">
              <Link href="">Customer Services</Link>
              <Link href="">My Account</Link>
              <Link href="">Find a Store</Link>
              <Link href="">Legal and Privacy</Link>
              <Link href="">Gift card</Link>
            </div>
          </div>
        </div>
        {/*RIGHT*/}
        <div className="w-full md:w-1/2 lg:W-1/4 flex flex-col gap-8">
          <h1 className="font-medium text-lg">FOLLOW US</h1>
          <p>
            Be the first to get the latest news about trends, promotions, and
            much more!
          </p>
          <div className="flex">
            <input
              type="text"
              placeholder="Email address"
              className="p-4 w-3/4"
            />
            <button className="w-1/4 bg-prime text-white">JOIN</button>
          </div>
          <span className="font-semibold">Secure Payments</span>
          <div className="flex justify-between">
            <Image src="/discover.png" alt="" width={40} height={20} />
            <Image src="/skrill.png" alt="" width={40} height={20} />
            <Image src="/paypal.png" alt="" width={40} height={20} />
            <Image src="/mastercard.png" alt="" width={40} height={20} />
            <Image src="/visa.png" alt="" width={40} height={20} />
          </div>
        </div>
      </div>
      {/*BOTTOM*/}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-16">
        <div className="">© 2025 Prime Shop</div>
        <div className="flex flex-col gap-8 md:flex-row">
          <span className="text-gray-500 mr-4">Language</span>
          <span className="font-medium">Ethiopia | English</span>
        </div>
        <div className="">
          <span className="text-gray-500 mr-4">Currency</span>
          <span className="font-medium">ETB</span>
        </div>
      </div>
    </div>
  );
};

export default Footer;
