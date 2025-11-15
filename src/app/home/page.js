"use client";

import React from "react";
import TodoApp from "@/components/TodoApp";
import styles from "./home.module.css";

export default function HomePage() {
  return (
    <main className={styles.page}>
      {/* Halaman utama (Home) menjadi pusat To-Do: hanya menampilkan TodoApp */}
      <div className={styles.card}>
        <TodoApp />
      </div>
    </main>
  );
}
