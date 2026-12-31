export default function Reminders({ tasks }) {
  const date = new Date();
  const today = date.toLocaleDateString("en-CA");
  date.setDate(date.getDate() + 2);
  const soon = date.toLocaleDateString("en-CA");
  const due = tasks.filter((t) => t.status !== "done" && t.deadline <= soon);

  if (due.length === 0) return null;

  return (
    <div className="reminders">
      <b>Deadline reminders</b>
      {due.map((t) => (
        <p key={t.id}>
          {t.title}: {t.deadline < today ? "overdue" : t.deadline === today ? "due today" : "due soon"} ({t.deadline})
        </p>
      ))}
    </div>
  );
}
