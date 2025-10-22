"use client"

import React, { useState, useEffect } from "react"
import getSupabaseClient from "@/lib/supabaseClient"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    try {
      const supabase = getSupabaseClient()
      const { data } = supabase.auth.getUser()
      if (data?.user) setUser(data.user)
    } catch (e) {
      // ignore until envs are configured
    }
  }, [])

  async function signInWithEmail(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const supabase = getSupabaseClient()
      const { error } = await supabase.auth.signInWithOtp({ email })
      if (error) throw error
      alert("Check your email for a login link.")
    } catch (err: any) {
      console.error(err)
      alert(err.message || "Error signing in")
    } finally {
      setLoading(false)
    }
  }

  async function signOut() {
    try {
      const supabase = getSupabaseClient()
      await supabase.auth.signOut()
      setUser(null)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <main className="max-w-md mx-auto mt-24 p-6 border rounded-lg">
      <h1 className="text-2xl font-semibold mb-4">Sign In</h1>

      {user ? (
        <div>
          <p className="mb-4">Signed in as {user.email}</p>
          <button className="btn" onClick={signOut}>
            Sign out
          </button>
        </div>
      ) : (
        <form onSubmit={signInWithEmail} className="space-y-4">
          <label className="block">
            <span>Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full"
              placeholder="you@example.com"
            />
          </label>

          <button className="btn-primary" type="submit" disabled={loading}>
            {loading ? "Sending…" : "Send magic link"}
          </button>
        </form>
      )}
    </main>
  )
}
