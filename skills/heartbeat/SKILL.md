# Heartbeat Skill - Automated Workflow Management

## Purpose
Monitor worktrees and automatically move them through workflow zones based on their state.

## When to Use
- Run every 15-30 minutes as a heartbeat check
- After major operations to sync state
- When requested by Hero to check workflow status

## Prerequisites
- Agor MCP access
- Board with zones configured
- Git CLI for checking PR status

## Steps

### 1. Scan All Worktrees
```javascript
const worktrees = await agor.worktrees.list()
```

### 2. For Each Worktree, Check State and Move

**In Progress → PR Ready**
- Check if implementation is marked complete (via session status or git commits)
- Check for recent commits
- If ready, move to PR Ready zone

**PR Ready → Review by Claude**
- Check if PR exists (`worktree.pull_request_url`)
- Check CI status (`gh pr checks`)
- If PR exists and CI passing, move to Review by Claude

**Review by Claude → Review By Human**
- Check if review session completed
- Check for review comments on PR
- If review done, move to Review By Human

### 3. Report Status
Log all movements and any stuck worktrees that need attention.

## Error Handling
- If zone move fails, log but continue
- If PR creation fails, flag for manual intervention
- Track failed moves in memory for retry

## Related Skills
- `worktree-ops/cleanup` - Clean up stale worktrees
- `session-spawn/review` - Spawn review sessions