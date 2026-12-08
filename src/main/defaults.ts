import { randomBytes, randomUUID } from 'node:crypto'
// 用相对路径引入：tsx 运行的脚本不解析 @shared 别名，主进程侧取共享的运行时值走相对路径。
import { RECORDER_PRESET } from '../shared/role-presets'
import type { Agent, AppSettings, ModelSettings, SkillState } from '@shared/types'

export const AGENT_COLORS = [
  '#c9f36b',
  '#79c7ff',
  '#ff9f7d',
  '#c4a7ff',
  '#6fe0c2',
  '#ffd166',
  '#f78fb3',
  '#9be6a8'
]

export function defaultModel(): ModelSettings {
  return {
    provider: 'openai',
    baseUrl: 'https://api.deepseek.com/v1',
    apiKey: '',
    model: 'deepseek-chat',
    temperature: 0.6,
    maxTokens: 4096
  }
}

export function defaultSkillState(skillId: string): SkillState {
  switch (skillId) {
    case 'notion':
      return {
        enabled: false,
        settings: {
          databaseId: '',
          titleProperty: '',
          statusProperty: '',
          priorityProperty: '',
          dueProperty: '',
          token: ''
        }
      }
    case 'memory':
      return { enabled: true, settings: {} }
    case 'filesystem':
      return { enabled: false, settings: { subdir: '' } }
    case 'http':
      return { enabled: false, settings: {} }
    case 'shell':
      return { enabled: false, settings: {} }
    default:
      return { enabled: false, settings: {} }
  }
}

export function defaultSettings(workspaceDir: string): AppSettings {
  return {
    notion: { token: '', databaseId: '' },
    ingress: {
      enabled: true,
      port: 43110,
      token: randomBytes(16).toString('hex')
    },
    memory: {
      extractionEnabled: false,
      autoAcceptConfidence: 0.85,
      embedding: {
        enabled: false,
        baseUrl: 'https://api.openai.com/v1',
        apiKey: '',
        model: 'text-embedding-3-small'
      }
    },
    workspaceDir,
    theme: 'system'
  }
}

export function createAgent(
  overrides: Partial<Agent> = {},
  skillIds: string[] = []
): Agent {
  const now = Date.now()
  const skills: Record<string, SkillState> = {}
  for (const id of skillIds) skills[id] = defaultSkillState(id)
  const agent: Agent = {
    id: randomUUID(),
    name: '新角色',
    avatar: '✦',
    color: AGENT_COLORS[Math.floor(Math.random() * AGENT_COLORS.length)],
    tagline: '',
    role: '你是一名专业、可靠的助手。清楚地说明你的判断依据，并在行动前确认关键信息。',
    model: defaultModel(),
    skills,
    autoRun: true,
    createdAt: now,
    updatedAt: now,
    ...overrides
  }
  agent.skills = { ...skills, ...(overrides.skills ?? {}) }
  return agent
}

export function createRecorderAgent(skillIds: string[]): Agent {
  const agent = createAgent(
    {
      name: RECORDER_PRESET.name,
      avatar: RECORDER_PRESET.avatar,
      color: AGENT_COLORS[0],
      tagline: RECORDER_PRESET.tagline,
      role: RECORDER_PRESET.role,
      autoRun: true
    },
    skillIds
  )
  agent.skills.memory = { enabled: true, settings: {} }
  return agent
}
