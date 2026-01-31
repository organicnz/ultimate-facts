'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { createClaim } from '@/lib/actions/claims'
import { DEFAULT_TAGS } from '@/lib/constants'
import { useToast } from '@/hooks/use-toast'

export function ClaimForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    
    // Add selected tags to formData
    selectedTags.forEach((tag) => {
      formData.append('tags', tag)
    })

    const result = await createClaim(formData)

    if (result?.error) {
      toast({
        title: 'Error',
        description: typeof result.error === 'string' ? result.error : 'Failed to submit claim',
      })
      setIsSubmitting(false)
    } else {
      toast({ title: 'Claim submitted successfully!' })
      // Redirect happens in the action
    }
  }

  function toggleTag(tag: string) {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="title" className="mb-2 block text-sm font-medium">
          Religious Claim <span className="text-destructive">*</span>
        </label>
        <Input
          id="title"
          name="title"
          placeholder='e.g., "Prayer heals the sick"'
          required
          minLength={10}
          maxLength={200}
          disabled={isSubmitting}
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Keep it short and clear (10-200 characters)
        </p>
      </div>

      <div>
        <label htmlFor="description" className="mb-2 block text-sm font-medium">
          Context <span className="text-muted-foreground">(optional)</span>
        </label>
        <Textarea
          id="description"
          name="description"
          placeholder="Provide additional context about where this claim is commonly used or why it matters"
          rows={4}
          maxLength={1000}
          disabled={isSubmitting}
        />
        <p className="mt-1 text-xs text-muted-foreground">Max 1000 characters</p>
      </div>

      <div>
        <label className="mb-3 block text-sm font-medium">
          Tags <span className="text-destructive">*</span>
        </label>
        <Card>
          <CardContent className="pt-4">
            <div className="flex flex-wrap gap-2">
              {DEFAULT_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleTag(tag)}
                  disabled={isSubmitting}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    selectedTags.includes(tag)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
        <p className="mt-2 text-xs text-muted-foreground">
          Select 1-5 tags ({selectedTags.length} selected)
        </p>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="agreement"
          required
          disabled={isSubmitting}
          className="h-4 w-4 rounded border-gray-300"
        />
        <label htmlFor="agreement" className="text-sm">
          I understand this platform attacks claims, not people
        </label>
      </div>

      <div className="flex gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isSubmitting || selectedTags.length === 0}
          className="flex-1"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Claim'}
        </Button>
      </div>
    </form>
  )
}
