export default function Dashboard({ tasks }) {
  const today = new Date().toLocaleDateString("en-CA");
  const count = (status) => tasks.filter((t) => t.status === status).length;
  const done = count("done");
  const doing = count("doing");
  const todo = count("todo");
  const overdue = tasks.filter((t) => t.status !== "done" && t.deadline < today).length;

  const share = (n) => (tasks.length ? (n / tasks.length) * 100 : 0);
  const doneEnd = share(done);
  const doingEnd = doneEnd + share(doing);
  const todoEnd = doingEnd + share(todo);

  const chart = `conic-gradient(
    #3fc58a 0 ${doneEnd}%,
    #f16f1b ${doneEnd}% ${doingEnd}%,
    #8cc8e8 ${doingEnd}% ${todoEnd}%,
    #1d5275 ${todoEnd}% 100%
  )`;

  return (
    <div className="dashboard">
      <div className="stats">
        <p><b>{tasks.length}</b> Total</p>
        <p><b>{done}</b> Done</p>
        <p><b>{tasks.length - done}</b> Pending</p>
        <p><b>{overdue}</b> Overdue</p>
      </div>

      <div className="progress-chart">
        <div className="donut" style={{ background: chart }} aria-hidden="true">
          <span>{Math.round(doneEnd)}%</span>
        </div>
        <ul>
          <li><i style={{ background: "#3fc58a" }} />Done: {done}</li>
          <li><i style={{ background: "#f16f1b" }} />Doing: {doing}</li>
          <li><i style={{ background: "#8cc8e8" }} />To Do: {todo}</li>
        </ul>
      </div>
    </div>
  );
}
