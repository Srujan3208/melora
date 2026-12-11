"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowUpRight, CalendarDays, Check, CheckCircle2, ChevronDown,
  ChevronRight, Circle, Clock3, FileText, Flag, FolderOpen,
  LayoutDashboard, ListTodo, Menu, Mic, MoreHorizontal, Plus, Search,
  Send, Settings2, Sparkles, Target, X, Zap,
} from "lucide-react";
import { BrandMark } from "./brand-mark";
import { MeloraCompanion } from "./melora-companion";

type Section = "Overview" | "Tasks" | "Calendar" | "Notes" | "Goals";
type Task = { id: string; title: string; due: string; priority: "High" | "Medium" | "Low"; done: boolean };
type Note = { id: string; title: string; body: string; updatedAt: string };
type Goal = { id: string; title: string; detail: string; progress: number };
type Store = { tasks: Task[]; notes: Note[]; goals: Goal[] };

const STORAGE_KEY = "melora.workspace.v1";
const emptyStore: Store = { tasks: [], notes: [], goals: [] };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readTasks(value: unknown): Task[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is Task => isRecord(item)
    && typeof item.id === "string"
    && typeof item.title === "string"
    && typeof item.due === "string"
    && typeof item.done === "boolean"
    && (item.priority === "High" || item.priority === "Medium" || item.priority === "Low"));
}

function readNotes(value: unknown): Note[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is Note => isRecord(item)
    && typeof item.id === "string"
    && typeof item.title === "string"
    && typeof item.body === "string"
    && typeof item.updatedAt === "string"
    && !Number.isNaN(Date.parse(item.updatedAt)));
}

function readGoals(value: unknown): Goal[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is Goal => isRecord(item)
    && typeof item.id === "string"
    && typeof item.title === "string"
    && typeof item.detail === "string"
    && typeof item.progress === "number"
    && Number.isFinite(item.progress)
    && item.progress >= 0
    && item.progress <= 100);
}
const navigation = [
  { label: "Overview" as const, icon: LayoutDashboard },
  { label: "Tasks" as const, icon: ListTodo },
  { label: "Calendar" as const, icon: CalendarDays },
  { label: "Notes" as const, icon: FileText },
  { label: "Goals" as const, icon: Target },
];

function dateLabel(date: Date, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-IN", options).format(date);
}

export function DashboardShell() {
  const [section, setSection] = useState<Section>("Overview");
  const [store, setStore] = useState<Store>(emptyStore);
  const [hydrated, setHydrated] = useState(false);
  const [query, setQuery] = useState("");
  const [mobileNav, setMobileNav] = useState(false);
  const [composer, setComposer] = useState<"task" | "note" | "goal" | null>(null);
  const [title, setTitle] = useState("");
  const [detail, setDetail] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("Medium");
  const [toast, setToast] = useState("");
  const [assistantText, setAssistantText] = useState("");
  const today = new Date();

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Store>;
        // Hydrate browser-only data after mount; the server snapshot remains intentionally empty.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setStore({
          tasks: readTasks(parsed.tasks),
          notes: readNotes(parsed.notes),
          goals: readGoals(parsed.goals),
        });
      }
    } catch {
      setToast("Your saved workspace could not be read. You can continue with a fresh one.");
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToast("Browser storage is full. Export or remove some items to keep saving.");
    }
  }, [store, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const activeTasks = store.tasks.filter((task) => !task.done);
  const completedTasks = store.tasks.length - activeTasks.length;
  const filteredTasks = useMemo(() => store.tasks.filter((task) => task.title.toLowerCase().includes(query.toLowerCase())), [store.tasks, query]);

  function toggleTask(id: string) {
    setStore((current) => ({ ...current, tasks: current.tasks.map((task) => task.id === id ? { ...task, done: !task.done } : task) }));
  }

  function updateGoalProgress(id: string, delta: number) {
    setStore((current) => ({ ...current, goals: current.goals.map((goal) => goal.id === id ? { ...goal, progress: Math.max(0, Math.min(100, goal.progress + delta)) } : goal) }));
  }

  function removeTask(id: string) {
    setStore((current) => ({ ...current, tasks: current.tasks.filter((task) => task.id !== id) }));
    setToast("Task removed");
  }

  function openComposer(kind: "task" | "note" | "goal") {
    setTitle("");
    setDetail("");
    setPriority("Medium");
    setComposer(kind);
  }

  function submitComposer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    const id = crypto.randomUUID();
    if (composer === "task") {
      setStore((current) => ({ ...current, tasks: [{ id, title: cleanTitle, due: detail.trim() || "No due date", priority, done: false }, ...current.tasks] }));
      setToast("Task saved on this device");
    } else if (composer === "note") {
      setStore((current) => ({ ...current, notes: [{ id, title: cleanTitle, body: detail.trim(), updatedAt: new Date().toISOString() }, ...current.notes] }));
      setToast("Note saved on this device");
    } else if (composer === "goal") {
      setStore((current) => ({ ...current, goals: [{ id, title: cleanTitle, detail: detail.trim(), progress: 0 }, ...current.goals] }));
      setToast("Goal saved on this device");
    }
    setComposer(null);
  }

  function handleAssistant(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!assistantText.trim()) return;
    setToast("The MELORA AI service is not connected yet. Your message was not sent.");
    setAssistantText("");
  }

  return (
    <main className="app-frame">
      <aside className={`sidebar ${mobileNav ? "sidebar-open" : ""}`} aria-label="Main navigation">
        <div className="sidebar-brand"><BrandMark /><button className="icon-button mobile-close" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={18} /></button></div>
        <div className="workspace-switch"><span className="workspace-avatar">M</span><span className="workspace-copy"><strong>My workspace</strong><small>Personal space</small></span><ChevronDown size={15} /></div>
        <div className="nav-group"><span className="nav-caption">YOUR SPACE</span>
          {navigation.map(({ label, icon: Icon }) => <button key={label} className={`nav-link ${section === label ? "active" : ""}`} onClick={() => { setSection(label); setMobileNav(false); }} aria-current={section === label ? "page" : undefined}><Icon size={17} strokeWidth={1.8} /><span>{label}</span>{label === "Tasks" && activeTasks.length > 0 && <span className="nav-count">{activeTasks.length}</span>}</button>)}
        </div>
        <div className="sidebar-bottom">
          <div className="sidebar-companion"><div className="companion-mark"><Sparkles size={15} /></div><strong>A calmer way to keep up.</strong><p>Your space for the things you want to remember and the life you want to make room for.</p><span className="local-badge"><span /> Private to this browser</span></div>
          <div className="sidebar-divider" />
          <div className="profile-row"><div className="profile-avatar">M</div><div className="profile-copy"><strong>Personal workspace</strong><small>Local mode · No account</small></div><Settings2 size={17} className="profile-settings" /></div>
        </div>
      </aside>
      {mobileNav && <button className="mobile-scrim" aria-label="Close navigation overlay" onClick={() => setMobileNav(false)} />}
      <section className="main-panel">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={19} /></button><div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{section}</strong></div></div>
          <div className="topbar-actions"><div className="date-label"><span className="live-dot" />{dateLabel(today, { weekday: "short", day: "numeric", month: "short" })}</div><span className="topbar-divider" /><span className="privacy-label"><span /> Local workspace</span></div>
        </header>
        <div className="content-wrap">
          {section === "Overview" ? (
            <>
              <div className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line" />{dateLabel(today, { weekday: "long", month: "long", day: "numeric", year: "numeric" }).toUpperCase()}</div><h1>Make room for <em>what matters.</em></h1><p className="welcome-subtitle">A little more clarity. A little less to carry.</p></div><button className="primary-button" onClick={() => openComposer("task")}><Plus size={16} /> Add a task</button></div>
              <section className="assistant-banner">
                <div className="banner-copy"><div className="assistant-kicker"><span className="assistant-icon"><Sparkles size={13} /></span> YOUR PERSONAL COMPANION</div><h2>Let’s make today<br /><em>feel lighter.</em></h2><p>Capture a thought or tell MELORA what’s on your mind. AI assistance will appear here once connected.</p><form className="assistant-composer" onSubmit={handleAssistant}><input value={assistantText} onChange={(event) => setAssistantText(event.target.value)} placeholder="Write something you want to remember…" aria-label="Message MELORA" /><button type="button" className="composer-mic" disabled aria-label="Voice input is not connected"><Mic size={17} /></button><button type="submit" className="composer-send" aria-label="Send message"><Send size={16} /></button></form><div className="assistant-footnote"><span className="status-dot" /> AI connection not configured <span className="footnote-separator">·</span> Your data stays in this browser</div></div>
                <div className="companion-stage"><div className="companion-halo" /><MeloraCompanion /><div className="companion-caption"><span className="caption-sparkle"><Sparkles size={12} /></span><span><strong>Here with you</strong><small>Your thoughtful companion</small></span></div></div>
                <span className="banner-index">M / 01</span>
              </section>
              <div className="section-heading stats-heading"><div><span className="section-kicker">A LITTLE CLARITY</span><h3>Your space, at a glance</h3></div><span className="data-context">Saved locally on this device</span></div>
              <div className="stats-grid">
                <article className="stat-card"><div className="stat-top"><span>Open tasks</span><span className="stat-icon lime-icon"><ListTodo size={17} /></span></div><div className="stat-value">{activeTasks.length.toString().padStart(2, "0")}</div><div className="stat-foot">{store.tasks.length ? `${completedTasks} completed so far` : "A clear page to begin with"}</div></article>
                <article className="stat-card"><div className="stat-top"><span>Notes captured</span><span className="stat-icon gold-icon"><FileText size={17} /></span></div><div className="stat-value">{store.notes.length.toString().padStart(2, "0")}</div><div className="stat-foot">Thoughts worth keeping</div></article>
                <article className="stat-card"><div className="stat-top"><span>Goals in motion</span><span className="stat-icon neutral-icon"><Target size={17} /></span></div><div className="stat-value">{store.goals.length.toString().padStart(2, "0")}</div><div className="stat-foot">Progress at your own pace</div></article>
              </div>
              <div className="dashboard-grid">
                <section className="panel-card task-panel"><div className="panel-heading"><div><span className="section-kicker">ONE STEP AT A TIME</span><h3>Tasks to focus on <span className="heading-count">{activeTasks.length}</span></h3></div><button className="text-button" onClick={() => setSection("Tasks")}>All tasks <ArrowUpRight size={14} /></button></div><div className="task-list">{store.tasks.slice(0, 4).length ? store.tasks.slice(0, 4).map((task) => <TaskRow key={task.id} task={task} onToggle={toggleTask} onRemove={removeTask} />) : <EmptyState icon="tasks" title="A fresh start." description="Add one small thing you’d like to get done today." action="Add your first task" onAction={() => openComposer("task")} />}</div></section>
                <section className="panel-card quick-panel"><div className="panel-heading"><div><span className="section-kicker">MAKE SPACE</span><h3>Quick capture</h3></div><span className="quick-spark"><Zap size={16} /></span></div><p className="quick-intro">Get it out of your head and into a place you can find it.</p><button className="quick-action" onClick={() => openComposer("task")}><span className="quick-icon lime-icon"><ListTodo size={16} /></span><span><strong>Add a task</strong><small>Something to take care of</small></span><ChevronRight size={16} /></button><button className="quick-action" onClick={() => openComposer("note")}><span className="quick-icon gold-icon"><FileText size={16} /></span><span><strong>Write a note</strong><small>A thought to hold on to</small></span><ChevronRight size={16} /></button><button className="quick-action" onClick={() => openComposer("goal")}><span className="quick-icon neutral-icon"><Flag size={16} /></span><span><strong>Set a goal</strong><small>A direction worth moving toward</small></span><ChevronRight size={16} /></button></section>
              </div>
              <div className="footer-note"><span>Made for your everyday.</span><span>Less to remember. More room to live. <span className="footer-star">✳</span></span></div>
            </>
          ) : (
            <WorkspaceView section={section} tasks={filteredTasks} notes={store.notes} goals={store.goals} query={query} setQuery={setQuery} onToggle={toggleTask} onRemove={removeTask} onAdd={openComposer} onDeleteNote={(id) => setStore((current) => ({ ...current, notes: current.notes.filter((note) => note.id !== id) }))} onDeleteGoal={(id) => setStore((current) => ({ ...current, goals: current.goals.filter((goal) => goal.id !== id) }))} onUpdateGoal={updateGoalProgress} />
          )}
          <div className="workspace-disclaimer"><span><Circle size={8} /> Local-only preview</span><span>Account sync, reminders, calendar integrations and AI are not connected.</span></div>
        </div>
      </section>
      {composer && <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setComposer(null); }}><section className="task-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-top"><div><span className="section-kicker">QUICK CAPTURE</span><h2 id="modal-title">{composer === "task" ? "Add a task" : composer === "note" ? "Write a note" : "Set a goal"}</h2></div><button className="icon-button" onClick={() => setComposer(null)} aria-label="Close dialog"><X size={18} /></button></div><form onSubmit={submitComposer}><label htmlFor="item-title">{composer === "task" ? "What needs doing?" : composer === "note" ? "Give your note a title" : "What would you like to work toward?"}</label><input id="item-title" autoFocus value={title} onChange={(event) => setTitle(event.target.value)} placeholder={composer === "task" ? "e.g. Prepare for tomorrow" : composer === "note" ? "e.g. An idea to explore" : "e.g. Build a consistent routine"} maxLength={120} required />{composer === "task" && <><label htmlFor="item-detail">Due date or time <span className="optional-label">Optional</span></label><input id="item-detail" value={detail} onChange={(event) => setDetail(event.target.value)} placeholder="e.g. Tomorrow, 10:00 AM" maxLength={80} /><label htmlFor="item-priority">Priority</label><select id="item-priority" value={priority} onChange={(event) => setPriority(event.target.value as Task["priority"])}><option>Low</option><option>Medium</option><option>High</option></select></>}{composer !== "task" && <><label htmlFor="item-detail">{composer === "note" ? "Your note" : "A little more detail"} <span className="optional-label">Optional</span></label><textarea id="item-detail" value={detail} onChange={(event) => setDetail(event.target.value)} placeholder={composer === "note" ? "Write freely…" : "What would progress look like?"} rows={4} maxLength={1200} /></>}<div className="modal-hint">Saved only in this browser. It is not synced to an account or cloud.</div><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setComposer(null)}>Cancel</button><button type="submit" className="primary-button" disabled={!title.trim()}><Plus size={16} /> Save {composer}</button></div></form></section></div>}
      {toast && <div className="toast-message" role="status"><CheckCircle2 size={16} />{toast}</div>}
    </main>
  );
}

function TaskRow({ task, onToggle, onRemove }: { task: Task; onToggle: (id: string) => void; onRemove: (id: string) => void }) {
  return <div className={`task-row ${task.done ? "task-done" : ""}`}><button className={`task-check ${task.done ? "checked" : ""}`} onClick={() => onToggle(task.id)} aria-label={task.done ? `Mark ${task.title} incomplete` : `Complete ${task.title}`}>{task.done && <Check size={13} />}</button><div className="task-main"><strong>{task.title}</strong><div className="task-meta"><span><Clock3 size={12} />{task.due}</span><i /><span>Personal</span></div></div><span className={`priority priority-${task.priority.toLowerCase()}`}>{task.priority}</span><button className="task-more" aria-label={`Remove ${task.title}`} onClick={() => onRemove(task.id)}><MoreHorizontal size={17} /></button></div>;
}

function EmptyState({ icon, title, description, action, onAction }: { icon: "tasks" | "notes" | "goals"; title: string; description: string; action: string; onAction: () => void }) {
  const Icon = icon === "tasks" ? ListTodo : icon === "notes" ? FileText : Target;
  return <div className="empty-state"><span className="empty-icon"><Icon size={21} /></span><strong>{title}</strong><p>{description}</p><button className="text-button" onClick={onAction}>{action} <ArrowUpRight size={14} /></button></div>;
}

function WorkspaceView({ section, tasks, notes, goals, query, setQuery, onToggle, onRemove, onAdd, onDeleteNote, onDeleteGoal, onUpdateGoal }: {
  section: Section; tasks: Task[]; notes: Note[]; goals: Goal[]; query: string; setQuery: (value: string) => void;
  onToggle: (id: string) => void; onRemove: (id: string) => void; onAdd: (kind: "task" | "note" | "goal") => void;
  onDeleteNote: (id: string) => void; onDeleteGoal: (id: string) => void; onUpdateGoal: (id: string, delta: number) => void;
}) {
  const copy = {
    Tasks: ["Your tasks, your pace.", "Keep the important things moving. One step is enough to begin."],
    Calendar: ["Your time, at a glance.", "A clear calendar will take shape when you connect an event source."],
    Notes: ["Keep your thoughts close.", "A quiet place for ideas, details and things worth remembering."],
    Goals: ["Make progress, gently.", "Choose a direction. You can decide the pace as you go."],
    Overview: ["Welcome back.", "Your personal space."],
  } as const;
  return <div className="subpage"><div className="eyebrow"><span className="eyebrow-line" /> YOUR PERSONAL SPACE</div><div className="subpage-heading"><div><h1>{copy[section][0]}</h1><p>{copy[section][1]}</p></div>{section !== "Calendar" && <button className="primary-button" onClick={() => onAdd(section === "Tasks" ? "task" : section === "Notes" ? "note" : "goal")}><Plus size={16} /> Add {section === "Tasks" ? "task" : section === "Notes" ? "note" : "goal"}</button>}</div>
    {section === "Tasks" && <section className="panel-card full-panel"><div className="list-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks…" aria-label="Search tasks" /></div>{tasks.length ? tasks.map((task) => <TaskRow key={task.id} task={task} onToggle={onToggle} onRemove={onRemove} />) : <EmptyState icon="tasks" title={query ? "Nothing found." : "A clean slate."} description={query ? "Try another search term." : "Add a task when something needs your attention."} action="Add a task" onAction={() => onAdd("task")} />}</section>}
    {section === "Calendar" && <section className="panel-card placeholder-panel"><div className="placeholder-icon"><CalendarDays size={23} /></div><span className="section-kicker">CALENDAR CONNECTION</span><h3>Your calendar is not connected.</h3><p>There are no sample events here. Once calendar integration is configured, your real events will appear in this space.</p><span className="coming-soon">INTEGRATION NOT CONFIGURED</span></section>}
    {section === "Notes" && <section className="notes-grid">{notes.length ? notes.map((note) => <article className="note-card" key={note.id}><div className="note-card-top"><span className="note-type"><FileText size={14} /> NOTE</span><button className="task-more" onClick={() => onDeleteNote(note.id)} aria-label={`Delete note ${note.title}`}><X size={15} /></button></div><h3>{note.title}</h3><p>{note.body || "No additional details."}</p><span className="note-date">Updated {dateLabel(new Date(note.updatedAt), { day: "numeric", month: "short" })}</span></article>) : <section className="panel-card placeholder-panel"><div className="placeholder-icon"><FolderOpen size={23} /></div><h3>Nothing tucked away yet.</h3><p>Save a thought, a useful detail or an idea you want to return to.</p><button className="secondary-button" onClick={() => onAdd("note")}><Plus size={15} /> Write your first note</button></section>}</section>}
    {section === "Goals" && <section className="goals-list">{goals.length ? goals.map((goal) => <article className="goal-card" key={goal.id}><div className="goal-head"><span className="goal-icon"><Target size={17} /></span><button className="task-more" onClick={() => onDeleteGoal(goal.id)} aria-label={`Delete goal ${goal.title}`}><X size={15} /></button></div><h3>{goal.title}</h3><p>{goal.detail || "A goal you can work toward at your own pace."}</p><div className="goal-progress"><span>Progress</span><strong>{goal.progress}%</strong></div><div className="progress-track" role="progressbar" aria-label={`Progress for ${goal.title}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={goal.progress}><i style={{ width: `${goal.progress}%` }} /></div><div className="goal-controls"><button className="secondary-button" onClick={() => onUpdateGoal(goal.id, -10)} disabled={goal.progress === 0} aria-label={`Reduce progress for ${goal.title}`}>− 10%</button><button className="secondary-button" onClick={() => onUpdateGoal(goal.id, 10)} disabled={goal.progress === 100} aria-label={`Increase progress for ${goal.title}`}>+ 10%</button></div></article>) : <section className="panel-card placeholder-panel"><div className="placeholder-icon"><Target size={23} /></div><h3>Big things begin small.</h3><p>Give something meaning a name. You can add milestones and progress tracking as the workspace grows.</p><button className="secondary-button" onClick={() => onAdd("goal")}><Plus size={15} /> Create your first goal</button></section>}</section>}
  </div>;
}
