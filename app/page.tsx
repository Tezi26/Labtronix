"use client";

import React, { useEffect, useState } from 'react'
import Navbar from './Navbar/page'
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

import "./utama.css";

export default function Page() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [showNotif, setShowNotif] = useState(false);

  useEffect(() => {
    const login = searchParams.get("login");

    if (login === "success") {
      setShowNotif(true);

      // hapus query biar gak keulang
      router.replace("/");

      // auto hilang setelah 3 detik
      setTimeout(() => {
        setShowNotif(false);
      }, 3000);
    }
  }, []);

  return (
    <div className='Bg'>
      <Navbar />

      {/* 🔥 NOTIF CARD */}
      {showNotif && (
        <div className="notifCard">
          <div className="notifContent">
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12l2 2 4-4"/>
              <circle cx="12" cy="12" r="10"/>
            </svg>
            Login berhasil!
          </div>
        </div>
      )}

      <div className='arah' style={{
        animation: "floatInFix 0.6s ease-out forwards"
      }}>
        <h1 className='judul'>
          Welcome To Lab<span className='warna'>Tronix</span>
        </h1>

        <p>
          LabTronix is a modern electronic laboratory management platform designed to streamline product management, equipment tracking, and support services in one integrated system.
        </p>

        <div className="navRight">
          <div className='atur'>
            <Link href="/About" className="aboutBtn">
              Start exploring
            </Link>
          </div>
        </div>
      </div>

    </div>
  )
}