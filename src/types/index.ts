import { Database } from './database'

export type User = Database['public']['Tables']['users']['Row']
export type Claim = Database['public']['Tables']['claims']['Row']
export type Response = Database['public']['Tables']['responses']['Row']
export type Source = Database['public']['Tables']['sources']['Row']
export type Vote = Database['public']['Tables']['votes']['Row']
export type Comment = Database['public']['Tables']['comments']['Row']
export type Tag = Database['public']['Tables']['tags']['Row']

export interface ClaimWithDetails extends Claim {
  user: User
  tags: Tag[]
  response_count: number
  comment_count: number
  top_response?: ResponseWithDetails
  user_vote?: number
}

export interface ResponseWithDetails extends Response {
  user: User
  sources: Source[]
  comment_count: number
  user_vote?: number
}

export interface CommentWithDetails extends Comment {
  user: User
  replies?: CommentWithDetails[]
  user_vote?: number
}

export type SortOption = 'trending' | 'new' | 'top' | 'controversial'
export type TimeFrame = 'day' | 'week' | 'month' | 'year' | 'all'
