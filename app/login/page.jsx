"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./LoginCard.module.css";

export default function LoginCard() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    const savedRole = localStorage.getItem("role");

    if (!savedRole) {
      router.push("/role");
    } else {
      setRole(savedRole);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Username dan Password wajib diisi.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);

      const isValid =
        (role === "admin" && username === "admin" && password === "123456") ||
        (role === "mahasiswa" && username && password) ||
        (role === "dosen" && username && password);

      if (!isValid) {
        setError("Username atau Password salah.");
        return;
      }

      // 🔥 USER OBJECT (SOURCE UTAMA SEMUA PAGE)
      const userData = {
        username: username,
        role: role,
        avatar: `https://i.pravatar.cc/150?u=${username}`
      };

      localStorage.setItem("user", JSON.stringify(userData));

      // 🔥 OPTIONAL (biar navbar kamu tetap support lama juga)
      localStorage.setItem("isLogin", "true");
      localStorage.setItem("avatar", userData.avatar);

      router.push("/?login=success");

    }, 1200);
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>

        {/* IMAGE SECTION */}
        <div className={styles.imageSection}>
          <div className={styles.imageOverlay} />
          <img
            src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80"
            alt="Tech Repair"
            className={styles.image}
          />
        </div>

        {/* FORM SECTION */}
        <div className={styles.formSection}>
          <div className={styles.dotPattern} />

          <div className={styles.formInner}>

            <h1 className={styles.title}>LOG-IN</h1>

            <p className={styles.subtitle}>
              Selamat datang kembali • Role: {role}
            </p>

            {error && (
              <div className={styles.errorBox}>
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className={styles.form}>

              {/* USERNAME */}
              <div className={styles.fieldGroup}>
                <label className={styles.label}>Username</label>
                <input
                  className={styles.input}
                  type="text"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              {/* PASSWORD */}
              <div className={styles.fieldGroup}>
                <label className={styles.label}>Password</label>
                <input
                  className={styles.input}
                  type={showPassword ? "text" : "password"}
                  placeholder="Masukkan password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <button
                  type="button"
                  className={styles.eyeBtn}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  👁
                </button>
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className={styles.loginBtn}
                disabled={loading}
              >
                {loading ? <span className={styles.spinner} /> : "LOG-IN"}
              </button>

            </form>

           {/* REGISTER — sembunyikan kalau admin */}
{role !== "admin" && (
  <p className={styles.registerText}>
    Belum punya akun?{" "}
    <a
      className={styles.registerLink}
      onClick={() => router.push("/register")}
    >
      Join us!
    </a>
  </p>
)}

          </div>
        </div>

      </div>
    </div>
  );
}