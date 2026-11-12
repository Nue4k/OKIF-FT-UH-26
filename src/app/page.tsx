import { Metadata } from 'next';
import Navbar from '@/components/ui/Navbar';
import HeroSection from '@/components/home/HeroSection';
import PrestasiSection from '@/components/home/PrestasiSection';
import AboutSection from '@/components/home/AboutSection';
import OrganisasiSection from '@/components/home/OrganisasiSection';
import ProgramKerjaSection from '@/components/home/ProgramKerjaSection';
import FormatifSection from '@/components/home/FormatifSection';
import BeritaSection from '@/components/home/BeritaSection';

import { beritaService } from '@/services/berita.service';
import { formatifService } from '@/services/formatif.service';
import { prestasiService } from '@/services/prestasi.service';

export const revalidate = 60; // Revalidate every 60 seconds

export const metadata: Metadata = {
  title: "Beranda",
};

export default async function Home() {
  const [beritaList, formatifList, prestasiList] = await Promise.all([
    beritaService.getAll(false, 3), // Ambil 3 berita published terbaru
    formatifService.getAll(false, 3), // Ambil 3 formatif published terbaru
    prestasiService.getAll(false) // Ambil semua prestasi published
  ]);

  return (
    <main className="flex flex-col min-h-screen bg-okif-dark overflow-x-hidden relative">
      
      {/* Main Content Wrapper */}
      <div className="relative z-10 w-full flex flex-col">
        <Navbar />
        <HeroSection totalPrestasi={prestasiList.length} />
        <PrestasiSection prestasiList={prestasiList} />
        <AboutSection />
        <OrganisasiSection />
        <ProgramKerjaSection />
        <FormatifSection formatifList={formatifList} />
        <BeritaSection beritaList={beritaList} />
      </div>
    </main>
  );
}

