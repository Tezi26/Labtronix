"use client";

import { useState } from "react";
import styles from "./SignInCard.module.css";

export default function SignInCard() {
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    rePassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.username || !form.email || !form.password || !form.rePassword) {
      setError("Semua field wajib diisi.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      setError("Format email tidak valid.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password minimal 6 karakter.");
      return;
    }

    if (form.password !== form.rePassword) {
      setError("Password dan Re-enter Password tidak cocok.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1500);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>

        {/* IMAGE */}
        <div className={styles.imageSection}>
          <div className={styles.imageOverlay} />
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80"
            alt="Tech"
            className={styles.image}
          />
        </div>

        {/* FORM */}
        <div className={styles.formSection}>
          <div className={styles.dotPattern} />

          <div className={styles.formInner}>

            {/* LOGO */}
            <div className={styles.logoMark}></div>

            <h1 className={styles.title}>SIGN UP</h1>
            <p className={styles.subtitle}>Buat akun baru Anda</p>

            {/* ERROR */}
            {error && (
              <div className={styles.errorBox}>
                {error}
              </div>
            )}

            {/* SUCCESS */}
            {success ? (
              <div className={styles.successBox}>
                <p className={styles.successTitle}>Akun berhasil dibuat!</p>
                <p className={styles.successSub}>
                  Silakan login dengan akun Anda.
                </p>
                <a href="/login" className={styles.goLoginBtn}>
                  Pergi ke Login
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>

                {/* USERNAME */}
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Username</label>
                  <input
                    name="username"
                    className={styles.input}
                    value={form.username}
                    onChange={handleChange}
                    placeholder="Masukkan username"
                  />
                </div>

                {/* EMAIL */}
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>G-mail</label>
                  <input
                    name="email"
                    type="email"
                    className={styles.input}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="contoh@gmail.com"
                  />
                </div>

                {/* PASSWORD */}
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Password</label>

                  <div className={styles.inputWrapper}>
                    <span className={styles.inputIcon}>🔒</span>

                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      className={styles.input}
                      value={form.password}
                      onChange={handleChange}
                    />

                    <button
                      type="button"
                      className={styles.eyeBtn}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                {/* RE PASSWORD */}
                <div className={styles.fieldGroup}>
                  <label className={styles.label}>Re-enter Password</label>

                  <div className={styles.inputWrapper}>
                    <span className={styles.inputIcon}>🔒</span>

                    <input
                      name="rePassword"
                      type={showRePassword ? "text" : "password"}
                      className={`${styles.input} ${
                        form.rePassword &&
                        form.password !== form.rePassword
                          ? styles.inputError
                          : form.rePassword &&
                            form.password === form.rePassword
                          ? styles.inputSuccess
                          : ""
                      }`}
                      value={form.rePassword}
                      onChange={handleChange}
                    />

                    <button
                      type="button"
                      className={styles.eyeBtn}
                      onClick={() => setShowRePassword(!showRePassword)}
                    >
                      {showRePassword ? "Hide" : "Show"}
                    </button>
                  </div>

                  {form.rePassword &&
                    form.password !== form.rePassword && (
                      <span className={styles.matchHint}>
                        Password tidak cocok
                      </span>
                    )}

                  {form.rePassword &&
                    form.password === form.rePassword && (
                      <span className={styles.matchHintOk}>
                        Password cocok ✓
                      </span>
                    )}
                </div>

                {/* BUTTON */}
                <button
                  type="submit"
                  className={styles.submitBtn}
                  disabled={loading}
                >
                  {loading ? <span className={styles.spinner} /> : "SIGN-IN"}
                </button>
              </form>
            )}

            {/* LOGIN TEXT */}
            {!success && (
              <p className={styles.loginText}>
                Sudah punya akun?{" "}
                <a href="/login" className={styles.loginLink}>
                  Log in here!
                </a>
              </p>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}