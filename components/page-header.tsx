'use client'

import Link from 'next/link'
import { ProgressStars } from './progress-stars'
import { playClick } from '@/lib/sounds'

interface PageHeaderProps {
  title: string
  backHref?: string
}

export function PageHeader({ title, backHref = '/' }: PageHeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3">
      <Link
        href={backHref}
        onClick={() => playClick()}
        className="flex items-center justify-center w-10 h-10 rounded-full bg-white/80 shadow-md active:scale-95 transition-transform"
        aria-label="Go back"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 4L7 10L13 16" />
        </svg>
      </Link>
      <h1 className="text-lg font-bold text-deep-blue">{title}</h1>
      <ProgressStars />
    </header>
  )
}
