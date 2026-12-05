'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import BaseSection from '@/components/ui/BaseSection';

export default function OrganisasiSection() {
  return (
    <BaseSection
      id="organisasi"
      variant="transparent"
      className="pt-12 pb-16 md:pt-20 md:pb-24 relative flex flex-col isolate"
      containerClassName="!max-w-full !px-0 w-full"
    >
      {/* Title & Header Area */}
      <div className="relative z-10 flex flex-col items-center text-center mb-8 sm:mb-10 md:mb-12 lg:mb-14 px-4">
        <div
          className="bg-linear-to-b from-okif-primary to-okif-secondary text-white font-bold text-sm sm:text-base md:text-base lg:text-[18px] px-5 sm:px-6 py-2 sm:py-2.5 rounded-xl inline-block mb-3 sm:mb-4 shadow-md tracking-normal uppercase"
          style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}
        >
          STRUKTUR KEPENGURUSAN
        </div>
        <h2
          className="text-2xl sm:text-3xl md:text-3xl lg:text-[48px] font-black text-white leading-tight mb-2 uppercase tracking-wide"
          style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}
        >
          ORGANISASI KEMAHASISWAAN INFORMATIKA
        </h2>
        <h3
          className="text-base sm:text-lg md:text-xl lg:text-[28px] font-black text-white leading-snug uppercase tracking-wide"
          style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}
        >
          FAKULTAS TEKNIK UNIVERSITAS HASANUDDIN
        </h3>
      </div>

      {/* 2 Big Cards Container (Identik Sempurna Kiri dan Kanan) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-12">

        {/* Left Card: DMMIF FT-UH */}
        <div
          className="relative w-full max-w-148.25 h-auto lg:h-157.75 rounded-[20px] overflow-hidden border-2 border-white shadow-[0_0_25px_rgba(255,255,255,0.75),0_0_50px_rgba(255,255,255,0.3)] hover:shadow-[0_0_35px_rgba(255,255,255,0.95),0_0_70px_rgba(255,255,255,0.45)] transition-all duration-300 flex flex-col group"
          style={{ background: 'linear-gradient(to bottom, #080A8F 55%, #000000 100%)' }}
        >
          {/* Top Photo Container */}
          <div className="relative w-full aspect-video shrink-0 overflow-hidden">
            <Image
              src="/dmmif-card.jpg"
              alt="Foto Bersama DMMIF FT-UH"
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            {/* Seamless Gradient Fade to Card Background */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(8, 10, 143, 0) 55%, rgba(12, 53, 233, 0.25) 78%, #080A8F 100%)',
              }}
            />
          </div>

          {/* Card Content */}
          <div className="relative z-10 flex flex-col items-start justify-end flex-1 w-full px-5 pb-5 sm:px-6 sm:pb-6 lg:px-6.5 lg:pb-6.5 -mt-4 sm:-mt-6 lg:-mt-6">
            <h4
              className="text-xl sm:text-2xl md:text-3xl lg:text-[39px] font-black text-white mb-2 sm:mb-3 leading-tight tracking-normal"
              style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}
            >
              DMMIF FT-UH
            </h4>
            <div className="w-full min-h-[64px] sm:min-h-[76px] md:min-h-[92px] lg:min-h-[116px] flex flex-col justify-end mb-4 sm:mb-5 md:mb-5 lg:mb-6.5">
              <p
                className="text-xs sm:text-sm md:text-base lg:text-[18px] text-white leading-relaxed font-normal text-justify"
                style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}
              >
                Dewan Musyawarah Organisasi Kemahasiswaan Informatika Fakultas Teknik Universitas Hasanuddin merupakan lembaga legislatif dan yudikatif pada OKIF FT-UH
              </p>
            </div>
            <Link
              href="/dmmif"
              className="w-full"
            >
              <button
                className="w-full h-11.5 sm:h-12 md:h-13 lg:h-14.5 bg-white hover:bg-white/90 active:scale-[0.98] text-okif-dark font-bold text-xs sm:text-sm md:text-base lg:text-[17px] px-4 md:px-6 lg:px-[36.48px] rounded-[9.2px] text-center uppercase tracking-normal transition-all duration-300 shadow-lg cursor-pointer flex items-center justify-center"
                style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}
              >
                LIHAT STRUKTUR DMMIF FT-UH
              </button>
            </Link>
          </div>
        </div>

        {/* Right Card: HMIF FT-UH (100% Identik dengan Kartu Kiri) */}
        <div
          className="relative w-full max-w-148.25 h-auto lg:h-157.75 rounded-[20px] overflow-hidden border-2 border-white shadow-[0_0_25px_rgba(255,255,255,0.75),0_0_50px_rgba(255,255,255,0.3)] hover:shadow-[0_0_35px_rgba(255,255,255,0.95),0_0_70px_rgba(255,255,255,0.45)] transition-all duration-300 flex flex-col group"
          style={{ background: 'linear-gradient(to bottom, #080A8F 55%, #000000 100%)' }}
        >
          {/* Top Photo Container */}
          <div className="relative w-full aspect-video shrink-0 overflow-hidden">
            <Image
              src="/dmif-hmif-card.jpg"
              alt="Foto Bersama HMIF FT-UH"
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            {/* Seamless Gradient Fade to Card Background */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(8, 10, 143, 0) 55%, rgba(12, 53, 233, 0.25) 78%, #080A8F 100%)',
              }}
            />
          </div>

          {/* Card Content */}
          <div className="relative z-10 flex flex-col items-start justify-end flex-1 w-full px-5 pb-5 sm:px-6 sm:pb-6 lg:px-6.5 lg:pb-6.5 -mt-4 sm:-mt-6 lg:-mt-6">
            <h4
              className="text-xl sm:text-2xl md:text-3xl lg:text-[39px] font-black text-white mb-2 sm:mb-3 leading-tight tracking-normal"
              style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}
            >
              HMIF FT-UH
            </h4>
            <div className="w-full min-h-[64px] sm:min-h-[76px] md:min-h-[92px] lg:min-h-[116px] flex flex-col justify-end mb-4 sm:mb-5 md:mb-5 lg:mb-6.5">
              <p
                className="text-sm sm:text-base md:text-lg lg:text-[21px] text-white leading-relaxed lg:leading-[1.6] font-normal text-justify"
                style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}
              >
                Himpunan Mahasiswa Informatika Fakultas Teknik Universitas Hasanuddin merupakan lembaga eksekutif pada OKIF FT-UH
              </p>
            </div>
            <Link
              href="/hmif"
              className="w-full"
            >
              <button
                className="w-full h-11.5 sm:h-12 md:h-13 lg:h-14.5 bg-white hover:bg-white/90 active:scale-[0.98] text-okif-dark font-bold text-xs sm:text-sm md:text-base lg:text-[17px] px-4 md:px-6 lg:px-[36.48px] rounded-[9.2px] text-center uppercase tracking-normal transition-all duration-300 shadow-lg cursor-pointer flex items-center justify-center"
                style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}
              >
                LIHAT STRUKTUR HMIF FT-UH
              </button>
            </Link>
          </div>
        </div>

      </div>
    </BaseSection>
  );
}
