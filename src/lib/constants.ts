// App Constants

export const APP_NAME = 'Ultimate Facts'
export const APP_DESCRIPTION = 'Community-driven responses to religious claims, backed by evidence'

// Rate Limits
export const RATE_LIMITS = {
  CLAIMS_PER_DAY: 10,
  RESPONSES_PER_DAY: 50,
  COMMENTS_PER_HOUR: 100,
  VOTES_PER_HOUR: 100,
} as const

// Reputation Thresholds
export const REPUTATION = {
  HIGH_REP_THRESHOLD: 1000,
  HIGH_REP_VOTE_MULTIPLIER: 1.5,
  UPVOTE_POINTS: 10,
  DOWNVOTE_POINTS: -2,
} as const

// Content Limits
export const CONTENT_LIMITS = {
  CLAIM_TITLE_MIN: 10,
  CLAIM_TITLE_MAX: 200,
  CLAIM_DESCRIPTION_MAX: 1000,
  RESPONSE_MIN: 50,
  RESPONSE_MAX: 2000,
  PUNCHLINE_MAX: 200,
  COMMENT_MIN: 10,
  COMMENT_MAX: 2000,
  MIN_SOURCES: 1,
  MAX_TAGS: 5,
} as const

// Scoring
export const SCORING = {
  UPVOTE_WEIGHT: 1.2,
  COMMENT_WEIGHT: 0.3,
  FRESHNESS_BOOST_24H: 50,
  FRESHNESS_BOOST_7D: 20,
} as const

// Tags
export const DEFAULT_TAGS = [
  'Science',
  'History',
  'Ethics',
  'Medicine',
  'Christianity',
  'Islam',
  'Judaism',
  'Creationism',
  'Miracles',
  'End Times',
  'Bible',
  'Prayer',
  'Evolution',
  'Cosmology',
] as const

// Source Types
export const SOURCE_TYPES = [
  'journal',
  'book',
  'government',
  'academic',
  'other',
] as const

// User Roles
export const USER_ROLES = ['user', 'moderator', 'admin'] as const

// Content Status
export const CONTENT_STATUS = ['pending', 'approved', 'flagged', 'removed'] as const
