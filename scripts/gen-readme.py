#!/usr/bin/env python3
"""Generate top-level README.md for podcast-radar directly from dist/index.html."""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST_INDEX = os.path.join(ROOT, "dist", "index.html")
README_PATH = os.path.join(ROOT, "README.md")

CAT_META = [
    ("foundation", "🏗️ 基座模型与 Scaling", "新一代前沿基座架构、Scaling 范式演进、多模态与开源大模型深度复盘"),
    ("rl-reasoning", "🧠 RL 后训练与推理", "RLVR、长程强化学习对齐、测试时算力、数学与推理泛化前沿"),
    ("agents-harness", "🤖 Agent 与 Harness", "编码智能体、上下文工程、长程 Harness 架构与 Agent 后训练实践"),
    ("infra-systems", "⚡ Infra 与算力系统", "低精度训练、分布式推理引擎、GPU/芯片系统、Rust 高并发 API 与算力底座"),
    ("world-models", "🌍 世界模型与具身", "物理世界模型、JEPA 路线、视频生成与具身智能底层争鸣"),
    ("safety-ai4s", "🛡️ 安全对齐与 AI4S", "AI 研发加速、递归自我改进治理、超级智能推演与 AI 科学发现"),
    ("human-future", "💡 认知与未来启发", "AI 时代普通人职业演进、心理福祉、个体自驱与跨周期人生方法论"),
]
CAT_SHORT = {
    "foundation": "🏗️ 基座与 Scaling",
    "rl-reasoning": "🧠 RL 与推理",
    "agents-harness": "🤖 Agent / Harness",
    "infra-systems": "⚡ Infra 与算力",
    "world-models": "🌍 世界模型",
    "safety-ai4s": "🛡️ 安全与 AI4S",
    "human-future": "💡 认知与未来",
}


def main():
    with open(DIST_INDEX, "r", encoding="utf-8") as f:
        html = f.read()
    m = re.search(r'<script id="boot-index" type="application/json">(.*?)</script>', html, re.S)
    assert m, "boot-index not found in dist/index.html"
    episodes = json.loads(m.group(1))
    ep_count = len(episodes)
    assert ep_count >= 30, f"Expected >=30 episodes, got {ep_count}"

    total_digest = sum(e["stats"]["digestChars"] for e in episodes)
    total_transcript = sum(e["stats"]["transcriptChars"] for e in episodes)
    total_glossary = sum(e["stats"]["glossaryChars"] for e in episodes)
    total_verbatim = sum(e["stats"]["verbatimChars"] for e in episodes)
    total_edited = total_digest + total_transcript + total_glossary
    total_svgs = 0
    total_imgs = 0
    for e in episodes:
        adir = os.path.join(ROOT, "episodes", e["id"], "assets")
        if os.path.isdir(adir):
            for fname in os.listdir(adir):
                if fname.endswith(".svg"):
                    total_svgs += 1
                elif re.search(r"\.(png|jpe?g|webp)$", fname, re.I):
                    total_imgs += 1

    podcasts_cnt = sum(1 for e in episodes if e["kind"] == "podcast")
    blogs_cnt = sum(1 for e in episodes if e["kind"] == "blog")
    intl_cnt = sum(1 for e in episodes if e["region"] == "international")
    dom_cnt = sum(1 for e in episodes if e["region"] == "domestic")
    ai_cnt = sum(1 for e in episodes if (e.get("section") or ("life" if e.get("category") == "human-future" else "ai")) == "ai")
    life_cnt = ep_count - ai_cnt
    newest_ym = max((e.get("date") or "")[:7] for e in episodes if e.get("date"))
    recent_cnt = sum(1 for e in episodes if (e.get("date") or "") >= "2026-01-01")

    lines = [
        "# Podcast Radar · 前沿大模型播客与技术博客精编库",
        "",
        "> **用 Open Artifacts 的四 Tab 编辑范式（`精华摘要` · `精编文稿 / 精编全文` · `完整逐字稿 / 原文全文` · `人物与术语`），"
        "把最前沿的大模型深度访谈、重磅演讲、官方技术博客与跨周期人生思考沉淀为可检索、可对照（英文篇全配中英对照）、带演播室实景图与原创 SVG 信息图的中文知识库。**",
        "",
        "🌐 **在线阅读站（仿 Open Artifacts 四栏阅读器 · AI 前沿 / 生活启发双板块 · 7 大赛道筛选 · 原发布/收录更新双排序 · 双语逐字稿搜索）**：<https://momomoxiaobai.github.io/podcast-radar/>  ",
        "📦 **姐妹仓库（前沿论文日报）**：[momomoxiaobai/paper-radar](https://github.com/momomoxiaobai/paper-radar)",
        "",
        "---",
        "",
        "## 核心特色",
        "",
        f"- **{ep_count} 篇超高含金量收录（AI 前沿 {ai_cnt} 篇 + 生活·人生·启发 {life_cnt} 篇，其中 2026+ 重磅 {recent_cnt} 篇）**：横跨 **{podcasts_cnt} 篇深度播客/演讲** 与 **{blogs_cnt} 篇官方工程博客/技术报告**，"
        f"覆盖 **{intl_cnt} 篇海外** 与 **{dom_cnt} 篇国内** 一线核心人物与顶级基模团队（Anthropic、OpenAI、Google DeepMind / Gemini、Thinking Machines Lab、NVIDIA、AMI Labs、DeepSeek、智谱 GLM、Moonshot Kimi、Qwen、vLLM、Sequoia、No Priors、Lex Fridman、Joe Rogan、Huberman Lab 等），"
        f"**全站严格按发布时间倒序排列（最新 `{newest_ym}` 置顶）**。",
        "- **Open Artifacts 风格四 Tab 结构**：每篇拆分为四个互补视图——"
        "先读 **精华摘要**（`digest.md`，3,200–4,500 字高密度结论、对比表与引语），"
        "再读 **精编文稿 / 精编全文**（`transcript.md`，8,000–14,500 字保留完整案例、数据、问答交锋与精确时间戳），"
        "需要逐句核验原话时一键切换 **完整逐字稿 / 原文全文**（`verbatim.md`，100% 零删减原始实录/原文，英文篇支持 `中英对照 / 仅中文 / 仅英文` 一键切换与页内关键词高亮跳转），"
        "随时速查 **人物与术语**（`glossary.md`）。",
        f"- **原创 SVG 信息图 + 真实演播室实景/原图**：累计沉淀 **~{total_edited/10000:.1f} 万字中文精编** + **~{total_verbatim/10000:.1f} 万字/词零删减逐字稿与原文**、"
        f"**{total_svgs} 张原创暖白 `#faf9f6` 结构化 SVG 信息图** 与 **{total_imgs} 张演播室实拍/原版 Slides/官方基准原图**。",
        "- **七大前沿赛道分类**：支持按 `基座模型与 Scaling`、`RL 后训练与推理`、`Agent 与 Harness`、`Infra 与算力系统`、`世界模型与具身`、`安全对齐与 AI4S` 及 `认知与未来启发` 组合筛选，并同时记录每篇的 **原发布时间** 与 **本站收录更新时间**。",
        "",
        "---",
        "",
        "## 七大前沿赛道分布",
        "",
        "| 赛道 | 篇数 | 核心主题覆盖 |",
        "|---|---:|---|",
    ]

    for cid, clabel, cdesc in CAT_META:
        cnt = sum(1 for e in episodes if e.get("category") == cid)
        lines.append(f"| **{clabel}** | {cnt} 篇 | {cdesc} |")

    lines.extend([
        "",
        "---",
        "",
        f"## 全部收录目录（{ep_count} 篇 · 按原发布时间倒序）",
        "",
        "| 原发布 · 收录更新 | 编号 | 赛道 · 类型 | 标题与核心议题 | 嘉宾 / 作者 | 4-Tab 直达 |",
        "|---|---|---|---|---|---|",
    ])

    for e in episodes:
        ep_id = e["id"]
        num = e["number"]
        dt = e["date"]
        upd = e.get("updatedAt") or dt
        cat_s = CAT_SHORT.get(e.get("category", ""), e.get("category", ""))
        kind_s = "🎙️ 播客" if e["kind"] == "podcast" else "📝 博客"
        reg_s = "🌍 海外" if e["region"] == "international" else "🌏 国内"
        title = e["title"].replace("|", "\\|")
        sub = e.get("subtitle", "").replace("|", "\\|")
        if len(sub) > 54:
            sub = sub[:53] + "…"
        speakers = " / ".join(e.get("speakers") or [])
        if len(speakers) > 36:
            speakers = speakers[:35] + "…"
        show = e.get("show", "")
        dur = e.get("durationOrReadTime", "")
        f_lbl = "文稿" if e["kind"] == "podcast" else "全文"
        v_lbl = "逐字稿" if e["kind"] == "podcast" else "原文"
        links = (
            f"[在线](https://momomoxiaobai.github.io/podcast-radar/#/{ep_id}/digest) · "
            f"[精华](./episodes/{ep_id}/digest.md) · "
            f"[{f_lbl}](./episodes/{ep_id}/transcript.md) · "
            f"[{v_lbl}](./episodes/{ep_id}/verbatim.md) · "
            f"[术语](./episodes/{ep_id}/glossary.md)"
        )
        lines.append(
            f"| `{dt}`<br><sub>更新 {upd}</sub> | **#{num}** | {cat_s}<br><sub>{kind_s} · {reg_s}</sub> | **{title}**<br><sub>{sub}</sub> | {speakers}<br><sub>{show} · {dur}</sub> | {links} |"
        )

    lines.extend([
        "",
        "---",
        "",
        "## 仓库结构",
        "",
        "```text",
        "podcast-radar/",
        "├── episodes/",
        "│   └── <NNN-slug>/",
        "│       ├── meta.json          # 元数据（板块、赛道、地域、原发布/更新日期、YouTube ID、4-Tab 字数统计）",
        "│       ├── README.md          # GitHub 目录导览页",
        "│       ├── digest.md          # Tab 1：精华摘要",
        "│       ├── transcript.md      # Tab 2：精编文稿 / 精编全文",
        "│       ├── verbatim.md        # Tab 3：100% 完整逐字稿 / 原文全文（英文篇含中英对照）",
        "│       ├── glossary.md        # Tab 4：人物与术语",
        "│       └── assets/            # 演播室实景图 / 原版 Slides / 官方图表 + 原创 SVG 信息图",
        "├── scripts/",
        "│   ├── svg-helper.mjs         # Open Artifacts 风格 SVG 绘图与碰撞/边距自检库",
        "│   ├── build-site.mjs         # 零外部依赖静态站编译器（含逐字稿懒加载分片、资产与内部锚点校验）",
        "│   ├── gen-readme.py          # 自动同步顶层 README.md 统计与目录",
        "│   └── transcribe-mp3.swift   # macOS SpeechAnalyzer 本地高速音频转写工具",
        "├── web/",
        "│   ├── template.html          # 仿 Open Artifacts 四 Tab + 双板块阅读器框架",
        "│   ├── styles.css",
        "│   └── app.js",
        "└── .github/workflows/",
        "    └── deploy.yml             # 推送至 main 后自动构建并发布到 GitHub Pages",
        "```",
        "",
        "## 本地构建与预览",
        "",
        "零外部依赖，仅需 Node.js 20+：",
        "",
        "```bash",
        "# 编译全部四 Tab 文档、SVG 与图片到 dist/，并执行资产与内部锚点完整性校验",
        "node scripts/build-site.mjs",
        "",
        "# 本地启动预览服务（默认端口 4173）",
        "npm run serve",
        "```",
        "",
        "## 内容与版权说明",
        "",
        "- 所有中文精编内容与原创 SVG 信息图均基于公开原始播客字幕、公开整理实录或官方工程博客进行二次结构化编校，每篇文末与元数据均完整注明原始出处、作者与原链接。",
        "- Tab 3（`verbatim.md`）保留对应原始播客实录或官方原文的完整文字以便研究对照与引用核验；演播室现场帧、原版 Slides 与官方论文/架构图版权归原作者与发布机构所有，仅作技术学习与研究引证；本仓库阅读器框架与精编整理采用 MIT License。",
        "",
    ])

    with open(README_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines))
    print(f"Wrote {README_PATH} ({len(lines)} lines, {ep_count} eps, {total_edited} edited chars, {total_verbatim} verbatim chars, {total_svgs} SVGs, {total_imgs} imgs)")


if __name__ == "__main__":
    main()
