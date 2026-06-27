window.EXPL = {
  model:
    "Default model for the main agent, written as provider/model. The prefix resolves against a provider you've defined — e.g. llamacpp/qwen3.5-4b.",
  small_model:
    "Cheaper model for lightweight tasks like generating session titles. Falls back to the main model if unset.",
  provider:
    "Registers an LLM provider. For a local OpenAI-compatible server (llama.cpp, Ollama, LM Studio) set npm to @ai-sdk/openai-compatible, point options.baseURL at the server, and list each loaded model under models. The model id must match what GET /v1/models reports.",
  disabled_providers:
    "Provider ids that must never load, even when their API keys are present. Takes priority over enabled_providers.",
  enabled_providers:
    "Allowlist of provider ids. When set, any provider not listed is ignored.",
  agent:
    "A specialized sub-agent with its own model, system prompt, and tool permissions. Invoked for focused work such as code review.",
  default_agent:
    "Primary agent used when none is specified (e.g. build or plan). Must be a primary agent, not a subagent.",
  command:
    "A reusable slash-command. template is the prompt sent when you run it; $ARGUMENTS is replaced by whatever you type after the command name.",
  tools:
    "Enable or disable built-in tools globally (write, bash, edit, read, …). Off means the model cannot call that tool at all.",
  permission:
    "Approval gate per tool. allow runs silently, ask prompts you first, deny blocks it. A pattern like 'rm -rf *' can target specific bash commands.",
  formatter:
    "Run code formatters (prettier, gofmt, …) on files the agent edits. Toggle off to disable, or configure per-formatter overrides directly in the config file.",
  lsp: "Enable language servers so the agent gets diagnostics and symbol info. Toggle off to disable all, or override per-language in the config file.",
  mcp: "Connect a Model Context Protocol server to expose extra tools. local spawns a command; remote connects to a URL.",
  policy:
    "Allow/deny rule for opencode actions. Currently governs provider.use — e.g. deny the openai provider entirely. Serialized under experimental.policies.",
  instructions:
    "Extra instruction files (paths or globs) merged with AGENTS.md and fed to the model as project rules.",
  plugin:
    "npm packages that extend opencode with custom tools, hooks, and integrations.",
  share:
    "Conversation sharing. manual shares via the /share command, auto shares every new session, disabled turns it off.",
  autoupdate:
    "Update behavior on startup. true downloads automatically, notify only alerts you, false does nothing. notify/false have no effect for package-manager installs.",
  snapshot:
    "Track file changes so you can undo agent edits within a session. Disable on very large repos to save disk and indexing time.",
  shell:
    "Shell used for the interactive terminal and agent bash calls. Absolute path or short name (pwsh, /bin/zsh). Auto-detected if unset.",
  server:
    "Settings for opencode serve / opencode web: port, hostname, optional mDNS discovery, and extra CORS origins for browser clients.",
  compaction:
    "Context-window management. auto compacts when full, prune drops old tool output to save tokens, reserved keeps a token buffer so compaction doesn't overflow.",
  watcher:
    "Glob patterns the file watcher ignores. Exclude noisy dirs (node_modules, dist, .git) to cut churn.",
  attachment:
    "Image attachment limits. Oversized images are resized when auto_resize is on, or rejected when off. Sizes are pixels / base64 bytes.",
  theme: "TUI color theme name (e.g. tokyonight). Lives in tui.json.",
  keybind:
    "Override a single TUI shortcut. Merged with the built-in defaults, so you only list the ones you change.",
  tui_misc:
    "Misc TUI settings: scroll speed, mouse support, diff style, and desktop attention notifications/sound. All live in tui.json.",
};
