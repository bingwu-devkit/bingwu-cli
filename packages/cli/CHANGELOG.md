# bingwu-cli

## 0.8.0

### Minor Changes

- [#14](https://github.com/bingwu-devkit/bingwu-cli/pull/14) [`c3db9f3`](https://github.com/bingwu-devkit/bingwu-cli/commit/c3db9f398b821f9bef42ae70f2fe45af3f805752) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 新增 FastAPI Best Architecture 后端模板，创建后提示查看中文项目说明。

- [#14](https://github.com/bingwu-devkit/bingwu-cli/pull/14) [`c3db9f3`](https://github.com/bingwu-devkit/bingwu-cli/commit/c3db9f398b821f9bef42ae70f2fe45af3f805752) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 新增 FastAPI LangGraph Agent 模板，创建后提示查看项目入门指南。

- [#14](https://github.com/bingwu-devkit/bingwu-cli/pull/14) [`c3db9f3`](https://github.com/bingwu-devkit/bingwu-cli/commit/c3db9f398b821f9bef42ae70f2fe45af3f805752) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 新增 Minimal FastAPI Postgres Template，创建后提示按项目 README 配置环境。

## 0.7.0

### Minor Changes

- [#12](https://github.com/bingwu-devkit/bingwu-cli/pull/12) [`c695fde`](https://github.com/bingwu-devkit/bingwu-cli/commit/c695fde21c4620b75cef93a181af7f979e953200) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 新增 Cookiecutter Django 模板，通过 uvx 调用官方 Cookiecutter CLI，支持交互创建和参数透传。

- [#12](https://github.com/bingwu-devkit/bingwu-cli/pull/12) [`c695fde`](https://github.com/bingwu-devkit/bingwu-cli/commit/c695fde21c4620b75cef93a181af7f979e953200) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 新增 FastAPI Boilerplate 后端模板，创建后提示按项目 README 配置环境。

- [#12](https://github.com/bingwu-devkit/bingwu-cli/pull/12) [`c695fde`](https://github.com/bingwu-devkit/bingwu-cli/commit/c695fde21c4620b75cef93a181af7f979e953200) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 新增 Full Stack FastAPI Template，创建后按项目开发指南配置环境，跳过 pnpm 安装询问。

## 0.6.1

### Patch Changes

- 同步 npm 包与仓库 README 的安装说明，补充 npx 直接运行及 pnpm 全局安装最新版的命令，并明确包名与命令名。

## 0.6.0

### Minor Changes

- [`0aafd8b`](https://github.com/bingwu-devkit/bingwu-cli/commit/0aafd8b43f3484a3c7140875e5858875279ff61c) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 在交互选择模板时显示当前高亮项的完整 GitHub 仓库地址，所有地址统一以完整 URL 配置在 templates.json 的 repo 字段中。为 npm 脚手架模板新增可选的 repo 展示字段，并为所有内置模板补齐仓库信息；Electron Vite 的仓库地址统一为 https://github.com/alex8088/electron-vite，未配置 repo 的旧脚手架模板继续显示 ID 和类型。

## 0.5.0

### Minor Changes

- [`9bfc854`](https://github.com/bingwu-devkit/bingwu-cli/commit/9bfc854ae4282a3e84a74f621cdc2d73edea896e) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 新增 Fumadocs 模板，通过官方 create-fumadocs-app@latest 脚手架创建文档站点，保留模板和功能配置的交互选择，并更新使用文档。

## 0.4.0

### Minor Changes

- [`5293a0f`](https://github.com/bingwu-devkit/bingwu-cli/commit/5293a0f4e898ed2db70c22b618066bb8c40704e7) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 将命令行入口、参数解析与交互拆分到 packages/cli，保留 bingwu-cli 包名和 bingwu 命令。新增 @bingwu/core 包，提供模板读取、配置校验和项目创建 API；CLI 通过工作区依赖使用 Core，并兼容原有模块导入。

### Patch Changes

- [`5293a0f`](https://github.com/bingwu-devkit/bingwu-cli/commit/5293a0f4e898ed2db70c22b618066bb8c40704e7) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 统一 GitHub 仓库名为 bingwu-cli，更新包元数据、项目文档和远程模板配置地址，命令名保留 bingwu。
- Updated dependencies [[`5293a0f`](https://github.com/bingwu-devkit/bingwu-cli/commit/5293a0f4e898ed2db70c22b618066bb8c40704e7)]:
  - @bingwu/core@0.1.0

## 0.3.0

### Minor Changes

- [`3ceeb81`](https://github.com/bingwu-devkit/bingwu-cli/commit/3ceeb8100dbfa5ae8f80d74b40d410a1d84360ff) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 移除 add、remove、config 命令及 --config 选项，列表和项目创建统一读取 GitHub main 分支的 templates.json，并通过 Zod 校验远程配置。旧的本地收藏配置不再参与模板选择；新增 loadTemplates 模块接口，builtinTemplates 保留为发布时的配置快照。

## 0.2.0

### Minor Changes

- [`8dd4919`](https://github.com/bingwu-devkit/bingwu-cli/commit/8dd49192e0e7e284405c0457e156d9a3dd7f3d22) Thanks [@BINGWU2003](https://github.com/BINGWU2003)! - 新增 Shadcn Vue Admin 和 TypeScript Library Starter 内置 GitHub 模板，均使用 main 分支，并补充创建项目及已有配置添加模板的说明。

## 0.1.0

### Minor Changes

- 新增 bingwu 项目创建 CLI，内置 electron-vite 和 shadcn-admin，并支持 GitHub 模板与第三方脚手架收藏管理。
