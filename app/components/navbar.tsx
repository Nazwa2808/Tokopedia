"use client";

import { Search, ShoppingCart } from "lucide-react";
import Image from "next/image";

export default function Navbar() {
  return (
    <div className="w-full border-b">
      <div className="flex items-center justify-between bg-gray-100 text-lg px-6 py-1">
        <div className="flex items-center text-gray-800 cursor-pointer">
          <span className="mr-2"></span>
          <span>
            <span className="font-bold text-black">Gratis Ongkir</span> +{" "}
            <span className="font-bold text-black">Banyak Promo</span> belanja di aplikasi
          </span>
        </div>
        <div className="flex space-x-6 text-gray-600 text-base">
          <span className="cursor-pointer hover:underline">
            Tentang Tokopedia
          </span>
          <span className="cursor-pointer hover:underline">
            Mulai Berjualan
          </span>
          <span className="cursor-pointer hover:underline">Promo</span>
          <span className="cursor-pointer hover:underline">Tokopedia Care</span>
        </div>
      </div>
      <div className="flex items-center justify-between px-6 py-3 bg-white">
        <div className="flex items-center space-x-4">
          <Image
            src="/tokopedia.svg"
            alt="Tokopedia Logo"
            width={50}
            height={50}
            priority
          />
          <span className="font-sans font-bold text-xl text-green-600 cursor-pointer">
            Tokopedia
          </span>
          <span className="text-gray-700 cursor-pointer">Kategori</span>
        </div>
        <div className="flex-1 mx-6">
          <div className="flex items-center border rounded-md px-3 py-2">
            <Search className="text-gray-500 w-5 h-5 mr-2" />
            <input
              type="text"
              placeholder="Cari di Tokopedia"
              className="flex-1 outline-none text-sm text-black placeholder-gray-400 bg-white"
            />
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <ShoppingCart className="w-6 h-6 text-gray-700 cursor-pointer" />
          <button className="border px-4 py-1 rounded-md text-green-600 border-green-600">
            Masuk
          </button>
          <button className="bg-green-600 px-4 py-1 rounded-md text-white">
            Daftar
          </button>
        </div>
      </div>
      <div className="px-6 py-2 text-sm text-gray-600 border-t">
        Dikirim ke <span className="font-semibold">Jakarta Pusat</span>
      </div>
    </div>
  );
}
