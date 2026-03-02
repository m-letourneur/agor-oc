#!/usr/bin/env node

/**
 * Heartbeat automation for moving worktrees through zones
 * Run this periodically to keep workflow moving
 */

async function runHeartbeat() {
  console.log('🫀 Running workflow heartbeat...');

  // This is pseudo-code showing the logic
  // In practice, use Agor MCP tools

  // 1. Get all worktrees
  const worktrees = await agor.worktrees.list();

  // 2. Get zone IDs from board
  const zones = {
    'In Progress': 'zone-1772214140986',
    'PR Ready': 'zone-1772214140987',
    'Review by Claude': 'zone-1772214140988',
    'Review By Human': 'zone-1772214140989'
  };

  // 3. Check each worktree and move if needed
  for (const worktree of worktrees.data) {

    // Skip orchestrator worktree
    if (worktree.name === 'main4') continue;

    const currentZone = worktree.zone_label;

    // In Progress → PR Ready
    if (currentZone === 'In Progress') {
      // Check if work is complete (look for completion markers)
      const hasRecentCommits = await checkRecentCommits(worktree);
      const sessionComplete = await checkSessionStatus(worktree);

      if (hasRecentCommits && sessionComplete) {
        await moveToZone(worktree.worktree_id, zones['PR Ready']);
        console.log(`✓ Moved ${worktree.name} to PR Ready`);
      }
    }

    // PR Ready → Review by Claude
    else if (currentZone === 'PR Ready') {
      if (worktree.pull_request_url) {
        const ciPassing = await checkCIStatus(worktree.pull_request_url);
        if (ciPassing) {
          await moveToZone(worktree.worktree_id, zones['Review by Claude']);
          console.log(`✓ Moved ${worktree.name} to Review by Claude`);
        }
      }
    }

    // Review by Claude → Review By Human
    else if (currentZone === 'Review by Claude') {
      const reviewComplete = await checkReviewStatus(worktree);
      if (reviewComplete) {
        await moveToZone(worktree.worktree_id, zones['Review By Human']);
        console.log(`✓ Moved ${worktree.name} to Review By Human`);
      }
    }
  }

  console.log('🫀 Heartbeat complete');
}

// Helper functions (implement with actual MCP calls)
async function checkRecentCommits(worktree) {
  // Check git log for recent commits
  return true; // placeholder
}

async function checkSessionStatus(worktree) {
  // Check if session marked work as complete
  return true; // placeholder
}

async function checkCIStatus(prUrl) {
  // Use gh pr checks to verify CI
  return true; // placeholder
}

async function checkReviewStatus(worktree) {
  // Check if review session completed
  return true; // placeholder
}

async function moveToZone(worktreeId, zoneId) {
  // Use agor_worktrees_set_zone
  await agor.worktrees.setZone({ worktreeId, zoneId });
}

// Run if called directly
if (require.main === module) {
  runHeartbeat().catch(console.error);
}

module.exports = { runHeartbeat };