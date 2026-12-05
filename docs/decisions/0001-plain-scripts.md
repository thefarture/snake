# 0001: Plain scripts, no server, no build

Date: 2026-12-05. Decided by: Claude, for a quick game; John can overrule.

## The question

How should the browser load the code?

## The decision

Plain `<script>` tags, and Node's built-in test runner.

## Why

The game then runs by opening `index.html`. Browser modules would need a local server.
