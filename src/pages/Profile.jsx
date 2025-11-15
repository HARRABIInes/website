import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

const STORAGE_KEY = "visionize_projects";

function loadProjects() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveProjects(projects) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export default function Profile() {
  const [projects, setProjects] = useState(() => loadProjects());
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    methodology: "scrum",
    members: "",
  });
  const navigate = useNavigate();

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  const counts = {
    activeProjects: projects.filter((p) => p.active !== false).length,
    upcomingTasks: projects.reduce((acc, p) => acc + (p.tasks?.filter(t => !t.done).length || 0), 0),
    teams: new Set(projects.flatMap(p => p.members || [])).size,
  };

  // compute overall advancement percentage across all tasks
  const allTasks = projects.flatMap(p => p.tasks || []);
  const advancementPercent = (() => {
    if (!allTasks || allTasks.length === 0) return 0;
    const total = allTasks.reduce((acc, t) => {
      if (typeof t.progress === 'number') return acc + Math.max(0, Math.min(100, t.progress));
      if (t.done) return acc + 100;
      return acc + 0;
    }, 0);
    return Math.round(total / allTasks.length);
  })();

  function handleOpenAdd() {
    setForm({ name: "", description: "", startDate: "", endDate: "", methodology: "scrum", members: "" });
    setShowAdd(true);
  }

  function handleSubmitAdd(e) {
    e.preventDefault();
    const members = form.members
      .split(",")
      .map(s => s.trim())
      .filter(Boolean);
    const newProject = {
      id: Date.now().toString(),
      name: form.name || "Untitled",
      description: form.description || "",
      startDate: form.startDate || null,
      endDate: form.endDate || null,
      methodology: form.methodology,
      members,
      tasks: [],
      active: true,
    };
    setProjects(prev => [newProject, ...prev]);
    setShowAdd(false);
  }

  return (
    <div className="profile-container">
      <div className="profile-inner">
        <header className="profile-header">
          <div>
            <h1>Dashboard</h1>
            <p>Bienvenue — voici un aperçu rapide de vos projets</p>
          </div>
          <div>
            <button className="btn primary" onClick={handleOpenAdd}>Add Project</button>
          </div>
        </header>

        <section className="profile-stats stats-row">
          <div className="stat">
            <div className="stat-value">{counts.activeProjects}</div>
            <div className="stat-label">Active Projects</div>
          </div>
          <div className="stat">
            <div className="stat-value">{counts.upcomingTasks}</div>
            <div className="stat-label">Upcoming Tasks</div>
          </div>
          <div className="stat">
            <div className="stat-value">{counts.teams}</div>
            <div className="stat-label">Teams Joined</div>
          </div>
          <div className="stat">
            <div className="stat-value">{advancementPercent}%</div>
            <div className="stat-label">Overall Progress</div>
          </div>
        </section>

        <div className="main-grid">
          <main className="projects-column">
            <h2 className="section-title">Your Projects</h2>
            <section className="project-list">
              {projects.length === 0 && <p className="muted">Pas encore de projets. Ajoutez-en un !</p>}
              {projects.map((p) => (
                <article key={p.id} className="project-card" onClick={() => navigate(`/project/${p.id}`)}>
                  <h3>{p.name}</h3>
                  <p className="muted small">{p.description}</p>
                  <div className="meta">
                    <span>{p.methodology}</span>
                    <span>{p.members?.length || 0} members</span>
                    <span>{p.tasks?.length || 0} tasks</span>
                  </div>
                </article>
              ))}
            </section>
          </main>

          <aside className="sidebar">
            <h3>Upcoming Tasks</h3>
            <ul className="upcoming-list">
              {projects.flatMap(p => p.tasks || []).slice(0,5).map(t => (
                <li key={t.id} className="upcoming-item">{t.name || 'Untitled task'}</li>
              ))}
              {projects.flatMap(p => p.tasks || []).length === 0 && <li className="muted">No upcoming tasks</li>}
            </ul>
          </aside>
        </div>
      </div>

      {showAdd && (
        <div className="modal" onClick={() => setShowAdd(false)}>
          <div className="modal-inner" onClick={e=>e.stopPropagation()}>
            <h2>New Project</h2>
            <form onSubmit={handleSubmitAdd} className="form">
              <label>
                Name
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
              </label>
              <label>
                Description
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
              </label>
              <div className="row">
                <label>
                  Start
                  <input type="date" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
                </label>
                <label>
                  End
                  <input type="date" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} />
                </label>
              </div>
              <label>
                Methodology
                <select value={form.methodology} onChange={e => setForm(f => ({ ...f, methodology: e.target.value }))}>
                  <option value="waterfall">Waterfall</option>
                  <option value="scrum">Scrum</option>
                  <option value="kanban">Kanban</option>
                </select>
              </label>
              <label>
                Members (comma separated emails)
                <input value={form.members} onChange={e => setForm(f => ({ ...f, members: e.target.value }))} placeholder="a@x.com, b@y.com" />
              </label>

              <div className="actions">
                <button type="button" className="btn" onClick={() => setShowAdd(false)}>Cancel</button>
                <button type="submit" className="btn primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}



