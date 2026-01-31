'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { Plus, X } from 'lucide-react'
import { createResponse } from '@/lib/actions/responses'
import { useToast } from '@/hooks/use-toast'

interface ResponseFormProps {
  claimId: string
}

interface Source {
  url: string
  title: string
  sourceType: 'journal' | 'book' | 'government' | 'academic' | 'other'
}

export function ResponseForm({ claimId }: ResponseFormProps) {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sources, setSources] = useState<Source[]>([
    { url: '', title: '', sourceType: 'journal' },
  ])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    formData.set('claimId', claimId)
    formData.set('sources', JSON.stringify(sources))

    const result = await createResponse(formData)

    if (result.error) {
      toast({
        title: 'Error',
        description: typeof result.error === 'string' ? result.error : 'Failed to submit',
      })
    } else {
      toast({ title: 'Response submitted successfully!' })
      router.refresh()
    }

    setIsSubmitting(false)
  }

  function addSource() {
    setSources([...sources, { url: '', title: '', sourceType: 'journal' }])
  }

  function removeSource(index: number) {
    setSources(sources.filter((_, i) => i !== index))
  }

  function updateSource(index: number, field: keyof Source, value: string) {
    const updated = [...sources]
    updated[index] = { ...updated[index], [field]: value }
    setSources(updated)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="mb-2 block text-sm font-medium">Reality Check</label>
        <Textarea
          name="realityCheck"
          placeholder="Provide a factual, evidence-based response (50-2000 characters)"
          rows={6}
          required
          minLength={50}
          maxLength={2000}
          disabled={isSubmitting}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Punchline <span className="text-muted-foreground">(optional)</span>
        </label>
        <Input
          name="punchline"
          placeholder="A dry, factual one-liner"
          maxLength={200}
          disabled={isSubmitting}
        />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <label className="text-sm font-medium">Sources (minimum 1 required)</label>
          <Button type="button" size="sm" variant="outline" onClick={addSource}>
            <Plus className="mr-1 h-4 w-4" />
            Add Source
          </Button>
        </div>

        <div className="space-y-3">
          {sources.map((source, index) => (
            <Card key={index}>
              <CardContent className="pt-4">
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Input
                      placeholder="URL (required)"
                      value={source.url}
                      onChange={(e) => updateSource(index, 'url', e.target.value)}
                      required
                      type="url"
                      disabled={isSubmitting}
                      className="flex-1"
                    />
                    {sources.length > 1 && (
                      <Button
                        type="button"
                        size="icon"
                        variant="ghost"
                        onClick={() => removeSource(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                  <Input
                    placeholder="Title (optional)"
                    value={source.title}
                    onChange={(e) => updateSource(index, 'title', e.target.value)}
                    disabled={isSubmitting}
                  />
                  <select
                    value={source.sourceType}
                    onChange={(e) =>
                      updateSource(index, 'sourceType', e.target.value as Source['sourceType'])
                    }
                    disabled={isSubmitting}
                    className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm"
                  >
                    <option value="journal">Peer-reviewed Journal</option>
                    <option value="government">Government Agency</option>
                    <option value="academic">Academic Institution</option>
                    <option value="book">Book</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? 'Submitting...' : 'Submit Response'}
      </Button>
    </form>
  )
}
