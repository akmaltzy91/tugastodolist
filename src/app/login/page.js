"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./login.module.css";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  function handleSubmit(e) {
    e.preventDefault();
    // Simple client-side "auth": store user in localStorage
    const user = { email };
    try {
      localStorage.setItem("todolistUser", JSON.stringify(user));
    } catch (err) {
      console.error("failed to save user", err);
    }
    // redirect to home after login
    router.push("/");
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <h1 className={styles.title}>Selamat datang</h1>
        <p className={styles.subtitle}>Masuk ke aplikasi TodoList Anda</p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label} htmlFor="email">
            Email
          </label>
          <input
            id="email"
            className={styles.input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />

          <label className={styles.label} htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className={styles.input}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
          />

          <div className={styles.actions}>
            <button type="submit" className={styles.submit}>
              Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
