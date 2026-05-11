'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './detail-ItemDetail.module.css'

export default function Page() {
  const router = useRouter()
  const [item, setItem] = useState(null)

  useEffect(() => {
    const data = sessionStorage.getItem('selectedItem')
    if (!data) { router.push('/'); return }
    setItem(JSON.parse(data))
  }, [])

  if (!item) return null

  return (
    <div className={styles.wrapper}>
      <div className={styles.bgDots} />

      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => router.push('/Labtools')}>
          ← Kembali
        </button>

        <div className={styles.content}>
          {/* LEFT */}
          <div className={styles.left}>
            <div className={styles.tagRow}>
              <span className={styles.tag}>{item.tag}</span>
              <span className={styles.stockPill}>
                <span className={styles.dot} />
                {item.stock} unit tersedia
              </span>
            </div>

            <h1 className={styles.name}>{item.name}</h1>
            <p className={styles.alias}>/ {item.alias}</p>
            <p className={styles.desc}>{item.desc}</p>

            <div className={styles.metaRow}>
              <div className={styles.metaCard}>
                <span className={styles.metaLabel}>Stok</span>
                <span className={styles.metaValue}>{item.stock}</span>
              </div>
              <div className={styles.metaCard}>
                <span className={styles.metaLabel}>Durasi Maks.</span>
                <span className={styles.metaValue}>3 Hari</span>
              </div>
              <div className={styles.metaCard}>
                <span className={styles.metaLabel}>Status</span>
                <span className={styles.metaValue} style={{ color: '#22b594' }}>Aktif</span>
              </div>
            </div>

            <button className={styles.bookBtn} onClick={() => router.push('/booking')}>
              Pesan Sekarang →
            </button>
          </div>

          {/* RIGHT */}
          <div className={styles.right}>
            <div className={styles.imageFrame} style={{ background: item.color }}>
              <img src={item.img} alt={item.name} className={styles.image} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
