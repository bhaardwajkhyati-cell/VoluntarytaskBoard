import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function Leaderboard({ tasks }) {
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    supabase.rpc("leaderboard").then(({ data, error }) => {
      if (error) setError(error.message);
      else setRows(data);
    });
  }, [tasks]);

  return (
    <div className="leaderboard">
      <h2>Contribution leaderboard</h2>
      {error && <p className="error">{error}</p>}
      <ol>
        {rows.map((r) => (
          <li key={r.user_id}>
            {r.full_name || "Unnamed"}: {r.completed} completed
          </li>
        ))}
      </ol>
    </div>
  );
}
