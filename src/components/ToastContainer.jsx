import React, { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, Heart, AlertCircle, X } from "lucide-react";
import { setToastHandler } from "../utils/toast";

let _id = 0;

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  // Per-toast dismiss timers, tracked so hovering a toast can pause the
  // auto-dismiss and reading it does not race the timer (#145).
  const timersRef = useRef(new Map());

  const dismiss = useCallback((id) => {
    const entry = timersRef.current.get(id);
    if (entry) {
      clearTimeout(entry.timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, exit: true } : t)));
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 280);
  }, []);

  const scheduleDismiss = useCallback(
    (id, delay) => {
      const startedAt = Date.now();
      const timer = setTimeout(() => dismiss(id), delay);
      timersRef.current.set(id, { timer, startedAt, remaining: delay, paused: false });
    },
    [dismiss]
  );

  const pauseToast = useCallback((id) => {
    const entry = timersRef.current.get(id);
    // A toast that spawned under a stationary cursor gets a mouseleave with
    // no preceding mouseenter, and pausing twice would double-subtract the
    // elapsed time — only the first pause from the running state counts.
    if (!entry || entry.paused) return;
    clearTimeout(entry.timer);
    entry.remaining -= Date.now() - entry.startedAt;
    entry.paused = true;
  }, []);

  const resumeToast = useCallback(
    (id) => {
      const entry = timersRef.current.get(id);
      // Resume only a paused timer: resuming a running one would schedule a
      // duplicate setTimeout beside the live timer and dismiss early.
      if (!entry || !entry.paused) return;
      entry.paused = false;
      entry.startedAt = Date.now();
      entry.timer = setTimeout(() => dismiss(id), Math.max(entry.remaining, 0));
    },
    [dismiss]
  );

  const add = useCallback(
    (options) => {
      const id = ++_id;
      const duration = options.duration ?? 4200;
      setToasts((prev) => [...prev, { id, type: "info", ...options, duration }]);
      scheduleDismiss(id, duration);
    },
    [scheduleDismiss]
  );

  useEffect(() => {
    setToastHandler(add);
    const timers = timersRef.current;
    return () => {
      setToastHandler(null);
      // Clear every pending dismissal so an unmounted toast's timer cannot
      // fire into a gone component state.
      for (const entry of timers.values()) clearTimeout(entry.timer);
      timers.clear();
    };
  }, [add]);

  const icons = {
    success: <CheckCircle2 size={15} />,
    info:    <Heart size={15} />,
    error:   <AlertCircle size={15} />,
  };

  return (
    <div className="toast-stack" role="region" aria-label="Notifications" aria-live="polite">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`toast${t.exit ? " exit" : ""}`}
          role="alert"
          onMouseEnter={() => pauseToast(t.id)}
          onMouseLeave={() => resumeToast(t.id)}
        >
          <div className={`toast-icon ${t.type}`}>
            {icons[t.type] ?? icons.info}
          </div>
          <div className="toast-body">
            {t.title   && <div className="toast-title">{t.title}</div>}
            {t.message && <div className="toast-message">{t.message}</div>}
          </div>
          <button className="toast-dismiss" onClick={() => dismiss(t.id)} aria-label="Dismiss">
            <X size={13} />
          </button>
          <div
            className="toast-progress"
            style={{ animationDuration: `${t.duration ?? 4200}ms` }}
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );
}