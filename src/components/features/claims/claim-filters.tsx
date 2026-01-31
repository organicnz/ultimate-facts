'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface ClaimFiltersProps {
  currentSort: string
  currentTag?: string
}

const sortOptions = [
  { value: 'trending', label: '🔥 Trending' },
  { value: 'new', label: '🕐 New' },
  { value: 'top', label: '🏆 Top' },
  { value: 'controversial', label: '⚡ Controversial' },
]

export function ClaimFilters({ currentSort, currentTag }: ClaimFiltersProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  function updateSort(sort: string) {
    const params = new URLSearchParams(searchParams.toString())
    params.set('sort', sort)
    router.push(`/claims?${params.toString()}`)
  }

  return (
    <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
      {sortOptions.map((option) => (
        <Button
          key={option.value}
          variant={currentSort === option.value ? 'default' : 'outline'}
          size="sm"
          onClick={() => updateSort(option.value)}
          className={cn(
            'whitespace-nowrap',
            currentSort === option.value && 'pointer-events-none'
          )}
        >
          {option.label}
        </Button>
      ))}
    </div>
  )
}
