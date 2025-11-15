"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import DatePicker, { registerLocale } from "react-datepicker";
import { id } from "date-fns/locale";
import "react-datepicker/dist/react-datepicker.css";
import styles from "./todo.module.css";
import {
  PlusIcon,
  CalendarDaysIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [showDateMenu, setShowDateMenu] = useState(false);
  const [showRepeatMenu, setShowRepeatMenu] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pickerDate, setPickerDate] = useState(new Date());
  const [repeatType, setRepeatType] = useState(null);
  const [repeatInterval, setRepeatInterval] = useState(1); // For custom repeat intervals
  const [repeatEndDate, setRepeatEndDate] = useState(null); // Optional end date for repeating tasks

  // Register locale untuk date picker
  useEffect(() => {
    registerLocale("id", id);
  }, []);

  // Helper functions untuk tanggal dan waktu
  const handleCustomDateSelect = (date) => {
    if (!date) return;
    const newDate = new Date(date);
    if (selectedDate) {
      // Preserve the existing time if there was a previously selected date
      newDate.setHours(selectedDate.getHours());
      newDate.setMinutes(selectedDate.getMinutes());
    } else {
      // Set default time to current time for new selections
      const now = new Date();
      newDate.setHours(now.getHours());
      newDate.setMinutes(now.getMinutes());
    }
    setSelectedDate(newDate);
    setShowDatePicker(false);
    setShowDateMenu(false);
  };

  const handleTimeSelect = (time) => {
    setPickerTime(time);
    const newDate = selectedDate || pickerDate;
    newDate.setHours(time.getHours());
    newDate.setMinutes(time.getMinutes());
    setSelectedDate(newDate);
  };

  const HARI = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

  const formatDate = (date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return "Hari ini";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Besok";
    } else {
      // Format: "D MMM" (e.g., "3 Nov")
      return date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
      });
    }
  };

  const formatTime = (date) => {
    // Format: "HH:mm" (e.g., "19:21")
    return date
      .toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      })
      .replace(".", ":");
  };
  const inputRef = useRef(null);
  const dateMenuRef = useRef(null);
  const repeatMenuRef = useRef(null);
  const STORAGE_KEY = "todolistsan.todos";

  useEffect(() => {
    function handleClickOutside(event) {
      if (dateMenuRef.current && !dateMenuRef.current.contains(event.target)) {
        setShowDateMenu(false);
        setShowDatePicker(false);
      }
      if (
        repeatMenuRef.current &&
        !repeatMenuRef.current.contains(event.target)
      ) {
        setShowRepeatMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setTodos(JSON.parse(raw));
    } catch (e) {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {}
  }, [todos]);

  function getNextRepeatDate(currentDate, type, interval = 1) {
    const next = new Date(currentDate);
    switch (type) {
      case "daily":
        next.setDate(next.getDate() + interval);
        break;
      case "workdays":
        do {
          next.setDate(next.getDate() + 1);
        } while (next.getDay() === 0 || next.getDay() === 6);
        break;
      case "weekly":
        next.setDate(next.getDate() + 7 * interval);
        break;
      case "monthly":
        next.setMonth(next.getMonth() + interval);
        break;
      case "yearly":
        next.setFullYear(next.getFullYear() + interval);
        break;
      default:
        return null;
    }
    return next;
  }

  function addTodo(e) {
    e && e.preventDefault();
    const value = text.trim();
    if (!value) return;

    const now = Date.now();
    const newTodo = {
      id: now.toString(36) + Math.random().toString(36).slice(2, 6),
      text: value,
      done: false,
      createdAt: now,
      dueDate: selectedDate ? selectedDate.getTime() : null,
      repeat: repeatType
        ? {
            type: repeatType,
            interval: repeatInterval,
            endDate: repeatEndDate ? repeatEndDate.getTime() : null,
          }
        : null,
    };

    // If task repeats, schedule next occurrence
    if (repeatType && selectedDate) {
      const nextDate = getNextRepeatDate(
        selectedDate,
        repeatType,
        repeatInterval
      );
      if (nextDate && (!repeatEndDate || nextDate <= repeatEndDate)) {
        const nextTodo = {
          ...newTodo,
          id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
          dueDate: nextDate.getTime(),
          createdAt: Date.now(),
        };
        setTodos((s) => [nextTodo, ...s]);
      }
    }

    setTodos((s) => [newTodo, ...s]);
    setText("");
    setSelectedDate(null);
    setRepeatType(null);
    setRepeatInterval(1);
    setRepeatEndDate(null);
    inputRef.current?.focus();
  }

  function toggle(id) {
    setTodos((s) => s.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function removeTodo(id) {
    const todoElement = document.querySelector(`[data-todo-id="${id}"]`);
    if (todoElement) {
      todoElement.classList.add(styles.removing);
      setTimeout(() => {
        setTodos((s) => s.filter((t) => t.id !== id));
      }, 300); // Match the animation duration
    } else {
      setTodos((s) => s.filter((t) => t.id !== id));
    }
  }

  function handleRemoveReminder(id) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              reminder: null,
              isAlarmTriggered: false,
            }
          : todo
      )
    );
  }

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className={styles.container} aria-labelledby="todo-heading">
      <h1 id="todo-heading" className={styles.title}>
        To-Do List
      </h1>

      <form
        onSubmit={addTodo}
        aria-label="Tambah tugas"
        className={styles.form}
      >
        <div className={styles.formCard}>
          <div className={styles.inputContainer}>
            <button
              type="submit"
              className={styles.circleAddButton}
              aria-label="Tambah tugas"
            >
              <PlusIcon className={styles.circleAddIcon} />
            </button>
            <input
              ref={inputRef}
              className={styles.input}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Tambah tugas..."
              aria-label="Tugas baru"
            />
          </div>
          <div className={styles.formActions}>
            <div className={styles.formTools}>
              <div className={styles.toolWrapper} ref={dateMenuRef}>
                <button
                  type="button"
                  className={`${styles.toolButton} ${
                    showDateMenu ? styles.active : ""
                  } ${selectedDate ? styles.hasDate : ""}`}
                  onClick={() => setShowDateMenu(!showDateMenu)}
                  aria-label="Atur jadwal"
                >
                  <CalendarDaysIcon className={styles.toolIcon} />
                  {selectedDate && (
                    <>
                      <span className={styles.selectedDate}>
                        {formatDate(selectedDate)}
                      </span>
                      <span
                        className={styles.closeIconButton}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDate(null);
                          setShowDatePicker(false);
                          setShowDateMenu(false);
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label="Hapus tanggal"
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            e.stopPropagation();
                            setSelectedDate(null);
                            setShowDatePicker(false);
                            setShowDateMenu(false);
                          }
                        }}
                      >
                        ×
                      </span>
                    </>
                  )}
                </button>
                <div
                  className={`${styles.dropdown} ${
                    showDateMenu ? styles.visible : ""
                  }`}
                >
                  <button
                    className={styles.dropdownItem}
                    onClick={() => {
                      const today = new Date();
                      setSelectedDate(today);
                      setShowDateMenu(false);
                    }}
                  >
                    <div className={styles.dropdownItemContent}>
                      <span className={styles.dropdownIcon}>📅</span>
                      <span>Hari ini</span>
                      <span className={styles.dropdownDay}>
                        {HARI[new Date().getDay()]}
                      </span>
                    </div>
                  </button>
                  <button
                    className={styles.dropdownItem}
                    onClick={() => {
                      const tomorrow = new Date();
                      tomorrow.setDate(tomorrow.getDate() + 1);
                      setSelectedDate(tomorrow);
                      setShowDateMenu(false);
                    }}
                  >
                    <div className={styles.dropdownItemContent}>
                      <span className={styles.dropdownIcon}>📅</span>
                      <span>Besok</span>
                      <span className={styles.dropdownDay}>
                        {
                          HARI[
                            new Date().getDay() + 1 === 7
                              ? 0
                              : new Date().getDay() + 1
                          ]
                        }
                      </span>
                    </div>
                  </button>
                  <button
                    className={styles.dropdownItem}
                    onClick={() => {
                      setShowDatePicker(true);
                      setShowDateMenu(false);
                    }}
                  >
                    <div className={styles.dropdownItemContent}>
                      <span className={styles.dropdownIcon}>📅</span>
                      <span>Pilih tanggal</span>
                    </div>
                  </button>
                </div>
                {showDatePicker && (
                  <div className={styles.datePickerOverlay}>
                    <DatePicker
                      selected={selectedDate || pickerDate}
                      onChange={(date) => {
                        setPickerDate(date);
                        handleCustomDateSelect(date);
                      }}
                      inline
                      locale="id"
                      dateFormat="dd MMMM yyyy"
                      minDate={new Date()}
                    />
                  </div>
                )}
              </div>

              <div className={styles.toolWrapper} ref={repeatMenuRef}>
                <button
                  type="button"
                  className={`${styles.toolButton} ${
                    showRepeatMenu ? styles.active : ""
                  } ${repeatType ? styles.hasRepeat : ""}`}
                  onClick={() => setShowRepeatMenu(!showRepeatMenu)}
                  aria-label="Atur pengulangan"
                >
                  <ArrowPathIcon className={styles.toolIcon} />
                  {repeatType && (
                    <>
                      <span className={styles.selectedRepeat}>
                        {repeatType === "daily" && "Harian"}
                        {repeatType === "workdays" && "Hari kerja"}
                        {repeatType === "weekly" && "Mingguan"}
                        {repeatType === "monthly" && "Bulanan"}
                        {repeatType === "yearly" && "Tahunan"}
                        {repeatType === "custom" && "Kustom"}
                      </span>
                      <span
                        className={styles.closeIconButton}
                        onClick={(e) => {
                          e.stopPropagation();
                          setRepeatType(null);
                          setRepeatInterval(1);
                          setRepeatEndDate(null);
                        }}
                        role="button"
                        tabIndex={0}
                        aria-label="Hapus pengulangan"
                      >
                        ×
                      </span>
                    </>
                  )}
                </button>
                <div
                  className={`${styles.dropdown} ${
                    showRepeatMenu ? styles.visible : ""
                  }`}
                >
                  <button
                    className={`${styles.dropdownItem} ${
                      repeatType === "daily" ? styles.active : ""
                    }`}
                    onClick={() => {
                      setRepeatType("daily");
                      setRepeatInterval(1);
                      setShowRepeatMenu(false);
                    }}
                  >
                    <div className={styles.dropdownItemContent}>
                      <span className={styles.dropdownIcon}>🔄</span>
                      <span>Harian</span>
                    </div>
                  </button>
                  <button
                    className={`${styles.dropdownItem} ${
                      repeatType === "workdays" ? styles.active : ""
                    }`}
                    onClick={() => {
                      setRepeatType("workdays");
                      setRepeatInterval(1);
                      setShowRepeatMenu(false);
                    }}
                  >
                    <div className={styles.dropdownItemContent}>
                      <span className={styles.dropdownIcon}>💼</span>
                      <span>Hari kerja</span>
                    </div>
                  </button>
                  <button
                    className={`${styles.dropdownItem} ${
                      repeatType === "weekly" ? styles.active : ""
                    }`}
                    onClick={() => {
                      setRepeatType("weekly");
                      setRepeatInterval(1);
                      setShowRepeatMenu(false);
                    }}
                  >
                    <div className={styles.dropdownItemContent}>
                      <span className={styles.dropdownIcon}>📅</span>
                      <span>Mingguan</span>
                    </div>
                  </button>
                  <button
                    className={`${styles.dropdownItem} ${
                      repeatType === "monthly" ? styles.active : ""
                    }`}
                    onClick={() => {
                      setRepeatType("monthly");
                      setRepeatInterval(1);
                      setShowRepeatMenu(false);
                    }}
                  >
                    <div className={styles.dropdownItemContent}>
                      <span className={styles.dropdownIcon}>📆</span>
                      <span>Bulanan</span>
                    </div>
                  </button>
                  <button
                    className={`${styles.dropdownItem} ${
                      repeatType === "yearly" ? styles.active : ""
                    }`}
                    onClick={() => {
                      setRepeatType("yearly");
                      setRepeatInterval(1);
                      setShowRepeatMenu(false);
                    }}
                  >
                    <div className={styles.dropdownItemContent}>
                      <span className={styles.dropdownIcon}>🗓️</span>
                      <span>Tahunan</span>
                    </div>
                  </button>
                  <button
                    className={`${styles.dropdownItem} ${
                      repeatType === "custom" ? styles.active : ""
                    }`}
                    onClick={() => {
                      setRepeatType("custom");
                      setShowRepeatMenu(false);
                      // Add custom repeat dialog logic here
                    }}
                  >
                    <div className={styles.dropdownItemContent}>
                      <span className={styles.dropdownIcon}>⚙️</span>
                      <span>Kustom</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

      <div className={styles.meta}>
        <span>{remaining} tersisa</span>
        <button
          className={styles.clearButton}
          onClick={() => setTodos((s) => s.filter((t) => !t.done))}
        >
          Hapus selesai
        </button>
      </div>

      <ul className={styles.list} role="list">
        {todos.length === 0 && (
          <li className={styles.empty}>Silahkan tambahkan tugas.</li>
        )}
        {todos.map((t) => (
          <li key={t.id} className={styles.item} data-todo-id={t.id}>
            <label className={styles.row}>
              <input
                type="checkbox"
                checked={t.done}
                onChange={() => toggle(t.id)}
                aria-label={`Tandai ${t.text} ${t.done ? "belum" : "selesai"}`}
              />
              <div className={styles.taskWrapper}>
                <div className={styles.taskContent}>
                  <span className={t.done ? styles.completed : styles.taskText}>
                    {t.text}
                  </span>
                </div>
                {(t.repeat || t.dueDate || t.reminder) && (
                  <div className={styles.taskMetadata}>
                    {t.repeat && (
                      <span
                        className={styles.repeat}
                        title={`Pengulangan ${t.repeat.type}`}
                      >
                        <span className={styles.icon}>🔄</span>
                        {t.repeat.type === "daily" && "Harian"}
                        {t.repeat.type === "workdays" && "Hari kerja"}
                        {t.repeat.type === "weekly" && "Mingguan"}
                        {t.repeat.type === "monthly" && "Bulanan"}
                        {t.repeat.type === "yearly" && "Tahunan"}
                        {t.repeat.type === "custom" && "Kustom"}
                      </span>
                    )}
                    {t.dueDate && (
                      <span className={styles.datetime}>
                        <span className={styles.icon}>📅</span>
                        {formatDate(new Date(t.dueDate))}
                        <span className={styles.icon}>·</span>
                        {formatTime(new Date(t.dueDate))}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </label>
            <button
              className={styles.deleteButton}
              onClick={() => removeTodo(t.id)}
              aria-label={`Delete ${t.text}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
