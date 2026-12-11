"use client";

import { useMemo, useState, type FormEvent } from "react";
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, Check,
  CheckCheck, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, Clock3,
  Compass, Ellipsis, Folder, LayoutDashboard, ListTodo,
  Menu, Mic, MoreHorizontal, Plus, Search, Send, Settings2, Sparkles,
  Target, X, Zap,
} from "lucide-react";
import { BrandMark } from "./brand-mark";
import { MeloraCompanion } from "./melora-companion";

type Section = "Overview" | "My tasks" | "Calendar" | "Notes" | "Goals";
type Task = { id: number; title: string; time: string; tag: string; done: boolean; priority: "High" | "Medium" | "Low" };

const initialTasks: Task[] = [
  { id: 1, title: "Review product roadmap", time: "09:30 AM", tag: "Work", done: false, priority: "High" },
  { id: 2, title: "Send project update to team", time: "11:00 AM", tag: "Work", done: false, priority: "Medium" },
  { id: 3, title: "Pick up groceries", time: "05:30 PM", tag: "Personal", done: false, priority: "Low" },
  { id: 4, title: "Read 20 pages", time: "08:00 PM", tag: "Personal", done: true, priority: "Low" },
];

const navigation: { label: Section; icon: typeof LayoutDashboard }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "My tasks", icon: ListTodo },
  { label: "Calendar", icon: CalendarDays },
  { label: "Notes", icon: Folder },
  { label: "Goals", icon: Target },
];

const upcoming = [
  { day: "12", month: "DEC", title: "Design review", detail: "10:30 AM · Work", tone: "lime" },
  { day: "13", month: "DEC", title: "Call with Alex", detail: "02:00 PM · Personal", tone: "gold" },
  { day: "15", month: "DEC", title: "Project milestone", detail: "All day · Work", tone: "plain" },
];

export function DashboardShell() {
  const [section, setSection] = useState<Section>("Overview");
  const [tasks, setTasks] = useState(initialTasks);
  const [query, setQuery] = useState("");
  const [showComposer, setShowComposer] = useState(false);
  const [newTask, setNewTask] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [assistantText, setAssistantText] = useState("");
  const [assistantReply, setAssistantReply] = useState("");
  const [toast, setToast] = useState("");

  const completed = tasks.filter((task) => task.done).length;
  const filteredTasks = useMemo(
    () => tasks.filter((task) => task.title.toLowerCase().includes(query.toLowerCase())),
    [tasks, query],
  );

  function toggleTask(id: number) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, done: !task.done } : task));
  }

  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    setTasks((current) => [{ id: Date.now(), title, time: "No time set", tag: "Personal", done: false, priority: "Medium" }, ...current]);
    setNewTask("");
    setShowComposer(false);
    setToast("Task added to your list");
    window.setTimeout(() => setToast(""), 2600);
  }

  function sendToAssistant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = assistantText.trim();
    if (!value) return;
    setAssistantReply("I’ve got that. The connected assistant will be able to turn this into a task or reminder once your MELORA account is connected.");
    setAssistantText("");
  }

  return (
    <main className="app-frame">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <BrandMark />
          <button className="icon-button mobile-close" aria-label="Close navigation" onClick={() => setMobileNav(false)}><X size={18} /></button>
        </div>

        <button className="workspace-switch">
          <span className="workspace-avatar">S</span>
          <span className="workspace-copy"><strong>Personal space</strong><small>Free workspace</small></span>
          <ChevronDown size={15} />
        </button>

        <div className="nav-group">
          <span className="nav-caption">WORKSPACE</span>
          {navigation.map(({ label, icon: Icon }) => (
            <button key={label} className={`nav-link ${section === label ? "active" : ""}`} onClick={() => { setSection(label); setMobileNav(false); }}>
              <Icon size={17} strokeWidth={1.8} /><span>{label}</span>
              {label === "My tasks" && <span className="nav-count">{tasks.filter((task) => !task.done).length}</span>}
            </button>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-assist">
            <span className="assist-orb"><Sparkles size={15} /></span>
            <strong>A little help?</strong>
            <p>Your day is a lot. Let’s make it lighter.</p>
            <button onClick={() => document.getElementById("assistant-input")?.focus()}>Talk to MELORA <ArrowUpRight size={13} /></button>
          </div>
          <button className="nav-link utility-link" onClick={() => setToast("Settings will be available when your account is connected")}><Settings2 size={17} />Settings</button>
          <button className="nav-link utility-link" onClick={() => setToast("Help centre is coming soon")}><CircleHelp size={17} />Help & support</button>
          <div className="profile-row">
            <div className="profile-avatar">S</div>
            <div className="profile-copy"><strong>Srujan</strong><small>Personal account</small></div>
            <MoreHorizontal size={18} />
          </div>
        </div>
      </aside>

      {mobileNav && <button className="mobile-scrim" aria-label="Close navigation overlay" onClick={() => setMobileNav(false)} />}

      <section className="main-panel">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileNav(true)}><Menu size={19} /></button>
            <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{section}</strong></div>
          </div>
          <div className="topbar-actions">
            <div className="date-label"><span className="live-dot" /> Friday, December 11</div>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setToast("You’re all caught up")}><Bell size={18} /><i /></button>
            <div className="top-avatar">S</div>
          </div>
        </header>

        <div className="content-wrap">
          {section === "Overview" ? (
            <>
              <div className="welcome-row">
                <div>
                  <div className="eyebrow"><span className="eyebrow-line" /> FRIDAY, DECEMBER 11, 2026</div>
                  <h1>Make room for <em>what matters.</em></h1>
                  <p className="welcome-subtitle">A fresh day, a clear mind. Here’s your little overview.</p>
                </div>
                <button className="primary-button" onClick={() => setShowComposer(true)}><Plus size={17} /> Add a task</button>
              </div>

              <section className="assistant-banner">
                <div className="banner-glow" />
                <div className="banner-content">
                  <div className="assistant-kicker"><span className="assistant-icon"><Sparkles size={14} /></span> YOUR PERSONAL COMPANION</div>
                  <h2>What’s on your mind<br /><span>today?</span></h2>
                  <p>Tell me what you need to remember. I’ll help you make space for it.</p>
                  <form className="assistant-composer" onSubmit={sendToAssistant}>
                    <input id="assistant-input" value={assistantText} onChange={(event) => setAssistantText(event.target.value)} placeholder="e.g. Remind me to call mom at 6…" aria-label="Tell MELORA what you need to remember" />
                    <button type="button" className="composer-mic" aria-label="Voice input is not connected yet" title="Voice input coming soon"><Mic size={17} /></button>
                    <button type="submit" className="composer-send" aria-label="Send to MELORA"><Send size={16} /></button>
                  </form>
                  {assistantReply && <div className="assistant-reply"><Sparkles size={14} />{assistantReply}</div>}
                  <div className="assistant-suggestions"><span>TRY</span><button onClick={() => setAssistantText("Plan my day")}>Plan my day</button><i /> <button onClick={() => setAssistantText("What’s coming up?")}>What’s coming up?</button><i /> <button onClick={() => setAssistantText("Capture a quick note")}>Capture a note</button></div>
                </div>
                <div className="orbital-art" aria-hidden="true">
                  <div className="orbit orbit-a" /><div className="orbit orbit-b" /><div className="orbit orbit-c" />
                  <div className="core-orb"><Sparkles size={33} strokeWidth={1.2} /></div>
                  <span className="orbit-star star-one">✳</span><span className="orbit-star star-two">✦</span><span className="orbit-star star-three">·</span>
                </div>
                <span className="banner-index">01 / 04</span>
              </section>

              <div className="section-heading stats-heading"><div><span className="section-kicker">AT A GLANCE</span><h3>Your day, in focus</h3></div><button className="text-button" onClick={() => setSection("My tasks")}>View all activity <ArrowUpRight size={14} /></button></div>

              <div className="stats-grid">
                <article className="stat-card"><div className="stat-top"><span>Tasks completed</span><span className="stat-icon lime-icon"><CheckCheck size={17} /></span></div><div className="stat-value">{completed}<small> / {tasks.length}</small></div><div className="stat-foot"><span className="stat-progress"><i style={{ width: `${tasks.length ? completed / tasks.length * 100 : 0}%` }} /></span><span>{tasks.length ? Math.round(completed / tasks.length * 100) : 0}% done</span></div></article>
                <article className="stat-card"><div className="stat-top"><span>Upcoming reminders</span><span className="stat-icon gold-icon"><Bell size={17} /></span></div><div className="stat-value">03</div><div className="stat-foot"><span className="muted-dot" />Next one in 2h 10m</div></article>
                <article className="stat-card"><div className="stat-top"><span>Focus time</span><span className="stat-icon purple-icon"><Zap size={17} /></span></div><div className="stat-value">2.5<small> hrs</small></div><div className="stat-foot"><ArrowUpRight size={13} className="positive" /><span>+30 min from yesterday</span></div></article>
              </div>

              <div className="dashboard-grid">
                <section className="panel-card task-panel">
                  <div className="panel-heading"><div><span className="section-kicker">STAY ON TRACK</span><h3>Today’s tasks <span className="heading-count">{tasks.filter((task) => !task.done).length}</span></h3></div><button className="more-button" aria-label="More task options"><Ellipsis size={19} /></button></div>
                  <div className="task-toolbar"><div className="task-date"><CalendarDays size={14} /> Friday, Dec 11</div><button className="subtle-add" onClick={() => setShowComposer(true)}><Plus size={14} /> Add new</button></div>
                  <div className="task-list">
                    {filteredTasks.length ? filteredTasks.map((task) => (
                      <div className={`task-row ${task.done ? "task-done" : ""}`} key={task.id}>
                        <button className={`task-check ${task.done ? "checked" : ""}`} onClick={() => toggleTask(task.id)} aria-label={task.done ? `Mark ${task.title} incomplete` : `Complete ${task.title}`}>{task.done && <Check size={13} />}</button>
                        <div className="task-main"><strong>{task.title}</strong><div className="task-meta"><span><Clock3 size={12} />{task.time}</span><i /> <span>{task.tag}</span></div></div>
                        <span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span>
                        <button className="task-more" aria-label={`More options for ${task.title}`}><MoreHorizontal size={16} /></button>
                      </div>
                    )) : <div className="empty-state">No tasks match “{query}”.</div>}
                  </div>
                  <button className="view-tasks" onClick={() => setSection("My tasks")}>Go to my tasks <ArrowUpRight size={14} /></button>
                </section>

                <section className="panel-card upcoming-panel">
                  <div className="panel-heading"><div><span className="section-kicker">DON’T FORGET</span><h3>Coming up</h3></div><button className="calendar-link" onClick={() => setSection("Calendar")}>Calendar <ArrowUpRight size={13} /></button></div>
                  <div className="upcoming-list">
                    {upcoming.map((event) => <div className="event-row" key={event.title}><div className={`event-date event-${event.tone}`}><strong>{event.day}</strong><small>{event.month}</small></div><div className="event-info"><strong>{event.title}</strong><span>{event.detail}</span></div><ChevronRight size={15} className="event-chevron" /></div>)}
                  </div>
                  <div className="week-note"><span className="week-note-icon"><Compass size={15} /></span><div><strong>Stay a step ahead</strong><p>A little planning today makes tomorrow easier.</p></div></div>
                </section>
              </div>
              <div className="footer-note"><span>Made for your everyday.</span><span>Less to remember. More room to live. <span className="footer-star">✳</span></span></div>
            </>
          ) : (
            <SectionView section={section} tasks={filteredTasks} query={query} setQuery={setQuery} toggleTask={toggleTask} onAdd={() => setShowComposer(true)} />
          )}
        </div>
      </section>

      {showComposer && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowComposer(false); }}><section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-top"><div><span className="section-kicker">MAKE IT HAPPEN</span><h2 id="modal-title">Add a task</h2></div><button className="icon-button" onClick={() => setShowComposer(false)} aria-label="Close"><X size={18} /></button></div><form onSubmit={addTask}><label htmlFor="new-task">What do you need to do?</label><input id="new-task" autoFocus value={newTask} onChange={(event) => setNewTask(event.target.value)} placeholder="Give your task a name…" maxLength={120} required /><div className="modal-hint">You can add a due date and reminder later.</div><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowComposer(false)}>Cancel</button><button type="submit" className="primary-button" disabled={!newTask.trim()}><Plus size={16} /> Create task</button></div></form></section></div>}

      {toast && <div className="toast-message"><Check size={15} />{toast}</div>}
    </main>
  );
}

function SectionView({ section, tasks, query, setQuery, toggleTask, onAdd }: {
  section: Section; tasks: Task[]; query: string; setQuery: (value: string) => void;
  toggleTask: (id: number) => void; onAdd: () => void;
}) {
  const descriptions: Record<Section, string> = {
    Overview: "A clear view of what matters today.",
    "My tasks": "Keep the important things moving.",
    Calendar: "A little perspective on the days ahead.",
    Notes: "A home for thoughts worth keeping.",
    Goals: "Small steps, meaningful progress.",
  };
  return <div className="subpage">
    <div className="eyebrow"><span className="eyebrow-line" /> YOUR PERSONAL SPACE</div>
    <div className="subpage-heading"><div><h1>{section === "My tasks" ? "A good day starts here." : section === "Calendar" ? "Your time, at a glance." : section === "Notes" ? "Keep your thoughts close." : "Make progress, gently."}</h1><p>{descriptions[section]}</p></div>{section === "My tasks" && <button className="primary-button" onClick={onAdd}><Plus size={17} /> Add a task</button>}</div>
    {section === "My tasks" ? <div className="panel-card full-panel"><div className="list-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search your tasks…" aria-label="Search tasks" /></div>{tasks.map((task) => <div className={`task-row ${task.done ? "task-done" : ""}`} key={task.id}><button className={`task-check ${task.done ? "checked" : ""}`} onClick={() => toggleTask(task.id)} aria-label="Toggle task">{task.done && <Check size={13} />}</button><div className="task-main"><strong>{task.title}</strong><div className="task-meta"><span><Clock3 size={12} />{task.time}</span><i /><span>{task.tag}</span></div></div><span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span></div>)}</div>
    : section === "Calendar" ? <div className="panel-card placeholder-panel"><div className="placeholder-icon"><CalendarDays size={24} /></div><h3>Your calendar will live here.</h3><p>Connect a calendar or start adding events when the calendar experience is ready.</p><div className="mini-week">{["MON","TUE","WED","THU","FRI","SAT","SUN"].map((day, index) => <div key={day} className={index === 4 ? "today" : ""}><small>{day}</small><strong>{8 + index}</strong></div>)}</div></div>
    : section === "Notes" ? <div className="panel-card placeholder-panel"><div className="placeholder-icon"><Folder size={24} /></div><h3>Your thoughts deserve a place.</h3><p>Quick notes, ideas, and little things you don’t want to lose will appear here.</p><button className="secondary-button" disabled><Plus size={15} /> New note · Coming soon</button></div>
    : <div className="panel-card placeholder-panel"><div className="placeholder-icon"><Target size={24} /></div><h3>Big things, one small step at a time.</h3><p>Set a direction, track your progress, and celebrate the little wins.</p><button className="secondary-button" disabled><Plus size={15} /> Create a goal · Coming soon</button></div>}
  </div>;
}