"use client";

import { useState, useRef, useEffect } from "react";
import styles from "./EditProfile.module.css";
import Navbar from '../Navbar/page'
import Link from "next/link";

const DEFAULT_PROFILE = {
  firstName: "Adi",
  lastName: "Pratama",
  phone: "+62 851-2345-6789",
  email: "adipratama.lab@gmail.com",
  bio: "",
};

export default function EditProfile() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [editPersonal, setEditPersonal] = useState(false);
  const [editBio, setEditBio] = useState(false);
  const [tempProfile, setTempProfile] = useState(DEFAULT_PROFILE);
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [photoError, setPhotoError] = useState("");
  const [saveToast, setSaveToast] = useState("");
  const [logoutToast, setLogoutToast] = useState("");

  // 🔥 USER STATE
  const [user, setUser] = useState(null);

  // ✅ NOTIF CARD STATE untuk error avatar
  const [notifCard, setNotifCard] = useState(null); // { msg, type: 'error'|'success' }

  const fileInputRef = useRef(null);

  // 🔥 AMBIL USER DARI LOGIN
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setUser(storedUser);
      setProfile((prev) => ({
        ...prev,
        firstName: storedUser.username || prev.firstName,
        email: storedUser.username
          ? `${storedUser.username}@mail.com`
          : prev.email,
      }));
    }
  }, []);

  // 🔥 SYNC NAVBAR + PROFILE
  useEffect(() => {
    localStorage.setItem("profileFirstName", profile.firstName);
    localStorage.setItem("profileLastName", profile.lastName);
    if (photoPreview) {
      try {
        localStorage.setItem("avatar", photoPreview);
        window.dispatchEvent(new Event("userChanged"));
      } catch (e) {
        // silent — sudah dihandle di handlePhotoChange
      }
    }
  }, [profile, photoPreview]);

  // ✅ SHOW NOTIF CARD
  const showNotif = (msg, type = 'success') => {
    setNotifCard({ msg, type });
    setTimeout(() => setNotifCard(null), 3000);
  };

  // ── PHOTO ──
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    setPhotoError("");
    if (!file) return;

    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      showNotif("Format tidak didukung. Gunakan JPG, PNG, atau WEBP.", "error");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showNotif("Ukuran file terlalu besar! Maksimal 5MB.", "error");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      const base64 = ev.target.result;

      // Cek estimasi ukuran base64 sebelum simpan
      const sizeKB = Math.round(base64.length / 1024);
      if (sizeKB > 500) {
        showNotif("Gambar terlalu besar untuk disimpan. Coba kompres dulu atau pilih gambar lebih kecil.", "error");
        if (fileInputRef.current) fileInputRef.current.value = "";
        return;
      }

      try {
        localStorage.setItem("avatar", base64);
        setPhotoPreview(base64);
        setPhoto(file);
        window.dispatchEvent(new Event("userChanged"));
        showNotif("Foto profil berhasil diubah! ✓", "success");
      } catch (err) {
        if (fileInputRef.current) fileInputRef.current.value = "";
        showNotif("Gagal menyimpan foto. Storage penuh, coba gambar yang lebih kecil.", "error");
      }
    };

    reader.onerror = () => {
      showNotif("Gagal membaca file. Coba lagi.", "error");
    };

    reader.readAsDataURL(file);
  };

  const handlePhotoDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handlePhotoChange({ target: { files: [file] } });
  };

  // ── PERSONAL ──
  const startEditPersonal = () => {
    setTempProfile({ ...profile });
    setEditPersonal(true);
  };

  const savePersonal = () => {
    if (!tempProfile.firstName.trim() || !tempProfile.email.trim()) {
      showToast("Nama depan & email wajib diisi!", true);
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(tempProfile.email)) {
      showToast("Format email tidak valid!", true);
      return;
    }
    setProfile({ ...tempProfile });
    setEditPersonal(false);
    showToast("Personal info berhasil disimpan!");
  };

  const cancelPersonal = () => {
    setTempProfile({ ...profile });
    setEditPersonal(false);
  };

  // ── BIO ──
  const startEditBio = () => {
    setTempProfile({ ...profile });
    setEditBio(true);
  };

  const saveBio = () => {
    setProfile({ ...profile, bio: tempProfile.bio });
    setEditBio(false);
    showToast("Bio berhasil disimpan!");
  };

  const cancelBio = () => {
    setTempProfile({ ...profile });
    setEditBio(false);
  };

  // ── TOAST ──
  const showToast = (msg, isError = false) => {
    setSaveToast({ msg, isError });
    setTimeout(() => setSaveToast(""), 2500);
  };

  // 🔥 LOGOUT
  const handleLogout = () => {
    setLogoutToast("Berhasil logout 👋");
    localStorage.removeItem("isLogin");
    localStorage.removeItem("username");
    localStorage.removeItem("avatar");
    localStorage.removeItem("profileFirstName");
    localStorage.removeItem("profileLastName");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("userChanged"));
    setTimeout(() => {
      window.location.href = "/";
    }, 1200);
  };

  return (
    <div className={styles.page}>
      <Navbar />

      {/* ✅ NOTIF CARD — error/success avatar */}
      {notifCard && (
        <div className={`${styles.notifCard} ${notifCard.type === 'error' ? styles.notifError : styles.notifSuccess}`}>
          <div className={styles.notifIcon}>
            {notifCard.type === 'error' ? '✕' : '✓'}
          </div>
          <div className={styles.notifContent}>
            <p className={styles.notifTitle}>
              {notifCard.type === 'error' ? 'Upload Gagal' : 'Berhasil'}
            </p>
            <p className={styles.notifMsg}>{notifCard.msg}</p>
          </div>
          <button className={styles.notifClose} onClick={() => setNotifCard(null)}>×</button>
        </div>
      )}

      {/* ✅ HOME BUTTON — pindah ke dalam container biar tidak tabrakan di mobile */}
      <div className={styles.homeWrap}>
        <Link href="/" className={styles.btnin}>
          ⟵ Home
        </Link>
      </div>

      {/* LOGOUT TOAST */}
      {logoutToast && (
        <div className={styles.toast}>
          <div className={styles.toastCard}>
            Berhasil logout 👋
          </div>
        </div>
      )}

      {saveToast && (
        <div className={`${styles.toast} ${saveToast.isError ? styles.toastError : ""}`}>
          {saveToast.msg}
        </div>
      )}

      <div className={styles.container}>
        <h1 className={styles.pageTitle}>
          Edit Profile {user && `(${user.role})`}
        </h1>

        <div className={styles.layout}>
          {/* ── LEFT PANEL ── */}
          <div className={styles.leftPanel}>
            <div className={styles.avatarSection}>
              <div
                className={styles.avatarWrap}
                onDrop={handlePhotoDrop}
                onDragOver={(e) => e.preventDefault()}
                onClick={() => fileInputRef.current.click()}
                title="Klik atau drag foto untuk mengganti"
              >
                {photoPreview ? (
                  <img src={photoPreview} alt="Profile" className={styles.avatarImg} />
                ) : (
                  <div className={styles.avatarPlaceholder}>
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                      <circle cx="12" cy="7" r="4"/>
                    </svg>
                  </div>
                )}
                <div className={styles.avatarOverlay}>
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                    <circle cx="12" cy="13" r="4"/>
                  </svg>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className={styles.fileInput}
                onChange={handlePhotoChange}
              />

              <button
                className={styles.uploadBtn}
                onClick={() => fileInputRef.current.click()}
              >
                Upload a photo
              </button>

              <p className={styles.photoHint}>
                Atleast 800 x 800 px recommended.<br />JPG or PNG is allowed
              </p>

              {photoPreview && (
                <button
                  className={styles.removePhotoBtn}
                  onClick={() => { setPhoto(null); setPhotoPreview(null); showToast("Foto dihapus."); }}
                >
                  Hapus Foto
                </button>
              )}
            </div>

            <div className={styles.navSection}>
              <button className={styles.navBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                </svg>
                History
              </button>
              <button className={styles.navBtn}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                </svg>
                Account Settings
              </button>
            </div>

            <button className={styles.logoutBtn} onClick={handleLogout}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Log-out
            </button>
          </div>

          {/* ── RIGHT PANEL ── */}
          <div className={styles.rightPanel}>
            {/* Personal Info Card */}
            <div className={styles.infoCard}>
              <div className={styles.cardHeader}>
                <span className={styles.cardTitle}>Personal Info</span>
                {!editPersonal ? (
                  <button className={styles.editIconBtn} onClick={startEditPersonal} title="Edit">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                ) : (
                  <div className={styles.actionBtns}>
                    <button className={styles.cancelBtn} onClick={cancelPersonal}>Batal</button>
                    <button className={styles.saveBtn} onClick={savePersonal}>Simpan</button>
                  </div>
                )}
              </div>

              {!editPersonal ? (
                <div className={styles.infoGrid}>
                  <div className={styles.infoCol}>
                    <span className={styles.infoLabel}>Front Name</span>
                    <span className={styles.infoValue}>{profile.firstName || "—"}</span>
                  </div>
                  <div className={styles.infoCol}>
                    <span className={styles.infoLabel}>Back Name</span>
                    <span className={styles.infoValue}>{profile.lastName || "—"}</span>
                  </div>
                  <div className={styles.infoCol}>
                    <span className={styles.infoLabel}>Phone (Opsional)</span>
                    <span className={styles.infoValue}>{profile.phone || "—"}</span>
                  </div>
                  <div className={styles.infoColFull}>
                    <span className={styles.infoLabel}>Email</span>
                    <span className={styles.infoValue}>{profile.email || "—"}</span>
                  </div>
                </div>
              ) : (
                <div className={styles.editGrid}>
                  <div className={styles.editField}>
                    <label className={styles.editLabel}>Front Name <span className={styles.req}>*</span></label>
                    <input
                      className={styles.editInput}
                      value={tempProfile.firstName}
                      onChange={(e) => setTempProfile({ ...tempProfile, firstName: e.target.value })}
                      placeholder="Nama depan"
                    />
                  </div>
                  <div className={styles.editField}>
                    <label className={styles.editLabel}>Back Name</label>
                    <input
                      className={styles.editInput}
                      value={tempProfile.lastName}
                      onChange={(e) => setTempProfile({ ...tempProfile, lastName: e.target.value })}
                      placeholder="Nama belakang"
                    />
                  </div>
                  <div className={styles.editField}>
                    <label className={styles.editLabel}>Phone (Opsional)</label>
                    <input
                      className={styles.editInput}
                      value={tempProfile.phone}
                      onChange={(e) => setTempProfile({ ...tempProfile, phone: e.target.value })}
                      placeholder="+62 ..."
                    />
                  </div>
                  <div className={styles.editFieldFull}>
                    <label className={styles.editLabel}>Email <span className={styles.req}>*</span></label>
                    <input
                      className={styles.editInput}
                      type="email"
                      value={tempProfile.email}
                      onChange={(e) => setTempProfile({ ...tempProfile, email: e.target.value })}
                      placeholder="contoh@gmail.com"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Bio Card */}
            <div className={styles.infoCard}>
              <div className={styles.cardHeader}>
                <span className={styles.cardTitle}>Bio</span>
                {!editBio ? (
                  <button className={styles.editIconBtn} onClick={startEditBio} title="Edit Bio">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                    </svg>
                  </button>
                ) : (
                  <div className={styles.actionBtns}>
                    <button className={styles.cancelBtn} onClick={cancelBio}>Batal</button>
                    <button className={styles.saveBtn} onClick={saveBio}>Simpan</button>
                  </div>
                )}
              </div>

              {!editBio ? (
                <div className={styles.bioContent}>
                  {profile.bio ? (
                    <p className={styles.bioText}>{profile.bio}</p>
                  ) : (
                    <p className={styles.bioEmpty}>Belum ada bio. Klik edit untuk menambahkan.</p>
                  )}
                </div>
              ) : (
                <div className={styles.bioEditWrap}>
                  <textarea
                    className={styles.bioTextarea}
                    value={tempProfile.bio}
                    onChange={(e) => setTempProfile({ ...tempProfile, bio: e.target.value })}
                    placeholder="Ceritakan sedikit tentang dirimu..."
                    maxLength={300}
                    rows={5}
                  />
                  <span className={styles.bioCount}>{tempProfile.bio.length}/300</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
