# bingwu CLI

读取 GitHub 上统一维护的仓库模板和 npm 脚手架配置，通过命令行快速创建项目。

## 安装与使用

需要 Node.js 22.18+ 或 24.x，以及 pnpm。

直接运行：

```bash
npx --yes bingwu-cli@latest
```

也可以全局安装：

```bash
pnpm add -g bingwu-cli@latest
```

使用全局安装的 `bingwu` 命令：

```bash
bingwu
```

npm 包名为 `bingwu-cli`，命令名为 `bingwu`。

## 创建项目

模板由 [bingwu-devkit/bingwu-cli 的 templates.json](https://github.com/bingwu-devkit/bingwu-cli/blob/main/templates.json) 统一维护。列表和创建命令每次读取 `main` 分支的配置，当前包含 Electron Vite、Electron Forge、Fumadocs、unibest、Skyroc、Cookiecutter Django、Shadcn React Template、Shadcn Vue Admin、Pure Admin Thin、Art Design Pro Thin、TanStack Shadcn Admin Dashboard、Next Shadcn Admin Dashboard、Next Shadcn Dashboard Starter、TanStack Start Dashboard、Shadcn Admin、Full Stack FastAPI Template、FastAPI Boilerplate、FastAPI Best Architecture、FastAPI LangGraph Agent、Minimal FastAPI Postgres Template、TypeScript Library Starter 和 VS Code Extension Starter：

```bash
bingwu list
bingwu create my-electron -t electron-vite
bingwu create my-forge-app -t electron-forge
bingwu create my-docs -t fumadocs
bingwu create my-uniapp -t unibest
bingwu create my-skyroc -t skyroc
bingwu create my-site -t cookiecutter-django
bingwu create my-admin -t shadcn-react-template
bingwu create my-vue-admin -t shadcn-vue-admin
bingwu create my-pure-admin -t pure-admin-thin
bingwu create my-art-admin -t art-design-pro-thin
bingwu create my-tanstack-admin -t tanstack-shadcn-admin-dashboard
bingwu create my-next-admin -t next-shadcn-admin-dashboard
bingwu create my-next-dashboard -t next-shadcn-dashboard-starter
bingwu create my-tanstack-dashboard -t tanstack-start-dashboard
bingwu create my-shadcn-admin -t shadcn-admin
bingwu create my-api -t full-stack-fastapi-template
bingwu create my-backend -t fastapi-boilerplate
bingwu create my-fba -t fastapi-best-architecture
bingwu create my-agent -t fastapi-langgraph-agent-production-ready-template
bingwu create my-api-pg -t minimal-fastapi-postgres-template
bingwu create my-library -t starter-ts
bingwu create my-vscode-ext -t starter-vscode
bingwu create my-admin -t shadcn-react-template --install
```

无参数时交互选择模板与项目目录。目标目录必须不存在或为空；取消交互返回退出码 130。

模板选择界面仅在当前高亮项旁显示完整 GitHub 仓库地址，方向键切换时同步更新。所有模板（包括官方交互脚手架）的仓库地址均从 `templates.json` 的 `repo` 字段读取，未配置该字段的旧脚手架模板继续显示“ID · 类型”。此界面功能需要使用支持它的 CLI 新版本。

GitHub 模板创建后可以选择是否运行 `pnpm install`。第三方脚手架保留自己的交互流程，`--` 后的参数会透传给脚手架：

```bash
bingwu create my-app -t electron-vite -- --template vue-ts
bingwu create my-forge-app -t electron-forge -- --template=vite --typescript --package-manager=pnpm
bingwu create my-skyroc-app -t skyroc -- --template expo
bingwu create my-site -t cookiecutter-django -- --no-input project_slug=my_site
```

Electron Forge 使用官方 `create-electron-app@latest` 脚手架，保留包管理器、构建工具、语言和 Electron 版本等交互选择，依赖安装及 Git 初始化由官方脚手架处理。传入选项时按官方规则处理交互和默认值；使用 pnpm 时，在生成项目的 `.npmrc` 中设置 `node-linker=hoisted`。详见[官方文档](https://www.electronforge.io/)。

unibest 使用官方 `create-unibest@latest` 脚手架，保留平台、UI 库、登录策略和多语言等配置选择。详见[官方快速开始](https://unibest.tech/base/2-start)。

[Minimal FastAPI Postgres Template](https://github.com/rafsaf/minimal-fastapi-postgres-template) 下载 `main` 分支的 FastAPI 和 PostgreSQL 后端项目。进入项目目录后运行 `uv sync` 安装依赖，再按项目中的 `README.md` 启动服务。

[FastAPI LangGraph Agent](https://github.com/wassim249/fastapi-langgraph-agent-production-ready-template) 下载 `master` 分支的完整项目，使用 FastAPI 提供 LangGraph 智能体接口。创建后按项目中的 `docs/getting-started.md` 安装依赖、配置模型服务和 PostgreSQL。

[FastAPI Best Architecture](https://github.com/fastapi-practices/fastapi-best-architecture) 下载 `master` 分支的完整后端项目。创建后查看项目中的 `README.zh-CN.md`，按[官方快速开始](https://docs.fba.wu-clan.cc/backend/summary/quick-start) 配置 PostgreSQL 和 Redis，再运行项目自带的 `fba` 命令完成初始化。

[FastAPI Boilerplate](https://github.com/benavlabs/FastAPI-boilerplate) 下载 `main` 分支的完整后端项目，包含 FastAPI、SQLAlchemy、PostgreSQL 和 Redis。进入项目目录后运行 `uv sync --all-packages --all-extras` 安装依赖，再按项目 `README.md` 的 Quickstart 使用内置 `bp` 命令生成部署配置并设置环境变量。

[Full Stack FastAPI Template](https://github.com/fastapi/full-stack-fastapi-template) 下载官方 `master` 分支的完整源码，包含 FastAPI 后端、React 前端和 PostgreSQL 配置。创建后按项目中的 `development.md` 配置环境并启动服务。

[Cookiecutter Django](https://github.com/cookiecutter/cookiecutter-django) 需要 Git 和 [uv](https://docs.astral.sh/uv/)。bingwu 通过 `uvx cookiecutter https://github.com/cookiecutter/cookiecutter-django` 启动官方问答。按提示填写项目名和 Python 包名（`project_slug`），也可通过 `--` 传入 `--no-input` 和模板变量。bingwu 将生成的项目移到指定目录，例如目录 `my-site` 可使用包名 `my_site`。输出目录由 bingwu 管理，不支持透传 `-o` 或 `--output-dir`。

## 维护模板

新增、修改或删除模板时，编辑仓库根目录的 `templates.json` 并推送到 `main`。只修改模板列表无需重新发布 CLI，GitHub CDN 缓存可能让修改延迟几分钟生效。配置由 Zod 校验，CLI 模板的 `args` 支持 `{projectDir}` 占位符。

GitHub 模板可通过 `setupGuide` 指定项目内的开发指南。配置后跳过 pnpm 安装询问，创建完成时提示阅读该文件，不支持 `--install`。

Cookiecutter 模板放在顶层 `cookiecutterTemplates` 数组中，`type` 为 `cookiecutter`，`repo` 指定要生成项目的仓库。旧版 CLI 会忽略这个数组，升级后才能使用新模板。

所有模板的 `repo` 统一填写完整 GitHub 仓库地址，例如 `https://github.com/alex8088/electron-vite`，同时兼容旧的 `owner/repo` 写法。CLI 模板的 `repo` 为可选展示字段，不影响脚手架执行和 `bingwu list` 输出；配置版本保持 `1`。

列表和创建命令需要能访问 `raw.githubusercontent.com`，请求超时为 15 秒。网络、HTTP 或配置错误会明确报错；`--help` 和 `--version` 无需联网。

新版不再读取或写入旧的本地收藏配置，`add`、`remove`、`config` 命令及 `--config` 选项已移除。

## 模块入口

导出 `loadTemplates()`、`builtinTemplates` 以及 `Template`、`GithubTemplate`、`CliTemplate`、`TemplateConfig` 类型。`loadTemplates()` 获取最新远程模板，`builtinTemplates` 为发布时的模板快照。导入模块不会运行 CLI 或发起网络请求。

```ts
import { loadTemplates } from 'bingwu-cli'

const templates = await loadTemplates()
```

完整用法见[项目文档](https://github.com/bingwu-devkit/bingwu-cli#readme)。

## 许可证

[MIT](https://github.com/bingwu-devkit/bingwu-cli/blob/main/LICENSE.md)
