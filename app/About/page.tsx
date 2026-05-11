import React from 'react'
import "./about.css"
import Link from "next/link";
import Navbar from "../Navbar/page";
export default function about() {
  return (
    <div className='W'>
        <Navbar/>
        <div className="kotak">
        <Link href="/" className="btn">
          ⟵ Home
        </Link>
      </div>
      <div className="arahan"style={{ animation: "slideFadeUp 0.8s ease-out forwards" }}>
        <h1 className="judul2"> Welcome to Lab <span className='H'>Tronix</span> </h1>
        <h2> LabTronix adalah sebuah website sekaligus forum edukatif yang berfokus pada ilmu dasar elektronika serta berbagai konsep fundamental terkait besaran-besaran fisika. Platform ini dirancang sebagai sarana pembelajaran dan diskusi bagi pelajar, mahasiswa, maupun electronic enthusiasts yang ingin memperdalam pemahaman di bidang elektronika.</h2>
        <h2> Di dalam LabTronix tersedia berbagai komponen dan fasilitas penunjang, seperti kit rangkaian listrik, alat ukur listrik, serta perangkat pendukung lainnya yang digunakan dalam kegiatan pembelajaran dan praktikum. Selain itu, LabTronix juga menjadi wadah untuk berbagi pengetahuan, pengalaman, dan informasi seputar elektronika melalui forum diskusi yang interaktif.</h2>
        <h2>Dengan konsep yang modern dan terintegrasi, LabTronix hadir untuk mendukung proses belajar, eksplorasi, dan pengembangan pengetahuan di bidang elektronika secara lebih terstruktur, efisien, dan mudah diakses.</h2>
      </div>


        
    </div>
  )
}
