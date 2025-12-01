import { useState, useEffect } from "react";
// import { api } from "../lib/api";
import { api } from "../lib/api";


export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function login(email: string, otp: string) {
    const res = await api.post("/auth/login", { email, otp });
    setUser(res.data.user);
  }

  async function logout() {
    await api.post("/auth/logout");
    setUser(null);
  }

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data.user);
      } catch {}
      setLoading(false);
    }
    loadUser();
  }, []);

  return { user, loading, login, logout };
}
