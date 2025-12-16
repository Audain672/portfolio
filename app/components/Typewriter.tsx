"use client"
import { useEffect, useState } from 'react'

type Props = { text: string; speed?: number }

export default function Typewriter({ text, speed = 40 }: Props) {
  const [display, setDisplay] = useState('')
  useEffect(() => {
    let i = 0
    setDisplay('')
    const t = setInterval(() => {
      setDisplay((s) => s + text[i])
      i++
      if (i >= text.length) clearInterval(t)
    }, speed)
    return () => clearInterval(t)
  }, [text, speed])
  return <span className="typewriter">{display}</span>
}
