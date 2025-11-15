"use client";

import React from "react";
import styles from "./dashboard.module.css";
import TodoApp from "@/components/TodoApp";

export default function DashboardPage() {
  return (
    <main className={styles.container}>
      {/* Hero/banner di bagian atas dashboard: ringkasan cepat */}
      <div className={styles.hero}>
        <div className="left">
          <div className={styles.bigTitle}>Welcome back</div>
          <div className={styles.muted}>Quick snapshot of your activity</div>
        </div>
        <div style={{ width: 320 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <div className={styles.muted}>Weekly completion</div>
            <div style={{ fontWeight: 700 }}>80%</div>
          </div>
          <div className={styles.progress}>
            <i style={{ width: "80%" }} />
          </div>
        </div>
      </div>

      {/* Grid utama: KPI cards, chart, dan area lainnya */}
      <section className={styles.grid}>
        <div className={`${styles.card} ${styles.small}`}>
          <div className={styles.kpi}>
            <div className="value">24</div>
            <div className="label">Tasks due today</div>
          </div>
        </div>

        <div className={`${styles.card} ${styles.small}`}>
          <div className={styles.kpi}>
            <div className="value">8</div>
            <div className="label">Projects active</div>
          </div>
        </div>

        <div className={`${styles.card} ${styles.medium}`}>
          <div className={styles.kpi}>
            <div className="value">12</div>
            <div className="label">Team members</div>
          </div>
        </div>

        <div className={`${styles.card} ${styles.large}`}>
          {/* Area chart: bisa diganti dengan chart nyata (Chart.js, Recharts, dsb.) */}
          <div className={styles.chartPlaceholder}>
            Activity chart placeholder
          </div>
        </div>

        {/* Tasks card removed from Dashboard - use Home for the TodoApp */}
      </section>
    </main>
  );
}
