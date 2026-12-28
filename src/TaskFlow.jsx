export default function TaskFlow() {
  return (
    <div className="flow" aria-hidden="true">
      <div className="column">
        <div className="col-head">
          <b>To Do</b>
        </div>
        <div className="task">
          Design event poster
          <div className="task-meta">
          </div>
        </div>
      </div>

      <div className="column">
        <div className="col-head">
          <b>Doing</b>
        </div>
        <div className="task">
          Call volunteers
          <div className="task-meta">
          </div>
        </div>
      </div>

      <div className="column">
        <div className="col-head">
          <b>Done</b>
        </div>
        <div className="task">
          Book the venue ✓
        </div>
      </div>

      <div className="task moving" aria-hidden="true">
        <span className="label l1">Share event invite</span>
        <span className="label l2">Inviting members...</span>
        <span className="label l3">Invites sent ✓</span>
      </div>
    </div>
  );
}