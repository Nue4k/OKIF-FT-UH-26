"use client";

import React, { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import BaseSection from '@/components/ui/BaseSection';
import MemberCarousel from '@/components/tentang-kami/MemberCarousel';
import { MemberItem } from '@/components/tentang-kami/TentangKamiMemberCard';
import HorizontalScrollContainer from '@/components/ui/HorizontalScrollContainer';
import VisiMisiSection from '@/components/tentang-kami/VisiMisiSection';

const hmifVisi = "Mewujudkan HMIF FT-UH sebagai organisasi yang berlandaskan nilai ketuhanan, menjunjung tinggi kebersamaan, serta menjadi wadah pengembangan sumber daya manusia kader yang aktif dan berdampak bagi masyarakat.";

const hmifMisi = [
  "Meningkatkan nilai ketuhanan dan keimanan kader melalui kegiatan yang menumbuhkan kesadaran spiritual dan moral dalam kehidupan berorganisasi.",
  "Membangun keharmonisan, kerja sama, dan rasa kekeluargaan antar anggota guna menciptakan lingkungan organisasi yang solid dan saling mendukung.",
  "Meningkatkan kualitas sumber daya manusia serta antusiasme kader melalui pengembangan potensi, keterampilan, dan partisipasi aktif dalam kegiatan organisasi.",
  "Mendorong peran aktif kader dalam pengabdian kepada masyarakat melalui kegiatan sosial dan kontribusi keilmuan di bidang informatika."
];

interface KompartemenData {
  id: string;
  name: string;
  proker: {
    title: string;
    desc: string;
  }[];
  deskripsiKerja: string[];
  members: MemberItem[];
}

// Sample members list for HMIF Pengurus Inti (7 members)
const hmifIntiMembers: MemberItem[] = [
  { id: 'hmif-1', name: 'M. Yusuf Irawan A.', role: 'Ketua', imageUrl: '/members/bph/m-yusuf-irawan-aksa.png' },
  { id: 'hmif-2', name: 'Mutiara', role: 'Sekretaris', imageUrl: '/members/bph/mutiara.jpg' },
  { id: 'hmif-3', name: 'Imtyas Qanita R.', role: 'Bendahara', imageUrl: '/members/bph/imtyas-qanita-rahman.jpg' },
  { id: 'hmif-4', name: 'Muh. An’amullah A.', role: 'Koor. Internal', imageUrl: '/members/bph/muhammad-anamullah-abdusshabuur.jpg' },
  { id: 'hmif-5', name: 'Anisa Sri Rejeki P.', role: 'Sekre. Internal', imageUrl: '/members/bph/anisa-sri-rejeki-pobela.jpg' },
  { id: 'hmif-6', name: 'Muh. Zayyan D. Y.', role: 'Koor. Eksternal', imageUrl: '/members/bph/muh-zayyan-dzakwan-y.jpg' },
  { id: 'hmif-7', name: 'Nurul Fauziah M.', role: 'Sekre. Eksternal', imageUrl: '/members/bph/nurul-fauziah-mustafa.jpg' },
];

// Kompartemen definitions synced 100% with homepage (ProgramKerjaSection.tsx)
const kompartemenList: KompartemenData[] = [
  {
    id: 'pendidikan',
    name: 'KOMPARTEMEN PENDIDIKAN',
    proker: [
      {
        title: 'Kegiatan Skala Nasional',
        desc: '',
      },
    ],
    deskripsiKerja: [
      'Melakukan pengawasan dan pendampingan akademik untuk mahasiswa teknik Informatika',
      'Pendataan Mahasiswa berprestasi',
      'Pengenalan dunia kerja dan keprofesian',
      'Pelatihan keilmuan dan mentoring mata kuliah mahasiswa',
      'Memberikan informasi terkait beasiswa, lomba, dan konten edukatif',
    ],
    members: [
      { id: 'pnd-1', name: 'Aysar Afdhillah A.', role: 'Ketua', imageUrl: '/members/pendidikan/aysar-afdhillah-akbar.jpg' },
      { id: 'pnd-2', name: 'Gracia Aurelya', role: 'Anggota', imageUrl: '/members/pendidikan/gracia-aurelya.jpg' },
      { id: 'pnd-3', name: 'Zalsabila Tun N. N.', role: 'Anggota', imageUrl: '/members/pendidikan/zalsabila-tun-nuraodiah-nurdin.jpg' },
      { id: 'pnd-4', name: 'Priskalyanawati A.', role: 'Anggota', imageUrl: '/members/pendidikan/priskalyanawati-allorerung.jpg' },
      { id: 'pnd-5', name: 'Chelsea Elysia C.', role: 'Anggota', imageUrl: '/members/pendidikan/chelsea-elysia-chandean.jpg' },
      { id: 'pnd-6', name: 'Efraim Imanuel P.', role: 'Anggota', imageUrl: '/members/pendidikan/efraim-imanuel-parasak.jpg' },
      { id: 'pnd-7', name: 'Cristiko Esteranto', role: 'Anggota', imageUrl: '/members/pendidikan/cristiko-esteranto.jpg' },
      { id: 'pnd-8', name: 'Muh. Rhiza Arrazi', role: 'Anggota', imageUrl: '/members/pendidikan/muh-rhiza-arrazi.jpg' },
      { id: 'pnd-9', name: 'Zahra Salsabila', role: 'Anggota', imageUrl: '/members/pendidikan/zahra-salsabila.jpg' },
      { id: 'pnd-10', name: 'N. Fiqhranie A. A.', role: 'Anggota', imageUrl: '/members/pendidikan/nurul-fiqhranie-azizah-ashfar.jpg' },
      { id: 'pnd-11', name: 'M. Dafansyah P. S.', role: 'Anggota', imageUrl: '/members/pendidikan/m-dafansyah-putra-sudirman.jpg' },
    ],
  },
  {
    id: 'psdm',
    name: 'KOMPARTEMEN PSDM',
    proker: [
      {
        title: 'Follow Up LKMM-TD',
        desc: '',
      },
    ],
    deskripsiKerja: [
      'Mengadakan atau memfasilitasi kegiatan keagamaan',
      'Pemetaan potensi minat dan bakat',
      'Melakukan pendampingan kepada peserta yang ingin mengikuti pengembangan diri ekstra',
      'Mengadakan kegiatan olahraga dalam upaya mempererat silaturahmi',
    ],
    members: [
      { id: 'psdm-1', name: 'Muh Yusuf Ma’ruf', role: 'Ketua', imageUrl: '/members/psdm/muh-yusuf-maruf.jpg' },
      { id: 'psdm-2', name: 'A. Raihan Fayad S.', role: 'Anggota', imageUrl: '/members/psdm/andi-raihan-fayad-subhan.jpg' },
      { id: 'psdm-3', name: 'Z. Ahmad Ghufran A.', role: 'Anggota', imageUrl: '/members/psdm/zaky-ahmad-ghufran-aziz.jpg' },
      { id: 'psdm-4', name: 'Muh. Ihlasul Amal', role: 'Anggota', imageUrl: '/members/psdm/muhammad-ihlasul-amal.jpg' },
      { id: 'psdm-5', name: 'Winny Gracia T.', role: 'Anggota', imageUrl: '/members/psdm/winny-gracia-tandipada.png' },
      { id: 'psdm-6', name: 'Nabila Azzahra', role: 'Anggota', imageUrl: '/members/psdm/nabila-azzahra.jpg' },
      { id: 'psdm-7', name: 'Elok Humairo', role: 'Anggota', imageUrl: '/members/psdm/elok-humairo.jpg' },
      { id: 'psdm-8', name: 'Andi Farhan Adam', role: 'Anggota', imageUrl: '/silhouette.svg' },
      { id: 'psdm-9', name: 'M. Aqil Muflih Khair', role: 'Anggota', imageUrl: '/members/psdm/muhammad-aqil-muflih-khair.png' },
      { id: 'psdm-10', name: 'Nurul Azisa', role: 'Anggota', imageUrl: '/members/psdm/nurul-azisa.png' },
      { id: 'psdm-11', name: 'Aditya Nofriyanto M.', role: 'Anggota', imageUrl: '/members/psdm/aditya-nofriyanto-mangkasa.png' },
    ],
  },
  {
    id: 'kastrat',
    name: 'KOMPARTEMEN KAJIAN DAN AKSI STRATEGIS',
    proker: [
      {
        title: 'FORMATIF (Forum Diskusi Himpunan Mahasiswa Informatika)',
        desc: '',
      },
    ],
    deskripsiKerja: [
      'Melakukan kajian dan riset terhadap isu-isu keinformatikaan sebagai landasan penyusunan rekomendasi dan program kerja HMIF FT-UH',
      'Menghimpun, mengkaji, dan mengawal aspirasi mahasiswa Informatika melalui diskusi, forum kajian, serta rekomendasi kepada pihak terkait',
      'Menghasilkan dan mempublikasikan kajian artikel terkait keinformatikaan secara berkala guna meningkatkan budaya literasi mahasiswa',
      'Mengelola pusat riset dan hasil kajian sebagai basis pengetahuan HMIF',
    ],
    members: [
      { id: 'kst-1', name: 'M. Naufal Aisy A. B.', role: 'Ketua', imageUrl: '/members/kastrat/muhammad-naufal-aisy-afrah-bidja.jpg' },
      { id: 'kst-2', name: 'Dita Ayodya Al Mira', role: 'Anggota', imageUrl: '/members/kastrat/dita-ayodya-al-mira.jpg' },
      { id: 'kst-3', name: 'Ahmad Ali Khatib', role: 'Anggota', imageUrl: '/members/kastrat/ahmad-ali-khatib.jpg' },
      { id: 'kst-4', name: 'Gizalda Risqia K. S.', role: 'Anggota', imageUrl: '/members/kastrat/gizalda-risqia-kirani-subehang.jpg' },
      { id: 'kst-5', name: 'Annisa Ayu Anggraini', role: 'Anggota', imageUrl: '/members/kastrat/annisa-ayu-anggraini.jpg' },
      { id: 'kst-6', name: 'Amar Rafii Ansariadi', role: 'Anggota', imageUrl: '/members/kastrat/amar-rafii-ansariadi.jpg' },
      { id: 'kst-7', name: 'Aisha Azqifah', role: 'Anggota', imageUrl: '/members/kastrat/aisha-azqifah.jpg' },
      { id: 'kst-8', name: 'Fanny Pricilia N. F.', role: 'Anggota', imageUrl: '/members/kastrat/fanny-pricilia-novianti-fahrul.jpg' },
      { id: 'kst-9', name: 'Nabilah Pratiwi. S.', role: 'Anggota', imageUrl: '/members/kastrat/nabilah-pratiwi-s.jpg' },
    ],
  },
  {
    id: 'kesekretariatan',
    name: 'KOMPARTEMEN KESEKRETARIATAN',
    proker: [],
    deskripsiKerja: [
      'Pembuatan Spanduk Time Schedule Program Kerja HMIF FT-UH Periode 2026 dan Bagan Struktur Pengurus DMMIF FT-UH Periode 2026 serta HMIF FT-UH Periode 2026',
      'Pengelolaan Administrasi HMIF FT-UH',
      'Penyediaan Data Anggota dan Alumni',
      'Pengelolaan dan Pengadaan Inventaris Sekretariat OKIF FT-UH',
      'Pemeliharaan Kenyamanan dan Ketertiban Sekretariat',
    ],
    members: [
      { id: 'ksk-1', name: 'Wilcky Variel Suanda', role: 'Ketua', imageUrl: '/members/kesekretariatan/wilcky-variel-suanda.jpg' },
      { id: 'ksk-2', name: 'Rifaldi', role: 'Anggota', imageUrl: '/members/kesekretariatan/rifaldi.jpg' },
      { id: 'ksk-3', name: 'Nadiah Alya Khirani', role: 'Anggota', imageUrl: '/members/kesekretariatan/nadiah-alya-khirani.jpg' },
      { id: 'ksk-4', name: 'Muthiah Annisa M.', role: 'Anggota', imageUrl: '/members/kesekretariatan/muthiah-annisa-masri.jpg' },
      { id: 'ksk-5', name: 'Nadya Kezia G. S. T.', role: 'Anggota', imageUrl: '/members/kesekretariatan/nadya-kezia-goergina-shallom-toban.jpg' },
      { id: 'ksk-6', name: 'Heniel Putri T. R. P.', role: 'Anggota', imageUrl: '/members/kesekretariatan/heniel-putri-tangko-ramba-padang.jpg' },
      { id: 'ksk-7', name: 'Andi Muh. Daffa D.', role: 'Anggota', imageUrl: '/members/kesekretariatan/andi-muh-daffa-dermawan.jpg' },
      { id: 'ksk-8', name: 'Muhammad Zuhdy', role: 'Anggota', imageUrl: '/members/kesekretariatan/muhammad-zuhdy.jpg' },
      { id: 'ksk-9', name: 'Fithrianny R.', role: 'Anggota', imageUrl: '/members/kesekretariatan/fithrianny-rahmadhany.jpg' },
      { id: 'ksk-10', name: 'Belia Atalie M.', role: 'Anggota', imageUrl: '/members/kesekretariatan/belia-atalie-muthmainnah.jpg' },
      { id: 'ksk-11', name: 'Rifdha Zahrani', role: 'Anggota', imageUrl: '/members/kesekretariatan/rifdha-zahrani.jpg' },
    ],
  },
  {
    id: 'sosmas',
    name: 'KOMPARTEMEN SOSIAL MASYARAKAT',
    proker: [
      {
        title: 'Bakti UMKM',
        desc: '',
      },
    ],
    deskripsiKerja: [
      'INSPIRE (Informatics for Social Progress and Responsible Engagement)',
      'Follow up kegiatan Bakti UMKM',
    ],
    members: [
      { id: 'sos-1', name: 'M. Faiq Fadhlul Aziz', role: 'Ketua', imageUrl: '/members/sosmas/muhammad-faiq-fadhlul-aziz.jpg' },
      { id: 'sos-2', name: 'Ainun Jariah', role: 'Anggota', imageUrl: '/members/sosmas/ainun-jariah.jpg' },
      { id: 'sos-3', name: 'Siti Nurauliya', role: 'Anggota', imageUrl: '/members/sosmas/siti-nurauliya.jpg' },
      { id: 'sos-4', name: 'Nanda Rizky Aulia', role: 'Anggota', imageUrl: '/members/sosmas/nanda-rizky-aulia.jpg' },
      { id: 'sos-5', name: 'Rafeyfah Najmi A.', role: 'Anggota', imageUrl: '/members/sosmas/rafeyfah-najmi-asylah.jpg' },
      { id: 'sos-6', name: 'Aulia Dwinatasha L. ', role: 'Anggota', imageUrl: '/members/sosmas/aulia-dwinatasha-lubi.jpg' },
      { id: 'sos-7', name: 'Ahmad Nur Alim', role: 'Anggota', imageUrl: '/members/sosmas/ahmad-nur-alim.jpg' },
      { id: 'sos-8', name: 'Marfin Jonathan', role: 'Anggota', imageUrl: '/members/sosmas/marfin-jonathan.jpg' },
      { id: 'sos-9', name: 'Dimas K. S.', role: 'Anggota', imageUrl: '/members/sosmas/dimas-khairiansyah-sutarno.jpg' },
      { id: 'sos-10', name: 'Nur Fadiyah Syafiqah', role: 'Anggota', imageUrl: '/members/sosmas/nur-fadiyah-syafiqah.jpg' },
      { id: 'sos-11', name: 'Andini Nurul M.', role: 'Anggota', imageUrl: '/members/sosmas/andini-nurul-maulyah.jpg' },
    ],
  },
  {
    id: 'medinfo',
    name: 'KOMPARTEMEN MEDIA DAN INFORMASI',
    proker: [],
    deskripsiKerja: [
      'Mendokumentasikan dan mempublikasikan seluruh kegiatan OKIF FT-UH',
      'Meningkatkan kuantitas dan kualitas publikasi konten kreatif',
      'Mengelola, mengoptimalkan, dan memelihara seluruh kanal media sosial resmi OKIF FT-UH',
      'Koordinasi dengan Komponen Pendukung OKIF FT-UH',
    ],
    members: [
      { id: 'med-1', name: 'A. Tyas Nur Atda', role: 'Ketua', imageUrl: '/members/medinfo/a-tyas-nur-atda.jpg' },
      { id: 'med-2', name: 'Zilfany Nur A’athifah', role: 'Anggota', imageUrl: '/members/medinfo/zilfany-nur-aathifah.jpg' },
      { id: 'med-3', name: 'Hanzalahnur Solikhin', role: 'Anggota', imageUrl: '/members/medinfo/hanzalahnur-solikhin.jpg' },
      { id: 'med-4', name: 'Faiz Fathan Averill', role: 'Anggota', imageUrl: '/members/medinfo/faiz-fathan-averill.jpg' },
      { id: 'med-5', name: 'Akhmad Zaki Hasrul', role: 'Anggota', imageUrl: '/members/medinfo/akhmad-zaki-hasrul.png' },
      { id: 'med-6', name: 'Muh. Imam Fadhil A.', role: 'Anggota', imageUrl: '/members/medinfo/muh-imam-fadhil-amsir.jpg' },
      { id: 'med-7', name: 'M. Nadhiftamma A.', role: 'Anggota', imageUrl: '/members/medinfo/muh-nadhiftamma-ayatilla.jpg' },
      { id: 'med-8', name: 'Afifah Shafira P. M.', role: 'Anggota', imageUrl: '/members/medinfo/afifah-shafira-putri-meima.jpg' },
      { id: 'med-9', name: 'Brigitte Margie G. A.', role: 'Anggota', imageUrl: '/members/medinfo/brigitte-margie-gabriella-angelista.jpg' },
      { id: 'med-10', name: 'Dinda Nor’aini', role: 'Anggota', imageUrl: '/members/medinfo/dinda-noraini.jpg' },
      { id: 'med-11', name: 'Muh. Revan A. A.', role: 'Anggota', imageUrl: '/members/medinfo/muh-revan-almer-alphared.jpg' },
    ],
  },
];

export default function HmifPage() {
  const [selectedKompartemen, setSelectedKompartemen] = useState<string>(kompartemenList[0].id);

  const activeKompartemen =
    kompartemenList.find((k) => k.id === selectedKompartemen) || kompartemenList[0];

  return (
    <main className="flex flex-col min-h-screen bg-okif-darker overflow-x-hidden relative">
      <Navbar />

      {/* 1. Hero Section */}
      <BaseSection
        id="hero-hmif"
        variant="transparent"
        className="w-full min-h-screen h-dvh pt-20 sm:pt-24 md:pt-28 lg:pt-32 pb-8 sm:pb-12 md:pb-16 lg:pb-20 flex flex-col justify-center items-center relative overflow-hidden isolate"
        containerClassName="!max-w-[1360px] !px-4 text-white items-center justify-center text-center"
      >
        {/* Background Image */}
        <div className="absolute inset-0 -z-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/header-mmif.jpg"
            alt="Organisasi Kemahasiswaan Informatika FT-UH"
            className="w-full h-full object-cover object-center"
          />
          {/* Gradient Overlay matching Figma spec (#0C35E9 0% at top to #08117A 100% at bottom) */}
          <div className="absolute inset-0 bg-linear-to-b from-okif-primary/0 via-okif-darker/60 to-okif-darker" />
        </div>

        {/* Centered Title */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center max-w-318 mx-auto w-full px-3 sm:px-4">
          <h1 className="text-xl min-[360px]:text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-[64.43px] font-black text-white uppercase leading-7 min-[360px]:leading-8.5 sm:leading-10 md:leading-12 lg:leading-14.5 xl:leading-15.5 tracking-[0%] drop-shadow-lg text-center">
            HIMPUNAN MAHASISWA
            <br />
            INFORMATIKA FT-UH PERIODE 2026
          </h1>
        </div>
      </BaseSection>

      {/* Main Body Content */}
      <div className="relative z-10 w-full max-w-360 mx-auto px-2.5 sm:px-4 md:px-6 mt-4 sm:mt-8 md:mt-10 lg:mt-24 pb-16 sm:pb-20 md:pb-24 lg:pb-32 flex flex-col gap-8 sm:gap-10 md:gap-12 lg:gap-20">

        {/* Visi & Misi HMIF Section */}
        <VisiMisiSection
          id="visi-misi-hmif"
          title="HMIF FT-UH"
          imageSrc="/dmif-hmif-card.jpg"
          imageAlt="Foto Bersama HMIF FT-UH"
          visi={hmifVisi}
          misi={hmifMisi}
        />

        {/* 2. Section: Himpunan Mahasiswa Informatika FT-UH */}
        <section
          id="hmif"
          className="flex flex-col gap-3.5 sm:gap-5 md:gap-6 scroll-mt-20 sm:scroll-mt-22 md:scroll-mt-25 lg:scroll-mt-30"
        >
          <h2 className="px-3.5 sm:px-6 md:px-8 lg:px-14 text-lg min-[360px]:text-xl sm:text-2xl md:text-[28px] lg:text-[36px] xl:text-[48px] font-black text-white leading-snug tracking-normal">
            Himpunan Mahasiswa Informatika FT-UH
          </h2>
          <div className="w-full">
            <MemberCarousel members={hmifIntiMembers} />
          </div>
        </section>

        {/* 4. Section: Kompartemen Pills & Program / Deskripsi Kerja */}
        <section className="flex flex-col gap-4 sm:gap-5 md:gap-6 pt-1 px-3.5 sm:px-6 md:px-8 lg:px-14">
          {/* Pill Tabs for Kompartemen */}
          <HorizontalScrollContainer
            className="w-full items-center gap-2 sm:gap-2.5 md:gap-3 lg:gap-4 py-1"
          >
            {kompartemenList.map((k) => {
              const isActive = k.id === selectedKompartemen;
              return (
                <button
                  key={k.id}
                  type="button"
                  onClick={(e) => {
                    setSelectedKompartemen(k.id);
                    e.currentTarget.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
                  }}
                  className={`h-8.5 sm:h-9.5 md:h-10 lg:h-10.5 px-3 sm:px-4 md:px-5 lg:px-6 rounded-xl sm:rounded-[14px] md:rounded-2xl text-[11px] min-[360px]:text-xs sm:text-xs md:text-sm lg:text-base font-extrabold tracking-wide transition-all duration-200 cursor-pointer shrink-0 whitespace-nowrap flex items-center justify-center ${isActive
                    ? 'bg-okif-dark text-white border-[1.63px] border-white shadow-md'
                    : 'bg-white text-okif-dark hover:bg-slate-50 border-[1.63px] border-okif-dark'
                    }`}
                >
                  {k.name}
                </button>
              );
            })}
          </HorizontalScrollContainer>

          {/* Program Kerja Box */}
          {activeKompartemen.proker && activeKompartemen.proker.length > 0 && (
            <div
              className="w-full rounded-[18px] sm:rounded-3xl md:rounded-[28px] lg:rounded-4xl border-[1.5px] sm:border-2 border-white px-4 sm:px-6 md:px-7 lg:px-9 py-3.5 sm:py-4 md:py-4 lg:py-4.25 backdrop-blur-md flex flex-col gap-2 sm:gap-2.5 shadow-lg transition-all duration-300"
              style={{
                background: 'linear-gradient(90deg, rgba(12, 53, 233, 0.69) 0%, rgba(8, 10, 143, 0.69) 100%)',
              }}
            >
              <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white text-left tracking-wide">
                Program Kerja
              </h3>
              <ul className="text-xs sm:text-sm md:text-base lg:text-xl text-white/90 list-disc list-inside space-y-1.5 sm:space-y-2 leading-relaxed">
                {activeKompartemen.proker.map((p, idx) => (
                  <li key={idx}>
                    {p.title}{p.desc ? ` ${p.desc}` : ''}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Deskripsi Kerja Box */}
          <div
            className="w-full rounded-[18px] sm:rounded-3xl md:rounded-[28px] lg:rounded-4xl border-[1.5px] sm:border-2 border-white px-4 sm:px-6 md:px-7 lg:px-9 py-3.5 sm:py-4 md:py-4 lg:py-4.25 backdrop-blur-md flex flex-col gap-2 sm:gap-2.5 shadow-lg transition-all duration-300"
            style={{
              background: 'linear-gradient(90deg, rgba(12, 53, 233, 0.69) 0%, rgba(8, 10, 143, 0.69) 100%)',
            }}
          >
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white text-left tracking-wide">
              Deskripsi Kerja
            </h3>
            <ul className="text-xs sm:text-sm md:text-base lg:text-xl text-white/90 list-disc list-inside space-y-1.5 sm:space-y-2 leading-relaxed">
              {activeKompartemen.deskripsiKerja.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Section: Kompartemen Members Carousel */}
        <section className="w-full -mt-2 sm:-mt-4 md:-mt-6">
          <MemberCarousel members={activeKompartemen.members} />
        </section>

      </div>
    </main>
  );
}
