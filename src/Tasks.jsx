import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";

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
    if (isLead) {
      supabase
        .from("profiles")
        .select("id, full_name")
        .then(({ data, error }) => {
          if (error) setError(error.message);
          else setPeople(data);
        });
    }
  }, [isLead, loadTasks]);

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

      <h2>{isLead ? "All tasks" : "Your tasks"}</h2>
      {tasks.length === 0 && <p>No tasks yet.</p>}
      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            <strong>{t.title}</strong>
            <br />
            {t.assignee?.full_name || "Unnamed"}, due {t.deadline}
          </li>
        ))}
      </ul>
    </section>
  );
}