import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import Auth from "./Auth";
import Tasks from "./Tasks";

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session?.user.id;

  useEffect(() => {
    setProfile(null);
    setError("");
    if (!userId) return;

    supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single()
      .then(({ data, error }) => {
        if (error) setError(error.message);
        else setProfile(data);
      });
  }, [userId]);

  if (loading) return <p>Loading...</p>;
  if (!session) return <Auth />;

  return (
    <main className="home">
      {error && <p className="error">{error}</p>}
      {!profile && !error && <p>Loading your profile...</p>}
      {profile && (
        <>
          <h1>Welcome, {profile.full_name || session.user.email}</h1>
          <p>
            {profile.role === "lead"
              ? "You are a domain lead. You'll create and assign tasks here."
              : "You are a volunteer. Your assigned tasks will appear here."}
          </p>
        </>
      )}
      {profile && <Tasks profile={profile} />}
      <button onClick={() => supabase.auth.signOut()}>Log out</button>
    </main>
  );
}
