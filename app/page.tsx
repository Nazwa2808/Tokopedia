"use client";

import Image from "next/image";
import { useState } from "react";
import Navbar from "./components/navbar";
import Banner from "./components/Banner";
import KategoriPilihan from "./components/KategoriPilihan";
import Footer from "./components/Footer";

interface Product {
  id: number;
  image: string;
  discountPercent?: number;
  title: string;
  price: string;
  promo?: string;
  rating: number;
  sold: string;
  seller: string;
}

const products: Product[] = [
  {
    id: 1,
    image: "/phone.png",
    discountPercent: 28,
    title:
      "Samsung Galaxy S24 FE 5G 8/128GB 8/256GB 8/512GB Smartphone AI, Original, GARANSI SEIN - Blue, 8/256",
    price: "Rp7.944.000",
    promo: "Hemat s.d 20% Pakai Bonus",
    rating: 5,
    sold: "2rb+ terjual",
    seller: "samsung.mhi",
  },
  {
    id: 2,
    image: "/macbook.png",
    title:
      "Apple Macbook Air M4 15 inch - Garansi Resmi Apple Indonesia iBox - 16/256 GB, Sky Blue",
    price: "Rp12.999.000",
    promo: "Hemat s.d 20% Pakai Bonus",
    rating: 5,
    sold: "1rb+ terjual",
    seller: "Universe Gadget Store_NE",
  },
  {
    id: 3,
    image: "/apple.png",
    title:
      "Apple iPhone 16 Garansi Resmi - 128GB 256GB 512GB - Ultramarine, 128GB",
    price: "Rp13.899.000",
    promo: "Hemat s.d 20% Pakai Bonus",
    rating: 4.9,
    sold: "50rb+ terjual",
    seller: "GAMER.ID",
  },
  {
    id: 4,
    image: "/ip 15.png",
    title: "Apple iPhone 15 128GB 256GB 512GB Garansi Resmi - Black, 128GB",
    price: "Rp10.979.000",
    promo: "Hemat s.d 4% Pakai Bonus",
    rating: 4.9,
    sold: "100+ terjual",
    seller: "iSmile Indonesia",
  },
  {
    id: 5,
    image: "/universe.png",
    title: "Apple Airpods 4 - Garansi Resmi Apple Indonesia - Airpods 4",
    price: "Rp1.739.000",
    promo: "Hemat s.d 10% Pakai Bonus",
    rating: 5,
    sold: "500 terjual",
    seller: "Universe Gadget Store_NEW",
  },
  {
    id: 6,
    image: "/toddler.png",
    title: "Beaba Toddler Food Storage Set 6 - Set Wadah Penyimpanan Makanan Bayi",
    price: "Rp5.000.000",
    promo: "Hemat s.d 5% Pakai Bonus",
    rating: 5,
    sold: "100+ terjual",
    seller: "TokoBayi",
  },
  {
    id: 7,
    image: "/ceptacil.png",
    title: "Cetaphil Gentle Skin Cleanser 1 Liter / 500ml",
    price: "Rp199.000",
    promo: "Hemat s.d 5% Pakai Bonus",
    rating: 5,
    sold: "1 terjual",
    seller: "GadgetFUN",
  },
  {
    id: 8,
    image: "/parfum.png",
    title: "SAFF & Co Extrait de Parfum - S.O.T.B Black 30ML",
    price: "Rp175.000",
    promo: "Hemat s.d 2% Pakai Bonus",
    rating: 5,
    sold: "500+ terjual",
    seller: "Watsons Indonesia Official Store",
  },
  {
    id: 9,
    image: "/mobil.png",
    title:
      "All New HR-V E CVT Auto Foldable Door Mirror with LED Turning Signal - 2nd Row Accessories Power Outlet - Leather-Fabric Combi Seat - Half Leather Steering",
    price: "Rp120.000.000",
    promo: "Hemat s.d 10% Pakai Bonus",
    rating: 10,
    sold: "30+ terjual",
    seller: "Honda Kencana Kranji",
  },
  {
    id: 10,
    image: "/skintific.png",
    title: "Skintific Amino Acid Ultra Gentle Cleansing Mousse 100ml",
    price: "Rp70.240",
    promo: "Hemat s.d 2% Pakai Bonus",
    rating: 5,
    sold: "500+ terjual",
    seller: "Watsons Indonesia Official Store",
  },
  {
    id: 11,
    image: "/niacemate.png",
    title: "Skintific Amino Acid Ultra Gentle Cleansing Mousse 100ml",
    price: "Rp159.300",
    promo: "Hemat s.d 2% Pakai Bonus",
    rating: 5,
    sold: "1rb+ terjual",
    seller: "Watsons Indonesia Official Store",
  },
  {
    id: 12,
    image: "/samba.png",
    title:
      "Sepatu Adidas Samba OG White Black Sneakers100% BNIB Authentic Adidas COD - black and white, 36",
    price: "Rp454.650",
    promo: "Hemat s.d 2% Pakai Bonus",
    rating: 4.8,
    sold: "100rb+ terjual",
    seller: "Brand sneakers store",
  },
  {
    id: 13,
    image: "/masker.png",
    title: "Skintific 5X Ceramide Soothing Sheet Mask 26Ml",
    price: "Rp21.128",
    promo: "Hemat s.d 5% Pakai Bonus",
    rating: 4.9,
    sold: "1rb+ terjual",
    seller: "Watsons Indonesia Official Store",
  },
  {
    id: 14,
    image: "/garnier.png",
    title: "Garnier Micellar Cleansing Water Salicylic BHA 125ml",
    price: "Rp30.800",
    promo: "Hemat s.d 5% Pakai Bonus",
    rating: 4.9,
    sold: "1rb+ terjual",
    seller: "Watsons Indonesia Official Store",
  },
  {
    id: 15,
    image: "/nike.png",
    title: "Sepatu Nike Dunk Panda / Womens & Men Nike Sepatu Sneakers 100% BNIB Authentic - Hitam, 36",
    price: "Rp540.000",
    promo: "Hemat s.d 15% Pakai Bonus",
    rating: 5,
    sold: "100rb+ terjual",
    seller: "Brand sneakers store",
  },
  {
    id: 16,
    image: "/adisor.png",
    title:
      "Paket Expert Rambut Rontok & Ketombe - Makarizo Advisor Dual Defense Shampoo & Hair Tonic 145 mL",
    price: "Rp150.280",
    promo: "Hemat s.d 5% Pakai Bonus",
    rating: 5,
    sold: "100rb+ terjual",
    seller: "Makarizo Advisor",
  },
  {
    id: 17,
    image: "/ponds.png",
    title: "Pond's Acne Solution Facial Foam 100gr / Pembersih Wajah / Facial Foam",
    price: "Rp36.560",
    promo: "Hemat s.d 3% Pakai Bonus",
    rating: 5,
    sold: "9 terjual",
    seller: "Century Healthcare Express",
  },
  {
    id: 18,
    image: "/grace.png",
    title:
      "Grace and Glow Black Opium Brightening Solution Body Wash 400ml Refill Botol - Refill,400ml",
    price: "Rp37.900",
    promo: "Hemat s.d 6% Pakai Bonus",
    rating: 5,
    sold: "750+ terjual",
    seller: "PATCHSTATION",
  },
  {
    id: 19,
    image: "/vitamin.png",
    title:
      "Makarizo Advisor Hair Recovery Vitamax 50mL - Vitamin Rambut / Hair Vitamin / Serum Rambut / Hair Serum / Heat Protectant / Haircare ",
    price: "Rp53.800",
    promo: "Hemat s.d 6% Pakai Bonus",
    rating: 6,
    sold: "10+ terjual",
    seller: "Makarizo Advisor",
  },
  {
    id: 20,
    image: "/jordan.png",
    title: "BNIB JORDAN 1 LOW LIGHT SMOKE GREY",
    price: "Rp345.000",
    promo: "Hemat s.d 10% Pakai Bonus",
    rating: 5,
    sold: "50+ terjual",
    seller: "KICK88",
  },
  {
    id: 21,
    image: "/emas.png",
    title: "50 GR (GRAM) LOGAM MULIA/LOGAM MULIA ANTAM",
    price: "Rp121.500.000",
    promo: "Hemat s.d 1%",
    rating: 5,
    sold: "100+ terjual",
    seller: "aurms79",
  },
  {
    id: 22,
    image: "/murasaki.png",
    title: "shiseido murasaki by shiseido for woman",
    price: "Rp4.500.000",
    promo: "Hemat s.d 9%",
    rating: 5,
    sold: "8 terjual",
    seller: "healthy and beautifull",
  },
  {
    id: 23,
    image: "/mitsubisi.png",
    title: "New Mitsubishi Xpander Cross 1.5L ( 4 X 2 ) M/T / CVT - Putih, 50 JT",
    price: "Rp50.656.568",
    promo: "Hemat s.d 8%",
    rating: 5,
    sold: "11 terjual",
    seller: "Mitsubishi AIPO Palembang",
  },
  {
    id: 24,
    image: "/white.png",
    title:
      "[BEST] WHITE INC Alpha Glowhite Body Lotion Whitening & Moisturizing | Body Cream Body Lotion Menghidrasi Kulit",
    price: "Rp49.000",
    promo: "Hemat s.d 5%",
    rating: 5,
    sold: "50+ terjual",
    seller: "White inc",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="text-yellow-400 font-semibold flex items-center space-x-1">
      <span>⭐</span>
      <span>{rating.toFixed(1)}</span>
    </span>
  );
}

function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-md shadow-sm overflow-hidden border border-gray-200 flex flex-col">
      <div className="relative w-full aspect-square overflow-hidden">
        <Image
          src={product.image}
          alt={product.title}
          layout="fill"
          objectFit="cover"
          priority
        />
      </div>

      <div className="p-2 flex flex-col flex-grow gap-1">
        <h3 className="text-sm font-semibold text-black line-clamp-2">
          {product.title}
        </h3>

        <p className="text-base font-bold text-black">{product.price}</p>
        {product.promo && (
          <p className="text-xs text-orange-500 font-semibold flex items-center space-x-1">
            <span>{product.promo}</span>
            {product.discountPercent && (
              <span className="bg-red-600 text-white px-1 rounded text-[10px]">
                {product.discountPercent}%
              </span>
            )}
          </p>
        )}

        <div className="flex items-center text-xs text-gray-700 space-x-1">
          <StarRating rating={product.rating} />
          <span>•</span>
          <span>{product.sold}</span>
        </div>

        <p className="text-xs text-purple-700 font-semibold mt-auto">
          {product.seller}
        </p>
      </div>
    </div>
  );
}

export default function Home() {
  const [visibleCount, setVisibleCount] = useState(6);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <Banner />

      <main className="px-4 py-6 space-y-8">
        <KategoriPilihan />

        <section>
          <div className="flex items-center mb-4 space-x-4">
            <h2 className="text-green-600 font-bold border-b-2 border-green-600 pb-1">
              For User426955
            </h2>
            <h3 className="text-black font-semibold">Produk Incaranmu</h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {products.slice(0, visibleCount).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="flex justify-center mt-6">
            <button
              onClick={() => setVisibleCount(products.length)}
              className="w-full max-w-lg border-4 border-green-600 text-green-600 font-bold text-xl px-10 py-8 rounded-2xl shadow-xl bg-white hover:bg-green-50 transition">
              Muat Lebih Banyak
            </button>
          </div>
        </section>
      </main>
      <Footer>

      </Footer>
    </div>
  );
}
