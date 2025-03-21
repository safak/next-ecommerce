"use client";
import React from "react";
import Image from "next/image";
const CartModal = () => {
  const cartItems = true;
  return (
    <div className="w-max absolute p-4 rounded-md shadow-lg bg-white top-12 right-0 flex flex-col">
      {!cartItems ? (
        <div className="">Cart is Empty</div>
      ) : (
        <>
          <h2 className="text-xl font-bold mb-4">Shopping Cart</h2>
          {/*LIST*/}
          <div className="flex flex-col gap-8">
            {/*ITEM*/}
            <div className=" flex gap-4">
              <Image
                src="https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt=""
                width={72}
                height={96}
                className="object-cover rounded-md"
              />
              <div className="flex flex-col justify-between w-full">
                {/*TOP*/}
                <div className="">
                  {/*TITLE*/}
                  <div className="flex items-center justify-between gap-8">
                    <h3 className="font-semibold"> Product Name</h3>
                    <div className="p-1 bg-transparent rounded-sm font-semibold">
                      $49
                    </div>
                  </div>
                  {/*DESC*/}
                  <div className="text-sm text-gray-500">available</div>
                </div>
                {/*BOTTOM*/}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Qty.2</span>
                  <span className="text-blue-500">Remove</span>
                </div>
              </div>
            </div>

            {/*ITEM*/}
            <div className=" flex gap-4">
              <Image
                src="https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt=""
                width={72}
                height={96}
                className="object-cover rounded-md"
              />
              <div className="flex flex-col justify-between w-full">
                {/*TOP*/}
                <div className="">
                  {/*TITLE*/}
                  <div className="flex items-center justify-between gap-8">
                    <h3 className="font-semibold"> Product Name</h3>
                    <div className="p-1 bg-transparent rounded-sm font-semibold">
                      $49
                    </div>
                  </div>
                  {/*DESC*/}
                  <div className="text-sm text-gray-500">available</div>
                </div>
                {/*BOTTOM*/}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Qty.2</span>
                  <span className="text-blue-500">Remove</span>
                </div>
              </div>
            </div>
          </div>
          {/*BOTTOM*/}
          <div className="mt-4">
            <div className="flex items-center  justify-between font-semibold">
              <span className=""> Subtotal</span>
              <span className=""> $49</span>
            </div>
            <p className="text-gray-500 text-sm mt-2 mb-4">
              Shipping calculated at checkout
            </p>
            <div className="flex justify-between text-sm">
              <button className="rounded-md py-3 px-4 ring-1 ring-gray-300">
                View Cart
              </button>
              <button className="rounded-md py-3 px-4 bg-black text-white">
                Checkout
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartModal;
