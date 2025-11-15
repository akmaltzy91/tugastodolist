"use client";

import React, { useState } from "react";
import styles from "./projects.module.css";

const defaultProjects = [
  {
    id: 1,
    title: "Website Redesign",
    description:
      "Redesign dan implementasi website perusahaan dengan fokus pada UX dan performa",
    status: "ongoing",
    progress: 65,
    team: ["AM", "RS", "JD", "KL"],
  },
  {
    id: 2,
    title: "Mobile App Development",
    description:
      "Pengembangan aplikasi mobile untuk manajemen inventory dan tracking",
    status: "planned",
    progress: 0,
    team: ["BN", "CP", "DW"],
  },
  {
    id: 3,
    title: "CRM Integration",
    description:
      "Integrasi sistem CRM dengan platform existing untuk meningkatkan efisiensi",
    status: "completed",
    progress: 100,
    team: ["EF", "GH", "IJ"],
  },
  {
    id: 4,
    title: "E-commerce Platform",
    description:
      "Pembangunan platform e-commerce dengan fitur pembayaran dan tracking order",
    status: "ongoing",
    progress: 35,
    team: ["KL", "MN", "OP"],
  },
  {
    id: 5,
    title: "Data Analytics Dashboard",
    description:
      "Pembuatan dashboard analitik untuk monitoring metrics bisnis secara real-time",
    status: "ongoing",
    progress: 80,
    team: ["QR", "ST", "UV"],
  },
  {
    id: 6,
    title: "API Modernization",
    description: "Modernisasi API legacy ke arsitektur microservices",
    status: "planned",
    progress: 0,
    team: ["WX", "YZ"],
  },
];

export default function ProjectsPage() {
  const [projects, setProjects] = useState(() => {
    // Load projects from localStorage or use default
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("projects");
      return saved ? JSON.parse(saved) : defaultProjects;
    }
    return defaultProjects;
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "planned",
    progress: 0,
    team: [],
  });

  const getStatusLabel = (status) => {
    switch (status) {
      case "ongoing":
        return "Sedang Berjalan";
      case "completed":
        return "Selesai";
      case "planned":
        return "Direncanakan";
      default:
        return status;
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "progress" ? Number(value) : value,
    }));
  };

  const handleTeamChange = (e) => {
    const teamMembers = e.target.value
      .split(",")
      .map((member) => member.trim().toUpperCase());
    setFormData((prev) => ({
      ...prev,
      team: teamMembers,
    }));
  };

  const handleAddProject = () => {
    setEditingProject(null);
    setFormData({
      title: "",
      description: "",
      status: "planned",
      progress: 0,
      team: [],
    });
    setIsModalOpen(true);
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      status: project.status,
      progress: project.progress,
      team: project.team,
    });
    setIsModalOpen(true);
  };

  const handleDeleteProject = (id) => {
    const updatedProjects = projects.filter((project) => project.id !== id);
    setProjects(updatedProjects);
    localStorage.setItem("projects", JSON.stringify(updatedProjects));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProject = {
      ...formData,
      id: editingProject ? editingProject.id : Date.now(),
    };

    let updatedProjects;
    if (editingProject) {
      updatedProjects = projects.map((project) =>
        project.id === editingProject.id ? newProject : project
      );
    } else {
      updatedProjects = [...projects, newProject];
    }

    setProjects(updatedProjects);
    localStorage.setItem("projects", JSON.stringify(updatedProjects));
    setIsModalOpen(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Projects</h1>
        <button className={styles.addButton} onClick={handleAddProject}>
          + Tambah Project
        </button>
      </div>

      <div className={styles.projectGrid}>
        {projects.map((project) => (
          <div key={project.id} className={styles.projectCard}>
            <h2 className={styles.projectTitle}>{project.title}</h2>
            <p className={styles.projectDescription}>{project.description}</p>

            <div className={styles.progress}>
              <div
                className={styles.progressBar}
                style={{ width: `${project.progress}%` }}
              />
            </div>

            <div className={styles.projectMeta}>
              <span
                className={`${styles.projectStatus} ${
                  styles["status-" + project.status]
                }`}
              >
                {getStatusLabel(project.status)}
              </span>
              <div className={styles.projectTeam}>
                {project.team.map((member, index) => (
                  <div
                    key={index}
                    className={styles.teamMember}
                    style={{ marginLeft: index > 0 ? "-8px" : "0" }}
                  >
                    {member}
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.projectActions}>
              <button
                className={styles.editButton}
                onClick={() => handleEditProject(project)}
              >
                ✏️ Edit
              </button>
              <button
                className={styles.deleteButton}
                onClick={() => handleDeleteProject(project.id)}
              >
                🗑️ Hapus
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <>
          <div
            className={styles.overlay}
            onClick={() => setIsModalOpen(false)}
          />
          <div className={styles.modal}>
            <h2>{editingProject ? "Edit Project" : "Tambah Project Baru"}</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label className={styles.label}>Judul Project</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Masukkan judul project"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className={styles.input}
                  required
                >
                  <option value="planned">Direncanakan</option>
                  <option value="ongoing">Sedang Berjalan</option>
                  <option value="completed">Selesai</option>
                </select>
              </div>

              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label className={styles.label}>Deskripsi Project</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className={styles.input}
                  rows={3}
                  placeholder="Jelaskan detail dan tujuan project"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Progress (%)</label>
                <input
                  type="number"
                  name="progress"
                  value={formData.progress}
                  onChange={handleInputChange}
                  className={styles.input}
                  min="0"
                  max="100"
                  placeholder="0"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Tim Project</label>
                <input
                  type="text"
                  name="team"
                  value={formData.team.join(", ")}
                  onChange={handleTeamChange}
                  className={styles.input}
                  placeholder="Contoh: AM, RS, JD"
                  required
                />
              </div>

              <div className={styles.modalButtons}>
                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={() => setIsModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className={styles.saveButton}>
                  {editingProject ? "Simpan" : "Tambah"}
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
