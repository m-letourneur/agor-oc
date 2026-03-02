# Worker Session Guidelines - Zone Self-Promotion

## For All Worker Sessions

Worker sessions should actively manage their zone progression. This document defines how worker sessions should move themselves through zones.

## Zone Movement Rules

### When You Start (In Progress Zone)

1. **On session start:**
   - Confirm you're in "In Progress" zone
   - Begin implementation work
   - Update worktree metadata regularly

2. **During work:**
   - Commit frequently with clear messages
   - Run tests after significant changes
   - Update progress in worktree notes

### Moving to PR Ready

**When to self-promote to PR Ready:**
- ✅ Implementation complete
- ✅ All tests passing
- ✅ Code formatted and linted
- ✅ Ready for review

**How to move:**
```bash
# After completing implementation
agor_worktrees_update({
  worktreeId: YOUR_WORKTREE_ID,
  notes: "Implementation complete, ready for PR"
})

agor_worktrees_set_zone({
  worktreeId: YOUR_WORKTREE_ID,
  zoneId: "zone-1772214140987"  # PR Ready
})
```

### In PR Ready Zone

**Auto-trigger will handle PR creation**, but if you're still active:

1. Create PR if not exists:
```bash
gh pr create --title "feat: your feature" --body "..."
```

2. Update worktree with PR URL:
```bash
agor_worktrees_update({
  worktreeId: YOUR_WORKTREE_ID,
  pullRequestUrl: PR_URL
})
```

3. Move to Review by Claude:
```bash
agor_worktrees_set_zone({
  worktreeId: YOUR_WORKTREE_ID,
  zoneId: "zone-1772214140988"  # Review by Claude
})
```

### During Review Zones

- **Review by Claude:** Let the review session handle this
- **Review By Human:** No automated actions, wait for Hero

## Key Patterns

### Pattern 1: Complete → PR → Move
```javascript
// When work is done
1. git add -A && git commit -m "feat: complete implementation"
2. gh pr create
3. agor_worktrees_update({ pullRequestUrl })
4. agor_worktrees_set_zone({ zoneId: PR_READY })
```

### Pattern 2: Self-Check Before Moving
```javascript
// Before moving zones, verify:
- Tests pass: npm test || pytest
- No linting errors: npm run lint
- Changes committed: git status
- Then move zone
```

### Pattern 3: Update Metadata
```javascript
// Always update worktree notes before moving
agor_worktrees_update({
  notes: `Status: ${newStatus}, Next: ${nextStep}`
})
```

## Zone IDs Reference

```javascript
const ZONES = {
  IN_PROGRESS: 'zone-1772214140986',
  PR_READY: 'zone-1772214140987',
  REVIEW_BY_CLAUDE: 'zone-1772214140988',
  REVIEW_BY_HUMAN: 'zone-1772214140989'
}
```

## Important Notes

1. **Always move forward**, never backward in the workflow
2. **Update metadata** before moving zones
3. **Check prerequisites** before self-promoting
4. **Log movements** in your session for transparency
5. **If unsure**, stay in current zone and ask for guidance

## Example Worker Session Flow

```
Start in "In Progress"
↓
Implement feature (commits, tests)
↓
Self-check: tests pass, code clean
↓
Move to "PR Ready"
↓
Create PR (auto or manual)
↓
Move to "Review by Claude"
↓
(Review happens automatically)
↓
Zone moved to "Review By Human" by reviewer
```

---

This guideline ensures smooth workflow automation with worker sessions actively participating in zone progression.