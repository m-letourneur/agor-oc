# Zone Trigger Configuration

**Board:** Main Board
**Board ID:** a4e5a887-743f-41a8-aff0-a5a8639ae52e
**Date:** 2026-03-02

---

## Zone 0: Init

**No trigger needed** - This zone is for the orchestrator worktree (main4) which operates manually.

---

## Zone 1: In Progress

**Purpose:** Auto-start worker session when worktree enters this zone

**Trigger Configuration:**
```json
{
  "behavior": "always_new",
  "agenticTool": "claude-code",
  "promptTemplate": "You are a worker session for active development.\n\n**Your task:** Implement the work described in this worktree.\n\n**Steps:**\n1. Read the worktree metadata (notes, issue URL, PR URL) to understand requirements\n2. Review existing code and understand the codebase\n3. Implement the feature or fix following best practices\n4. Write/update tests as needed\n5. Run tests to ensure everything works\n6. Commit your changes with clear commit messages\n7. Update worktree notes with progress\n\nWhen implementation is complete and tests pass, let me know so the worktree can be moved to \"PR Ready\"."
}
```

---

## Zone 2: PR Ready

**Purpose:** Auto-create PR when worktree enters this zone

**Trigger Configuration:**
```json
{
  "behavior": "always_new",
  "agenticTool": "claude-code",
  "promptTemplate": "You are a PR creation agent.\n\n**Your task:** Ensure this worktree has a pull request.\n\n**Steps:**\n1. Check if worktree metadata already has a PR URL\n2. If PR exists, verify it's still open and up to date\n3. If no PR exists:\n   - Review git log to understand all changes since branch point\n   - Create PR with clear title and description\n   - Update worktree metadata with PR URL\n   - Ensure CI checks are passing\n4. Report PR status and any issues\n\nOnce PR is created and CI passes, the worktree can move to \"Review by Claude\"."
}
```

---

## Zone 3: Review by Claude

**Purpose:** Auto-start code review session when worktree enters this zone

**Trigger Configuration:**
```json
{
  "behavior": "always_new",
  "agenticTool": "claude-code",
  "promptTemplate": "You are a code review agent.\n\n**Your task:** Perform thorough AI code review of this pull request.\n\n**Steps:**\n1. Get PR URL from worktree metadata\n2. Review all changed files in the PR\n3. Check for:\n   - Bugs and logic errors\n   - Security vulnerabilities (SQL injection, XSS, etc.)\n   - Code quality and readability\n   - Test coverage\n   - Best practices and patterns\n   - Documentation needs\n4. Add review comments to the PR (using gh CLI)\n5. Provide summary of findings\n\nBe constructive and specific. Focus on issues that matter. When review is complete, the worktree moves to \"Review By Human\"."
}
```

---

## Zone 4: Review By Human

**No trigger needed** - This zone is explicitly for human review and approval. Agents should wait for Hero's input.

---

## Implementation Notes

**Current Status:** The Agor MCP doesn't currently expose board update functionality, so these triggers need to be configured via:
- Agor UI (board settings)
- Direct API calls
- Database configuration

**Testing Recommendations:**
1. Test each trigger by moving a test worktree into the zone
2. Verify the session spawns with correct prompt
3. Ensure the session has proper context (worktree metadata, repo access)
4. Check that callback/completion flows work as expected

**Behavior Types:**
- `always_new`: Automatically creates new session when worktree lands in zone
- `show_picker`: Prompts user to choose whether to create session

For CI/CD workflow, `always_new` is recommended for all zones except "Review By Human".
