export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          username: string
          reputation: number
          role: 'user' | 'moderator' | 'admin'
          avatar_url: string | null
          bio: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          username: string
          reputation?: number
          role?: 'user' | 'moderator' | 'admin'
          avatar_url?: string | null
          bio?: string | null
        }
        Update: {
          username?: string
          reputation?: number
          role?: 'user' | 'moderator' | 'admin'
          avatar_url?: string | null
          bio?: string | null
        }
      }
      claims: {
        Row: {
          id: string
          title: string
          description: string | null
          user_id: string
          status: 'pending' | 'approved' | 'flagged' | 'removed'
          score: number
          view_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          title: string
          description?: string | null
          user_id: string
          status?: 'pending' | 'approved' | 'flagged' | 'removed'
        }
        Update: {
          title?: string
          description?: string | null
          status?: 'pending' | 'approved' | 'flagged' | 'removed'
        }
      }
      responses: {
        Row: {
          id: string
          claim_id: string
          user_id: string
          reality_check: string
          punchline: string | null
          score: number
          is_accepted: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          claim_id: string
          user_id: string
          reality_check: string
          punchline?: string | null
        }
        Update: {
          reality_check?: string
          punchline?: string | null
          is_accepted?: boolean
        }
      }
      sources: {
        Row: {
          id: string
          response_id: string
          url: string
          title: string | null
          source_type: 'journal' | 'book' | 'government' | 'academic' | 'other'
          created_at: string
        }
        Insert: {
          response_id: string
          url: string
          title?: string | null
          source_type?: 'journal' | 'book' | 'government' | 'academic' | 'other'
        }
        Update: {
          url?: string
          title?: string | null
          source_type?: 'journal' | 'book' | 'government' | 'academic' | 'other'
        }
      }
      votes: {
        Row: {
          id: string
          votable_type: 'claim' | 'response' | 'comment'
          votable_id: string
          user_id: string
          vote: number
          created_at: string
        }
        Insert: {
          votable_type: 'claim' | 'response' | 'comment'
          votable_id: string
          user_id: string
          vote: number
        }
        Update: {
          vote?: number
        }
      }
      comments: {
        Row: {
          id: string
          response_id: string
          user_id: string
          content: string
          score: number
          parent_id: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          response_id: string
          user_id: string
          content: string
          parent_id?: string | null
        }
        Update: {
          content?: string
        }
      }
      tags: {
        Row: {
          id: string
          name: string
          slug: string
          description: string | null
          created_at: string
        }
        Insert: {
          name: string
          slug: string
          description?: string | null
        }
        Update: {
          name?: string
          slug?: string
          description?: string | null
        }
      }
      claim_tags: {
        Row: {
          claim_id: string
          tag_id: string
        }
        Insert: {
          claim_id: string
          tag_id: string
        }
        Update: never
      }
    }
  }
}
