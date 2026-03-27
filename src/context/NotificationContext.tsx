'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'
import { useNotifications } from '@/hooks/useNotifications'

interface NotificationContextProps {
  unreadCount: number
  setUnreadCount: React.Dispatch<React.SetStateAction<number>>
}

const NotificationContext = createContext<NotificationContextProps | undefined>(undefined)

export function NotificationProvider({ children, userId }: { children: ReactNode; userId: string }) {
  const { unreadCount, setUnreadCount } = useNotifications(userId)

  return (
    <NotificationContext.Provider value={{ unreadCount, setUnreadCount }}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotificationState() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error('useNotificationState must be used within a NotificationProvider')
  }
  return context
}
