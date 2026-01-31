# UI Specifications

## Design System

### Visual Identity

**Brand Personality:**
- Intellectual, not preachy
- Confident, not arrogant
- Humorous, not cruel
- Clean, not sterile

**Color Palette:**
```
Primary:    #2563EB (Electric Blue)
Secondary:  #FBBF24 (Warm Yellow)
Background: #FFFFFF (White) / #1F2937 (Dark Gray)
Text:       #111827 (Near Black) / #F9FAFB (Off White)
Success:    #10B981 (Green)
Warning:    #F59E0B (Orange)
Error:      #EF4444 (Red)
```

**Typography:**
- Headings: Inter Bold
- Body: Inter Regular
- Monospace: JetBrains Mono (for sources)

**Spacing Scale:**
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

---

## Component Specifications

### 1. Claim Card (Main Feed)

**Layout:**
```
┌─────────────────────────────────────────┐
│ ▲ 14.2k  ⬇                              │
│                                         │
│ ❝ Prayer heals the sick ❞               │
│                                         │
│ ➜ Reality:                              │
│ Large clinical trials show no           │
│ measurable benefit of intercessory      │
│ prayer on patient outcomes.             │
│                                         │
│ 🏷 Christianity • Miracles • Medicine   │
│ 💬 612 replies  🔗 3 sources  😂 Humor  │
│                                         │
│ Posted by @username • 2 hours ago       │
└─────────────────────────────────────────┘
```

**States:**
- Default
- Hover (subtle shadow)
- Voted (highlight vote button)
- Flagged (yellow border)

**Interactions:**
- Click card → Navigate to detail page
- Click vote → Update score (auth required)
- Click tags → Filter by tag
- Click username → View profile

---

### 2. Claim Detail Page

**Layout:**
```
┌─────────────────────────────────────────┐
│ ← Back to Feed                          │
├─────────────────────────────────────────┤
│                                         │
│ ▲ 14.2k                                 │
│   ⬇                                     │
│                                         │
│ CLAIM                                   │
│ ❝ Prayer heals the sick ❞               │
│                                         │
│ POPULAR BECAUSE                         │
│ Used to explain recovery, justify       │
│ faith healing, and dismiss medical      │
│ outcomes.                               │
│                                         │
│ REALITY                                 │
│ Double-blind studies involving cardiac  │
│ patients show no statistically          │
│ significant effect of prayer. Patients  │
│ told they were prayed for experienced   │
│ higher anxiety.                         │
│                                         │
│ PUNCHLINE                               │
│ Turns out recovery prefers medicine.    │
│                                         │
│ SOURCES                                 │
│ • STEP Trial (2006)                     │
│ • American Heart Association            │
│                                         │
│ 🏷 Christianity • Miracles • Medicine   │
│                                         │
│ Posted by @username • 2 hours ago       │
│ Last edited: Never                      │
├─────────────────────────────────────────┤
│ 💬 612 COMMENTS                         │
│                                         │
│ Sort by: [Best ▼] [New] [Controversial] │
│                                         │
│ [Comment thread components below]       │
└─────────────────────────────────────────┘
```

---

### 3. Submit Claim Form

**Layout:**
```
┌─────────────────────────────────────────┐
│ Submit Ultimate Fact                    │
├─────────────────────────────────────────┤
│                                         │
│ RELIGIOUS CLAIM *                       │
│ ┌─────────────────────────────────────┐ │
│ │ e.g. "Prayer heals the sick"        │ │
│ └─────────────────────────────────────┘ │
│ Keep it short and clear (120 chars max) │
│                                         │
│ REALITY RESPONSE *                      │
│ ┌─────────────────────────────────────┐ │
│ │                                     │ │
│ │ 2-4 neutral, factual sentences      │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│ No personal attacks. Focus on evidence. │
│                                         │
│ PUNCHLINE (optional)                    │
│ ┌─────────────────────────────────────┐ │
│ │ Dry humor encouraged                │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ SOURCES * (at least 1)                  │
│ ┌─────────────────────────────────────┐ │
│ │ https://example.com/study           │ │
│ └─────────────────────────────────────┘ │
│ [+ Add another source]                  │
│                                         │
│ Prefer: Peer-reviewed journals, NASA,   │
│ NIH, WHO, academic institutions         │
│                                         │
│ TAGS                                    │
│ [x] Christianity  [ ] Islam             │
│ [x] Miracles      [x] Medicine          │
│ [ ] History       [ ] Science           │
│                                         │
│ ☑ I am attacking claims, not people     │
│                                         │
│ [Cancel]  [Preview]  [Submit]           │
└─────────────────────────────────────────┘
```

**Validation:**
- Title: 10-120 characters
- Reality: 50-1000 characters
- Punchline: 0-200 characters
- Sources: At least 1 valid URL
- Tags: At least 1 selected
- Checkbox: Must be checked

---

### 4. Leaderboard Filters

**Top Navigation Bar:**
```
┌─────────────────────────────────────────┐
│ 🧠 ULTIMATE FACTS                       │
│ Religious claims, answered by reality.  │
├─────────────────────────────────────────┤
│ [🔥 Trending] [🕰 New] [🏆 Top]         │
│ [🎯 Controversial] [💬 Most Discussed]  │
│                                         │
│ Filter by tag:                          │
│ [All] [Science] [History] [Ethics]      │
│ [Christianity] [Islam] [Creationism]    │
│                                         │
│ [Search claims...]          [+ Submit]  │
└─────────────────────────────────────────┘
```

**Sort Options:**
- **Trending:** Hot algorithm (recent + popular)
- **New:** Chronological
- **Top:** All-time highest score
- **Controversial:** High engagement, mixed votes
- **Most Discussed:** Most comments

---

### 5. Comment Thread

**Layout:**
```
┌─────────────────────────────────────────┐
│ @username • 1 hour ago • 42 points      │
│                                         │
│ This is a top-level comment with        │
│ thoughtful analysis and sources.        │
│                                         │
│ ▲ ⬇ Reply Share Report                  │
│                                         │
│   ┌───────────────────────────────────┐ │
│   │ @replier • 30 min ago • 12 points │ │
│   │                                   │ │
│   │ This is a nested reply.           │ │
│   │                                   │ │
│   │ ▲ ⬇ Reply Share Report            │ │
│   └───────────────────────────────────┘ │
└─────────────────────────────────────────┘
```

**Features:**
- Nested up to 5 levels
- Collapse/expand threads
- Vote on comments
- Report inappropriate content
- Edit within 15 minutes (shows "edited" badge)

---

### 6. User Profile

**Layout:**
```
┌─────────────────────────────────────────┐
│ [Avatar]  @username                     │
│           Reputation: 1,247 (Veteran)   │
│           Member since: Jan 2024        │
│                                         │
│ Bio: Fact-checker and science educator  │
│                                         │
│ [Claims: 23] [Comments: 156] [Votes: 892]│
│                                         │
│ ─────────────────────────────────────── │
│                                         │
│ TOP CLAIMS                              │
│ [Claim cards sorted by score]           │
│                                         │
│ RECENT ACTIVITY                         │
│ [Activity feed]                         │
└─────────────────────────────────────────┘
```

---

### 7. Special Leaderboards

**Sidebar Widgets:**

```
┌─────────────────────────────┐
│ 🔥 MOST REPEATED CLAIMS     │
├─────────────────────────────┤
│ 1. "It's just a theory"     │
│ 2. "Morality comes from God"│
│ 3. "Prayer works"           │
│ 4. "You need faith"         │
│ 5. "Bible is historically..." │
└─────────────────────────────┘

┌─────────────────────────────┐
│ 😂 BEST PUNCHLINES          │
├─────────────────────────────┤
│ "Gravity never checks your  │
│  religion."                 │
│                             │
│ "Wheelchairs are returned.  │
│  Missing limbs never show." │
└─────────────────────────────┘
```

---

## Responsive Design

### Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Mobile Adaptations
- Single column layout
- Hamburger menu
- Simplified filters (dropdown)
- Swipe gestures for voting
- Bottom navigation bar

---

## Accessibility

### Requirements
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- High contrast mode
- Focus indicators
- Alt text for all images
- ARIA labels

### Keyboard Shortcuts
- `/` - Focus search
- `n` - New claims
- `t` - Trending
- `j/k` - Navigate claims
- `u` - Upvote
- `d` - Downvote
- `c` - Comment
- `?` - Show shortcuts

---

## Loading States

### Skeleton Screens
Use for:
- Initial page load
- Infinite scroll
- Filter changes

### Spinners
Use for:
- Form submissions
- Vote updates
- Comment posting

### Progress Bars
Use for:
- File uploads
- Multi-step forms

---

## Empty States

### No Claims Found
```
🔍 No claims match your filters

Try:
• Removing some filters
• Searching different keywords
• Submitting a new claim
```

### No Comments Yet
```
💬 No comments yet

Be the first to share your thoughts!
[Add Comment]
```

---

## Error States

### 404 - Claim Not Found
```
😕 This claim doesn't exist

It may have been removed or never existed.
[← Back to Feed]
```

### 500 - Server Error
```
⚠️ Something went wrong

We're working on it. Try refreshing the page.
[Refresh]
```

### Rate Limited
```
⏱ Slow down there!

You've submitted too many claims recently.
Try again in 30 minutes.
```

---

## Animations

### Micro-interactions
- Vote button: Scale + color change (150ms)
- Card hover: Lift shadow (200ms)
- Comment collapse: Slide up (300ms)
- Toast notifications: Slide in from top (250ms)

### Page Transitions
- Route changes: Fade (150ms)
- Modal open: Scale + fade (200ms)
- Dropdown: Slide down (150ms)

---

## Dark Mode

### Color Adjustments
```
Background: #1F2937 → #111827
Cards:      #FFFFFF → #1F2937
Text:       #111827 → #F9FAFB
Borders:    #E5E7EB → #374151
```

### Toggle
- System preference detection
- Manual override
- Persisted in localStorage
