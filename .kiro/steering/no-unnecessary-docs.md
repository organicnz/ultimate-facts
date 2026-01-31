# Documentation Creation Policy

## Critical Rule: Avoid Unnecessary Documentation

**DO NOT create new markdown files to summarize your work or document your process unless they are explicitly requested by the user.**

This includes:
- Summary files after completing tasks
- Work logs or activity reports
- Process documentation
- Implementation notes
- Change logs (unless part of the project)
- Status reports

## Why This Matters

Creating unsolicited documentation is:
- **Wasteful** - Uses tokens and time unnecessarily
- **Noisy** - Clutters the workspace with files the user didn't ask for
- **Pointless** - The user can see what you did in the conversation

## What You Should Do Instead

### After Completing Work
- Provide a **brief verbal summary** (2-3 sentences max)
- State what was accomplished
- Do NOT create a markdown file about it

### Example - Good Response
```
Done! I've implemented the fact generation API endpoint with rate limiting and input validation. The endpoint is ready to use at /api/facts/generate.
```

### Example - Bad Response (Don't Do This)
```
I've created a summary document at docs/implementation-summary.md 
that details all the changes I made...
```

## When Documentation IS Appropriate

You SHOULD create documentation files when:
1. **Explicitly requested** - User asks for documentation
2. **Part of the spec** - Tasks include "Document API endpoints"
3. **Project standards** - README, CONTRIBUTING.md for open source
4. **Code comments** - JSDoc, inline comments in code
5. **API documentation** - OpenAPI specs, API reference docs
6. **User guides** - When specifically asked to create them

## Existing Documentation Structure

The project already has:
- `docs/` - Project documentation
- `.kiro/specs/` - Feature specifications
- `.kiro/steering/` - Development guidelines
- `README.md` - Project overview

Only add to these when explicitly requested or when it's part of a task.

## Summary Guidelines

When summarizing your work:
- **Keep it minimal** - 2-3 sentences maximum
- **Be specific** - What was done, not how
- **No bullet lists** - Unless showing options to the user
- **No markdown files** - Just speak directly to the user

## Remember

The conversation history is the documentation of what you did. The user doesn't need you to create files that duplicate this information.

**If in doubt, don't create a doc file. Just tell the user what you did.**
