<!--
  The Webber — Claude entrypoint template (D3).
  MVP: a thin pointer to the universal AGENTS.md (the file-copy variant — portable across
  filesystems that lack symlinks). The installer wraps THIS body in its managed-region markers
  ("the-webber:start (managed by installer)" … "the-webber:end") when it writes
  <agentHome>/CLAUDE.md, so a user's hand-edits outside the managed region are never clobbered
  (T-7-01 / PROJECT.md:64 "do not overwrite CLAUDE.md").
  If a Claude-ONLY directive is ever needed, this file becomes the superset variant: keep the
  pointer below and append the Claude-specific section under it, still inside the managed region.
-->

# The Webber — Claude entrypoint

This Claude entrypoint is the universal agent surface. Read and follow `@$WEBBER_HOME/entrypoints/AGENTS.md` end-to-end — it holds the session-start flow, the invariants, the portable CLI gate authority, and the hard rules. There is no Claude-specific divergence at MVP.
