import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

import { builtinTemplates, UserError } from '@bingwu/core'
import type { createProject, installDependencies, loadTemplates } from '@bingwu/core'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { runCli } from '../src/app.js'
import { CancelledError } from '../src/errors.js'

let temporary: string
const write = vi.fn<(message: string) => void>()
const error = vi.fn<(message: string) => void>()
const load = vi.fn<typeof loadTemplates>()

beforeEach(async () => {
  temporary = await mkdtemp(path.join(os.tmpdir(), 'bingwu-app-test-'))
  load.mockReset().mockResolvedValue(structuredClone([...builtinTemplates]))
})

afterEach(async () => {
  await rm(temporary, { recursive: true, force: true })
})

const run = (args: string[], services: Parameters<typeof runCli>[1] = {}) =>
  runCli(args, { interactive: false, loadTemplates: load, write, error, ...services })

describe('命令与交互', () => {
  it.each([
    ['full-stack-fastapi-template', 'development.md'],
    ['fastapi-boilerplate', 'README.md'],
    ['fastapi-langgraph-agent-production-ready-template', 'docs/getting-started.md'],
    ['minimal-fastapi-postgres-template', 'README.md'],
    ['fastapi-best-architecture', 'README.zh-CN.md'],
  ])('%s 使用官方开发指南，跳过 pnpm 并在创建前拒绝 --install', async (id, guide) => {
    const args = ['create', 'my-api', '-t', id]
    const create = vi.fn<typeof createProject>(async () => 'my-api')
    const chooseInstall = vi.fn<() => Promise<boolean>>()
    expect(await run(args, { interactive: true, create, chooseInstall })).toBe(0)
    expect(chooseInstall).not.toHaveBeenCalled()
    expect(write).toHaveBeenLastCalledWith(expect.stringContaining(guide))
    expect(await run([...args, '--install'], { create })).toBe(1)
    expect(create).toHaveBeenCalledOnce()
  })

  it('使用远程 CLI 模板创建项目，保留默认参数和透传参数边界', async () => {
    const template = {
      id: 'vite',
      name: 'Vite',
      type: 'cli' as const,
      package: 'create-vite@7',
      args: ['{projectDir}', '--template', 'vue-ts'],
    }
    load.mockResolvedValue([template])
    const create = vi.fn<typeof createProject>(async () => 'created')
    expect(
      await run(['create', 'my app', '-t', 'vite', '--', '--title', 'two words'], { create }),
    ).toBe(0)
    expect(create).toHaveBeenCalledWith({
      directory: 'my app',
      template,
      extraArgs: ['--title', 'two words'],
    })
  })

  it('无参数进入交互，选择模板与目录；第三方 CLI 不重复询问安装', async () => {
    const chooseTemplate = vi.fn<() => Promise<string>>(async () => 'electron-vite')
    const chooseDirectory = vi.fn<() => Promise<string>>(async () => 'my-electron')
    const chooseInstall = vi.fn<() => Promise<boolean>>(async () => true)
    const create = vi.fn<typeof createProject>(async () => 'created')
    expect(
      await run([], { interactive: true, chooseTemplate, chooseDirectory, chooseInstall, create }),
    ).toBe(0)
    expect(chooseTemplate).toHaveBeenCalledOnce()
    expect(chooseDirectory).toHaveBeenCalledOnce()
    expect(chooseInstall).not.toHaveBeenCalled()
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        directory: 'my-electron',
        template: expect.objectContaining({ id: 'electron-vite' }),
      }),
    )
  })

  it.each(['', '   ', '\t\n'])('拒绝交互返回的空白项目目录：%j', async (directory) => {
    const create = vi.fn<typeof createProject>(async () => 'created')
    expect(
      await run(['create', '-t', 'electron-vite'], {
        interactive: true,
        chooseDirectory: async () => directory,
        create,
      }),
    ).toBe(1)
    expect(error).toHaveBeenCalledWith('错误：项目目录不能为空。')
    expect(create).not.toHaveBeenCalled()
  })

  it('命令行目录去掉首尾空白，自定义交互服务的目录保留原值', async () => {
    const create = vi.fn<typeof createProject>(async () => 'created')
    expect(await run(['create', ' my app ', '-t', 'electron-vite'], { create })).toBe(0)
    expect(create).toHaveBeenLastCalledWith(expect.objectContaining({ directory: 'my app' }))
    expect(
      await run(['create', '-t', 'electron-vite'], {
        interactive: true,
        chooseDirectory: async () => ' my app ',
        create,
      }),
    ).toBe(0)
    expect(create).toHaveBeenLastCalledWith(expect.objectContaining({ directory: ' my app ' }))
  })

  it('GitHub 默认询问安装，选择安装失败后保留项目并返回退出码', async () => {
    const target = path.join(temporary, 'app')
    const create = async () => {
      await mkdir(target)
      await writeFile(path.join(target, 'package.json'), '{"name":"keep"}')
      return target
    }
    const chooseInstall = vi.fn<() => Promise<boolean>>(async () => true)
    const install = vi.fn<typeof installDependencies>(async () => {
      throw new UserError('安装失败', 9)
    })
    expect(
      await run(['create', target, '-t', 'shadcn-react-template'], {
        interactive: true,
        create,
        chooseInstall,
        install,
      }),
    ).toBe(9)
    expect(chooseInstall).toHaveBeenCalledOnce()
    expect(install).toHaveBeenCalledWith(target)
    expect(await readFile(path.join(target, 'package.json'), 'utf8')).toBe('{"name":"keep"}')
  })

  it.each([
    { flag: '--install', interactive: false, installed: true },
    { flag: '--no-install', interactive: true, installed: false },
    { flag: undefined, interactive: false, installed: false },
  ])('处理安装选项：$flag，交互：$interactive', async ({ flag, interactive, installed }) => {
    const create = vi.fn<typeof createProject>(async () => 'created')
    const install = vi.fn<typeof installDependencies>(async () => {})
    const chooseInstall = vi.fn<() => Promise<boolean>>(async () => true)
    expect(
      await run(['create', 'app', '-t', 'shadcn-react-template', ...(flag ? [flag] : [])], {
        interactive,
        create,
        install,
        chooseInstall,
      }),
    ).toBe(0)
    expect(install).toHaveBeenCalledTimes(installed ? 1 : 0)
    expect(chooseInstall).not.toHaveBeenCalled()
  })

  it('交互选择不安装时不安装依赖', async () => {
    const install = vi.fn<typeof installDependencies>(async () => {})
    expect(
      await run(['create', 'app', '-t', 'shadcn-react-template'], {
        interactive: true,
        create: async () => 'created',
        chooseInstall: async () => false,
        install,
      }),
    ).toBe(0)
    expect(install).not.toHaveBeenCalled()
  })

  it.each([
    ['create'],
    ['create', 'app'],
    ['create', '   ', '-t', 'shadcn-react-template'],
    ['create', 'app', '-t', 'missing'],
  ])('参数不完整或 ID 无效时停止：%j', async (...args) => {
    const create = vi.fn<typeof createProject>(async () => 'created')
    const chooseDirectory = vi.fn<() => Promise<string>>(async () => 'unexpected')
    expect(await run(args, { create, chooseDirectory })).toBe(1)
    expect(create).not.toHaveBeenCalled()
    expect(chooseDirectory).not.toHaveBeenCalled()
  })

  it('取消交互返回 130，且不创建项目', async () => {
    const create = vi.fn<typeof createProject>(async () => 'created')
    expect(
      await run([], {
        interactive: true,
        chooseTemplate: async () => {
          throw new CancelledError()
        },
        create,
      }),
    ).toBe(130)
    expect(create).not.toHaveBeenCalled()
  })

  it('列表显示远程模板，空配置提示在 GitHub 中维护', async () => {
    expect(await run(['list'])).toBe(0)
    expect(write).toHaveBeenCalledWith(
      expect.stringContaining('@quick-start/create-electron@latest'),
    )
    expect(write).toHaveBeenCalledWith(expect.stringContaining('Whbbit1999/shadcn-vue-admin#main'))
    load.mockResolvedValue([])
    expect(await run(['list'])).toBe(0)
    expect(write).toHaveBeenCalledWith(expect.stringContaining('GitHub templates.json'))
    expect(await run(['create', 'app', '-t', 'shadcn-react-template'])).toBe(1)
    expect(error).toHaveBeenCalledWith(expect.stringContaining('清单为空'))
  })

  it.each([
    ['add', 'github', 'owner/repo'],
    ['remove', 'vite'],
    ['config'],
    ['--config', 'old.json', 'list'],
  ])('拒绝已移除的收藏命令或本地配置选项：%j', async (...args) => {
    expect(await run(args)).toBe(1)
    expect(load).not.toHaveBeenCalled()
  })

  it.each([['--help'], ['--version'], ['create'], ['list', '--', '--flag']])(
    '帮助、版本及无效参数不读取远程配置：%j',
    async (...args) => {
      load.mockRejectedValue(new UserError('网络不可用'))
      const informational = args[0] === '--help' || args[0] === '--version'
      expect(await run(args)).toBe(informational ? 0 : 1)
      expect(load).not.toHaveBeenCalled()
    },
  )

  it('远程读取失败时报告错误，并停止项目创建', async () => {
    load.mockRejectedValue(new UserError('无法获取模板配置：网络不可用'))
    const create = vi.fn<typeof createProject>()
    expect(await run(['create', 'app', '-t', 'shadcn-react-template'], { create })).toBe(1)
    expect(error).toHaveBeenCalledWith('错误：无法获取模板配置：网络不可用')
    expect(create).not.toHaveBeenCalled()
  })
})
