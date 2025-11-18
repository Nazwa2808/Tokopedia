"use client";

import Image from "next/image";
import { Globe, Twitter, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 px-6 py-10">
      <div className="max-w-7xl ml-0 mr-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-base text-gray-700 text-left">
        <div>
          <h3 className="font-bold mb-3 text-black text-lg">Tokopedia</h3>
          <ul className="space-y-2">
            <li>Tentang Tokopedia</li>
            <li>Hak Kekayaan Intelektual</li>
            <li>Karir</li>
            <li>Blog</li>
            <li>Tokopedia Affiliate Program</li>
            <li>Tokopedia B2B Digital</li>
            <li>Tokopedia Marketing Solutions</li>
            <li>Kalkulator Indeks Masa Tubuh</li>
            <li>Tokopedia Farma</li>
            <li>Promo Hari Ini</li>
            <li>Beli Lokal</li>
            <li>Promo Guncang</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-3 text-black text-lg">Beli</h3>
          <ul className="space-y-2 mb-4">
            <li>Tagihan & Top Up</li>
            <li>Tokopedia COD</li>
            <li>Bebas Ongkir</li>
          </ul>
          <h3 className="font-bold mb-3 text-black text-lg">Jual</h3>
          <ul className="space-y-2">
            <li>Pusat Edukasi Seller</li>
            <li>Daftar Mall</li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold mb-3 text-black text-lg">Bantuan dan Panduan</h3>
          <ul className="space-y-2 mb-4">
            <li>Tokopedia Care</li>
            <li>Syarat dan Ketentuan</li>
            <li>Kebijakan Privasi</li>
          </ul>
          <h3 className="font-bold mb-3 text-black text-lg">Ikuti Kami</h3>
          <div className="flex space-x-4 mt-2 text-gray-600">
            <a href="#" aria-label="Website">
              <Globe className="w-6 h-6 hover:text-green-600" />
            </a>
            <a href="#" aria-label="Twitter">
              <Twitter className="w-6 h-6 hover:text-green-600" />
            </a>
            <a href="#" aria-label="Facebook">
              <Facebook className="w-6 h-6 hover:text-green-600" />
            </a>
            <a href="#" aria-label="Instagram">
              <Instagram className="w-6 h-6 hover:text-green-600" />
            </a>
          </div>
        </div>
        <div>
          <h3 className="font-bold mb-3 text-black text-lg">
            Nikmatin keuntungan spesial di aplikasi:
          </h3>
          <ul className="space-y-2 mb-4 text-green-600 font-semibold">
            <li>Diskon 70% hanya di aplikasi</li>
            <li>Promo khusus aplikasi</li>
            <li>Gratis Ongkir tiap hari</li>
          </ul>
          <p className="text-gray-600 text-sm mb-2">
            Buka aplikasi dengan scan QR atau klik tombol:
          </p>
          <div className="flex items-center space-x-3">
            <div className="w-24 h-24 relative">
              <Image src="/qr.png" alt="QR Code" fill />
            </div>
            <div className="flex flex-col space-y-2">
              <Image src="/playstore.png" alt="Google Play" width={120} height={36} />
              <Image src="/appstore.png" alt="App Store" width={120} height={36} />
              <Image src="/appgallery.png" alt="App Gallery" width={120} height={36} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
