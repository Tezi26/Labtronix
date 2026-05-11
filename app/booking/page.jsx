'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './Booking.module.css'

const MONTHS = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember']

function pad(n) { return String(n).padStart(2, '0') }

function formatDate(d) {
  const h = d.getHours()
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()} / ${pad(h)}:${pad(d.getMinutes())} ${h < 12 ? 'AM' : 'PM'}`
}

export default function Page() {
  const router = useRouter()
  const [item, setItem] = useState(null)
  const [form, setForm] = useState({ nama: '', jam: '', tujuan: '' })
  const [errors, setErrors] = useState({})
  const [receipt, setReceipt] = useState(null)

  useEffect(() => {
    const data = sessionStorage.getItem('selectedItem')
    if (!data) { router.push('/'); return }
    setItem(JSON.parse(data))
  }, [])

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    if (errors[key]) setErrors(e => ({ ...e, [key]: null }))
  }

  const handleSubmit = () => {
    const e = {}
    if (!form.nama.trim()) e.nama = 'Nama wajib diisi'
    if (!form.jam)         e.jam  = 'Jam pinjam wajib diisi'
    if (!form.tujuan.trim()) e.tujuan = 'Tujuan wajib diisi'
    if (Object.keys(e).length) { setErrors(e); return }

    const now = new Date()
    const [h, m] = form.jam.split(':').map(Number)
    now.setHours(h, m, 0, 0)

    const returnDate = new Date(now)
    returnDate.setDate(returnDate.getDate() + 3)
    returnDate.setHours(12, 0, 0, 0)

    setReceipt({ pinjam: formatDate(now), kembali: formatDate(returnDate) })
  }

  // ✅ DIUBAH: simpan ke localStorage lalu redirect ke /history
  const handleClose = () => {
    // 1. Ambil user dari localStorage
    const userRaw = localStorage.getItem('user')
    const user = userRaw ? JSON.parse(userRaw) : { username: form.nama, role: 'mahasiswa', avatar: '' }

    // 2. Buat entry history baru
    const newEntry = {
  id: Date.now(),
  username: user.username,
  avatar: user.avatar,
  role: user.role,
  nama: form.nama,
  alat: item.name,
  tujuan: form.tujuan,
  tanggalPinjam: receipt.pinjam,
  tanggalKembali: receipt.kembali,
  status: 'DiPinjam',
  // ❌ hapus imgAlat dan colorAlat — ini yang bikin berat
}
    // 3. Ambil history lama, tambahkan entry baru, simpan kembali
   try {
  const existing = localStorage.getItem('borrowHistory')
  const history = (existing && existing !== 'undefined') ? JSON.parse(existing) : []
  history.unshift(newEntry)
  localStorage.setItem('borrowHistory', JSON.stringify(history))
} catch (err) {
  console.error('Error simpan history:', err)
}
    // 4. Bersihkan sessionStorage
    sessionStorage.removeItem('selectedItem')

    // 5. Redirect ke /history
    router.push('/history')
  }

  if (!item) return null

  return (
    <div className={styles.wrapper}>
      <div className={styles.bgDots} />
      <div className={styles.bgBlob} />

      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push('/detail')}>
          ← Kembali
        </button>

        <div className={styles.content}>
          {/* LEFT - Form */}
          <div className={styles.left}>
            <div className={styles.itemPreview}>
              <div className={styles.previewImgWrap} style={{ background: item.color }}>
                <img src={item.img} alt={item.name} className={styles.previewImg} />
              </div>
              <div>
                <p className={styles.previewName}>{item.name}</p>
                <p className={styles.previewAlias}>{item.alias}</p>
              </div>
            </div>

            <h1 className={styles.formTitle}>Form Peminjaman</h1>
            <p className={styles.formSub}>Lengkapi data di bawah untuk memproses peminjaman</p>

            <div className={styles.fields}>
              <div className={styles.field}>
                <label className={styles.label}>Nama Peminjam</label>
                <input
                  type="text"
                  placeholder="Masukkan nama lengkap kamu"
                  className={`${styles.input} ${errors.nama ? styles.inputError : ''}`}
                  value={form.nama}
                  onChange={e => set('nama', e.target.value)}
                />
                {errors.nama && <span className={styles.error}>{errors.nama}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Jam Pinjam</label>
                <input
                  type="time"
                  className={`${styles.input} ${errors.jam ? styles.inputError : ''}`}
                  value={form.jam}
                  onChange={e => set('jam', e.target.value)}
                />
                {errors.jam && <span className={styles.error}>{errors.jam}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Tujuan Peminjaman</label>
                <input
                  type="text"
                  placeholder="Contoh: Praktikum Elektronika Dasar"
                  className={`${styles.input} ${errors.tujuan ? styles.inputError : ''}`}
                  value={form.tujuan}
                  onChange={e => set('tujuan', e.target.value)}
                />
                {errors.tujuan && <span className={styles.error}>{errors.tujuan}</span>}
              </div>
            </div>

            <div className={styles.note}>
              <span className={styles.noteIcon}>ℹ</span>
              <span>Pengembalian otomatis dijadwalkan <strong>3 hari</strong> setelah peminjaman.</span>
            </div>

            <button className={styles.submitBtn} onClick={handleSubmit}>
              Konfirmasi Peminjaman →
            </button>
          </div>

          {/* RIGHT - Image */}
          <div className={styles.right}>
            <div className={styles.imageFrame} style={{ background: item.color }}>
              <img src={item.img} alt={item.name} className={styles.image} />
            </div>
            <p className={styles.rightName}>{item.name}</p>
            <p className={styles.rightMeta}>Pengembalian dalam 3 hari</p>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {receipt && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <div className={styles.successIcon}>✓</div>
              <h2 className={styles.modalTitle}>Peminjaman Berhasil!</h2>
              <p className={styles.modalSub}>Silakan simpan bukti peminjaman di bawah ini</p>
            </div>

            <div className={styles.modalItemCard}>
              <div className={styles.modalItemImgWrap} style={{ background: item.color }}>
                <img src={item.img} alt={item.name} className={styles.modalItemImg} />
              </div>
              <div>
                <p className={styles.modalItemName}>{item.name}</p>
                <p className={styles.modalItemAlias}>{item.alias}</p>
                <span className={styles.modalItemBadge}>Barang : 1</span>
              </div>
            </div>

            <div className={styles.modalDivider} />

            <div className={styles.modalDetails}>
              <div className={styles.detailRow}>
                <div className={styles.detailIcon}>👤</div>
                <div>
                  <p className={styles.detailLabel}>Peminjam</p>
                  <p className={styles.detailValue}>{form.nama}</p>
                </div>
              </div>
              <div className={styles.detailRow}>
                <div className={styles.detailIcon}>📋</div>
                <div>
                  <p className={styles.detailLabel}>Tujuan</p>
                  <p className={styles.detailValue}>{form.tujuan}</p>
                </div>
              </div>
              <div className={styles.detailRow}>
                <div className={styles.detailIcon}>📅</div>
                <div>
                  <p className={styles.detailLabel}>Tanggal / Jam Peminjaman</p>
                  <p className={styles.detailValue}>{receipt.pinjam}</p>
                </div>
              </div>
              <div className={styles.detailRow}>
                <div className={styles.detailIcon}>🔄</div>
                <div>
                  <p className={styles.detailLabel}>Tanggal / Jam Pengembalian</p>
                  <p className={`${styles.detailValue} ${styles.returnDate}`}>{receipt.kembali}</p>
                </div>
              </div>
            </div>

            <button className={styles.closeBtn} onClick={handleClose}>Selesai</button>
          </div>
        </div>
      )}
    </div>
  )
}
