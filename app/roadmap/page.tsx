'use client'

import { useEffect, useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Mascot } from '@/components/mascot'
import { playClick, playPop } from '@/lib/sounds'
import { ROADMAP_NODES, type RoadmapNode } from '@/lib/game-data'
import { getProgress } from '@/lib/progress'

function NodeIcon({ icon, unlocked }: { icon: string; unlocked: boolean }) {
  const color = unlocked ? 'white' : '#94A3B8'
  const size = 24
  switch (icon) {
    case 'sound':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M16 8c2 2 2 6 0 8" />
          <path d="M8 8c-2 2-2 6 0 8" />
        </svg>
      )
    case 'camel':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <ellipse cx="12" cy="15" rx="7" ry="4" />
          <ellipse cx="12" cy="11" rx="3" ry="2.5" />
          <path d="M7 14 Q5 8 7 6" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="6" cy="5.5" r="2.5" />
        </svg>
      )
    case 'ear':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
          <path d="M6 10a6 6 0 0112 0c0 4-3 6-4 8" />
          <circle cx="12" cy="10" r="2" />
        </svg>
      )
    case 'blocks':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="8" height="8" rx="1" />
          <rect x="13" y="3" width="8" height="8" rx="1" />
          <rect x="8" y="13" width="8" height="8" rx="1" />
        </svg>
      )
    case 'yurt':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <path d="M4 18 L12 6 L20 18 Z" />
          <rect x="10" y="14" width="4" height="4" rx="0.5" fill={unlocked ? '#F59E0B' : '#64748B'} />
        </svg>
      )
    case 'leaf':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
          <path d="M6 20 C6 12 10 4 18 4 C18 12 14 20 6 20 Z" />
          <path d="M6 20 Q12 14 18 4" />
        </svg>
      )
    case 'book':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16v16H4z" />
          <line x1="12" y1="4" x2="12" y2="20" />
        </svg>
      )
    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <path d="M12 21 C8 17 2 13 2 8.5 C2 5.5 4.5 3 7 3 c1.7 0 3.4 1 5 3 1.6-2 3.3-3 5-3 2.5 0 5 2.5 5 5.5 C22 13 16 17 12 21z" />
        </svg>
      )
    case 'music':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" fill={color} />
          <circle cx="18" cy="16" r="3" fill={color} />
        </svg>
      )
    case 'mountain':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
          <path d="M2 20 L8 8 L12 14 L16 6 L22 20 Z" />
        </svg>
      )
    default:
      return <circle r="6" fill={color} />
  }
}

export default function RoadmapPage() {
  const [unlockedCount, setUnlockedCount] = useState(3)
  const [selectedNode, setSelectedNode] = useState<RoadmapNode | null>(null)

  useEffect(() => {
    setUnlockedCount(getProgress().roadmapUnlocked)
  }, [])

  const handleNodeClick = (node: RoadmapNode) => {
    if (node.id <= unlockedCount) {
      playPop()
      setSelectedNode(node)
    } else {
      playClick()
    }
  }

  return (
    <div className="min-h-dvh flex flex-col" style={{
      background: 'linear-gradient(180deg, #87CEEB 0%, #B8E6B8 40%, #8FBC8F 70%, #D4E7D4 100%)',
    }}>
      <PageHeader title="Zhaylau Roadmap" />

      {/* Map area */}
      <div className="flex-1 relative overflow-auto px-2 pb-4">
        {/* Landscape elements */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          {/* Mountains */}
          <polygon points="0,200 80,80 160,200" fill="#6B8E6B" opacity="0.3" />
          <polygon points="240,180 340,60 400,160" fill="#6B8E6B" opacity="0.25" />
          <polygon points="120,220 220,100 320,220" fill="#5F8A5F" opacity="0.2" />
          {/* Snow caps */}
          <polygon points="70,95 80,80 90,95" fill="white" opacity="0.5" />
          <polygon points="330,75 340,60 350,75" fill="white" opacity="0.5" />

          {/* Path connecting nodes */}
          {ROADMAP_NODES.slice(0, -1).map((node, i) => {
            const next = ROADMAP_NODES[i + 1]
            const x1 = (node.x / 100) * 400
            const y1 = (node.y / 100) * 600
            const x2 = (next.x / 100) * 400
            const y2 = (next.y / 100) * 600
            const midX = (x1 + x2) / 2
            const midY = (y1 + y2) / 2 - 20
            const unlocked = next.id <= unlockedCount
            return (
              <path
                key={`path-${i}`}
                d={`M${x1},${y1} Q${midX},${midY} ${x2},${y2}`}
                stroke={unlocked ? '#F59E0B' : '#94A3B8'}
                strokeWidth="3"
                strokeDasharray={unlocked ? '0' : '8,6'}
                fill="none"
                opacity={unlocked ? 0.8 : 0.3}
              />
            )
          })}

          {/* Decorative elements */}
          {/* Trees */}
          {[50, 350, 30, 370, 180].map((x, i) => (
            <g key={`tree-${i}`} transform={`translate(${x}, ${200 + i * 70})`}>
              <rect x="-2" y="8" width="4" height="8" fill="#5D4037" />
              <polygon points="0,-4 8,12 -8,12" fill="#4CAF50" opacity="0.4" />
            </g>
          ))}

          {/* Grass tufts */}
          {[40, 120, 200, 280, 360].map((x, i) => (
            <g key={`grass-${i}`}>
              <path d={`M${x},${400 + i * 30} Q${x + 3},${390 + i * 30} ${x + 6},${400 + i * 30}`} stroke="#4CAF50" strokeWidth="1.5" fill="none" opacity="0.3" />
            </g>
          ))}
        </svg>

        {/* Nodes */}
        <div className="relative w-full" style={{ height: '550px' }}>
          {ROADMAP_NODES.map((node) => {
            const unlocked = node.id <= unlockedCount
            const isCurrent = node.id === unlockedCount
            const bgColor =
              node.type === 'milestone' ? '#F59E0B' :
              node.type === 'story' ? '#E9D5FF' :
              node.type === 'game' ? '#FB7185' :
              '#2DD4BF'

            return (
              <button
                key={node.id}
                onClick={() => handleNodeClick(node)}
                className={`
                  absolute flex flex-col items-center gap-1
                  transition-all duration-300
                  ${unlocked ? 'hover:scale-110 active:scale-95' : 'opacity-40'}
                  ${isCurrent ? 'scale-110' : ''}
                `}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: `translate(-50%, -50%) ${isCurrent ? 'scale(1.1)' : ''}`,
                }}
                aria-label={`${node.title} - ${unlocked ? 'Unlocked' : 'Locked'}`}
              >
                <div
                  className={`
                    w-14 h-14 rounded-full flex items-center justify-center
                    shadow-lg
                    ${isCurrent ? 'animate-pulse-glow' : ''}
                  `}
                  style={{
                    backgroundColor: unlocked ? bgColor : '#CBD5E1',
                    boxShadow: unlocked
                      ? `0 4px 0 rgba(0,0,0,0.15), 0 6px 16px rgba(0,0,0,0.12)`
                      : '0 2px 4px rgba(0,0,0,0.1)',
                  }}
                >
                  <NodeIcon icon={node.icon} unlocked={unlocked} />
                </div>
                <span className={`text-[10px] font-bold max-w-16 text-center leading-tight ${
                  unlocked ? 'text-deep-blue' : 'text-deep-blue/40'
                }`}>
                  {node.kazakh}
                </span>
                {isCurrent && (
                  <div className="absolute -top-10">
                    <Mascot mood="idle" size={36} />
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected node detail */}
      {selectedNode && (
        <div className="fixed inset-0 bg-deep-blue/30 flex items-end justify-center z-40" onClick={() => setSelectedNode(null)}>
          <div
            className="bg-white rounded-t-3xl p-6 w-full max-w-md animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-md"
                style={{
                  backgroundColor:
                    selectedNode.type === 'milestone' ? '#F59E0B' :
                    selectedNode.type === 'story' ? '#E9D5FF' :
                    selectedNode.type === 'game' ? '#FB7185' : '#2DD4BF'
                }}
              >
                <NodeIcon icon={selectedNode.icon} unlocked />
              </div>
              <div>
                <h3 className="text-lg font-bold text-deep-blue">{selectedNode.title}</h3>
                <p className="text-sm text-deep-blue/60">{selectedNode.kazakh}</p>
              </div>
            </div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white capitalize" style={{
              backgroundColor:
                selectedNode.type === 'milestone' ? '#F59E0B' :
                selectedNode.type === 'story' ? '#A855F7' :
                selectedNode.type === 'game' ? '#FB7185' : '#2DD4BF'
            }}>
              {selectedNode.type}
            </span>
            <button
              onClick={() => setSelectedNode(null)}
              className="mt-4 w-full py-3 rounded-2xl text-base font-bold text-white"
              style={{ backgroundColor: '#2DD4BF' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
