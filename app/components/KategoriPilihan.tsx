"use client";

import Image from "next/image";
import { useState } from "react";

export default function KategoriPilihan() {
  const [activeTab, setActiveTab] = useState("Pulsa");

  const items = [
    { img: "/makanan.jpeg", label: "Makanan Kering" },
    { img: "/figure.png", label: "Figure" },
    { img: "/tas.png", label: "Tas Selempang Pria" },
    { img: "/flatshoes.png", label: "Flat Shoes Wanita" },
  ];
  const shortcuts = [
    { icon: "/kategori.png", label: "Kategori" },
    { icon: "/handphone.png", label: "Handphone & Tablet" },
    { icon: "/tagihan.png", label: "Top-Up & Tagihan" },
    { icon: "/elektronik.png", label: "Elektronik" },
    { icon: "/hewan.png", label: "Perawatan Hewan" },
    { icon: "/keuangan.png", label: "Keuangan" },
    { icon: "/laptop.png", label: "Komputer & Laptop" },
  ];

  const tabs = ["Pulsa", "Paket Data", "Listrik PLN", "Roaming"];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white shadow rounded-xl p-4">
      <div>
        <h2 className="text-lg font-bold text-gray-800 mb-4">Kategori Pilihan</h2>
        <div className="grid grid-cols-4 gap-6 mb-6">
          {items.map((item, i) => (
            <div key={i} className="flex flex-col items-center">
              <div className="w-20 h-20 bg-white border rounded-lg flex items-center justify-center">
                <Image src={item.img} alt={item.label} width={70} height={70} />
              </div>
              <p className="text-sm font-semibold text-gray-800 text-center mt-2">
                {item.label}
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {shortcuts.map((item, i) => (
            <button
              key={i}
              className="flex items-center space-x-2 border px-4 py-2 rounded-full text-sm cursor-pointer hover:bg-gray-50"
            >
              <Image src={item.icon} alt={item.label} width={20} height={20} />
              <span className="text-gray-800">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-gray-800">Top Up & Tagihan</h2>
          <span className="text-green-600 text-sm cursor-pointer hover:underline">
            Lihat Semua
          </span>
        </div>

        <div className="flex border-b text-sm font-medium text-gray-600">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 ${
                activeTab === tab
                  ? "text-green-600 border-b-2 border-green-600"
                  : "text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
          <div className="ml-auto px-3 py-2 text-gray-500">⋮</div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          <div className="flex flex-col">
            <label className="text-sm font-bold text-black mb-1">
              Masukan Nomor
            </label>
            <input
              type="text"
              placeholder="Masukan Nomor"
              className="border rounded-md px-3 py-2 text-sm outline-none text-black placeholder:text-black"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-bold text-black mb-1">
              Pilih Nominal
            </label>
            <select className="border rounded-md px-3 py-2 text-sm outline-none text-black">
              <option className="text-black">Rp 10.000</option>
              <option className="text-black">Rp 20.000</option>
              <option className="text-black">Rp 50.000</option>
            </select>
          </div>
          <div className="flex flex-col justify-end">
            <button className="bg-gray-200 text-gray-700 rounded-md py-2 text-sm font-medium">
              Beli
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
