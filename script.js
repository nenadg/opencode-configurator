"use strict";
/* ----- block catalog (mirrors opencode.ai/config.json schema, Jun 2026) ----- */
const SCHEMA_MAIN = "https://opencode.ai/config.json";
const SCHEMA_TUI = "https://opencode.ai/tui.json";
// field types: text, num, select, bool, list, kv, tools, perms
const C = {
	model: "--amber",
	prov: "#5ec8c8",
	mcp: "#c89bf0",
	agent: "#9cc46a",
	cmd: "#e2a35a",
	perm: "#e2705a",
	tool: "#7fb0e8",
	fmt: "#7fd6c0",
	misc: "#a79b86",
	tui: "#d98fbf",
};
const BLOCKS = {
	/* models */
	model: {
		group: "models",
		target: "main",
		single: true,
		label: "model",
		dot: C.model,
		fields: [
			{
				k: "value",
				t: "text",
				label: "default model (provider/model)",
				ph: "llamacpp/qwen3.5-4b",
				def: "llamacpp/qwen3.5-4b",
			},
		],
	},
	small_model: {
		group: "models",
		target: "main",
		single: true,
		label: "small_model",
		dot: C.model,
		fields: [
			{
				k: "value",
				t: "text",
				label: "lightweight model",
				ph: "llamacpp/granite-4.1-3b",
				def: "llamacpp/granite-4.1-3b",
			},
		],
	},

	provider: {
		group: "models",
		target: "main",
		single: false,
		label: "provider",
		dot: C.prov,
		parent: "provider",
		fields: [
			{
				k: "id",
				t: "text",
				label: "provider id (→ model prefix)",
				ph: "llamacpp",
				def: "llamacpp",
			},
			{
				k: "name",
				t: "text",
				label: "display name",
				ph: "llama.cpp (local)",
				def: "llama.cpp (local)",
			},
			{
				k: "npm",
				t: "select",
				label: "adapter (npm)",
				opts: ["@ai-sdk/openai-compatible", "@ai-sdk/openai"],
				def: "@ai-sdk/openai-compatible",
			},
			{
				k: "baseURL",
				t: "text",
				label: "options.baseURL",
				ph: "http://localhost:8080/v1",
				def: "http://localhost:8080/v1",
			},
			{
				k: "apiKey",
				t: "text",
				label: "options.apiKey",
				ph: "local",
				def: "local",
			},
			{
				k: "timeout",
				t: "num",
				label: "options.timeout ms (optional)",
				ph: "600000",
				def: "",
			},
			{
				k: "models",
				t: "models",
				label: "models (id → name / limits)",
				def: [
					{ id: "qwen3.5-4b", name: "Qwen3.5 4B", ctx: "32768", out: "8192" },
				],
			},
		],
	},

	disabled_providers: {
		group: "models",
		target: "main",
		single: true,
		label: "disabled_providers",
		dot: C.prov,
		fields: [
			{
				k: "items",
				t: "list",
				label: "provider ids to disable",
				ph: "anthropic",
				def: ["anthropic", "openai", "gemini"],
			},
		],
	},
	enabled_providers: {
		group: "models",
		target: "main",
		single: true,
		label: "enabled_providers",
		dot: C.prov,
		ffields: [
			{
				k: "items",
				t: "list",
				label: "allowlist of provider ids",
				ph: "llamacpp",
				def: ["llamacpp"],
			},
		],
	},
	/* agents & commands */
	agent: {
		group: "agents",
		target: "main",
		single: false,
		label: "agent",
		dot: C.agent,
		parent: "agent",
		fields: [
			{
				k: "model",
				t: "text",
				label: "model (optional)",
				ph: "llamacpp/qwen3.5-4b",
				def: "",
			},
			{
				k: "id",
				t: "text",
				label: "agent name",
				ph: "code-reviewer",
				def: "code-reviewer",
			},
			{
				k: "description",
				t: "text",
				label: "description",
				ph: "Reviews code",
				def: "",
			},
			{
				k: "prompt",
				t: "area",
				label: "system prompt",
				ph: "You are a code reviewer…",
				def: "",
			},
			{ k: "tools", t: "tools", label: "tool overrides", def: {} },
		],
	},
	default_agent: {
		group: "agents",
		target: "main",
		single: true,
		label: "default_agent",
		dot: C.agent,
		fields: [
			{
				k: "value",
				t: "text",
				label: "primary agent to default to",
				ph: "build",
				def: "build",
			},
		],
	},
	command: {
		group: "agents",
		target: "main",
		single: false,
		label: "command",
		dot: C.cmd,
		parent: "command",
		fields: [
			{
				k: "id",
				t: "text",
				label: "command name",
				ph: "test",
				def: "test",
			},
			{
				k: "template",
				t: "area",
				label: "template ($ARGUMENTS allowed)",
				ph: "Run the full test suite…",
				def: "",
			},
			{
				k: "description",
				t: "text",
				label: "description",
				ph: "Run tests",
				def: "",
			},
			{
				k: "agent",
				t: "text",
				label: "agent (optional)",
				ph: "build",
				def: "",
			},
			{
				k: "model",
				t: "text",
				label: "model (optional)",
				ph: "llamacpp/granite-4.1-3b",
				def: "",
			},
		],
	},
	/* tools, permissions, integrations */
	tools: {
		group: "tools & perms",
		target: "main",
		single: true,
		label: "tools",
		dot: C.tool,
		fields: [
			{
				k: "map",
				t: "tools",
				label: "enable / disable built-in tools",
				def: { write: false, bash: false },
			},
		],
	},
	permission: {
		group: "tools & perms",
		target: "main",
		single: true,
		label: "permission",
		dot: C.perm,
		fields: [
			{
				k: "map",
				t: "perms",
				label: "approval per tool",
				def: { edit: "ask", bash: "ask" },
			},
		],
	},
	formatter: {
		group: "tools & perms",
		target: "main",
		single: true,
		label: "formatter",
		dot: C.fmt,
		fields: [
			{
				k: "on",
				t: "bool",
				label: "enable built-in formatters",
				def: true,
			},
		],
	},
	lsp: {
		group: "tools & perms",
		target: "main",
		single: true,
		label: "lsp",
		dot: C.fmt,
		fields: [
			{
				k: "on",
				t: "bool",
				label: "enable built-in LSP servers",
				def: true,
			},
		],
	},
	mcp: {
		group: "tools & perms",
		target: "main",
		single: false,
		label: "mcp server",
		dot: C.mcp,
		parent: "mcp",
		fields: [
			{
				k: "id",
				t: "text",
				label: "server name",
				ph: "jira",
				def: "jira",
			},
			{
				k: "type",
				t: "select",
				label: "type",
				opts: ["local", "remote"],
				def: "local",
			},
			{
				k: "command",
				t: "list",
				label: "command (local)",
				ph: "npx",
				def: ["npx", "-y", "server"],
			},
			{
				k: "url",
				t: "text",
				label: "url (remote)",
				ph: "https://…/mcp",
				def: "",
			},
			{ k: "enabled", t: "bool", label: "enabled", def: true },
			{
				k: "environment",
				t: "kv",
				label: "environment (optional)",
				def: {},
			},
		],
	},
	policy: {
		group: "tools & perms",
		target: "main",
		single: false,
		label: "policy",
		dot: C.perm,
		parent: "_policy",
		fields: [
			{
				k: "effect",
				t: "select",
				label: "effect",
				opts: ["deny", "allow"],
				def: "deny",
			},
			{
				k: "action",
				t: "text",
				label: "action",
				ph: "provider.use",
				def: "provider.use",
			},
			{
				k: "resource",
				t: "text",
				label: "resource",
				ph: "openai",
				def: "openai",
			},
		],
	},
	/* rules & runtime */
	instructions: {
		group: "runtime",
		target: "main",
		single: true,
		label: "instructions",
		dot: C.misc,
		fields: [
			{
				k: "items",
				t: "list",
				label: "instruction file paths / globs",
				ph: "AGENTS.md",
				def: ["AGENTS.md"],
			},
		],
	},
	plugin: {
		group: "runtime",
		target: "main",
		single: true,
		label: "plugin",
		dot: C.misc,
		fields: [
			{
				k: "items",
				t: "list",
				label: "npm plugins",
				ph: "@my-org/plugin",
				def: [],
			},
		],
	},
	share: {
		group: "runtime",
		target: "main",
		single: true,
		label: "share",
		dot: C.misc,
		fields: [
			{
				k: "value",
				t: "select",
				label: "sharing mode",
				opts: ["manual", "auto", "disabled"],
				def: "manual",
			},
		],
	},
	autoupdate: {
		group: "runtime",
		target: "main",
		single: true,
		label: "autoupdate",
		dot: C.misc,
		fields: [
			{
				k: "value",
				t: "select",
				label: "auto-update",
				opts: ["true", "false", "notify"],
				def: "false",
			},
		],
	},
	snapshot: {
		group: "runtime",
		target: "main",
		single: true,
		label: "snapshot",
		dot: C.misc,
		fields: [{ k: "on", t: "bool", label: "keep snapshots (undo)", def: true }],
	},
	shell: {
		group: "runtime",
		target: "main",
		single: true,
		label: "shell",
		dot: C.misc,
		fields: [
			{
				k: "value",
				t: "text",
				label: "shell binary",
				ph: "/bin/zsh",
				def: "",
			},
		],
	},
	server: {
		group: "runtime",
		target: "main",
		single: true,
		label: "server",
		dot: C.misc,
		fields: [
			{ k: "port", t: "num", label: "port", ph: "4096", def: "" },
			{
				k: "hostname",
				t: "text",
				label: "hostname",
				ph: "0.0.0.0",
				def: "",
			},
			{ k: "mdns", t: "bool", label: "mDNS discovery", def: false },
			{
				k: "mdnsDomain",
				t: "text",
				label: "mDNS domain",
				ph: "opencode.local",
				def: "",
			},
			{
				k: "cors",
				t: "list",
				label: "CORS origins",
				ph: "http://localhost:5173",
				def: [],
			},
		],
	},
	compaction: {
		group: "runtime",
		target: "main",
		single: true,
		label: "compaction",
		dot: C.misc,
		fields: [
			{
				k: "auto",
				t: "bool",
				label: "auto-compact when full",
				def: true,
			},
			{
				k: "prune",
				t: "bool",
				label: "prune old tool output",
				def: false,
			},
			{
				k: "reserved",
				t: "num",
				label: "reserved tokens",
				ph: "10000",
				def: "",
			},
		],
	},
	watcher: {
		group: "runtime",
		target: "main",
		single: true,
		label: "watcher",
		dot: C.misc,
		fields: [
			{
				k: "ignore",
				t: "list",
				label: "ignore globs",
				ph: "node_modules/**",
				def: ["node_modules/**", ".git/**"],
			},
		],
	},
	attachment: {
		group: "runtime",
		target: "main",
		single: true,
		label: "attachment.image",
		dot: C.misc,
		fields: [
			{
				k: "auto_resize",
				t: "bool",
				label: "auto-resize oversized",
				def: true,
			},
			{
				k: "max_width",
				t: "num",
				label: "max width px",
				ph: "2000",
				def: "",
			},
			{
				k: "max_height",
				t: "num",
				label: "max height px",
				ph: "2000",
				def: "",
			},
			{
				k: "max_base64_bytes",
				t: "num",
				label: "max base64 bytes",
				ph: "5242880",
				def: "",
			},
		],
	},
	/* tui.json */
	theme: {
		group: "tui (tui.json)",
		target: "tui",
		single: true,
		label: "theme",
		dot: C.tui,
		fields: [
			{
				k: "value",
				t: "text",
				label: "theme name",
				ph: "tokyonight",
				def: "opencode",
			},
		],
	},
	keybind: {
		group: "tui (tui.json)",
		target: "tui",
		single: false,
		label: "keybind",
		dot: C.tui,
		parent: "keybinds",
		fields: [
			{
				k: "action",
				t: "text",
				label: "action",
				ph: "command_list",
				def: "command_list",
			},
			{ k: "key", t: "text", label: "keys", ph: "ctrl+p", def: "ctrl+p" },
		],
	},
	tui_misc: {
		group: "tui (tui.json)",
		target: "tui",
		single: true,
		label: "tui settings",
		dot: C.tui,
		fields: [
			{
				k: "scroll_speed",
				t: "num",
				label: "scroll speed",
				ph: "3",
				def: "",
			},
			{ k: "mouse", t: "bool", label: "mouse support", def: true },
			{
				k: "diff_style",
				t: "select",
				label: "diff style",
				opts: ["auto", "unified", "split"],
				def: "auto",
			},
			{
				k: "att_enabled",
				t: "bool",
				label: "attention notifications",
				def: false,
			},
			{ k: "att_sound", t: "bool", label: "attention sound", def: false },
			{
				k: "att_volume",
				t: "num",
				label: "volume 0–1",
				ph: "0.4",
				def: "",
			},
		],
	},
};
/* ----- state ----- */
let nodes = [];
let idc = 1;
let activeTab = "opencode";
const canvas = document.getElementById("canvas");
const wrap = document.getElementById("canvaswrap");
/* ----- palette ----- */
function buildPalette() {
	const pal = document.getElementById("palette");
	const groups = {};
	for (const [type, b] of Object.entries(BLOCKS)) {
		(groups[b.group] = groups[b.group] || []).push([type, b]);
	}
	for (const [g, items] of Object.entries(groups)) {
		const gd = document.createElement("div");
		gd.className = "pgroup";
		gd.innerHTML = `<p class="ptitle">${g}</p>`;
		for (const [type, b] of items) {
			const it = document.createElement("div");
			it.className = "pitem";
			it.draggable = true;
			it.dataset.type = type;
			it.style.setProperty("--dot", b.dot);
			it.innerHTML = `<span>${b.label}</span>${b.single ? '<span class="pk">1×</span>' : '<span class="pk">n×</span>'}`;
			it.addEventListener("dragstart", (e) => {
				e.dataTransfer.setData("text/type", type);
			});
			it.addEventListener("dblclick", () =>
				addNode(type, 60 + Math.random() * 40, 60 + Math.random() * 40, true),
			);
			gd.appendChild(it);
		}
		pal.appendChild(gd);
	}
}
/* ----- canvas drop ----- */
wrap.addEventListener("dragover", (e) => e.preventDefault());
wrap.addEventListener("drop", (e) => {
	e.preventDefault();
	const type = e.dataTransfer.getData("text/type");
	if (!type) return;
	const r = canvas.getBoundingClientRect();
	addNode(type, e.clientX - r.left - 130, e.clientY - r.top - 14);
});
function addNode(type, x, y, scroll) {
	const b = BLOCKS[type];
	if (b.single && nodes.some((n) => n.type === type)) {
		toast(`${b.label} already on board`);
		return;
	}
	const data = {};
	for (const f of b.fields) data[f.k] = clone(f.def);
	const node = {
		id: idc++,
		type,
		x: Math.max(8, x),
		y: Math.max(8, y),
		data,
	};
	nodes.push(node);
	renderNode(node);
	if (scroll)
		wrap.scrollTo({
			left: node.x - 40,
			top: node.y - 40,
			behavior: "smooth",
		});
	refresh();
}
function clone(v) {
	return JSON.parse(JSON.stringify(v));
}
/* ----- node rendering ----- */
function renderNode(node) {
	const b = BLOCKS[node.type];
	let elx = document.getElementById("node-" + node.id);
	if (!elx) {
		elx = document.createElement("div");
		elx.className = "node";
		elx.id = "node-" + node.id;
		elx.style.setProperty("--dot", b.dot);
		canvas.appendChild(elx);
	}
	elx.style.left = node.x + "px";
	elx.style.top = node.y + "px";
	const head = document.createElement("div");
	head.className = "nhead";
	head.innerHTML =
		`<span class="ini" title="expand">${initials(node)}</span>` +
		`<span class="nt">${b.label}</span>` +
		`<span class="nf">${b.target === "tui" ? "tui.json" : "opencode"}</span>` +
		`<span class="q">?</span>` +
		`<span class="m" title="minimize">–</span>` +
		`<span class="x" title="remove">✕</span>`;
	head.querySelector(".x").addEventListener("click", (ev) => {
		ev.stopPropagation();
		removeNode(node.id);
	});
	head.querySelector(".m").addEventListener("click", (ev) => {
		ev.stopPropagation();
		setMin(node, elx, true);
	});
	head.querySelector(".ini").addEventListener("click", (ev) => {
		ev.stopPropagation();
		setMin(node, elx, false);
	});
	const q = head.querySelector(".q");
	q.addEventListener("mouseenter", () => showTip(q, node.type));
	q.addEventListener("mouseleave", hideTip);
	q.addEventListener("click", (ev) => ev.stopPropagation());
	enableDrag(head, elx, node);
	const body = document.createElement("div");
	body.className = "nbody";
	for (const f of b.fields) body.appendChild(renderField(node, f));
	elx.innerHTML = "";
	elx.appendChild(head);
	elx.appendChild(body);
	elx.classList.toggle("min", !!node.min); // preserve state across re-renders
}

function initials(node) {
	const words = BLOCKS[node.type].label
		.replace(/[._]/g, " ")
		.split(/\s+/)
		.filter(Boolean);
	const s =
		words.length > 1
			? words
					.slice(0, 2)
					.map((w) => w[0])
					.join("")
			: words[0].slice(0, 2);
	return s.toUpperCase();
}
function setMin(node, elx, v) {
	node.min = v;
	elx.classList.toggle("min", v);
	if (v) {
		elx._maxer = (ev) => {
			if (elx._dragged) return; // ignore click that ended a drag
			ev.stopPropagation();
			setMin(node, elx, false);
		};
		elx.addEventListener("click", elx._maxer);
	} else if (elx._maxer) {
		elx.removeEventListener("click", elx._maxer);
		elx._maxer = null;
	}
}
function renderField(node, f) {
	const wrapF = document.createElement("div");
	wrapF.className = "f";
	const val = node.data[f.k];
	const setV = (v) => {
		node.data[f.k] = v;
		refresh();
	};
	if (f.t === "text" || f.t === "num") {
		wrapF.innerHTML = `<label>${f.label}</label>`;
		const i = document.createElement("input");
		i.type = f.t === "num" ? "number" : "text";
		i.value = val ?? "";
		i.placeholder = f.ph || "";
		i.addEventListener("input", () => setV(i.value));
		wrapF.appendChild(i);
	} else if (f.t === "area") {
		wrapF.innerHTML = `<label>${f.label}</label>`;
		const i = document.createElement("textarea");
		i.value = val ?? "";
		i.placeholder = f.ph || "";
		i.addEventListener("input", () => setV(i.value));
		wrapF.appendChild(i);
	} else if (f.t === "select") {
		wrapF.innerHTML = `<label>${f.label}</label>`;
		const s = document.createElement("select");
		for (const o of f.opts) {
			const op = document.createElement("option");
			op.value = o;
			op.textContent = o;
			if (o === val) op.selected = true;
			s.appendChild(op);
		}
		s.addEventListener("change", () => setV(s.value));
		wrapF.appendChild(s);
	} else if (f.t === "bool") {
		const lab = document.createElement("label");
		lab.className = "togg";
		const c = document.createElement("input");
		c.type = "checkbox";
		c.checked = !!val;
		c.addEventListener("change", () => setV(c.checked));
		lab.appendChild(c);
		const sp = document.createElement("span");
		sp.textContent = f.label;
		lab.appendChild(sp);
		wrapF.appendChild(lab);
	} else if (f.t === "list") {
		wrapF.innerHTML = `<label>${f.label}</label>`;
		const arr = Array.isArray(val) ? val : [];
		arr.forEach((item, idx) => {
			const r = document.createElement("div");
			r.className = "dynrow";
			const i = document.createElement("input");
			i.type = "text";
			i.value = item;
			i.placeholder = f.ph || "";
			i.addEventListener("input", () => {
				arr[idx] = i.value;
				refresh();
			});
			const d = document.createElement("span");
			d.className = "del";
			d.textContent = "−";
			d.addEventListener("click", () => {
				arr.splice(idx, 1);
				renderNode(node);
				refresh();
			});
			r.appendChild(i);
			r.appendChild(d);
			wrapF.appendChild(r);
		});
		const add = document.createElement("button");
		add.className = "addbtn";
		add.textContent = "+ add item";
		add.addEventListener("click", () => {
			arr.push("");
			node.data[f.k] = arr;
			renderNode(node);
		});
		wrapF.appendChild(add);
	} else if (f.t === "kv") {
		wrapF.innerHTML = `<label>${f.label}</label>`;
		const obj = val || {};
		Object.keys(obj).forEach((key) => {
			const r = document.createElement("div");
			r.className = "dynrow";
			const ki = document.createElement("input");
			ki.type = "text";
			ki.value = key;
			ki.placeholder = "KEY";
			ki.style.flex = "0 0 42%";
			const vi = document.createElement("input");
			vi.type = "text";
			vi.value = obj[key];
			vi.placeholder = "value";
			ki.addEventListener("input", () => {
				const nv = obj[key];
				delete obj[key];
				obj[ki.value] = nv;
				refresh();
			});
			vi.addEventListener("input", () => {
				obj[ki.value] = vi.value;
				refresh();
			});
			const d = document.createElement("span");
			d.className = "del";
			d.textContent = "−";
			d.addEventListener("click", () => {
				delete obj[key];
				renderNode(node);
				refresh();
			});
			r.appendChild(ki);
			r.appendChild(vi);
			r.appendChild(d);
			wrapF.appendChild(r);
		});
		const add = document.createElement("button");
		add.className = "addbtn";
		add.textContent = "+ add pair";
		add.addEventListener("click", () => {
			obj["KEY" + Object.keys(obj).length] = "";
			node.data[f.k] = obj;
			renderNode(node);
		});
		wrapF.appendChild(add);
	} else if (f.t === "tools") {
		wrapF.innerHTML = `<label>${f.label}</label>`;
		const obj = val || {};
		Object.keys(obj).forEach((key) => {
			const r = document.createElement("div");
			r.className = "dynrow";
			const ki = document.createElement("input");
			ki.type = "text";
			ki.value = key;
			ki.placeholder = "tool";
			ki.style.flex = "1";
			const sel = document.createElement("select");
			sel.style.flex = "0 0 34%";
			["true", "false"].forEach((o) => {
				const op = document.createElement("option");
				op.value = o;
				op.textContent = o === "true" ? "on" : "off";
				if (String(obj[key]) === o) op.selected = true;
				sel.appendChild(op);
			});
			ki.addEventListener("input", () => {
				const nv = obj[key];
				delete obj[key];
				obj[ki.value] = nv;
				refresh();
			});
			sel.addEventListener("change", () => {
				obj[ki.value] = sel.value === "true";
				refresh();
			});
			const d = document.createElement("span");
			d.className = "del";
			d.textContent = "−";
			d.addEventListener("click", () => {
				delete obj[key];
				renderNode(node);
				refresh();
			});
			r.appendChild(ki);
			r.appendChild(sel);
			r.appendChild(d);
			wrapF.appendChild(r);
		});
		const add = document.createElement("button");
		add.className = "addbtn";
		add.textContent = "+ add tool";
		add.addEventListener("click", () => {
			obj["tool" + Object.keys(obj).length] = false;
			node.data[f.k] = obj;
			renderNode(node);
		});
		wrapF.appendChild(add);
	} else if (f.t === "perms") {
		wrapF.innerHTML = `<label>${f.label}</label>`;
		const obj = val || {};
		Object.keys(obj).forEach((key) => {
			const r = document.createElement("div");
			r.className = "dynrow";
			const ki = document.createElement("input");
			ki.type = "text";
			ki.value = key;
			ki.placeholder = "tool / pattern";
			ki.style.flex = "1";
			const sel = document.createElement("select");
			sel.style.flex = "0 0 36%";
			["allow", "ask", "deny"].forEach((o) => {
				const op = document.createElement("option");
				op.value = o;
				op.textContent = o;
				if (obj[key] === o) op.selected = true;
				sel.appendChild(op);
			});
			ki.addEventListener("input", () => {
				const nv = obj[key];
				delete obj[key];
				obj[ki.value] = nv;
				refresh();
			});
			sel.addEventListener("change", () => {
				obj[ki.value] = sel.value;
				refresh();
			});
			const d = document.createElement("span");
			d.className = "del";
			d.textContent = "−";
			d.addEventListener("click", () => {
				delete obj[key];
				renderNode(node);
				refresh();
			});
			r.appendChild(ki);
			r.appendChild(sel);
			r.appendChild(d);
			wrapF.appendChild(r);
		});
		const add = document.createElement("button");
		add.className = "addbtn";
		add.textContent = "+ add rule";
		add.addEventListener("click", () => {
			obj["edit"] = "ask";
			node.data[f.k] = obj;
			renderNode(node);
		});
		wrapF.appendChild(add);
	} else if (f.t === "models") {
		wrapF.innerHTML = `<label>${f.label}</label>`;
		const arr = Array.isArray(val) ? val : [];
		arr.forEach((m, idx) => {
			const box = document.createElement("div");
			box.style.cssText =
				"border:1px solid var(--line2);border-radius:5px;padding:6px;margin-bottom:6px";
			const mk = (key, ph, flex) => {
				const i = document.createElement("input");
				i.type = "text";
				i.value = m[key] ?? "";
				i.placeholder = ph;
				if (flex) i.style.flex = flex;
				i.addEventListener("input", () => {
					m[key] = i.value;
					refresh();
				});
				return i;
			};
			const r1 = document.createElement("div");
			r1.className = "dynrow";
			const del = document.createElement("span");
			del.className = "del";
			del.textContent = "−";
			del.addEventListener("click", () => {
				arr.splice(idx, 1);
				renderNode(node);
				refresh();
			});
			r1.appendChild(mk("id", "model id (GET /v1/models)"));
			r1.appendChild(del);
			const r2 = document.createElement("div");
			r2.className = "dynrow";
			r2.appendChild(mk("name", "display name"));
			const r3 = document.createElement("div");
			r3.className = "dynrow";
			const ci = mk("ctx", "ctx limit", "1");
			ci.type = "number";
			const oi = mk("out", "output limit", "1");
			oi.type = "number";
			r3.appendChild(ci);
			r3.appendChild(oi);
			box.appendChild(r1);
			box.appendChild(r2);
			box.appendChild(r3);
			wrapF.appendChild(box);
		});
		const add = document.createElement("button");
		add.className = "addbtn";
		add.textContent = "+ add model";
		add.addEventListener("click", () => {
			arr.push({ id: "", name: "", ctx: "", out: "" });
			node.data[f.k] = arr;
			renderNode(node);
		});
		wrapF.appendChild(add);
	}
	return wrapF;
}
/* ----- node dragging ----- */
function enableDrag(handle, elx, node) {
	handle.addEventListener("pointerdown", (e) => {
		if (
			e.target.classList.contains("x") ||
			e.target.classList.contains("m") ||
			e.target.classList.contains("q")
		)
			return;

		if (e.target.classList.contains("x") || e.target.classList.contains("m"))
			return;
		e.preventDefault();
		const sx = e.clientX,
			sy = e.clientY,
			ox = node.x,
			oy = node.y;
		elx.classList.add("dragging");
		handle.setPointerCapture(e.pointerId);
		elx._dragged = false;
		const mv = (ev) => {
			elx._dragged = true;
			node.x = Math.max(4, ox + ev.clientX - sx);
			node.y = Math.max(4, oy + ev.clientY - sy);
			elx.style.left = node.x + "px";
			elx.style.top = node.y + "px";
		};
		const up = () => {
			elx.classList.remove("dragging");
			handle.removeEventListener("pointermove", mv);
			handle.removeEventListener("pointerup", up);
			setTimeout(() => {
				elx._dragged = false;
			}, 0); // reset after the click fires
		};
		handle.addEventListener("pointermove", mv);
		handle.addEventListener("pointerup", up);
	});
}
function removeNode(id) {
	nodes = nodes.filter((n) => n.id !== id);
	const e = document.getElementById("node-" + id);
	if (e) e.remove();
	refresh();
}
/* ----- serialise to config objects ----- */
function build() {
	const main = { $schema: SCHEMA_MAIN };
	const tui = { $schema: SCHEMA_TUI };
	const num = (v) => (v === "" || v == null ? undefined : Number(v));
	const str = (v) => (v === "" || v == null ? undefined : v);
	const policies = [];
	for (const n of nodes) {
		const d = n.data,
			t = n.type;
		switch (t) {
			case "model":
			case "small_model":
			case "shell":
			case "default_agent":
				{
					const v = str(d.value);
					if (v !== undefined) main[t] = v;
				}
				break;
			case "share":
				{
					main.share = d.value;
				}
				break;
			case "autoupdate":
				{
					main.autoupdate =
						d.value === "notify" ? "notify" : d.value === "true";
				}
				break;
			case "snapshot":
				{
					if (!d.on) main.snapshot = false;
					else main.snapshot = true;
				}
				break;
			case "theme":
				{
					const v = str(d.value);
					if (v !== undefined) tui.theme = v;
				}
				break;
			case "formatter":
				{
					main.formatter = !!d.on;
				}
				break;
			case "lsp":
				{
					main.lsp = !!d.on;
				}
				break;
			case "instructions":
				{
					const a = clean(d.items);
					if (a.length) main.instructions = a;
				}
				break;
			case "plugin":
				{
					const a = clean(d.items);
					if (a.length) main.plugin = a;
				}
				break;
			case "disabled_providers":
				{
					const a = clean(d.items);
					if (a.length) main.disabled_providers = a;
				}
				break;
			case "enabled_providers":
				{
					const a = clean(d.items);
					if (a.length) main.enabled_providers = a;
				}
				break;
			case "tools":
				{
					if (Object.keys(d.map).length) main.tools = cleanObj(d.map);
				}
				break;
			case "permission":
				{
					if (Object.keys(d.map).length) main.permission = cleanObj(d.map);
				}
				break;
			case "watcher":
				{
					const a = clean(d.ignore);
					main.watcher = { ignore: a };
				}
				break;
			case "server":
				{
					const o = pruneU({
						port: num(d.port),
						hostname: str(d.hostname),
						mdns: d.mdns || undefined,
						mdnsDomain: str(d.mdnsDomain),
						cors: clean(d.cors).length ? clean(d.cors) : undefined,
					});
					if (Object.keys(o).length) main.server = o;
				}
				break;
			case "compaction":
				{
					main.compaction = pruneU({
						auto: d.auto,
						prune: d.prune || undefined,
						reserved: num(d.reserved),
					});
				}
				break;
			case "attachment":
				{
					const o = pruneU({
						auto_resize: d.auto_resize,
						max_width: num(d.max_width),
						max_height: num(d.max_height),
						max_base64_bytes: num(d.max_base64_bytes),
					});
					if (Object.keys(o).length) main.attachment = { image: o };
				}
				break;
			case "provider":
				{
					main.provider = main.provider || {};
					const opts = pruneU({
						baseURL: str(d.baseURL),
						apiKey: str(d.apiKey),
						timeout: num(d.timeout),
					});
					const entry = pruneU({ npm: str(d.npm), name: str(d.name) });
					if (Object.keys(opts).length) entry.options = opts;
					const models = {};
					for (const m of d.models || []) {
						const id = str(m.id);
						if (!id) continue;
						const lim = pruneU({ context: num(m.ctx), output: num(m.out) });
						models[id] = pruneU({
							name: str(m.name),
							limit: Object.keys(lim).length ? lim : undefined,
						});
					}
					if (Object.keys(models).length) entry.models = models;
					main.provider[d.id || "provider"] = entry;
				}
				break;
			case "mcp":
				{
					main.mcp = main.mcp || {};
					const o = { type: d.type };
					if (d.type === "local") o.command = clean(d.command);
					else o.url = str(d.url);
					o.enabled = !!d.enabled;
					if (Object.keys(d.environment || {}).length)
						o.environment = cleanObj(d.environment);
					main.mcp[d.id || "server"] = pruneU(o);
				}
				break;
			case "agent":
				{
					main.agent = main.agent || {};
					const o = pruneU({
						description: str(d.description),
						model: str(d.model),
						prompt: str(d.prompt),
						tools: Object.keys(d.tools || {}).length
							? cleanObj(d.tools)
							: undefined,
					});
					main.agent[d.id || "agent"] = o;
				}
				break;
			case "command":
				{
					main.command = main.command || {};
					main.command[d.id || "command"] = pruneU({
						template: str(d.template),
						description: str(d.description),
						agent: str(d.agent),
						model: str(d.model),
					});
				}
				break;
			case "policy":
				{
					policies.push({
						effect: d.effect,
						action: str(d.action),
						resource: str(d.resource),
					});
				}
				break;
			case "keybind":
				{
					tui.keybinds = tui.keybinds || {};
					if (d.action) tui.keybinds[d.action] = d.key;
				}
				break;
			case "tui_misc":
				{
					const att = pruneU({
						enabled: d.att_enabled || undefined,
						sound: d.att_sound || undefined,
						volume: num(d.att_volume),
					});
					Object.assign(
						tui,
						pruneU({
							scroll_speed: num(d.scroll_speed),
							mouse: d.mouse,
							diff_style: d.diff_style !== "auto" ? d.diff_style : undefined,
						}),
					);
					if (Object.keys(att).length) tui.attention = att;
				}
				break;
		}
	}
	if (policies.length)
		(main.experimental = main.experimental || {}).policies = policies;
	return { main, tui };
}
function clean(a) {
	return (Array.isArray(a) ? a : [])
		.map((x) => String(x).trim())
		.filter(Boolean);
}
function cleanObj(o) {
	const r = {};
	for (const k in o) {
		if (String(k).trim()) r[k.trim()] = o[k];
	}
	return r;
}
function pruneU(o) {
	const r = {};
	for (const k in o) {
		if (o[k] !== undefined) r[k] = o[k];
	}
	return r;
}
/* ----- output render ----- */
function refresh() {
	const { main, tui } = build();
	const obj = activeTab === "opencode" ? main : tui;
	document.getElementById("code").innerHTML = highlight(
		JSON.stringify(obj, null, 2),
	);
	document.getElementById("opath").textContent =
		activeTab === "opencode"
			? "~/.config/opencode/opencode.json"
			: "~/.config/opencode/tui.json";
	document.getElementById("cntMain").textContent =
		Object.keys(main).length > 1 ? `· ${Object.keys(main).length - 1}` : "";
	document.getElementById("cntTui").textContent =
		Object.keys(tui).length > 1 ? `· ${Object.keys(tui).length - 1}` : "";
	document.getElementById("empty").style.display = nodes.length
		? "none"
		: "block";
}
function highlight(s) {
	return s
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/"(\\.|[^"\\])*"(\s*:)?/g, (m, _g, c) =>
			c
				? `<span class="k">${m.slice(0, -1)}</span>:`
				: `<span class="s">${m}</span>`,
		)
		.replace(/\b(true|false|null)\b/g, '<span class="b">$1</span>')
		.replace(/: (-?\d+\.?\d*)/g, ': <span class="n">$1</span>')
		.replace(/([{}\[\],])/g, '<span class="p">$1</span>');
}
/* ----- tabs / buttons ----- */
document.querySelectorAll(".otab").forEach((t) =>
	t.addEventListener("click", () => {
		document
			.querySelectorAll(".otab")
			.forEach((x) => x.classList.remove("active"));
		t.classList.add("active");
		activeTab = t.dataset.tab;
		refresh();
	}),
);
document.getElementById("copyBtn").addEventListener("click", () => {
	const { main, tui } = build();
	const obj = activeTab === "opencode" ? main : tui;
	navigator.clipboard
		.writeText(JSON.stringify(obj, null, 2))
		.then(() => toast("copied to clipboard"));
});
document.getElementById("dlBtn").addEventListener("click", () => {
	const { main, tui } = build();
	const obj = activeTab === "opencode" ? main : tui;
	const fn = activeTab === "opencode" ? "opencode.json" : "tui.json";
	const a = document.createElement("a");
	a.href = URL.createObjectURL(
		new Blob([JSON.stringify(obj, null, 2)], {
			type: "application/json",
		}),
	);
	a.download = fn;
	a.click();
	toast("downloaded " + fn);
});
document.getElementById("clearAll").addEventListener("click", () => {
	if (nodes.length && !confirm("Clear the whole board?")) return;
	nodes = [];
	document.querySelectorAll(".node").forEach((n) => n.remove());
	refresh();
});
document.getElementById("loadStarter").addEventListener("click", loadStarter);
function loadStarter() {
	nodes = [];
	document.querySelectorAll(".node").forEach((n) => n.remove());
	const seed = [
		["model", 40, 40],
		["small_model", 40, 200],
		["provider", 330, 40],
		["permission", 330, 300],
		["mcp", 630, 40],
		["agent", 40, 360],
		["share", 330, 560],
		["autoupdate", 630, 420],
		["theme", 630, 580],
	];
	for (const [type, x, y] of seed) addNode(type, x, y);
	toast("starter config loaded");
}
/* ----- toast ----- */
let tT;
function toast(msg) {
	const el = document.getElementById("toast");
	el.textContent = msg;
	el.classList.add("show");
	clearTimeout(tT);
	tT = setTimeout(() => el.classList.remove("show"), 1600);
}
/* ----- help explanations + tooltip ----- */
let EXPL = window.EXPL || {};

// fetch("explanations.json")
// 	.then((r) => (r.ok ? r.json() : {}))
// 	.then((j) => {
// 		EXPL = j || {};
// 	})
// 	.catch(() => {
// 		/* needs http:// — falls back to placeholder text */
// 	});

let tipEl;
function showTip(anchor, type) {
	if (!tipEl) {
		tipEl = document.createElement("div");
		tipEl.id = "tip";
		document.body.appendChild(tipEl);
	}
	const txt =
		EXPL[type] || "No description loaded — serve over http:// to enable help.";
	tipEl.innerHTML = `<b>${BLOCKS[type].label}</b>${txt}`;
	tipEl.style.opacity = "1";
	const r = anchor.getBoundingClientRect();
	let left = Math.max(8, r.right - 240);
	let top = r.bottom + 6;
	tipEl.style.left = left + "px";
	tipEl.style.top = top + "px";
	const th = tipEl.getBoundingClientRect().height;
	if (top + th > window.innerHeight - 8)
		tipEl.style.top = r.top - th - 6 + "px";
}
function hideTip() {
	if (tipEl) tipEl.style.opacity = "0";
}
/* ----- init ----- */
buildPalette();
refresh();
