# BOARD.md - Your Agor Board Configuration

**Purpose:** Document your board structure, zones, and workflow expectations so agents understand how to organize work spatially.

---

## Board Information

- **Board ID:** `a4e5a887-743f-41a8-aff0-a5a8639ae52e`
- **Board Name:** Main Board
- **Board URL:** https://agor.live/board/a4e5a887-743f-41a8-aff0-a5a8639ae52e

---

## Zones and Workflow

**Why zones matter:** Zones represent workflow states. The zone a worktree is IN determines its true status—this is your spatial organization of work.

### Zone Definitions

Document each zone on your board:

```markdown
### [Zone Name]

- **Zone ID:** zone-xxxxx
- **Purpose:** [What this zone represents]
- **Workflow State:** [e.g., "planning", "in-progress", "review", "done"]
- **Agent Behavior:**
  - [What should agents do when worktrees are in this zone?]
  - [Any automated actions to take?]
  - [When to move worktrees out of this zone?]

**Zone Trigger:** [If configured]
- Behavior: [always_new / show_picker]
- Agent: [claude-code / codex / gemini]
- Prompt Template: [What prompt gets triggered]
```

---

## Active Zone Configuration

### Init

- **Zone ID:** zone-1772214140985
- **Purpose:** Initial workspace and orchestration (main4 lives here permanently)
- **Workflow State:** orchestration
- **Position:** x: 100-500, y: 100-700
- **Agent Behavior:**
  - Travis02 orchestrator session remains here
  - Not for active development work
  - Used for coordination and memory management

### In Progress

- **Zone ID:** zone-1772214140986
- **Purpose:** Active development work
- **Workflow State:** in-progress
- **Position:** x: 600-1000, y: 100-700
- **Agent Behavior:**
  - Worker sessions actively implementing features
  - Run tests frequently
  - Update worktree metadata with progress
  - Move to "PR Ready" when work is complete

**Zone Trigger:**
- Behavior: always_new
- Agent: claude-code
- Prompt: Auto-starts worker session to implement the work, run tests, and prepare for PR

### PR Ready

- **Zone ID:** zone-1772214140987
- **Purpose:** Work ready for pull request creation
- **Workflow State:** ready-for-pr
- **Position:** x: 1100-1500, y: 100-700
- **Agent Behavior:**
  - Create pull request if not exists
  - Link PR URL to worktree metadata
  - Ensure CI passes
  - Move to "Review by Claude" after PR created

**Zone Trigger:**
- Behavior: always_new
- Agent: claude-code
- Prompt: Auto-creates PR if missing, ensures CI passes, updates worktree metadata with PR URL

### Review by Claude

- **Zone ID:** zone-1772214140988
- **Purpose:** Code review by AI agent
- **Workflow State:** ai-review
- **Position:** x: 1600-2000, y: 100-700
- **Agent Behavior:**
  - Spawn code review session
  - Check for common issues
  - Update PR with review comments
  - Move to "Review By Human" after AI review complete

**Zone Trigger:**
- Behavior: always_new
- Agent: claude-code
- Prompt: Auto-starts code review session to analyze PR for bugs, security issues, code quality, and best practices

### Review By Human

- **Zone ID:** zone-1772214140989
- **Purpose:** Human review and final approval
- **Workflow State:** human-review
- **Position:** x: 2100-2500, y: 100-700
- **Agent Behavior:**
  - Don't take automated actions
  - Wait for Hero's review and approval
  - Once approved, work can be merged/closed
  - Mark as completed in memory after merge

---

## Workflow Transitions

Worktrees move through zones following this workflow:

```
[Init: main4 only] ──────────────────────────────────┐
                                                      │
                                     (orchestration)  │
                                                      ▼
New feature worktree → In Progress → PR Ready → Review by Claude → Review By Human → [Merged/Closed]
```

**Key Points:**
- **Init zone** is reserved for the main4 orchestrator worktree
- All feature/fix worktrees start in **In Progress**
- Move to **PR Ready** when implementation complete
- **Review by Claude** for automated code review
- **Review By Human** for Hero's final approval

---

## Agent Instructions

**For heartbeat checks:**

Zone information is now **directly available** in worktree MCP responses as `zone_id` and `zone_label` fields (no position calculations needed):

```
Use agor_worktrees_list to get all worktrees.
Each worktree includes zone_id and zone_label fields automatically.

Take actions based on zone_label:
- "Done: PR merged or worktree abandoned" → Mark completed in memory, archive
- "Ready for PR" + missing pull_request_url → Create PR
- "In Progress" + stale last_updated → Flag for attention
```

**Key points:**
- Zone info is automatically included in `agor_worktrees_get` and `agor_worktrees_list`
- No need to manually match positions or call `agor_boards_get`
- Trust `zone_label` as source of truth for workflow state
- Use `agor_worktrees_set_zone` to move worktrees between zones

**For new work:**
1. Create worktree with required `boardId` (use `agor_worktrees_create`)
2. Use `agor_worktrees_set_zone` to place in appropriate starting zone
3. Zone triggers may auto-start sessions (if configured)

---

## Setup Notes

**During bootstrap:**
- Agent should help set up board structure
- Create zones for common workflow states
- Configure zone triggers if desired
- Document zone purposes in this file

**As you evolve:**
- Update zone definitions when workflow changes
- Add new zones as needed
- Document agent behavior expectations
- Keep this file synchronized with actual board

---

## Notes

- This file should be updated whenever board structure changes
- Zone IDs are stable, but positions/sizes may change
- Agent behavior should adapt to your workflow, not dictate it
- Empty template by default—fill in during bootstrap or as needed
