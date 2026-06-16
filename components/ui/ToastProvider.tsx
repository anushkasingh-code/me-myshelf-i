"use client"
import { Toaster } from "react-hot-toast"

export default function ToastProvider() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#FBF7F2",
          color: "#2C2416",
          border: "1px solid #E2D9CC",
          borderRadius: "12px",
          fontFamily: "Inter, sans-serif",
          fontSize: "13px",
          boxShadow: "0 4px 20px rgba(44,36,22,0.1)",
        },
        success: {
          iconTheme: { primary: "#6B7C47", secondary: "#FBF7F2" },
        },
      }}
    />
  )
}