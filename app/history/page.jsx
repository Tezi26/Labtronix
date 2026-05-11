'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './History.module.css'

export default function HistoryPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [history, setHistory] = useState([])
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('Semua')
  const [mounted, setMounted] = useState(false)
  const [confirmClearAll, setConfirmClearAll] = useState(false)

  useEffect(() => {
    setMounted(true)
    const userRaw = localStorage.getItem('user')
    if (!userRaw) { router.push('/login'); return }
    const u = JSON.parse(userRaw)
    setUser(u)

    const raw = localStorage.getItem('borrowHistory')
    const all = raw ? JSON.parse(raw) : []

    // Auto-update status Telat
    const now = new Date()
    const updated = all.map(entry => {
      if (entry.status === 'DiPinjam') {
        const returnDate = parseDate(entry.tanggalKembali)
        if (returnDate && now > returnDate) {
          return { ...entry, status: 'Telat' }
        }
      }
      return entry
    })
    localStorage.setItem('borrowHistory', JSON.stringify(updated))

    if (u.role === 'mahasiswa') {
      setHistory(updated.filter(e => e.username === u.username))
    } else {
      setHistory(updated)
    }
  }, [])

  // Parse tanggal dari format "12 Mei 2025 / 09:30 AM"
  function parseDate(str) {
    if (!str) return null
    const MONTHS = { Januari:0,Februari:1,Maret:2,April:3,Mei:4,Juni:5,Juli:6,Agustus:7,September:8,Oktober:9,November:10,Desember:11 }
    const match = str.match(/(\d+)\s+(\w+)\s+(\d+)\s*\/\s*(\d+):(\d+)/)
    if (!match) return null
    const [,d,mon,y,h,m] = match
    return new Date(+y, MONTHS[mon], +d, +h, +m)
  }

  const handleTandaiDikembalikan = (id) => {
    const raw = localStorage.getItem('borrowHistory')
    const all = raw ? JSON.parse(raw) : []
    const updated = all.map(e => e.id === id ? { ...e, status: 'Dikembalikan' } : e)
    localStorage.setItem('borrowHistory', JSON.stringify(updated))
    setHistory(prev => prev.map(e => e.id === id ? { ...e, status: 'Dikembalikan' } : e))
  }

  const handleHapusItem = (id) => {
    const raw = localStorage.getItem('borrowHistory')
    const all = raw ? JSON.parse(raw) : []
    const updated = all.filter(e => e.id !== id)
    localStorage.setItem('borrowHistory', JSON.stringify(updated))
    setHistory(prev => prev.filter(e => e.id !== id))
  }

  const handleClearAll = () => {
    localStorage.setItem('borrowHistory', JSON.stringify([]))
    setHistory([])
    setConfirmClearAll(false)
  }

  const handleExportCSV = () => {
    const headers = ['Nama','Username','Alat','Tujuan','Tanggal Pinjam','Tanggal Kembali','Status']
    const rows = filtered.map(e => [
      e.nama, e.username, e.alat, e.tujuan,
      e.tanggalPinjam, e.tanggalKembali, e.status
    ])
    const csv = [headers, ...rows].map(r => r.map(v => `"${v}"`).join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a'); a.href = url; a.download = 'history-peminjaman.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  const filtered = history.filter(e => {
    const matchSearch = search === '' ||
      e.nama?.toLowerCase().includes(search.toLowerCase()) ||
      e.alat?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'Semua' || e.status === filterStatus
    return matchSearch && matchStatus
  })

  const summary = {
    total: history.length,
    dipinjam: history.filter(e => e.status === 'DiPinjam').length,
    dikembalikan: history.filter(e => e.status === 'Dikembalikan').length,
    telat: history.filter(e => e.status === 'Telat').length,
  }

  const statusColor = (s) => {
    if (s === 'Dikembalikan') return styles.statusGreen
    if (s === 'DiPinjam') return styles.statusOrange
    if (s === 'Telat') return styles.statusRed
    return ''
  }

  const statusDot = (s) => {
    if (s === 'Dikembalikan') return styles.dotGreen
    if (s === 'DiPinjam') return styles.dotOrange
    if (s === 'Telat') return styles.dotRed
    return ''
  }

  if (!mounted || !user) return null

  const isAdmin = user.role === 'admin' || user.role === 'dosen'

  return (
    <div className={styles.wrapper}>
      <div className={styles.bgDots} />
      <div className={styles.bgBlob} />

      <div className={styles.container}>
        {/* HEADER */}
        <div className={styles.topBar}>
          <button className={styles.backBtn} onClick={() => router.push('/')}>
            ← Home
          </button>
          {isAdmin && (
            <div className={styles.topActions}>
              <button className={styles.exportBtn} onClick={handleExportCSV}>
                ↓ Export CSV
              </button>
              <button className={styles.clearAllBtn} onClick={() => setConfirmClearAll(true)}>
                🗑 Clear All
              </button>
            </div>
          )}
        </div>

        <div className={styles.pageTitle}>
          <h1 className={styles.title}>
            {isAdmin ? 'Semua Riwayat Peminjaman' : 'Riwayat Peminjaman Saya'}
          </h1>
          <p className={styles.subtitle}>
            {isAdmin
              ? `Role: ${user.role} · Total ${history.length} data`
              : `Halo, ${user.username} · ${history.length} peminjaman`}
          </p>
        </div>

        {/* SUMMARY CARDS — hanya admin/dosen */}
        {isAdmin && (
          <div className={styles.summaryGrid}>
            <div className={`${styles.summaryCard} ${styles.cardTotal}`}>
              <span className={styles.summaryNum}>{summary.total}</span>
              <span className={styles.summaryLabel}>Total Peminjaman</span>
            </div>
            <div className={`${styles.summaryCard} ${styles.cardDipinjam}`}>
              <span className={styles.summaryNum}>{summary.dipinjam}</span>
              <span className={styles.summaryLabel}>Sedang DiPinjam</span>
            </div>
            <div className={`${styles.summaryCard} ${styles.cardDikembalikan}`}>
              <span className={styles.summaryNum}>{summary.dikembalikan}</span>
              <span className={styles.summaryLabel}>Dikembalikan</span>
            </div>
            <div className={`${styles.summaryCard} ${styles.cardTelat}`}>
              <span className={styles.summaryNum}>{summary.telat}</span>
              <span className={styles.summaryLabel}>Telat</span>
            </div>
          </div>
        )}

        {/* FILTER & SEARCH — hanya admin/dosen */}
        {isAdmin && (
          <div className={styles.filterBar}>
            <div className={styles.searchWrap}>
              <span className={styles.searchIcon}>🔍</span>
              <input
                className={styles.searchInput}
                placeholder="Cari nama atau alat..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className={styles.filterBtns}>
              {['Semua','DiPinjam','Dikembalikan','Telat'].map(s => (
                <button
                  key={s}
                  className={`${styles.filterBtn} ${filterStatus === s ? styles.filterActive : ''}`}
                  onClick={() => setFilterStatus(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TABLE */}
        <div className={styles.tableWrap}>
          {/* TABLE HEADER */}
          <div className={styles.tableHeader}>
            <span>Nama Peminjam</span>
            <span>Alat Yang DiPinjam</span>
            <span>Status Peminjaman</span>
            <span>Tanggal Pengembalian</span>
            {isAdmin && <span>Aksi</span>}
          </div>

          {/* TABLE ROWS */}
          {filtered.length === 0 ? (
            <div className={styles.empty}>
              <p>Belum ada riwayat peminjaman</p>
            </div>
          ) : (
            filtered.map((entry, i) => (
              <div
                key={entry.id}
                className={styles.tableRow}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                {/* Avatar + Nama */}
                <div className={styles.cellUser}>
                  <img
                    src={entry.avatar || `https://i.pravatar.cc/150?u=${entry.username}`}
                    alt={entry.nama}
                    className={styles.avatar}
                  />
                  <span className={styles.cellName}>{entry.nama}</span>
                </div>

                {/* Alat */}
                <div className={styles.cellAlat}>
                  <span>{entry.alat}</span>
                </div>

                {/* Status */}
                <div className={styles.cellStatus}>
                  <span className={`${styles.statusBadge} ${statusColor(entry.status)}`}>
                    <span className={`${styles.dot} ${statusDot(entry.status)}`} />
                    {entry.status}
                  </span>
                </div>

                {/* Tanggal Kembali */}
                <div className={styles.cellDate}>
                  <span>{entry.tanggalKembali}</span>
                </div>

                {/* Aksi — hanya admin/dosen */}
                {isAdmin && (
                  <div className={styles.cellAction}>
                    {entry.status !== 'Dikembalikan' ? (
                      <button
                        className={styles.returnBtn}
                        onClick={() => handleTandaiDikembalikan(entry.id)}
                      >
                        ✓ Tandai Kembali
                      </button>
                    ) : (
                      <span className={styles.returnedTag}>Selesai</span>
                    )}
                    <button
                      className={styles.deleteBtn}
                      onClick={() => handleHapusItem(entry.id)}
                      title="Hapus"
                    >
                      🗑
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* CONFIRM CLEAR ALL MODAL */}
      {confirmClearAll && (
        <div className={styles.overlay}>
          <div className={styles.confirmModal}>
            <p className={styles.confirmText}>Hapus semua data history?</p>
            <p className={styles.confirmSub}>Tindakan ini tidak bisa dibatalkan.</p>
            <div className={styles.confirmBtns}>
              <button className={styles.cancelBtn} onClick={() => setConfirmClearAll(false)}>Batal</button>
              <button className={styles.confirmDeleteBtn} onClick={handleClearAll}>Ya, Hapus Semua</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
