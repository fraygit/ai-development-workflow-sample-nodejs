# AI Development Workflow — Sample Node.js App

This is the target repository for the AIDevFlow POC. It is a minimal Node.js console application used to demonstrate automated code changes triggered by Jira tickets.

## Run

```bash
node src/index.js
# Hello World
```

## Test

```bash
npm test
```

## Purpose

The POC workflow (`ai-development-workflow-poc`) clones this repo, creates a feature branch, uses Claude Code CLI to implement a Jira ticket, and opens a PR back to this repo. Do not merge AI-generated PRs without reviewing them.
