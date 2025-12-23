import React, { useState, useEffect } from 'react'

export default function SmartWatch() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  function pad2(n) { return String(n).padStart(2, '0') }
  const hh = pad2(now.getHours())
  const mm = pad2(now.getMinutes())
  const weekday = now.toLocaleDateString(undefined, { weekday: 'short' }).toUpperCase()
  const battery = 80
  const steps = 4821

  return (
    <div className="rect-watch">
      <div className="screen">
        <div className="content">
          <div className="left">
            <div className="time-stack">
              <div className="hh">{hh}</div>
              <div className="mm">{mm}</div>
            </div>
            <div className="weekday">{weekday}</div>
            <div className="date">{now.toLocaleDateString(undefined, { day: '2-digit', month: 'short' }).toUpperCase()}</div>
            <div className="stats">
              <div className="battery ui">
                <div className="battery-icon"><div className="battery-fill" style={{ width: `${battery}%` }} /></div>
                <span className="battery-text">{battery}%</span>
              </div>
            </div>
            <div className="steps">Steps {steps.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
