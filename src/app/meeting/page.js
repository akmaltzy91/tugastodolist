"use client";

import React, { useState, useEffect } from "react";
import styles from "./meeting.module.css";

const defaultMeetings = [
  {
    id: 1,
    title: "Daily Standup Meeting",
    date: "2025-10-25",
    time: "09:00 - 09:30",
    participants: "Team Development",
    location: "Meeting Room A",
  },
  {
    id: 2,
    title: "Sprint Planning",
    date: "2025-10-25",
    time: "13:00 - 15:00",
    participants: "Scrum Team",
    location: "Conference Room",
  },
  {
    id: 3,
    title: "Client Project Review",
    date: "2025-10-25",
    time: "15:30 - 16:30",
    participants: "Project Team & Client",
    location: "Virtual Meeting",
  },
  {
    id: 4,
    title: "Technical Discussion",
    date: "2025-10-26",
    time: "10:00 - 11:00",
    participants: "Development Team",
    location: "Meeting Room B",
  },
  {
    id: 5,
    title: "Team Retrospective",
    date: "2025-10-26",
    time: "14:00 - 15:00",
    participants: "All Team Members",
    location: "Main Hall",
  },
];

export default function MeetingPage() {
  const [meetings, setMeetings] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [meetingToDelete, setMeetingToDelete] = useState(null);
  const [editingMeeting, setEditingMeeting] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    date: "",
    time: "",
    participants: "",
    location: "",
  });

  useEffect(() => {
    // Load meetings from localStorage or use default
    const savedMeetings = localStorage.getItem("meetings");
    if (savedMeetings) {
      setMeetings(JSON.parse(savedMeetings));
    } else {
      setMeetings(defaultMeetings);
      localStorage.setItem("meetings", JSON.stringify(defaultMeetings));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddMeeting = () => {
    setEditingMeeting(null);
    setFormData({
      title: "",
      date: "",
      time: "",
      participants: "",
      location: "",
    });
    setIsModalOpen(true);
  };

  const handleEditMeeting = (meeting) => {
    setEditingMeeting(meeting);
    setFormData({
      title: meeting.title,
      date: meeting.date,
      time: meeting.time,
      participants: meeting.participants,
      location: meeting.location,
    });
    setIsModalOpen(true);
  };

  const handleDeleteClick = (meeting) => {
    setMeetingToDelete(meeting);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    const updatedMeetings = meetings.filter(
      (meeting) => meeting.id !== meetingToDelete.id
    );
    setMeetings(updatedMeetings);
    localStorage.setItem("meetings", JSON.stringify(updatedMeetings));
    setIsDeleteModalOpen(false);
    setMeetingToDelete(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMeeting = {
      ...formData,
      id: editingMeeting ? editingMeeting.id : Date.now(),
    };

    let updatedMeetings;
    if (editingMeeting) {
      updatedMeetings = meetings.map((meeting) =>
        meeting.id === editingMeeting.id ? newMeeting : meeting
      );
    } else {
      updatedMeetings = [...meetings, newMeeting];
    }

    setMeetings(updatedMeetings);
    localStorage.setItem("meetings", JSON.stringify(updatedMeetings));
    setIsModalOpen(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title} style={{ fontWeight: "bold" }}>
          Jadwal Meeting
        </h1>
        <button className={styles.addButton} onClick={handleAddMeeting}>
          + Tambah Meeting
        </button>
      </div>

      <div className={styles.meetingList}>
        {meetings.map((meeting) => (
          <div key={meeting.id} className={styles.meetingCard}>
            <div className={styles.meetingInfo}>
              <h2 className={styles.meetingTitle}>{meeting.title}</h2>
              <div className={styles.meetingTime}>
                <span className={styles.meetingDate}>{meeting.date}</span>
                <span>{meeting.time}</span>
              </div>
              <div className={styles.participants}>
                <span>📍 {meeting.location}</span> •{" "}
                <span>👥 {meeting.participants}</span>
              </div>
            </div>
            <div className={styles.actions}>
              <button
                className={styles.editButton}
                onClick={() => handleEditMeeting(meeting)}
              >
                ✏️
              </button>
              <button
                className={styles.deleteButton}
                onClick={() => handleDeleteClick(meeting)}
              >
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

      {isDeleteModalOpen && meetingToDelete && (
        <>
          <div
            className={styles.overlay}
            onClick={() => setIsDeleteModalOpen(false)}
          />
          <div className={styles.modal}>
            <h2>Konfirmasi Hapus Meeting</h2>
            <div className={styles.deleteConfirmation}>
              <p>Apakah Anda yakin ingin menghapus meeting ini?</p>
              <p className={styles.meetingTitle}>{meetingToDelete.title}</p>
              <p className={styles.meetingInfo}>
                {meetingToDelete.date} • {meetingToDelete.time}
              </p>
            </div>
            <div className={styles.modalButtons}>
              <button
                type="button"
                className={styles.cancelButton}
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setMeetingToDelete(null);
                }}
              >
                Batal
              </button>
              <button
                type="button"
                className={styles.deleteConfirmButton}
                onClick={handleDeleteConfirm}
              >
                Hapus Meeting
              </button>
            </div>
          </div>
        </>
      )}

      {isModalOpen && (
        <>
          <div
            className={styles.overlay}
            onClick={() => setIsModalOpen(false)}
          />
          <div className={styles.modal}>
            <h2>{editingMeeting ? "Edit Meeting" : "Tambah Meeting Baru"}</h2>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label className={styles.label}>Judul Meeting</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Masukkan judul meeting"
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Tanggal</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className={styles.input}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Waktu</label>
                <input
                  type="text"
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="09:00 - 10:00"
                  required
                />
              </div>
              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label className={styles.label}>Peserta</label>
                <input
                  type="text"
                  name="participants"
                  value={formData.participants}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Nama atau tim peserta"
                  required
                />
              </div>
              <div className={`${styles.formGroup} ${styles.fullWidth}`}>
                <label className={styles.label}>Lokasi</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className={styles.input}
                  placeholder="Ruangan atau link meeting"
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
                  {editingMeeting ? "Simpan" : "Tambah"}
                </button>
              </div>
            </form>
          </div>
        </>
      )}
    </div>
  );
}
