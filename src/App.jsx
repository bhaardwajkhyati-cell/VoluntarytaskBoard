import { useEffect, useState } from "react";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export default function App() {
  const [status, setStatus] = useState("Checking...");

  useEffect(() => {
    if (!url || !key) {
      setStatus("❌ URL or key is missing in .env.local");
      return;
    }

    fetch(`${url}/auth/v1/settings`, { headers: { apikey: key } })
      .then((res) =>
        setStatus(
          res.ok
            ? "✅ Connected to Supabase"
            : `❌ Supabase returned error ${res.status}. Check your URL and key.`
        )
      )
      .catch(() => setStatus("❌ Could not reach Supabase. Check your URL."));
  }, []);

  return <h1>{status}</h1>;
}