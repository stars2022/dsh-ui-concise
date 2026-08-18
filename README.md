# dsh-ui-concise

[English](README.en.md) | 中文

DeepSeek Harness WebUI 的 Codex/macOS 风格简洁会话模式。

它直接扩展现有 `ui-conversation` 正常视图，不重新实现 Markdown、消息排版或工具卡。Assistant 内容继续由原 `AssistantMarkdown` / `message-chrome` 渲染，工具详情继续通过 keyed `conversation.chat.node` 交给 `ui-tool`。

## 功能

- 每个 Turn 使用一条纯计时器 disclosure：运行中实时显示“已处理 12秒”，正常完成后默认收起，中断、steering、达到最大 token 或失败时保持展开。
- 最终 Assistant 的答案块始终留在外层折叠之外；如果最终 Assistant 节点同时含有 reasoning，其 reasoning 块仍进入过程折叠。
- 当前设置下可见且相邻的工具调用合并为一个第二层活动 disclosure，不以工具类别分栏；被隐藏的已结束 reasoning 不会切断分组，而可见 reasoning/文本仍会切断分组。展开后仍逐个显示原工具行与原工具详情。
- 活动栏始终默认收起且可手动展开。运行时标题跟随最后一个活跃动作（如“正在读取文件”），全部完成后改为按出现顺序去重的完成式汇总（如“读取了文件运行了命令”）。隐藏思考时，活跃 reasoning 会并入当前活动并显示“正在思考”。
- 设置页提供“简洁模式”；开启后才显示“隐藏思考内容”。
- 开启“隐藏思考内容”后，reasoning 流式输出时仅显示“正在思考”，正文开始或 reasoning 结束后不再显示思考内容。
- 没有任何可见过程内容的 Turn 不生成空 disclosure，只显示不可点击的耗时标签。
- 中文、英文界面文案和 README 均已提供。

## 兼容性

当前补丁基于：

- DeepSeek Harness `0.1.0-rc.5`
- 公开上游基线提交 `47f943859bef60e4160492346772ded9b24f765a`

仓库提供的是源码集成补丁，而不是一套平行的 `conversation.view`。这是为了真正复用正常视图内部的滚动、分页、Assistant Markdown、消息操作和 keyed 工具 renderer；上游当前不允许第三方包直接导入这些展示实现。

## 安装

### npm 包

Release 中的 npm tarball 可直接运行，无需全局安装：

```bash
npm exec --package=https://github.com/stars2022/dsh-ui-concise/releases/download/v0.1.1/dsh-ui-concise-0.1.1.tgz -- dsh-ui-concise apply /path/to/deepseek-harness
```

若包已发布到 npmjs，也可以执行：

```bash
npx dsh-ui-concise@latest apply /path/to/deepseek-harness
```

只检查补丁能否应用而不修改文件：

```bash
npx dsh-ui-concise@latest verify /path/to/deepseek-harness
```

### 源码仓库

先准备 DeepSeek Harness 源码，然后执行：

```bash
./scripts/apply.sh /path/to/deepseek-harness
```

也可以手动应用：

```bash
git -C /path/to/deepseek-harness apply --3way /path/to/dsh-ui-concise/patches/dsh-ui-concise.patch
```

如果上游代码已经变化，`git apply --3way` 会明确报告冲突，不会静默覆盖新的实现。

## 验证

```bash
./scripts/check.sh /path/to/deepseek-harness
```

验证脚本会运行 `ui-conversation` 类型检查、组件测试、GUI 测试、单包 bundle 和 Web 前端构建。真实 Chromium 设置页场景也已覆盖默认开关、条件显示和持久状态。

## 发布流程

版本 tag 会触发 GitHub Actions：校验 tag 与 `package.json` 版本、运行 npm 包测试、执行 `npm pack`、生成 SHA-256，并把 tarball 与校验文件附加到 GitHub Release。配置仓库 Secret `NPM_TOKEN` 后，同一流程还会通过 provenance 发布到 npmjs。

## 实现原则

- disclosure 只控制显示与隐藏，不把原内容替换为摘要卡片。
- 外层计时器不显示工具名；工具类别只出现在内层 disclosure。
- 工具分组不跨可见 Assistant 文本或可见 reasoning 重新排序；工具类别本身不是边界，隐藏内容也不制造空白分隔。
- 会话数据不因隐藏 reasoning 而被删除或改写；关闭简洁模式后普通 Think 行完整恢复。
- 设置沿用 `ui-conversation` Host settings 命名空间持久化。

## 许可证

[MIT](LICENSE)
