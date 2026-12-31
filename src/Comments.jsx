import { useCallback, useEffect, useState } from "react";
import { supabase } from "./supabase";

export default function Comments({ taskId }) {
  const [comments, setComments] = useState([]);
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("comments")
      .select("*, author:profiles(full_name)")
      .eq("task_id", taskId)
      .order("created_at");
    if (error) setError(error.message);
    else setComments(data);
  }, [taskId]);

  useEffect(() => {
    load();
    const channel = supabase
      .channel(`comments-${taskId}`)
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "comments", filter: `task_id=eq.${taskId}` },
        load
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [taskId, load]);

  async function addComment(e) {
    e.preventDefault();
    setError("");
    const { error } = await supabase
      .from("comments")
      .insert({ task_id: taskId, body: body.trim() });
    if (error) return setError(error.message);
    setBody("");
    load();
  }

  return (
    <details>
      <summary>Comments ({comments.length})</summary>
      {comments.map((c) => (
        <p key={c.id}>
          <b>{c.author?.full_name || "Unnamed"}:</b> {c.body}
        </p>
      ))}
      <form onSubmit={addComment}>
        <input
          aria-label="Write a comment"
          placeholder="Write a comment"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          maxLength={500}
          required
        />
        <button>Post</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}
    </details>
  );
}
