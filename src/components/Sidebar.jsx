"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./sidebar.module.css";
import LoginButton from "./LoginButton";

export default function Sidebar() {
  // mulai dengan sidebar tertutup agar kartu To-Do berada di tengah halaman
  // (state `open` mengatur apakah sidebar terbuka atau tertutup)
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // pastikan `body` memiliki class yang sesuai sehingga styling global bisa bereaksi
    if (open) document.body.classList.add("sidebar-open");
    else document.body.classList.remove("sidebar-open");
    return () => {
      document.body.classList.remove("sidebar-open");
    };
  }, [open]);

  function toggle() {
    // toggle membuka / menutup sidebar
    setOpen((v) => !v);
  }

  function close() {
    // tutup sidebar (dipanggil saat klik link atau backdrop)
    setOpen(false);
  }

  const pathname = usePathname() || "/";

  return (
    <>
      {/* tombol hamburger untuk membuka/menutup sidebar (hanya terlihat saat sidebar tertutup) */}
      <button
        className={`${styles.hamburger} ${open ? styles.hidden : ""}`}
        aria-label={open ? "Close sidebar" : "Open sidebar"}
        aria-hidden={open}
        tabIndex={open ? -1 : 0}
        onClick={toggle}
      >
        <span className={styles.bar} />
        <span className={styles.bar} />
        <span className={styles.bar} />
      </button>

      {/* sidebar utama: berisi logo dan navigasi aplikasi */}
      <aside
        className={`${styles.sidebar} ${open ? styles.open : styles.closed}`}
        aria-label="Sidebar navigation"
      >
        <div className={styles.brand}>
          <div className={styles.logo}>📒</div>
          <div className={styles.title}>ToDoList</div>
        </div>

        {/* navigasi utama */}
        <nav className={styles.nav}>
          {/* Home link hanya muncul jika tidak berada di halaman home */}
          {pathname !== "/home" && (
            <Link href="/home" className={styles.link} onClick={close}>
              Home
            </Link>
          )}
          <Link
            href="/dashboard"
            className={`${styles.link} ${
              pathname === "/dashboard" ? styles.active : ""
            }`}
            onClick={close}
          >
            Dashboard
          </Link>
          <Link
            href="/projects"
            className={`${styles.link} ${
              pathname === "/projects" ? styles.active : ""
            }`}
            onClick={close}
          >
            Projects
          </Link>
          <Link
            href="/meeting"
            className={`${styles.link} ${
              pathname === "/meeting" ? styles.active : ""
            }`}
            onClick={close}
          >
            Meeting
          </Link>
          <Link
            href="/users"
            className={`${styles.link} ${
              pathname === "/users" ? styles.active : ""
            }`}
            onClick={close}
          >
            Users
          </Link>
        </nav>
        {/* Login button at bottom of sidebar */}
        <LoginButton />
      </aside>

      {/* backdrop for mobile when sidebar open */}
      <div
        className={`${styles.backdrop} ${open ? styles.show : ""}`}
        onClick={close}
      />
    </>
  );
}
