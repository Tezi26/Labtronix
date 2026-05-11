"use client" // hapus kalau kamu pakai pages router

import React, { useState } from 'react'
import { useRouter } from 'next/navigation' // ganti ke 'next/router' kalau pakai pages
import "./role.css"

export default function Role() {
  const router = useRouter()
  const [selectedRole, setSelectedRole] = useState("")

  const handleSelect = (role) => {
    setSelectedRole(role)
    localStorage.setItem("role", role)

    setTimeout(() => {
      router.push("/login")
    }, 250)
  }

  const getStyle = (role) => ({
    animation: "floatInFix 0.6s ease-out forwards",
    cursor: "pointer",
    transform: selectedRole === role ? "scale(1.05)" : "scale(1)",
    boxShadow: selectedRole === role 
      ? "0 0 20px rgba(99,102,241,0.4)" 
      : "none",
    transition: "all 0.2s ease"
  })

  return (
    <div className='Q'> 
      <div className='logo'>  
        <img src="/logonix.png" alt="logo" className="logos" />  
      </div>

      <div className='judul2'> 
        <h1>Who do you want to log in as?</h1>

        <div className='container'> 
          <div className='role'>

            {/* Mahasiswa */}
            <div 
              className='tar'
              onClick={() => handleSelect("mahasiswa")}
              style={getStyle("mahasiswa")}
            >
              <div className='ava'> 
                <img src="/mahasiswapfp.jpg" alt="mahasiswa" />  
              </div>
              <h1>Mahasiswa</h1>
            </div>

            {/* Dosen */}
            <div 
              className='tar'
              onClick={() => handleSelect("dosen")}
              style={getStyle("dosen")}
            >
              <div className='ava'> 
                <img src="/dosenpfp.jpg" alt="dosen" />  
              </div>
              <h1>Dosen</h1>
            </div>

            {/* Admin */}
            <div 
              className='tar'
              onClick={() => handleSelect("admin")}
              style={getStyle("admin")}
            >
              <div className='ava'> 
                <img src="/adminpfp.jpg" alt="admin" />  
              </div>
              <h1>Admin</h1>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}