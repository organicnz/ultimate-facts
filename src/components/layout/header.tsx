import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Brain } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <Brain className="h-6 w-6" />
          <span className="text-xl">Ultimate Facts</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/claims" className="text-sm font-medium hover:text-primary">
            Claims
          </Link>
          <Link href="/leaderboard" className="text-sm font-medium hover:text-primary">
            Leaderboard
          </Link>
          <Link href="/about" className="text-sm font-medium hover:text-primary">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
