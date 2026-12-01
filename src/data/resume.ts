export type ResumeSkillGroup = {
  label: string
  items: string
}

export type ResumeProject = {
  name: string
  subtitle: string
  period: string
  badge: string
  badgeTone?: 'primary' | 'flagship' | 'warm' | 'neutral'
  url?: string
  bullets: string[]
}

export type ResumeExperience = {
  company: string
  role: string
  period: string
  warning?: string
  bullets: string[]
}

export const resumeProfile = {
  name: 'EV',
  role: 'AI 应用工程师 / Agent 后端工程师 · Go 全栈开发',
  location: '佛山 / 广州 / 深圳 / 远程',
  email: 'endlessvan@live.com',
  github: 'https://github.com/evjohn-icu',
  site: 'https://evjohn.icu',
  updatedAt: '2026.12',
  summary:
    '有运维、现场支持和独立技术顾问经验。现在主要用 Go 做 AI 应用与全栈开发，也会写 Swift、Python 和 React / TypeScript。持续深耕 Local-First 端侧多模态方向——重点研究端侧开源模型、本地 ASR 与小规模视频理解模型，以及 AMD XDNA2 / 高通 X1E / NVIDIA 等多端硬件推理适配；同时在做可修订、可追溯的 Agent 记忆工具与多 Agent 执行控制面，开发、部署和现场排障均可独立闭环。',
}

export const resumeSkills: ResumeSkillGroup[] = [
  {
    label: 'AI 与前端',
    items: 'MCP、本地 ASR、OCR / VLM、小规模视频理解、混合检索、OpenAI 兼容接口；Swift / AppKit、React / TypeScript / Vite',
  },
  {
    label: '后端与数据',
    items: 'Go、Python、PostgreSQL、SQLite、Redis、REST API；gorilla/mux、sqlx、NATS',
  },
  {
    label: '部署与现场',
    items: 'Linux、Docker / Compose、Nginx、Git、rsync / SSH；EasyTier、TCP / Modbus RTU、RS485、ARM64 / RK3566',
  },
]

export const resumeProjects: ResumeProject[] = [
  {
    name: '旁注 · Aside',
    subtitle: 'macOS 原生实时知识地图与课堂伴读工具',
    period: '2026 – 至今',
    badge: '主推 · aside.evjohn.icu',
    badgeTone: 'flagship',
    url: 'https://aside.evjohn.icu',
    bullets: [
      '采用 Swift / AppKit 原生架构实现 Quietly Alive 知识画布，支持麦克风与 ScreenCaptureKit 系统内录，长时伴读保持低内存与低功耗。',
      '设计本地 ASR 统一框架，支持 Apple 本地识别、Qwen3-ASR 与火山引擎按需切换；实时转录自动生长为稳定主题树与带来源的概念旁注，清晰区分原文、AI 联想与个人标注。',
      '支持时间轴双向定位、课程 Markdown / Obsidian 只追加导出，并以 OpenSpec + TDD 与 1 小时会话稳定性评测保障工程质量。',
    ],
  },
  {
    name: 'recording-mcp',
    subtitle: '本地录音记忆与 Agent 上下文工具',
    period: '2026.10 – 至今',
    badge: '开源 · Beta',
    badgeTone: 'primary',
    url: 'https://github.com/evjohn-icu/recording-mcp',
    bullets: [
      '用 Go + SQLite 把录音转写做成可修订、可追溯的记忆：转写更新后，过时内容自动退出当前检索，并保留来源与人工复核记录。',
      '通过 MCP 提供记忆读写、混合检索（字面、向量、已确认关联）和上下文简报；用 React / TypeScript 实现本地 Web 界面，补齐失败重试、阶段进度与 Docker 部署。',
      '建立离线评估验证检索结果回溯到对应证据的能力；打通 Android 分块录音到 Cloudflare、再同步回本机的采集链路。',
      '推进多端本地硬件推理适配：正在接入 AMD XDNA2（NPU）、高通 Snapdragon X Elite（X1E）与 NVIDIA GPU 加速支持。',
    ],
  },
  {
    name: 'nexusgate',
    subtitle: '本地视频镜头级检索',
    period: '2026.09 – 至今',
    badge: '开源 · Alpha',
    badgeTone: 'primary',
    url: 'https://github.com/evjohn-icu/nexusgate',
    bullets: [
      '基于 Go 标准库（仅 9 个直接依赖）构建本地优先视频素材智能索引：只读扫描原始片库不改写原文件，按镜头切分、生成代理与缩略图并返回精确时间码。',
      '设计多模型 Provider 路由与证据门禁（Evidence Gate）：适配本地推理及 Qwen、Gemini、StepFun、OpenAI 兼容视频模型与火山 ASR，区分“高相关性”与“确有证据”，宁可回答未知也不瞎猜。',
      '支持 Hub / Worker 分布式 GPU 转码节点、NAS 挂载向导与 admin-token / agent-token 权限隔离，提供浏览器界面、CLI、HTTP API、MCP（6 个只读工具）与 Agent Skill。',
    ],
  },
  {
    name: 'Atrium',
    subtitle: '多 Agent 编排与执行控制面',
    period: '2026',
    badge: '私有项目 · 持续研发',
    badgeTone: 'warm',
    bullets: [
      '用 Go 构建可自托管控制面：区分常规任务与临时提问，协调多 Agent 与外部 AI 编程 CLI。',
      '围绕规划、执行、验证、评审组织任务流程，隔离旁路提问会话与工作区，减少对主任务上下文的干扰。',
      '持续实现并验收状态持久化、过程记录、验证门禁、并发限制与失败恢复。',
    ],
  },
  {
    name: '工业设备采集与停机分析平台',
    subtitle: '客户项目 / 生产使用 · 约 80 台采集网关',
    period: '2026.09 – 至今',
    badge: '生产运行',
    badgeTone: 'neutral',
    bullets: [
      '在 RK3566 / ARM64 上部署 Go 采集服务，通过 TCP 长连接与 Modbus RTU 接入 RS485 电流及 DI 模块；处理串行事务、跨网关并发、自适应轮询与超时隔离，完成现场采集从 Python 到 Go 的切换。',
      '对运行 / 空闲 / 未知状态做判定与区间压缩，将采集与存储解耦，并处理归档锁冲突与持久化故障。',
      '实现实时波形、全天趋势与停机分析，支持日报重算、审计记录与 Excel 导出；支持网关接入、配置校验、健康检查与失败回滚，并做过厂房网络与点位容量规划。',
    ],
  },
]

export const resumeExperiences: ResumeExperience[] = [
  {
    company: '独立技术顾问',
    role: '企业系统与 AI 应用',
    period: '2025.11 – 至今',
    bullets: [
      '为中小外贸与生产团队做需求分析、开发、部署与排障，包括内部流程工具、与飞书等系统的对接（字段映射、去重与状态同步）以及现场采集相关工作。',
      '使用 MinerU、OCR / VLM 和规则校验处理外贸 PDF，并保留人工复核与来源追踪，服务约 20–30 人的业务团队。',
    ],
  },
  {
    company: '某建设工程有限公司',
    role: '内部信息化 / 总经理助理',
    period: '2025.03 – 2025.10',
    warning: '⚠️ 别跟建筑行业搭边',
    bullets: [
      '用 EasyTier 搭建总部与项目部的异地组网，用 rsync 同步资料；在文件传输模块里用 NATS JetStream、fsnotify 和 rsync over SSH 做变更触发与传输。',
      '用 Go、PostgreSQL 开发 CoPMS 后端，覆盖项目、用户和文件资料管理；结算与审批按状态和规则做了流程设计，承担服务器部署及现场联调。',
    ],
  },
  {
    company: '项目制工程实践',
    role: '弱电运维与独立项目',
    period: '2022.12 – 2025.02',
    bullets: ['开展现场设备、网络和弱电系统支持，处理设备故障、连接异常与部署问题。'],
  },
  {
    company: '中铁六局',
    role: '现场弱电运维 / 工程支持（项目制）',
    period: '2021.12 – 2022.12',
    bullets: ['参与轨道交通建设现场的网络、监控与弱电运维，处理设备和布线故障，协调现场交付。'],
  },
]
