"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile, type User as FirebaseUser } from "firebase/auth"
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore"
import { firebaseAuth, firestore } from "@/lib/firebase"

export interface User {
  id: string
  name: string
  email: string
  role: "user" | "admin"
  createdAt: Date
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  isAdmin: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)
const ADMIN_EMAIL = "dgnzalez41@gmail.com"
const ADMIN_UID = "qjVWIguqkiaOZ1eSMRJ021sds683"

function friendlyError(error: unknown) {
  const code = error instanceof Error ? error.message : ""
  if (code.includes("auth/invalid-credential") || code.includes("auth/user-not-found") || code.includes("auth/wrong-password")) return "Email o contraseña incorrectos. Verificá que la cuenta exista en Firebase Authentication."
  if (code.includes("auth/operation-not-allowed")) return "El acceso con email y contraseña no está habilitado en Firebase Authentication."
  if (code.includes("auth/email-already-in-use")) return "Ya existe una cuenta con este email."
  if (code.includes("auth/weak-password")) return "La contraseña debe tener al menos 6 caracteres."
  if (code.includes("auth/invalid-email")) return "Ingresá un email válido."
  return "No pudimos completar la operación. Intentá nuevamente."
}

async function toAppUser(firebaseUser: FirebaseUser): Promise<User> {
  const profileRef = doc(firestore, "users", firebaseUser.uid)
  const profile = await getDoc(profileRef)
  const data = profile.data()
  const role = firebaseUser.uid === ADMIN_UID || firebaseUser.email?.toLowerCase() === ADMIN_EMAIL ? "admin" : (data?.role === "admin" ? "admin" : "user")
  if (!profile.exists()) {
    await setDoc(profileRef, { name: firebaseUser.displayName || "Paciente", email: firebaseUser.email, role, createdAt: serverTimestamp() })
  }
  return { id: firebaseUser.uid, name: data?.name || firebaseUser.displayName || "Paciente", email: firebaseUser.email || "", role, createdAt: data?.createdAt?.toDate?.() || new Date() }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => onAuthStateChanged(firebaseAuth, async (firebaseUser) => {
    try {
      setUser(firebaseUser ? await toAppUser(firebaseUser) : null)
    } catch (error) {
      console.error("[v0] No se pudo cargar el perfil de Firebase:", error)
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }), [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try { await signInWithEmailAndPassword(firebaseAuth, email.trim(), password); return { success: true } }
    catch (error) { return { success: false, error: friendlyError(error) } }
    finally { setIsLoading(false) }
  }

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true)
    try {
      const credential = await createUserWithEmailAndPassword(firebaseAuth, email.trim(), password)
      await updateProfile(credential.user, { displayName: name.trim() })
      await setDoc(doc(firestore, "users", credential.user.uid), { name: name.trim(), email: email.trim(), role: "user", createdAt: serverTimestamp() })
      return { success: true }
    } catch (error) { return { success: false, error: friendlyError(error) } }
    finally { setIsLoading(false) }
  }

  const logout = () => signOut(firebaseAuth)

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout, isAdmin: user?.role === "admin" }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within an AuthProvider")
  return context
}
