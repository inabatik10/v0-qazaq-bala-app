'use client'

interface CloudPlatformProps {
  children: React.ReactNode
  side: 'left' | 'right'
  className?: string
}

export function CloudPlatform({ children, side, className = '' }: CloudPlatformProps) {
  return (
    <div className={`relative animate-cloud-drift ${className}`} style={{ animationDelay: side === 'right' ? '3s' : '0s' }}>
      {/* Cloud shape background */}
      <svg
        viewBox="0 0 200 120"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <ellipse cx="100" cy="70" rx="90" ry="40" fill="white" opacity="0.9" />
        <ellipse cx="60" cy="55" rx="45" ry="35" fill="white" opacity="0.95" />
        <ellipse cx="140" cy="55" rx="45" ry="35" fill="white" opacity="0.95" />
        <ellipse cx="100" cy="50" rx="55" ry="38" fill="white" />
      </svg>
      {/* Content */}
      <div className="relative z-10 flex items-center justify-center py-8 px-6">
        {children}
      </div>
    </div>
  )
}
