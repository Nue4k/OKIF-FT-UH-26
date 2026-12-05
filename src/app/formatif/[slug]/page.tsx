import React, { cache } from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Navbar from '@/components/ui/Navbar';
import BackButton from '@/components/ui/BackButton';
import { formatifService } from '@/services/formatif.service';
import { Formatif } from '../../../../types/models';

const getFormatif = cache(async (slug: string) => {
  return formatifService.getBySlug(slug);
});

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data: Formatif | null = await getFormatif(slug);

  if (!data) return { title: 'Not Found' };

  return {
    title: `${data.title} - Formatif OKIF FT-UH`,
    description: data.title,
    openGraph: {
      images: data.image ? [data.image] : [],
    }
  };
}

export default async function FormatifSlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  const data: Formatif | null = await getFormatif(slug);

  if (!data) {
    notFound();
  }

  // Format tanggal dari millisecond ke string yang rapi
  const uploadDate = (data.createdAt && !isNaN(new Date(data.createdAt).getTime())) ? new Date(data.createdAt).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Asia/Makassar',
  }) + ' WITA' : '';

  return (
    <main className="flex flex-col min-h-screen bg-white overflow-x-hidden relative">
      <Navbar />

      {/* Hero */}
      <section className="relative w-full h-95 md:h-110 lg:h-120 flex items-end overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {data.image && (
          <img
            src={data.image}
            alt={data.title}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/40 to-black/60 pointer-events-none" />
        <div className="absolute inset-0 bg-[#050170]/30 pointer-events-none" />

        <div className="relative z-10 w-full max-w-340 mx-auto px-6 md:px-12 lg:px-16 pb-10 md:pb-12 flex flex-col items-start gap-3">
          <span className="bg-[#0051FF] text-white text-xs md:text-sm font-bold tracking-wider px-3.5 py-1 rounded-md uppercase shadow-sm">
            FORMATIF
          </span>
          <h1 className="text-white text-2xl md:text-4xl lg:text-[44px] font-bold leading-snug lg:leading-[1.2] max-w-4xl drop-shadow-md">
            {data.title}
          </h1>
          <p className="text-white/90 text-sm md:text-base font-normal tracking-wide drop-shadow">
            {data.date}
          </p>
        </div>
      </section>

      {/* Artikel */}
      <section className="w-full bg-white py-10 md:py-14 px-6 md:px-8">
        <div className="w-full max-w-220 mx-auto flex flex-col">
          <BackButton fallback="/berita#formatif" />

          <p className="text-[#767676] text-xs md:text-sm font-normal mb-2">
            Diunggah {uploadDate}
          </p>
          <h2 className="text-[#111827] text-2xl md:text-[32px] lg:text-[36px] font-bold leading-snug md:leading-tight mb-6">
            {data.title}
          </h2>

          <div className="flex items-center gap-2 mb-8 text-[#767676] text-sm font-medium">
            Pembicara / Penulis: <span className="text-[#0051FF] font-bold">{data.speaker || 'HMIF FT-UH'}</span>
          </div>

          {/* Plain Text Render with Image in the middle */}
          {(() => {
            const paragraphs = (data.description || "").split(/\n+/).filter((p: string) => p.trim());
            const middleIndex = Math.ceil(paragraphs.length / 2) - 1;
            const imageSrc = data.contentImage || data.image;
            return (
              <div className="flex flex-col gap-6 text-[#2B2B2B] text-[17px] leading-[1.85] text-justify">
                {paragraphs.map((paragraph: string, index: number) => (
                  <React.Fragment key={index}>
                    <p>{paragraph}</p>
                    {index === middleIndex && imageSrc && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={imageSrc}
                        alt={data.title}
                        className="w-full rounded-[20px] my-4 shadow-sm object-cover"
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            );
          })()}
        </div>
      </section>
    </main>
  );
}
