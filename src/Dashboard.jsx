export default function Dashboard({ tasks }) {
  const today = new Date().toLocaleDateString("en-CA");
  const done = tasks.filter((t) => t.status === "done").length;
  const overdue = tasks.filter((t) => t.status !== "done" && t.deadline < today).length;
  const percent = tasks.length ? Math.round((done / tasks.length) * 100) : 0;

  return (
    <div className="dashboard">
      <div className="stats">
        <p><b>{tasks.length}</b> Total</p>
        <p><b>{done}</b> Done</p>
        <p><b>{tasks.length - done}</b> Pending</p>
        <p><b>{overdue}</b> Overdue</p>
      </div>
      <label>
        Progress: {percent}%
        <progress value={percent} max="100" />
      </label>
    </div>
  );
}
