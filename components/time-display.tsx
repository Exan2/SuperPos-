"use client"

import { useState, useEffect } from "react"
import { Clock } from "lucide-react"

interface TimeDisplayProps {
  showIcon?: boolean
  className?: string
}

export function TimeDisplay({ showIcon = true, className = "" }: TimeDisplayProps) {
  const [currentTime, setCurrentTime] = useState<string>("")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const updateTime = () => {
      const now = new Date()
      // Use a consistent format to avoid hydration issues
      const timeString = now.toLocaleTimeString('en-US', {
        hour12: true,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
      setCurrentTime(timeString)
    }

    // Set initial time
    updateTime()
    
    // Update every second
    const interval = setInterval(updateTime, 1000)
    
    return () => clearInterval(interval)
  }, [])

  // Don't render anything until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className={`flex items-center gap-2 text-sm text-muted-foreground ${className}`}>
        {showIcon && <Clock className="h-4 w-4" />}
        <span>--:--:-- --</span>
      </div>
    )
  }

  return (
    <div className={`flex items-center gap-2 text-sm text-muted-foreground ${className}`}>
      {showIcon && <Clock className="h-4 w-4" />}
      <span>{currentTime}</span>
    </div>
  )
}
