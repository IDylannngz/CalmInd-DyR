"use client"

import { createContext, useContext, useEffect, useRef, useState } from "react"
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth"
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore"
import { firebaseAuth, firestore } from "@/lib/firebase"
import { ADMIN_EMAIL, ADMIN_UID } from "@/lib/booking"

const AuthContext = createContext(undefined)

const AUTH_ERROR_MESSAGES = {
  "auth/invalid-credential": "Email o contraseña incorrectos.",
  "auth/user-not-found": "Email o contraseña incorrectos.",
  "auth/wrong-password": "Email o contraseña incorrectos.",
  "auth/invalid-email": "Ingresá un email válido.",
  "auth/email-already-in-use": "Ya existe una cuenta con este email.",
  "auth/weak-password": "La contraseña debe tener al menos 6 caracteres.",
  "auth/operation-not-allowed": "El acceso con email y contraseña no está habilitado en Firebase Authentication.",
  "auth/network-request-failed": "Sin conexión. Revisá tu internet e intentá nuevamente.",
  "auth/too-many-requests": "Demasiados intentos. Esperá unos minutos e intentá nuevamente.",
  "permission-denied": "Firestore no permite guardar tu perfil. Revisá las reglas de Firestore.",
}

const FALLBACK_ERROR = "No pudimos completar la operación. Intentá nuevamente."

function getFriendlyError(error) {
  return AUTH_ERROR_MESSAGES[error?.code] ?? FALLBACK_ERROR
}

function buildAppUser(firebaseUser, profile) {
  const email = firebaseUser.email ?? ""
  const isAdmin = firebaseUser.uid === ADMIN_UID || email.toLowerCase() === ADMIN_EMAIL
  const createdAt = profile?.createdAt?.toDate?.() ?? new Date(firebaseUser.metadata.creationTime || Date.now())

  return {
    id: firebaseUser.uid,
    name: profile?.name || firebaseUser.displayName || "Paciente",
    email,
    role: isAdmin ? "admin" : "user",
    createdAt,
  }
}

async function loadAppUser(firebaseUser) {
  let profile = null
  try {
    const snapshot = await getDoc(doc(firestore, "users", firebaseUser.uid))
    profile = snapshot.exists() ? snapshot.data() : null
  } catch (error) {
    console.error("No se pudo leer el perfil del paciente:", error)
  }
  return buildAppUser(firebaseUser, profile)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const isRegisteringRef = useRef(false)

  useEffect(() => onAuthStateChanged(firebaseAuth, async (firebaseUser) => {
    if (isRegisteringRef.current) {
      setIsLoading(false)
      return
    }
    setUser(firebaseUser ? await loadAppUser(firebaseUser) : null)
    setIsLoading(false)
  }), [])

  async function login(email, password) {
    try {
      const credential = await signInWithEmailAndPassword(firebaseAuth, email.trim(), password)
      setUser(await loadAppUser(credential.user))
      return { success: true }
    } catch (error) {
      return { success: false, error: getFriendlyError(error) }
    }
  }

  async function register(name, email, password) {
    const cleanName = name.trim()
    const cleanEmail = email.trim()
    isRegisteringRef.current = true
    try {
      const credential = await createUserWithEmailAndPassword(firebaseAuth, cleanEmail, password)
      await setDoc(doc(firestore, "users", credential.user.uid), {
        name: cleanName,
        email: cleanEmail,
        createdAt: serverTimestamp(),
      })
      setUser(buildAppUser(credential.user, { name: cleanName }))
      return { success: true }
    } catch (error) {
      return { success: false, error: getFriendlyError(error) }
    } finally {
      isRegisteringRef.current = false
    }
  }

  async function logout() {
    await signOut(firebaseAuth)
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, isAdmin: user?.role === "admin", login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used within an AuthProvider")
  return context
}
