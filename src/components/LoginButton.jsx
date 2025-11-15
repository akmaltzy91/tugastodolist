"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./loginButton.module.css";

export default function LoginButton() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    try {
      const raw = localStorage.getItem("todolistUser");
      if (raw) setUser(JSON.parse(raw));
    } catch (err) {
      // ignore
    }
  }, []);

  function handleLogout() {
    try {
      localStorage.removeItem("todolistUser");
    } catch (err) {
      console.error("failed to remove user", err);
    }
    setUser(null);
    // navigate to home after logout
    router.push("/");
  }

  return (
    <div className={styles.container}>
      {user ? (
        <button className={styles.topRightButton} onClick={handleLogout}>
          Logout
        </button>
      ) : (
        <Link href="/login" className={styles.topRightButton}>
          Login
        </Link>
      )}
    </div>
  );
}
