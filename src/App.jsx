import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import Auth from "./Auth";

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setLoading(false);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!session) return <Auth />;

  return (
    <main>
      <h1>Welcome, {session.user.user_metadata.full_name || session.user.email}</h1>
      <button onClick={() => supabase.auth.signOut()}>Log out</button>
    </main>
  );
}