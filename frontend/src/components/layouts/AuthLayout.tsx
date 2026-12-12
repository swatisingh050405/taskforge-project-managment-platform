import { Link } from "react-router-dom";
import { CheckSquare, Check, Calendar, Sparkles } from "lucide-react";
import "./AuthLayout.css";

interface AuthLayoutProps {
  children: React.ReactNode;
  activeTab: "login" | "signup";
}

const tasks = [
  { title: "Design landing page", tag: "Design", done: true },
  { title: "Team sync at 4 PM", tag: "Meeting", done: true },
  { title: "Review pull requests", tag: "Dev", done: false },
];

const team = [
  { initials: "AK", color: "#6335ee" },
  { initials: "RS", color: "#36a982" },
  { initials: "MP", color: "#e69a48" },
  { initials: "+4", color: "#858095" },
];

export default function AuthLayout({ children, activeTab }: AuthLayoutProps) {
  return (
    <div className="auth-layout">
      <span className="bg-shape shape-1" />
      <span className="bg-shape shape-2" />
      <span className="bg-shape shape-3" />

      <header className="auth-logo">
        <CheckSquare size={38} strokeWidth={2.2} />
        <span>
          Task<b>Forge</b>
        </span>
      </header>

      <div className="laptop">
        <div className="laptop-lid">
          <span className="laptop-camera" />

          <div className="laptop-screen">
            {/* LEFT: dashboard preview scene */}
            <aside className="screen-illustration">
              <span className="dot-grid" />
              <span className="blob blob-a" />
              <span className="blob blob-b" />

              <div className="scene">
                {/* Main tasks card */}
                <div className="scene-card card-tasks">
                  <div className="card-head">
                    <strong>Today's Tasks</strong>
                    <span className="count-badge">2/3</span>
                  </div>

                  {tasks.map((t) => (
                    <div className="task-row" key={t.title}>
                      <span className={`task-box ${t.done ? "done" : ""}`}>
                        {t.done && <Check size={11} strokeWidth={3.5} />}
                      </span>
                      <span className={`task-text ${t.done ? "done" : ""}`}>
                        {t.title}
                      </span>
                      <span className="task-tag">{t.tag}</span>
                    </div>
                  ))}

                  <div className="progress-track">
                    <span className="progress-fill" />
                  </div>
                </div>

                {/* Progress ring */}
                <div className="scene-card card-ring">
                  <svg width="72" height="72" viewBox="0 0 72 72">
                    <circle cx="36" cy="36" r="28" className="ring-bg" />
                    <circle cx="36" cy="36" r="28" className="ring-fg" />
                  </svg>
                  <span className="ring-text">78%</span>
                  <small>Completed</small>
                </div>

                {/* Team card */}
                <div className="scene-card card-team">
                  <small>Your team</small>
                  <div className="avatars">
                    {team.map((m) => (
                      <span
                        key={m.initials}
                        className="avatar"
                        style={{ background: m.color }}
                      >
                        {m.initials}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Floating chips */}
                <div className="scene-chip chip-done">
                  <Sparkles size={14} /> Task completed!
                </div>
                <div className="scene-chip chip-due">
                  <Calendar size={14} /> Due tomorrow
                </div>
              </div>

              <p className="auth-tagline">Plan. Organize. Get Things Done.</p>
              <span className="auth-tagline-line" />
            </aside>

            {/* RIGHT: real login / signup form */}
            <section className="auth-form-panel">
              <div className="auth-card">
                <div className="auth-tabs">
                  <Link to="/login" className={activeTab === "login" ? "active" : ""}>
                    Login
                  </Link>
                  <Link to="/signup" className={activeTab === "signup" ? "active" : ""}>
                    Sign Up
                  </Link>
                </div>

                {children}
              </div>
            </section>
          </div>
        </div>

        <div className="laptop-base" />
      </div>

      <p className="auth-brand-footer">
        Your workspace. Your workflow. Your success.
      </p>
    </div>
  );
}