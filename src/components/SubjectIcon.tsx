import { useId } from 'react'
import {
  Activity,
  Award,
  Binary,
  BookOpen,
  Bot,
  Boxes,
  Clock3,
  Compass,
  Cpu,
  Database,
  FlaskConical,
  Gauge,
  GitBranch,
  Layers,
  Lock,
  Network,
  Smartphone,
  Terminal,
} from 'lucide-react'

interface SubjectIconProps {
  slug?: string
  size?: number
  variant?: 'brand' | 'mono'
  className?: string
}

/**
 * Shared brand logo / domain icon renderer for every DroidHub Topic Group (01–19).
 */
export function SubjectIcon({
  slug,
  size = 18,
  variant = 'brand',
  className = '',
}: SubjectIconProps) {
  const uid = useId()

  switch (slug) {
    case 'kotlin': {
      const gradId = `${uid}-kotlin-grad`
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={`flex-shrink-0 ${className}`}
          aria-hidden="true"
        >
          {variant === 'brand' && (
            <defs>
              <linearGradient id={gradId} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#7F52FF" />
                <stop offset="52%" stopColor="#C711E1" />
                <stop offset="100%" stopColor="#E44857" />
              </linearGradient>
            </defs>
          )}
          <path
            d="M2.5 2.5H21.5L12 12L21.5 21.5H2.5V2.5Z"
            fill={variant === 'brand' ? `url(#${gradId})` : 'currentColor'}
          />
        </svg>
      )
    }

    case 'jetpack-compose': {
      const gradTop = `${uid}-compose-top`
      const gradRight = `${uid}-compose-right`
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={`flex-shrink-0 ${className}`}
          aria-hidden="true"
        >
          {variant === 'brand' ? (
            <>
              <defs>
                <linearGradient id={gradTop} x1="12" y1="2" x2="12" y2="12" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
                <linearGradient id={gradRight} x1="12" y1="9" x2="21" y2="21" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#3DDC84" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
              <path d="M12 2.2L20.5 7.1V13.3L12 8.4L3.5 13.3V7.1L12 2.2Z" fill={`url(#${gradTop})`} />
              <path d="M12 11.4L20.5 16.3V17.4L12 22.3L3.5 17.4V16.3L12 11.4Z" fill="#0EA5E9" fillOpacity="0.9" />
              <path d="M12 8.4L20.5 13.3V17.1L12 12.2L3.5 17.1V13.3L12 8.4Z" fill={`url(#${gradRight})`} />
            </>
          ) : (
            <>
              <path d="M12 2.5L20.5 7.2L12 11.9L3.5 7.2L12 2.5Z" fill="currentColor" />
              <path d="M3.5 11.9L12 16.6L20.5 11.9" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3.5 16.5L12 21.2L20.5 16.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
            </>
          )}
        </svg>
      )
    }

    case 'coroutines-internals': {
      const gradId = `${uid}-coro-grad`
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={`flex-shrink-0 ${className}`}
          aria-hidden="true"
        >
          {variant === 'brand' && (
            <defs>
              <linearGradient id={gradId} x1="2" y1="4" x2="22" y2="20" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#3DDC84" />
              </linearGradient>
            </defs>
          )}
          <path
            d="M3 8.5C5.5 5 8.5 5 11 8.5C13.5 12 16.5 12 19.5 8.5"
            stroke={variant === 'brand' ? `url(#${gradId})` : 'currentColor'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M4.5 15.5C7 12 10 12 12.5 15.5C15 19 18 19 21 15.5"
            stroke={variant === 'brand' ? `url(#${gradId})` : 'currentColor'}
            strokeWidth="2.2"
            strokeLinecap="round"
            opacity="0.88"
          />
          <circle cx="19.5" cy="8.5" r="2" fill={variant === 'brand' ? '#3DDC84' : 'currentColor'} />
          <circle cx="4.5" cy="15.5" r="2" fill={variant === 'brand' ? '#38BDF8' : 'currentColor'} />
        </svg>
      )
    }

    case 'dependency-injection':
      return <GitBranch size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'android-internals':
      return <Smartphone size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'architecture-patterns':
      return <Compass size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'database-offline':
      return <Database size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'networking-api':
      return <Network size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'background-workmanager':
      return <Clock3 size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'security-apk':
      return <Lock size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'memory-leaks':
      return <Activity size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'testing-quality':
      return <FlaskConical size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'machine-coding':
      return <Terminal size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'system-design':
      return <Boxes size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'advanced-android':
      return <Layers size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'performance-optimization':
      return <Gauge size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'dsa-algorithms':
      return <Binary size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'career-interview':
      return <Award size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'ai-for-android':
      return <Bot size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    case 'threadpool':
      return <Cpu size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
    default:
      return <BookOpen size={size} className={`flex-shrink-0 ${className}`} aria-hidden="true" />
  }
}
