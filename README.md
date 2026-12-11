# Example.Skills

用于维护和定制第三方 Agent Skills 的仓库。上游项目通过 Git Subtree 引入，本地修改与上游同步分别提交，便于审查、冲突处理和回滚。

## 目录与上游

| 本地目录 | 上游仓库 | 跟踪分支 | 同步方式 |
| --- | --- | --- | --- |
| `OpenSpec/` | [Fission-AI/OpenSpec](https://github.com/Fission-AI/OpenSpec) | `main` | `git subtree --squash` |
| `mattpocock/` | [mattpocock/skills](https://github.com/mattpocock/skills) | `main` | `git subtree --squash` |

其他重要文件：

```text
CODING_STANDARDS.md                 # 供其他仓库采用的通用编码规范基线
docs/standards/                     # 随基线分发的语言规范，按需采用
CUSTOMIZATIONS.md                   # 本地 Skill 修改的原因和预期行为
scripts/sync-upstream.mjs           # 跨平台手动同步脚本
.github/workflows/sync-upstream.yml # 定时同步并创建 PR
```

## 环境要求

手动同步只需要：

- Git，并包含 `git subtree` 命令；
- Node.js，用于运行同步辅助脚本。

同步脚本没有第三方 npm 依赖，不需要在仓库根目录执行 `npm install`。开发上游项目时，仍需遵循各自的运行时和包管理器要求。

## 向其他仓库提供编码规范

`CODING_STANDARDS.md` 和 `docs/standards/` 是在这里集中维护、供其他仓库显式采用的资产，不自动约束本仓库，也不会自动进入任何业务项目。

采用时，将根文件和所需语言文件复制到目标仓库，并保持相对路径：

```text
目标仓库/
├── AGENTS.md
├── CODING_STANDARDS.md
└── docs/
    └── standards/
        └── typescript.md  # 示例：仅复制实际需要的语言
```

在目标仓库的 `AGENTS.md` 中增加导航：

```markdown
## Coding standards

Follow CODING_STANDARDS.md. When implementing or reviewing code, load only
the relevant guides under docs/standards/. Project-specific rules in this
file and the tool configuration take precedence.
```

目标项目特有的规则优先放在该项目自己的 `AGENTS.md` 或补充规范中，避免直接修改公共基线后产生同步冲突。适用于多个项目的改进则先修改这里，再通过审查后的更新分发到各项目。

## 手动同步上游

先确保当前位于 `main`，且工作区没有未提交修改：

```bash
git switch main
git status
```

如果远程 `main` 已存在，可以先更新本地分支：

```bash
git pull --ff-only origin main
```

同步 OpenSpec：

```bash
node scripts/sync-upstream.mjs OpenSpec
```

同步 mattpocock/skills：

```bash
node scripts/sync-upstream.mjs mattpocock
```

一次同步两个上游：

```bash
node scripts/sync-upstream.mjs all
```

查看帮助：

```bash
node scripts/sync-upstream.mjs --help
```

脚本会检查工作区、当前分支和远程地址，然后执行对应的 `git subtree pull`。它只在本地创建合并提交，不会推送远程。

同步后检查：

```bash
git log --oneline
git show --stat HEAD
git diff origin/main...HEAD --stat
```

确认无误后手动推送：

```bash
git push origin main
```

### 处理同步冲突

发生冲突时，不要强制覆盖整个上游目录，也不要丢弃自己的定制：

1. 执行 `git status` 查看冲突。
2. 对照 `CUSTOMIZATIONS.md`，确认本地修改的原因和预期行为。
3. 手工合并冲突并运行相关检查。
4. 使用 `git add` 标记已解决的文件，然后提交合并结果。
5. 如果本地行为因上游变化而失效，同步更新 `CUSTOMIZATIONS.md`。

## 自动同步

`.github/workflows/sync-upstream.yml` 每周一 02:00 UTC 运行，也可以在 GitHub Actions 中手动触发。

两个上游使用独立任务和独立 PR：

- 没有内容变化时不创建 PR；
- 有更新时创建同步分支和 PR；
- PR 包含 subtree 元数据、变更文件列表和审查清单；
- 有冲突时工作流失败，等待人工处理；
- 不自动合并 PR，不自动更新业务项目。

远程仓库需要允许 GitHub Actions 创建 Pull Requests。

## 修改 Skill 的流程

1. 阅读目标目录最近的 `AGENTS.md`、`CLAUDE.md` 和 `CONTRIBUTING.md`。
2. 在独立功能分支中进行修改，不与上游同步提交混在一起。
3. 在 `CUSTOMIZATIONS.md` 新增一条记录，说明修改原因、旧行为、新行为、验证方式和上游同步注意事项。
4. 运行受影响项目的检查，以目标上游的贡献指南、项目配置和 CI 为准。
5. 提交并审查差异，确认没有无关格式化或生成文件变化。

推荐提交主题：

```text
docs(code-review): explain local review customization
feat(prototype): adapt prototype behavior for local workflow
chore(upstream): sync OpenSpec
```

## 上游同步和本地变更如何记录

### 上游同步

不需要为每次上游提交单独创建变更文档。以下来源已经构成同步记录：

- subtree 的合并提交和上游 commit 元数据；
- 自动同步 PR 的变更文件列表；
- PR 中的审查结论和验证结果；
- 上游仓库自己的提交历史和变更日志。

### 本地 Skill 定制

只要修改了 `OpenSpec/` 或 `mattpocock/` 中的 Skill 行为，就应在 `CUSTOMIZATIONS.md` 记录原因。这样后续同步发生冲突时，维护者能判断哪些行为必须保留，而不是把定制误认为可以删除的上游差异。

纯上游同步且没有本地行为调整时，不需要在 `CUSTOMIZATIONS.md` 新增条目。

如果以后这个仓库开始对外发布版本，可以再为面向使用者的变化维护 `CHANGELOG.md`。它不需要逐条复制上游提交历史。
