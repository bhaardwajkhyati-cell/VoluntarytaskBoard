import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";
import Reminders from "./Reminders";
import Leaderboard from "./Leaderboard";
import Dashboard from "./Dashboard";
import Comments from "./Comments";

const columns = [
  ["todo", "To Do"],
  ["doing", "Doing"],
  ["done", "Done"],
];

export default function Tasks({ profile }) {
  const isLead = profile.role === "lead";
  const [tasks, setTasks] = useState([]);
  const [people, setPeople] = useState([]);
  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [deadline, setDeadline] = useState("");
  const [error, setError] = useState("");

  const loadTasks = useCallback(async () => {
    const { data, error } = await supabase
      .from("tasks")
      .select("*, assignee:profiles!tasks_assignee_id_fkey(full_name)")
      .order("deadline");
    if (error) setError(error.message);
    else setTasks(data);
  }, []);

  useEffect(() => {
    loadTasks();

    const channel = supabase
      .channel("tasks-board")
      .on("postgres_changes", { event: "*", schema: "public", table: "tasks" }, loadTasks)
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [loadTasks]);

  useEffect(() => {
    if (!isLead) return;
    supabase
      .from("profiles")
      .select("id, full_name")
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setPeople(data);
      });
  }, [isLead]);

  async function addTask(e) {
    e.preventDefault();
    setError("");
    const { error } = await supabase
      .from("tasks")
      .insert({ title, assignee_id: assignee, deadline });
    if (error) return setError(error.message);
    setTitle("");
    setAssignee("");
    setDeadline("");
    loadTasks();
  }

  async function moveTask(id, status) {
    setError("");
    const { error } = await supabase.from("tasks").update({ status }).eq("id", id);
    if (error) setError(error.message);
    else loadTasks();
  }

  return (
    <section>
      {isLead && (
        <form onSubmit={addTask}>
          <label>
            Task
            <input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </label>
          <label>
            Assign to
            <select value={assignee} onChange={(e) => setAssignee(e.target.value)} required>
              <option value="">Choose a person</option>
              {people.map((p) => (
                <option key={p.id} value={p.id}>{p.full_name || "Unnamed"}</option>
              ))}
            </select>
          </label>
          <label>
            Deadline
            <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} required />
          </label>
          <button>Add task</button>
        </form>
      )}

      {error && <p className="error" role="alert">{error}</p>}

      <Dashboard tasks={tasks} />
      <Reminders tasks={tasks} />
      <div className="board">
        {columns.map(([status, label]) => (
          <div key={status}>
            <h2>{label}</h2>
            <ul>
              {tasks
                .filter((t) => t.status === status)
                .map((t) => (
                  <li key={t.id}>
                    <strong>{t.title}</strong>
                    <p>{t.assignee?.full_name || "Unnamed"}, due <span style={{ whiteSpace: "nowrap" }}>{t.deadline}</span></p>
                    <select
                      aria-label={`Status of ${t.title}`}
                      value={t.status}
                      onChange={(e) => moveTask(t.id, e.target.value)}
                    >
                      {columns.map(([value, name]) => (
                        <option key={value} value={value}>{name}</option>
                      ))}
                    </select>
                    <Comments taskId={t.id} />
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      <Leaderboard tasks={tasks} />
    </section>
  );
}
