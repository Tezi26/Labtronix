'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import styles from './lab.module.css'
import modalStyles from './modal.module.css'
import Navbar from '../Navbar/page'
import Link from 'next/link'

const defaultItems = [
  {
    id: 1,
    name: 'MultiMeter',
    alias: 'Multimeter Digital',
    stock: 12,
    tag: 'Pengukuran',
    color: '#e8f5f0',
    img: '/multimeter.jpg',
    desc: 'Instrumen serbaguna untuk mengukur tegangan, arus, dan resistansi dalam rangkaian listrik.',
  },
  {
    id: 2,
    name: 'Supply Power',
    alias: 'Catu Daya DC',
    stock: 8,
    tag: 'Sumber Daya',
    color: '#fff4e0',
    img: '/powersupply.jpg',
    desc: 'Menyediakan tegangan DC yang stabil untuk rangkaian elektronik selama proses pengujian.',
  },
  {
    id: 3,
    name: 'BreadBoard',
    alias: 'Papan Rangkaian',
    stock: 23,
    tag: 'Prototyping',
    color: '#eef5e0',
    img: '/breadboard.jpg',
    desc: 'Papan prototyping tanpa solder untuk membuat dan menguji rangkaian elektronik.',
  },
  {
    id: 4,
    name: 'Oscilloscope',
    alias: 'Osilograf Digital',
    stock: 3,
    tag: 'Analisis Sinyal',
    color: '#e8eeff',
    img: '/Oscilloscope.jpg',
    desc: 'Menampilkan grafik 2D tegangan (sumbu vertikal) terhadap waktu (sumbu horizontal) secara real-time.',
  },
]

// ─── Modal Tambah Alat (Admin) ───────────────────────────────────────────────
function AddItemModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: '',
    alias: '',
    stock: '',
    tag: '',
    desc: '',
    img: '',
  })
  const [preview, setPreview] = useState(null)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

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
    if (!form.name || !form.stock) {
      setError('Nama Alat dan Stok wajib diisi.')
      return
    }
    onAdd({
      ...form,
      id: Date.now(),
      stock: parseInt(form.stock) || 0,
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
          {/* LEFT: FORM */}
          <div className={modalStyles.left}>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Nama Alat</label>
              <input className={modalStyles.input} name="name" value={form.name} onChange={handleChange} placeholder="Contoh: Oscilloscope" />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Alias / Nama Lengkap</label>
              <input className={modalStyles.input} name="alias" value={form.alias} onChange={handleChange} placeholder="Contoh: Osilograf Digital" />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Tag Kategori</label>
              <input className={modalStyles.input} name="tag" value={form.tag} onChange={handleChange} placeholder="Contoh: Analisis Sinyal" />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Penjelasan Singkat Alat</label>
              <textarea className={modalStyles.textarea} name="desc" value={form.desc} onChange={handleChange} placeholder="Deskripsi singkat alat..." />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Stok Alat</label>
              <input className={modalStyles.input} name="stock" type="number" value={form.stock} onChange={handleChange} placeholder="Jumlah stok" />
            </div>
            {error && <p className={modalStyles.error}>{error}</p>}
          </div>

          {/* RIGHT: IMAGE */}
          <div className={modalStyles.right}>
            <label className={modalStyles.label}>Gambar Alat</label>
            <div className={modalStyles.imageBox}>
              {preview
                ? <img src={preview} alt="preview" className={modalStyles.previewImg} />
                : <span className={modalStyles.imagePlaceholder}>📷</span>
              }
            </div>
            <input type="file" accept="image/*" className={modalStyles.fileInput} onChange={handleImageFile} id="imgUpload" />
            <label htmlFor="imgUpload" className={modalStyles.uploadLabel}>Pilih Gambar</label>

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
          Upload Barang
        </button>
      </div>
    </div>
  )
}

// ─── Modal Edit Alat (Admin) ─────────────────────────────────────────────────
function EditItemModal({ item, onClose, onSave }) {
  const [form, setForm] = useState({
    name: item.name || '',
    alias: item.alias || '',
    stock: item.stock || '',
    tag: item.tag || '',
    desc: item.desc || '',
    img: item.img || '',
  })
  const [preview, setPreview] = useState(
    item.img && !item.img.startsWith('http') ? item.img : null
  )
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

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
    if (!form.name || !form.stock) {
      setError('Nama Alat dan Stok wajib diisi.')
      return
    }
    onSave({
      ...item,
      ...form,
      stock: parseInt(form.stock) || 0,
    })
    onClose()
  }

  const currentImg = preview || (form.img && !form.img.startsWith('data:') ? form.img : null)

  return (
    <div className={modalStyles.overlay} onClick={onClose}>
      <div className={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={modalStyles.closeBtn} onClick={onClose}>✕</button>

        {/* Header edit */}
        <div style={{ padding: '0 0 12px 0', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 8 }}>
          <h3 style={{ margin: 0, color: '#fff', fontSize: 18, fontWeight: 600 }}>✏️ Edit Alat — {item.name}</h3>
        </div>

        <div className={modalStyles.body}>
          {/* LEFT: FORM */}
          <div className={modalStyles.left}>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Nama Alat</label>
              <input className={modalStyles.input} name="name" value={form.name} onChange={handleChange} placeholder="Contoh: Oscilloscope" />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Alias / Nama Lengkap</label>
              <input className={modalStyles.input} name="alias" value={form.alias} onChange={handleChange} placeholder="Contoh: Osilograf Digital" />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Tag Kategori</label>
              <input className={modalStyles.input} name="tag" value={form.tag} onChange={handleChange} placeholder="Contoh: Analisis Sinyal" />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Penjelasan Singkat Alat</label>
              <textarea className={modalStyles.textarea} name="desc" value={form.desc} onChange={handleChange} placeholder="Deskripsi singkat alat..." />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Stok Alat</label>
              <input className={modalStyles.input} name="stock" type="number" value={form.stock} onChange={handleChange} placeholder="Jumlah stok" />
            </div>
            {error && <p className={modalStyles.error}>{error}</p>}
          </div>

          {/* RIGHT: IMAGE */}
          <div className={modalStyles.right}>
            <label className={modalStyles.label}>Gambar Alat</label>
            <div className={modalStyles.imageBox}>
              {currentImg
                ? <img src={currentImg} alt="preview" className={modalStyles.previewImg} />
                : <span className={modalStyles.imagePlaceholder}>📷</span>
              }
            </div>
            <input type="file" accept="image/*" className={modalStyles.fileInput} onChange={handleImageFile} id="imgUploadEdit" />
            <label htmlFor="imgUploadEdit" className={modalStyles.uploadLabel}>Ganti Gambar</label>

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

// ─── Custom Delete Confirm Card ──────────────────────────────────────────────
function DeleteConfirm({ item, onConfirm, onCancel }) {
  return (
    <div className={modalStyles.overlay} onClick={onCancel}>
      <div className={modalStyles.confirmCard} onClick={(e) => e.stopPropagation()}>
        <div className={modalStyles.confirmIcon}>🗑️</div>
        <h3 className={modalStyles.confirmTitle}>Hapus Alat?</h3>
        <p className={modalStyles.confirmDesc}>
          Yakin ingin menghapus <strong>{item.name}</strong>? Tindakan ini tidak bisa dibatalkan.
        </p>
        <div className={modalStyles.confirmActions}>
          <button className={modalStyles.backBtn} onClick={onCancel}>Batal</button>
          <button className={modalStyles.deleteBtn} onClick={onConfirm}>Ya, Hapus</button>
        </div>
      </div>
    </div>
  )
}

// ─── Modal Detail (Dosen / Mahasiswa) ───────────────────────────────────────
function DetailModal({ item, role, onClose }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ nama: '', tujuan: '', jam: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!form.nama || !form.tujuan || !form.jam) {
      setError('Semua field wajib diisi.')
      return
    }

    const request = {
      id: Date.now(),
      itemId: item.id,
      itemName: item.name,
      ...form,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }

    const existing = JSON.parse(localStorage.getItem('borrowRequests') || '[]')
    localStorage.setItem('borrowRequests', JSON.stringify([...existing, request]))

    setSubmitted(true)
  }

  return (
    <div className={modalStyles.overlay} onClick={onClose}>
      <div className={modalStyles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={modalStyles.closeBtn} onClick={onClose}>✕</button>

        {!showForm ? (
          <div className={modalStyles.detailBody}>
            <div className={modalStyles.detailImg} style={{ background: item.color }}>
              <img src={item.img} alt={item.name} className={modalStyles.detailImage} />
            </div>
            <div className={modalStyles.detailInfo}>
              <span className={modalStyles.detailTag}>{item.tag}</span>
              <h2 className={modalStyles.detailName}>{item.name}</h2>
              <p className={modalStyles.detailAlias}>{item.alias}</p>
              <p className={modalStyles.detailDesc}>{item.desc}</p>
              <div className={modalStyles.detailStock}>
                <span className={modalStyles.dot} /> {item.stock} unit tersedia
              </div>
              {role === 'mahasiswa' && (
                <button className={modalStyles.submitBtn} onClick={() => setShowForm(true)}>
                  Pinjam Alat Ini
                </button>
              )}
            </div>
          </div>
        ) : submitted ? (
          <div className={modalStyles.successBox}>
            <div className={modalStyles.successIcon}>✓</div>
            <h3 className={modalStyles.successTitle}>Permintaan Terkirim!</h3>
            <p className={modalStyles.successDesc}>
              Peminjaman <strong>{item.name}</strong> atas nama <strong>{form.nama}</strong> sedang diproses.
            </p>
            <button className={modalStyles.submitBtn} onClick={onClose}>Tutup</button>
          </div>
        ) : (
          <div className={modalStyles.formBody}>
            <h3 className={modalStyles.formTitle}>Form Peminjaman — {item.name}</h3>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Nama Peminjam</label>
              <input className={modalStyles.input} value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} placeholder="Nama lengkap" />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Tujuan Peminjaman</label>
              <textarea className={modalStyles.textarea} value={form.tujuan} onChange={(e) => setForm({ ...form, tujuan: e.target.value })} placeholder="Untuk keperluan apa?" />
            </div>
            <div className={modalStyles.field}>
              <label className={modalStyles.label}>Jam Pinjam</label>
              <input className={modalStyles.input} type="time" value={form.jam} onChange={(e) => setForm({ ...form, jam: e.target.value })} />
            </div>
            {error && <p className={modalStyles.error}>{error}</p>}
            <div className={modalStyles.formActions}>
              <button className={modalStyles.backBtn} onClick={() => setShowForm(false)}>← Kembali</button>
              <button className={modalStyles.submitBtn} onClick={handleSubmit}>Kirim Permintaan</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function Page() {
  const router = useRouter()
  const [role, setRole] = useState(null)
  const [items, setItems] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)
  const [editTarget, setEditTarget] = useState(null) // ← STATE BARU

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}')
    setRole(userData.role || 'mahasiswa')

    const saved = localStorage.getItem('labItems')
    if (saved) {
      setItems(JSON.parse(saved))
    } else {
      setItems(defaultItems)
      localStorage.setItem('labItems', JSON.stringify(defaultItems))
    }
  }, [])

  const saveItems = (newItems) => {
    setItems(newItems)
    localStorage.setItem('labItems', JSON.stringify(newItems))
  }

  const handleAdd = (newItem) => {
    saveItems([...items, newItem])
  }

  // ← HANDLER EDIT BARU
  const handleEdit = (e, item) => {
    e.stopPropagation()
    setEditTarget(item)
  }

  const handleSaveEdit = (updatedItem) => {
    saveItems(items.map((i) => (i.id === updatedItem.id ? updatedItem : i)))
    setEditTarget(null)
  }

  const handleDelete = (e, item) => {
    e.stopPropagation()
    setDeleteTarget(item)
  }

  const confirmDelete = () => {
    saveItems(items.filter((i) => i.id !== deleteTarget.id))
    setDeleteTarget(null)
  }

  const handleCardClick = (item) => {
    if (role === 'admin') return
    if (role === 'mahasiswa') {
      sessionStorage.setItem('selectedItem', JSON.stringify(item))
      router.push('/detail')
      return
    }
    setSelectedItem(item)
  }

  if (role === null) return null

  return (
    <div className={styles.wrapper}>
      <Navbar />
      <div className={styles.kotak}>
        <Link href="/" className={styles.btn}>
          ⟵ Home
        </Link>
      </div>
      <div className={styles.bgDots} />
      <div className={styles.bgGlow} />

      <div className={styles.grid}>
        {role === 'admin' && (
          <div
            className={styles.card}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', minHeight: 240 }}
            onClick={() => setShowAddModal(true)}
          >
            <span style={{ fontSize: 48, color: 'rgba(255,255,255,0.6)', lineHeight: 1 }}>+</span>
          </div>
        )}

        {items.map((item, i) => (
          <div
            key={item.id}
            className={styles.card}
            style={{ animationDelay: `${i * 0.08}s`, position: 'relative' }}
            onClick={() => handleCardClick(item)}
          >
            <div className={styles.imageWrap} style={{ background: item.color }}>
              <img src={item.img} alt={item.name} className={styles.image} />
              <span className={styles.tag}>{item.tag}</span>
            </div>
            <div className={styles.body}>
              <h2 className={styles.name}>{item.name}</h2>
              <p className={styles.alias}>{item.alias}</p>
              <div className={styles.footer}>
                <div className={styles.stock}>
                  <span className={styles.dot} />
                  {item.stock} tersedia
                </div>

                {/* ← TOMBOL EDIT + HAPUS UNTUK ADMIN */}
                {role === 'admin' ? (
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button
                      onClick={(e) => handleEdit(e, item)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 17,
                        color: '#60cfff',
                        padding: '4px 8px',
                      }}
                      title="Edit alat"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={(e) => handleDelete(e, item)}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 17,
                        color: '#ff4d4d',
                        padding: '4px 8px',
                      }}
                      title="Hapus alat"
                    >
                      🗑
                    </button>
                  </div>
                ) : (
                  <div className={styles.arrow}>→</div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal tambah alat */}
      {showAddModal && (
        <AddItemModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAdd}
        />
      )}

      {/* Modal edit alat ← BARU */}
      {editTarget && (
        <EditItemModal
          item={editTarget}
          onClose={() => setEditTarget(null)}
          onSave={handleSaveEdit}
        />
      )}

      {/* Modal detail (dosen/mahasiswa) */}
      {selectedItem && (
        <DetailModal
          item={selectedItem}
          role={role}
          onClose={() => setSelectedItem(null)}
        />
      )}

      {/* Konfirmasi hapus */}
      {deleteTarget && (
        <DeleteConfirm
          item={deleteTarget}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  )
}