'use client'

import { useState, useCallback } from 'react'

interface Toast {
  id: string
  title: string
  description?: string
}

let toastCount = 0

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const toast = useCallback(
    ({ title, description }: { title: string; description?: string }) => {
      const id = `toast-${toastCount++}`
      const newToast = { id, title, description }

      setToasts((prev) => [...prev, newToast])

      // Auto-dismiss after 3 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, 3000)

      // Also log to console for development
      console.log('Toast:', title, description)
    },
    []
  )

  return { toast, toasts }
}
