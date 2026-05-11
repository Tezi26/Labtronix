'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './Keluhan.module.css'

const DUMMY_DATA = [
  { id: 1, nama: 'Adi Saputra', avatar: 'https://i.pravatar.cc/150?u=adi', prodi: 'Teknik Elektro', jenis: 'Fasilitas', pertanyaan: 'Oscilloscope, Cara Pakainya gimana?', deskripsi: 'Saya ingin mengetahui cara penggunaan oscilloscope untuk praktikum, karena belum ada panduan yang jelas.', upvotes: 200, upvoters: [], status: 'Dijawab', jawaban: 'Cara menggunakan osiloskop meliputi persiapan, kalibrasi, dan pengukuran sinyal. Nyalakan osiloskop, hubungkan probe ke channel, dan kalibrasi dengan sinyal referensi. Atur VOLT/DIV untuk skala tegangan dan TIME/DIV untuk skala waktu agar gelombang terlihat jelas.', answeredBy: 'Admin #1' },
  { id: 2, nama: 'Citra Putri', avatar: 'https://i.pravatar.cc/150?u=citra', prodi: 'Teknik Informatika', jenis: 'Sistem', pertanyaan: 'Cara Pakai Website Labtronix?', deskripsi: 'Website masih membingungkan, khususnya bagian booking alat dan melihat status peminjaman.', upvotes: 55, upvoters: [], status: 'Dijawab', jawaban: 'Website Labtronix dapat digunakan dengan login terlebih dahulu, pilih alat yang ingin dipinjam, isi form peminjaman, dan konfirmasi. Status peminjaman bisa dilihat di halaman History.', answeredBy: 'Dosen #2' },
  { id: 3, nama: 'Ayu Dewi', avatar: 'https://i.pravatar.cc/150?u=ayu', prodi: 'Teknik Mesin', jenis: 'Akademik', pertanyaan: 'Cara Kerja MultiMeter', deskripsi: 'Belum paham cara membaca hasil pengukuran di multimeter, terutama untuk mengukur resistansi.', upvotes: 23, upvoters: [], status: 'Belum Dijawab', jawaban: '', answeredBy: '' },
]

const JENIS_OPTIONS = ['Sistem', 'Fasilitas', 'Akademik', 'Lainnya']

export default function KeluhanPage() {
  const router = useRouter()
  const [user, setUser] = useState(null)
  const [keluhanList, setKeluhanList] = useState([])
  const [filter, setFilter] = useState('Semua')
  const [expandedId, setExpandedId] = useState(null)
  const [jawabanInput, setJawabanInput] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [uploadedFile, setUploadedFile] = useState(null)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [confirmClearAll, setConfirmClearAll] = useState(false)
  const [form, setForm] = useState({ nama: '', prodi: '', jenis: 'Sistem', deskripsi: '' })
  const [formErrors, setFormErrors] = useState({})

  useEffect(() => {
    setMounted(true)
    const userRaw = localStorage.getItem('user')
    if (!userRaw) { router.push('/login'); return }
    setUser(JSON.parse(userRaw))

    const raw = localStorage.getItem('keluhanData')
    const saved = raw && raw !== 'undefined' ? JSON.parse(raw) : DUMMY_DATA
    setKeluhanList(saved)
  }, [])

  const saveToStorage = (data) => {
    try {
      localStorage.setItem('keluhanData', JSON.stringify(data))
    } catch (e) {
      console.error('Storage error:', e)
    }
  }

  const handleUpvote = (id) => {
    if (!user) return
    const updated = keluhanList.map(k => {
      if (k.id !== id) return k
      const alreadyVoted = k.upvoters.includes(user.username)
      return {
        ...k,
        upvotes: alreadyVoted ? k.upvotes - 1 : k.upvotes + 1,
        upvoters: alreadyVoted
          ? k.upvoters.filter(u => u !== user.username)
          : [...k.upvoters, user.username]
      }
    })
    setKeluhanList(updated)
    saveToStorage(updated)
  }

  const handleJawab = (id) => {
    const jawaban = jawabanInput[id]?.trim()
    if (!jawaban) return
    const updated = keluhanList.map(k =>
      k.id === id
        ? { ...k, status: 'Dijawab', jawaban, answeredBy: user.username }
        : k
    )
    setKeluhanList(updated)
    saveToStorage(updated)
    setJawabanInput(prev => ({ ...prev, [id]: '' }))
    setExpandedId(null)
  }

  const handleHapusItem = (id) => {
    const updated = keluhanList.filter(k => k.id !== id)
    setKeluhanList(updated)
    saveToStorage(updated)
    if (expandedId === id) setExpandedId(null)
  }

  const handleClearAll = () => {
    setKeluhanList([])
    saveToStorage([])
    setConfirmClearAll(false)
    setExpandedId(null)
  }

  const handleSubmitKeluhan = () => {
    const e = {}
    if (!form.nama.trim()) e.nama = 'Nama wajib diisi'
    if (!form.prodi.trim()) e.prodi = 'Program studi wajib diisi'
    if (!form.deskripsi.trim()) e.deskripsi = 'Deskripsi wajib diisi'
    if (Object.keys(e).length) { setFormErrors(e); return }

    const newKeluhan = {
      id: Date.now(),
      nama: form.nama,
      avatar: user.avatar || `https://i.pravatar.cc/150?u=${user.username}`,
      prodi: form.prodi,
      jenis: form.jenis,
      pertanyaan: form.deskripsi.length > 50 ? form.deskripsi.slice(0, 50) + '...' : form.deskripsi,
      deskripsi: form.deskripsi,
      upvotes: 0,
      upvoters: [],
      status: 'Belum Dijawab',
      jawaban: '',
      answeredBy: '',
    }

    const updated = [newKeluhan, ...keluhanList]
    setKeluhanList(updated)
    saveToStorage(updated)
    setForm({ nama: '', prodi: '', jenis: 'Sistem', deskripsi: '' })
    setUploadedFile(null)
    setFormErrors({})
    setSubmitSuccess(true)
    setTimeout(() => { setSubmitSuccess(false); setShowModal(false) }, 1800)
  }

  const filtered = keluhanList
    .filter(k => {
      if (filter === 'Dijawab') return k.status === 'Dijawab'
      if (filter === 'Belum Dijawab') return k.status === 'Belum Dijawab'
      if (filter === 'Paling Populer') return true
      return true
    })
    .sort((a, b) => filter === 'Paling Populer' ? b.upvotes - a.upvotes : 0)

  if (!mounted || !user) return null

  const isAdmin = user.role === 'admin' || user.role === 'dosen'

  return (
    <div className={styles.wrapper}>
      <div className={styles.bgDots} />
      <div className={styles.bgBlob} />

      <div className={styles.container}>
        {/* TOP BAR */}
        <div className={styles.topBar}>
          <button className={styles.backBtn} onClick={() => router.push('/')}>
            ← Home
          </button>
          {isAdmin && (
            <button className={styles.clearAllBtn} onClick={() => setConfirmClearAll(true)}>
              🗑 Clear All
            </button>
          )}
        </div>

        {/* FILTER BAR */}
        <div className={styles.filterBar}>
          {['Semua', 'Paling Populer', 'Dijawab', 'Belum Dijawab'].map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${filter === f ? styles.filterActive : ''}`}
              onClick={() => setFilter(f)}
            >
              {f === 'Semua' ? `Kategori Keluhan ▾` : f}
            </button>
          ))}
        </div>

        {/* LIST */}
        <div className={styles.list}>
          {filtered.map((k, i) => {
            const isExpanded = expandedId === k.id
            const hasVoted = k.upvoters.includes(user.username)

            return (
              <div
                key={k.id}
                className={styles.card}
                style={{ animationDelay: `${i * 0.07}s` }}
              >
                {/* MAIN ROW */}
                <div
                  className={styles.cardMain}
                  onClick={() => setExpandedId(isExpanded ? null : k.id)}
                >
                  <div className={styles.cardLeft}>
                    <img
                      src={k.avatar}
                      alt={k.nama}
                      className={styles.avatar}
                    />
                    <div className={styles.cardInfo}>
                      <span className={styles.cardName}>{k.nama}</span>
                      <span className={styles.cardQuestion}>{k.pertanyaan}</span>
                    </div>
                  </div>

                  <div className={styles.cardRight}>
                    {/* Upvote — hanya mahasiswa */}
                    {!isAdmin && (
                      <button
                        className={`${styles.upvoteBtn} ${hasVoted ? styles.upvoted : ''}`}
                        onClick={e => { e.stopPropagation(); handleUpvote(k.id) }}
                      >
                        ▲ {k.upvotes} Upvotes
                      </button>
                    )}
                    {isAdmin && (
                      <span className={styles.upvoteInfo}>▲ {k.upvotes} Upvotes</span>
                    )}

                    <span className={`${styles.statusBadge} ${k.status === 'Dijawab' ? styles.statusGreen : styles.statusRed}`}>
                      <span className={`${styles.dot} ${k.status === 'Dijawab' ? styles.dotGreen : styles.dotRed}`} />
                      {k.status}
                    </span>

                    {/* Hapus per item — hanya admin/dosen */}
                    {isAdmin && (
                      <button
                        className={styles.deleteBtn}
                        onClick={e => { e.stopPropagation(); handleHapusItem(k.id) }}
                        title="Hapus keluhan"
                      >
                        🗑
                      </button>
                    )}
                  </div>
                </div>

                {/* EXPANDED — jawaban (semua role lihat) */}
                {isExpanded && k.status === 'Dijawab' && (
                  <div className={styles.answerBox}>
                    <div className={styles.answerHeader}>
                      <img src={`https://i.pravatar.cc/150?u=${k.answeredBy}`} className={styles.answerAvatar} />
                      <span className={styles.answerBy}>{k.answeredBy}</span>
                    </div>
                    <p className={styles.answerText}>{k.jawaban}</p>
                  </div>
                )}

                {/* INPUT JAWABAN — hanya admin/dosen & belum dijawab */}
                {isExpanded && isAdmin && k.status === 'Belum Dijawab' && (
                  <div className={styles.replyBox}>
                    <img
                      src={user.avatar || `https://i.pravatar.cc/150?u=${user.username}`}
                      className={styles.answerAvatar}
                    />
                    <div className={styles.replyInputWrap}>
                      <input
                        className={styles.replyInput}
                        placeholder="Ketikkan Jawabanmu..."
                        value={jawabanInput[k.id] || ''}
                        onChange={e => setJawabanInput(prev => ({ ...prev, [k.id]: e.target.value }))}
                        onKeyDown={e => e.key === 'Enter' && handleJawab(k.id)}
                      />
                      <button className={styles.sendBtn} onClick={() => handleJawab(k.id)}>
                        ➤
                      </button>
                    </div>
                  </div>
                )}

                {/* Belum dijawab & mahasiswa — info */}
                {isExpanded && !isAdmin && k.status === 'Belum Dijawab' && (
                  <div className={styles.pendingBox}>
                    <span>⏳ Keluhan ini sedang menunggu jawaban dari dosen/admin</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* TOMBOL KELUHAN — hanya mahasiswa */}
        {!isAdmin && (
          <div className={styles.fabWrap}>
            <button className={styles.fabBtn} onClick={() => setShowModal(true)}>
              + Keluhan
            </button>
          </div>
        )}
      </div>

      {/* CONFIRM CLEAR ALL MODAL */}
      {confirmClearAll && (
        <div className={styles.overlay} onClick={() => setConfirmClearAll(false)}>
          <div className={styles.confirmModal} onClick={e => e.stopPropagation()}>
            <p className={styles.confirmText}>Hapus semua keluhan?</p>
            <p className={styles.confirmSub}>Tindakan ini tidak bisa dibatalkan.</p>
            <div className={styles.confirmBtns}>
              <button className={styles.cancelBtn} onClick={() => setConfirmClearAll(false)}>Batal</button>
              <button className={styles.confirmDeleteBtn} onClick={handleClearAll}>Ya, Hapus Semua</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL FORM KELUHAN */}
      {showModal && (
        <div className={styles.overlay} onClick={() => setShowModal(false)}>
          <div className={styles.modal} onClick={e => e.stopPropagation()}>
            {submitSuccess ? (
              <div className={styles.successState}>
                <div className={styles.successIcon}>✓</div>
                <p>Keluhan Terkirim!</p>
              </div>
            ) : (
              <>
                <div className={styles.modalGrid}>
                  {/* Nama */}
                  <div className={styles.modalField}>
                    <label className={styles.modalLabel}>Nama</label>
                    <input
                      className={`${styles.modalInput} ${formErrors.nama ? styles.inputError : ''}`}
                      value={form.nama}
                      onChange={e => { setForm(f => ({ ...f, nama: e.target.value })); setFormErrors(fe => ({ ...fe, nama: null })) }}
                    />
                    {formErrors.nama && <span className={styles.errMsg}>{formErrors.nama}</span>}
                  </div>

                  {/* Deskripsi */}
                  <div className={`${styles.modalField} ${styles.spanRow}`}>
                    <label className={styles.modalLabel}>Deskripsi</label>
                    <input
                      className={`${styles.modalInput} ${formErrors.deskripsi ? styles.inputError : ''}`}
                      value={form.deskripsi}
                      onChange={e => { setForm(f => ({ ...f, deskripsi: e.target.value })); setFormErrors(fe => ({ ...fe, deskripsi: null })) }}
                    />
                    {formErrors.deskripsi && <span className={styles.errMsg}>{formErrors.deskripsi}</span>}
                  </div>

                  {/* Program Studi */}
                  <div className={styles.modalField}>
                    <label className={styles.modalLabel}>Program Studi</label>
                    <input
                      className={`${styles.modalInput} ${formErrors.prodi ? styles.inputError : ''}`}
                      value={form.prodi}
                      onChange={e => { setForm(f => ({ ...f, prodi: e.target.value })); setFormErrors(fe => ({ ...fe, prodi: null })) }}
                    />
                    {formErrors.prodi && <span className={styles.errMsg}>{formErrors.prodi}</span>}
                  </div>

                  {/* Upload Bukti */}
                  <div className={`${styles.modalField} ${styles.spanRow2}`}>
                    <label className={styles.modalLabel}>Upload Bukti (Opsional)</label>
                    <div
                      className={`${styles.uploadArea} ${dragOver ? styles.dragOver : ''} ${uploadedFile ? styles.uploaded : ''}`}
                      onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                      onDragLeave={() => setDragOver(false)}
                      onDrop={e => {
                        e.preventDefault(); setDragOver(false)
                        const file = e.dataTransfer.files[0]
                        if (file) setUploadedFile(file.name)
                      }}
                      onClick={() => document.getElementById('fileInput').click()}
                    >
                      {uploadedFile
                        ? <span className={styles.uploadedName}>✓ {uploadedFile}</span>
                        : <span className={styles.uploadHint}>Drag & drop atau klik untuk upload</span>
                      }
                      <input
                        id="fileInput" type="file" style={{ display: 'none' }}
                        onChange={e => { if (e.target.files[0]) setUploadedFile(e.target.files[0].name) }}
                      />
                    </div>
                  </div>

                  {/* Jenis Keluhan */}
                  <div className={styles.modalField}>
                    <label className={styles.modalLabel}>Jenis Keluhan</label>
                    <select
                      className={styles.modalSelect}
                      value={form.jenis}
                      onChange={e => setForm(f => ({ ...f, jenis: e.target.value }))}
                    >
                      {JENIS_OPTIONS.map(j => <option key={j} value={j}>{j}</option>)}
                    </select>
                  </div>
                </div>

                <button className={styles.submitBtn} onClick={handleSubmitKeluhan}>
                  SUBMIT
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
