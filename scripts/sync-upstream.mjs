#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repoRoot = fileURLToPath(new URL("..", import.meta.url));
const upstreams = {
  OpenSpec: {
    prefix: "OpenSpec",
    remote: "openspec-upstream",
    url: "https://github.com/Fission-AI/OpenSpec.git",
    branch: "main",
  },
  mattpocock: {
    prefix: "mattpocock",
    remote: "mattpocock-upstream",
    url: "https://github.com/mattpocock/skills.git",
    branch: "main",
  },
};

const usage = `Usage:
  node scripts/sync-upstream.mjs OpenSpec
  node scripts/sync-upstream.mjs mattpocock
  node scripts/sync-upstream.mjs all

Run from a clean main branch. The script creates local merge commits but never pushes.`;

function git(args, { capture = false, allowFailure = false } = {}) {
  const result = spawnSync("git", args, {
    cwd: repoRoot,
    encoding: "utf8",
    stdio: capture ? ["ignore", "pipe", "pipe"] : "inherit",
  });

  if (result.error) {
    throw new Error(`Unable to run git: ${result.error.message}`);
  }

  if (!allowFailure && result.status !== 0) {
    if (capture && result.stderr) {
      process.stderr.write(result.stderr);
    }
    throw new Error(`git ${args.join(" ")} exited with status ${result.status}.`);
  }

  return result;
}

function gitOutput(args) {
  return git(args, { capture: true }).stdout.trim();
}

function ensureRemote({ remote, url }) {
  const result = git(["remote", "get-url", remote], {
    capture: true,
    allowFailure: true,
  });

  if (result.status !== 0) {
    git(["remote", "add", remote, url]);
    return;
  }

  const actualUrl = result.stdout.trim();
  if (actualUrl !== url) {
    throw new Error(
      `Remote ${remote} points to ${actualUrl}; expected ${url}. Fix it before syncing.`,
    );
  }
}

function sync(name) {
  const upstream = upstreams[name];
  const { prefix, remote, branch } = upstream;

  console.log(`\n=== Syncing ${name} into ${prefix}/ ===`);
  ensureRemote(upstream);

  const before = gitOutput(["rev-parse", "HEAD"]);
  const result = git(
    [
      "subtree",
      "pull",
      `--prefix=${prefix}`,
      remote,
      branch,
      "--squash",
      `--message=chore(upstream): sync ${prefix}`,
    ],
    { allowFailure: true },
  );

  if (result.status !== 0) {
    throw new Error(
      `${name} sync failed. Resolve any conflicts, stage the resolutions, and commit them before rerunning. Your changes have not been pushed.`,
    );
  }

  const after = gitOutput(["rev-parse", "HEAD"]);
  if (before === after) {
    console.log(`${name} is already up to date.`);
    return;
  }

  console.log(`${name} sync created a local commit. Review it with git log -1 and git show.`);
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log(usage);
  process.exit(0);
}

if (args.length !== 1 || (args[0] !== "all" && !Object.hasOwn(upstreams, args[0]))) {
  console.error(usage);
  process.exit(1);
}

try {
  if (gitOutput(["status", "--porcelain"])) {
    throw new Error("The working tree is not clean. Commit, stash, or discard your changes first.");
  }

  const currentBranch = gitOutput(["branch", "--show-current"]);
  if (currentBranch !== "main") {
    throw new Error(`Switch to main before syncing. Current branch: ${currentBranch || "detached HEAD"}.`);
  }

  const selected = args[0] === "all" ? Object.keys(upstreams) : args;
  for (const name of selected) {
    sync(name);
  }

  console.log("\nDone. No commits were pushed.");
} catch (error) {
  console.error(`\nError: ${error.message}`);
  process.exit(1);
}
