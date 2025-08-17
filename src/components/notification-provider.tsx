'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Notification = {
  id: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
}

type NotificationContextType = {
  notifications: Notification[]
  addNotification: (notification: Omit<Notification, 'id'>) => void
  removeNotification: (id: string) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export const useNotifications = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider')
  }
  return context
}

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const addNotification = (notification: Omit<Notification, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    setNotifications((prev) => [...prev, { ...notification, id }])
  }

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notification) => notification.id !== id))
  }

  useEffect(() => {
    // Dummy API call to fetch initial notifications
    const fetchNotifications = async () => {
      // Simulating API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      addNotification({ message: 'Welcome to ProjectPro!', type: 'info' })
    }

    fetchNotifications()
  }, [])

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, removeNotification }}>
      {children}
    </NotificationContext.Provider>
  )
}

