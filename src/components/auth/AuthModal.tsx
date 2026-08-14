import { useEffect, useState, type FormEvent } from 'react'
import { useAuth } from '../../context/AuthContext'

type AuthMode = 'signin' | 'signup'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: () => void
}

interface FormErrors {
  name?: string
  email?: string
  password?: string
}

export function AuthModal({ isOpen, onClose, onSuccess }: AuthModalProps) {
  const { login } = useAuth()
  const [mode, setMode] = useState<AuthMode>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen) {
      setMode('signin')
      setName('')
      setEmail('')
      setPassword('')
      setErrors({})
    }
  }, [isOpen])

  const validate = (): boolean => {
    const nextErrors: FormErrors = {}

    if (mode === 'signup' && !name.trim()) {
      nextErrors.name = 'Name is required.'
    }

    if (!email.trim()) {
      nextErrors.email = 'Email is required.'
    }

    if (!password.trim()) {
      nextErrors.password = 'Password is required.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!validate()) return

    login({
      email: email.trim(),
      password: password.trim(),
      name: mode === 'signup' ? name.trim() : undefined,
    })

    onSuccess?.()
    onClose()
  }

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode)
    setErrors({})
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        aria-label="Close sign in dialog"
        onClick={onClose}
        className="absolute inset-0 bg-midnight-deep/70 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
        className="glass-panel relative w-full max-w-md overflow-hidden rounded-2xl shadow-2xl transition-all duration-200"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-amber-glow/5 via-transparent to-transparent pointer-events-none" aria-hidden="true" />

        <div className="relative p-6 sm:p-8">
          <div className="mb-6 text-center">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-amber-glow">Sonora</p>
            <h2 id="auth-modal-title" className="mt-2 font-serif text-2xl font-semibold text-text-primary">
              {mode === 'signin' ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="mt-1 font-sans text-sm text-text-secondary">
              {mode === 'signin'
                ? 'Sign in to continue your listening journey.'
                : 'Join Sonora and unlock your luxury audiobook library.'}
            </p>
          </div>

          <div className="mb-6 flex rounded-xl bg-midnight-elevated/80 p-1 ring-1 ring-midnight-border">
            <button
              type="button"
              onClick={() => switchMode('signin')}
              className={`flex-1 rounded-lg px-3 py-2 font-sans text-sm font-medium transition-all ${
                mode === 'signin'
                  ? 'bg-amber-glow text-midnight-deep shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode('signup')}
              className={`flex-1 rounded-lg px-3 py-2 font-sans text-sm font-medium transition-all ${
                mode === 'signup'
                  ? 'bg-amber-glow text-midnight-deep shadow-sm'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {mode === 'signup' && (
              <div>
                <label htmlFor="auth-name" className="mb-1.5 block font-sans text-sm text-text-secondary">
                  Full name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value)
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  className={`w-full rounded-xl border bg-midnight-deep/60 px-4 py-3 font-sans text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-amber-glow/50 focus:ring-2 focus:ring-amber-glow/20 ${
                    errors.name ? 'border-red-400/60' : 'border-midnight-border'
                  }`}
                  placeholder="Alexandra Reed"
                />
                {errors.name && <p className="mt-1.5 font-sans text-xs text-red-400">{errors.name}</p>}
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="mb-1.5 block font-sans text-sm text-text-secondary">
                Email
              </label>
              <input
                id="auth-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                }}
                className={`w-full rounded-xl border bg-midnight-deep/60 px-4 py-3 font-sans text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-amber-glow/50 focus:ring-2 focus:ring-amber-glow/20 ${
                  errors.email ? 'border-red-400/60' : 'border-midnight-border'
                }`}
                placeholder="you@sonora.app"
              />
              {errors.email && <p className="mt-1.5 font-sans text-xs text-red-400">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="auth-password" className="mb-1.5 block font-sans text-sm text-text-secondary">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
                }}
                className={`w-full rounded-xl border bg-midnight-deep/60 px-4 py-3 font-sans text-sm text-text-primary outline-none transition-colors placeholder:text-text-muted focus:border-amber-glow/50 focus:ring-2 focus:ring-amber-glow/20 ${
                  errors.password ? 'border-red-400/60' : 'border-midnight-border'
                }`}
                placeholder="Enter your password"
              />
              {errors.password && <p className="mt-1.5 font-sans text-xs text-red-400">{errors.password}</p>}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-amber-glow px-4 py-3 font-sans text-sm font-semibold text-midnight-deep transition-transform hover:scale-[1.01] active:scale-[0.99] amber-glow"
            >
              {mode === 'signin' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          <button
            type="button"
            onClick={onClose}
            className="mt-4 w-full font-sans text-sm text-text-muted transition-colors hover:text-text-secondary"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}
