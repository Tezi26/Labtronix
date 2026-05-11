'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import styles from './artikel.module.css'
import modalStyles from './artikelModal.module.css'
import Navbar from '../Navbar/page'
import Link from 'next/link'

const defaultArticles = [
  {
    id: 1,
    name: 'MultiMeter',
    author: 'Dr. Rina Kurniawati, S.Si., M.Si.',
    img: '/multimeter.jpg',
    desc: 'Multimeter merupakan alat ukur elektronika yang sangat penting dan umum digunakan dalam bidang kelistrikan dan elektronika. Alat ini berfungsi untuk mengukur berbagai besaran listrik, seperti tegangan listrik (volt), arus listrik (ampere), dan hambatan (ohm). Selain itu, multimeter juga dapat digunakan untuk menguji kontinuitas rangkaian serta mengecek kondisi komponen elektronik seperti resistor, dioda, dan baterai.\n\nMultimeter terbagi menjadi dua jenis, yaitu multimeter analog dan multimeter digital. Multimeter digital lebih banyak digunakan karena memiliki tingkat akurasi yang lebih tinggi serta tampilan hasil pengukuran yang mudah dibaca. Dalam kegiatan praktikum dan perbaikan rangkaian, multimeter sangat membantu dalam menganalisis kerusakan dan memastikan rangkaian bekerja dengan baik.',
    color: '#e8f5f0',
  },
  {
    id: 2,
    name: 'Supply Power',
    author: 'Dr. Ir. Budi Santoso, M.Eng.',
    img: '/powersupply.jpg',
    desc: 'Supply power atau catu daya merupakan perangkat yang berfungsi menyediakan tegangan DC yang stabil untuk rangkaian elektronik. Perangkat ini sangat penting dalam proses pengujian dan pengembangan rangkaian karena dapat mengatur besar tegangan dan arus yang dibutuhkan.\n\nDalam laboratorium elektronika, supply power digunakan untuk mensimulasikan kondisi kerja nyata suatu rangkaian. Dengan kemampuan mengatur output secara presisi, alat ini menjadi komponen utama dalam setiap eksperimen kelistrikan.',
    color: '#fff4e0',
  },
  {
    id: 3,
    name: 'BreadBoard',
    author: 'Dr. Ir. Budi Santoso, M.Eng.',
    img: '/breadboard.jpg',
    desc: 'Breadboard adalah papan prototyping yang memungkinkan pembuatan rangkaian elektronik tanpa proses penyolderan. Komponen-komponen elektronik dapat dengan mudah dipasang dan dilepas, sehingga sangat ideal untuk eksperimen dan pengujian desain rangkaian.\n\nDengan menggunakan breadboard, mahasiswa dapat dengan cepat membangun dan memodifikasi rangkaian selama proses belajar. Ini mempercepat proses iterasi desain dan membantu pemahaman konsep elektronika secara praktis.',
    color: '#eef5e0',
  },
  {
    id: 4,
    name: 'Oscilloscope',
    author: 'Dr. Ir. Budi Santoso, M.Eng.',
    img: '/Oscilloscope.jpg',
    desc: 'Oscilloscope adalah instrumen elektronik yang menampilkan grafik sinyal listrik dalam domain waktu. Layar oscilloscope menunjukkan tegangan (sumbu vertikal) terhadap waktu (sumbu horizontal), memungkinkan pengguna menganalisis bentuk gelombang secara real-time.\n\nAlat ini sangat berguna dalam mendiagnosis masalah pada rangkaian elektronik, mengukur frekuensi sinyal, dan memverifikasi performa sistem. Dalam laboratorium, oscilloscope digital menjadi alat wajib untuk analisis sinyal yang kompleks.',
    color: '#e8eeff',
  },
]

// ─── Modal Tambah Artikel (Dosen) ────────────────────────────────────────────
function AddArticleModal({ onClose, onAdd, authorName }) {
  const [form, setForm] = useState({ name: '', desc: '', img: '' })
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleImageFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setPreview(ev.target.result)
      setForm((f) => ({ ...f, img: ev.target.result }))
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = () => {
    if (!form.name || !form.desc) {
      setError('Nama Alat dan Penjelasan wajib diisi.')
      return
    }
    onAdd({
      ...form,
      id: Date.now(),
      author: authorName,
      color: '#e8f5f0',
      img: form.img || 'https://via.placeholder.com/220x150?text=No+Image',
    })
    onClose()
  }

  return (
    <div className={modalStyles.overlay} onClick={onClose}>
      <div className={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={modalStyles.closeBtn} onClick={onClose}>✕</button>

        <div className={modalStyles.body}>
          {/* LEFT */}
          <div className={modalStyles.left}>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Nama Alat</label>
              <input className={modalStyles.input} name="name" value={form.name} onChange={handleChange} placeholder="Contoh: MultiMeter" />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Penjelasan Alat</label>
              <textarea className={modalStyles.textarea} name="desc" value={form.desc} onChange={handleChange} placeholder="Tulis penjelasan lengkap alat..." />
            </div>
            {error && <p className={modalStyles.error}>{error}</p>}
          </div>

          {/* RIGHT */}
          <div className={modalStyles.right}>
            <label className={modalStyles.label}>Gambar Alat</label>
            <div className={modalStyles.imageBox}>
              {preview
                ? <img src={preview} alt="preview" className={modalStyles.previewImg} />
                : <span className={modalStyles.imagePlaceholder}>📷</span>
              }
            </div>
            <input type="file" accept="image/*" className={modalStyles.fileInput} onChange={handleImageFile} id="artikelImgUpload" />
            <label htmlFor="artikelImgUpload" className={modalStyles.uploadLabel}>Pilih Gambar</label>
            <div className={modalStyles.orDivider}>atau URL gambar</div>
            <input
              className={modalStyles.input}
              name="img"
              value={form.img.startsWith('data:') ? '' : form.img}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>
        </div>

        <button className={modalStyles.submitBtn} onClick={handleSubmit}>
          Upload Article
        </button>
      </div>
    </div>
  )
}

// ─── Modal Edit Artikel (Dosen) ──────────────────────────────────────────────
function EditArticleModal({ article, onClose, onSave }) {
  const [form, setForm] = useState({
    name: article.name || '',
    desc: article.desc || '',
    img: article.img || '',
  })
  const [preview, setPreview] = useState(
    article.img && article.img.startsWith('data:') ? article.img : null
  )
  const [error, setError] = useState('')

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleImageFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      setPreview(ev.target.result)
      setForm((f) => ({ ...f, img: ev.target.result }))
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = () => {
    if (!form.name || !form.desc) {
      setError('Nama Alat dan Penjelasan wajib diisi.')
      return
    }
    onSave({ ...article, ...form })
    onClose()
  }

  const currentImg = preview || (!form.img.startsWith('data:') && form.img ? form.img : null)

  return (
    <div className={modalStyles.overlay} onClick={onClose}>
      <div className={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={modalStyles.closeBtn} onClick={onClose}>✕</button>

        {/* Header */}
        <div style={{ padding: '0 0 12px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 8 }}>
          <h3 style={{ margin: 0, color: '#fff', fontSize: 18, fontWeight: 600 }}>
            ✏️ Edit Artikel — {article.name}
          </h3>
        </div>

        <div className={modalStyles.body}>
          {/* LEFT */}
          <div className={modalStyles.left}>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Nama Alat</label>
              <input className={modalStyles.input} name="name" value={form.name} onChange={handleChange} placeholder="Contoh: MultiMeter" />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Penjelasan Alat</label>
              <textarea className={modalStyles.textarea} name="desc" value={form.desc} onChange={handleChange} placeholder="Tulis penjelasan lengkap alat..." />
            </div>
            {error && <p className={modalStyles.error}>{error}</p>}
          </div>

          {/* RIGHT */}
          <div className={modalStyles.right}>
            <label className={modalStyles.label}>Gambar Alat</label>
            <div className={modalStyles.imageBox}>
              {currentImg
                ? <img src={currentImg} alt="preview" className={modalStyles.previewImg} />
                : <span className={modalStyles.imagePlaceholder}>📷</span>
              }
            </div>
            <input type="file" accept="image/*" className={modalStyles.fileInput} onChange={handleImageFile} id="editArtikelImgUpload" />
            <label htmlFor="editArtikelImgUpload" className={modalStyles.uploadLabel}>Ganti Gambar</label>
            <div className={modalStyles.orDivider}>atau URL gambar</div>
            <input
              className={modalStyles.input}
              name="img"
              value={form.img.startsWith('data:') ? '' : form.img}
              onChange={handleChange}
              placeholder="https://..."
            />
          </div>
        </div>

        <button className={modalStyles.submitBtn} onClick={handleSubmit}>
          Simpan Perubahan
        </button>
      </div>
    </div>
  )
}

// ─── Modal Detail Artikel ─────────────────────────────────────────────────────
function DetailArticleModal({ article, onClose }) {
  return (
    <div className={modalStyles.overlay} onClick={onClose}>
      <div className={modalStyles.detailModal} onClick={(e) => e.stopPropagation()}>
        <button className={modalStyles.closeBtn} onClick={onClose}>✕</button>
        <div className={modalStyles.detailContent}>
          <div className={modalStyles.detailLeft} style={{ background: article.color }}>
            <img src={article.img} alt={article.name} className={modalStyles.detailImage} />
          </div>
          <div className={modalStyles.detailRight}>
            <h2 className={modalStyles.detailName}>{article.name}</h2>
            <p className={modalStyles.detailAuthor}>Written by : {article.author}</p>
            <div className={modalStyles.detailDesc}>
              {article.desc.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── Delete Confirm Card ──────────────────────────────────────────────────────
function DeleteConfirm({ article, onConfirm, onCancel }) {
  return (
    <div className={modalStyles.overlay} onClick={onCancel}>
      <div className={modalStyles.confirmCard} onClick={(e) => e.stopPropagation()}>
        <div className={modalStyles.confirmIcon}>🗑️</div>
        <h3 className={modalStyles.confirmTitle}>Hapus Artikel?</h3>
        <p className={modalStyles.confirmDesc}>
          Yakin ingin menghapus artikel <strong>{article.name}</strong>? Tindakan ini tidak bisa dibatalkan.
        </p>
        <div className={modalStyles.confirmActions}>
          <button className={modalStyles.backBtn} onClick={onCancel}>Batal</button>
          <button className={modalStyles.deleteBtn} onClick={onConfirm}>Ya, Hapus</button>
        </div>
      </div>
    </div>
  )
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function Page() {
  const router = useRouter()
  const [role, setRole] = useState(null)
  const [authorName, setAuthorName] = useState('Dosen')
  const [articles, setArticles] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedArticle, setSelectedArticle] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [editTarget, setEditTarget] = useState(null) // ← STATE BARU

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}')
    setRole(userData.role || 'mahasiswa')
    setAuthorName(userData.username || 'Dosen')

    const saved = localStorage.getItem('artikelItems')
    if (saved) {
      setArticles(JSON.parse(saved))
    } else {
      setArticles(defaultArticles)
      localStorage.setItem('artikelItems', JSON.stringify(defaultArticles))
    }
  }, [])

  const saveArticles = (newArticles) => {
    setArticles(newArticles)
    localStorage.setItem('artikelItems', JSON.stringify(newArticles))
  }

  const handleAdd = (newArticle) => saveArticles([...articles, newArticle])

  // ← HANDLER EDIT BARU
  const handleEdit = (e, article) => {
    e.stopPropagation()
    setEditTarget(article)
  }

  const handleSaveEdit = (updatedArticle) => {
    saveArticles(articles.map((a) => (a.id === updatedArticle.id ? updatedArticle : a)))
    setEditTarget(null)
  }

  const handleDelete = (e, article) => {
    e.stopPropagation()
    setDeleteTarget(article)
  }

  const confirmDelete = () => {
    saveArticles(articles.filter((a) => a.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  const handleCardClick = (article) => {
    if (role === 'dosen') return
    setSelectedArticle(article)
  }

  if (role === null) return null

  return (
    <div className={styles.wrapper}>
      <Navbar />
      <div className={styles.kotak}>
        <Link href="/" className={styles.btn}>⟵ Home</Link>
      </div>
      <div className={styles.bgDots} />
      <div className={styles.bgGlow} />

      <div className={styles.grid}>
        {/* Tombol tambah — hanya dosen */}
        {role === 'dosen' && (
          <div
            className={styles.card}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', minHeight: 240 }}
            onClick={() => setShowAddModal(true)}
          >
            <span style={{ fontSize: 48, color: 'rgba(255,255,255,0.6)', lineHeight: 1 }}>+</span>
          </div>
        )}

        {articles.map((article, i) => (
          <div
            key={article.id}
            className={styles.card}
            style={{ animationDelay: `${i * 0.08}s`, position: 'relative' }}
            onClick={() => handleCardClick(article)}
          >
            <div className={styles.imageWrap} style={{ background: article.color }}>
              <img src={article.img} alt={article.name} className={styles.image} />
            </div>
            <div className={styles.body}>
              <h2 className={styles.name}>{article.name}</h2>
              <p className={styles.alias}>Written by :<br />{article.author}</p>

              {/* ← TOMBOL EDIT + HAPUS UNTUK DOSEN */}
              {role === 'dosen' && (
                <div className={styles.footer}>
                  <div />
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button
                      onClick={(e) => handleEdit(e, article)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 17,
                        color: '#60cfff',
                        padding: '4px 8px',
                      }}
                      title="Edit artikel"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, article)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 17,
                        color: '#ff4d4d',
                        padding: '4px 8px',
                      }}
                      title="Hapus artikel"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal tambah artikel */}
      {showAddModal && (
        <AddArticleModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAdd}
          authorName={authorName}
        />
      )}

      {/* Modal edit artikel ← BARU */}
      {editTarget && (
        <EditArticleModal
          article={editTarget}
          onClose={() => setEditTarget(null)}
          onSave={handleSaveEdit}
        />
      )}

      {/* Modal detail artikel (mahasiswa & admin) */}
      {selectedArticle && (
        <DetailArticleModal
          article={selectedArticle}
          onClose={() => setSelectedArticle(null)}
        />
      )}

      {/* Konfirmasi hapus (dosen) */}
      {deleteTarget && (
        <DeleteConfirm
          article={deleteTarget}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  )
}