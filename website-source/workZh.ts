import type { WorkEntry } from './workEntries';

interface Translation {
  title: string; role: string; meta?: string; alt?: string; fields: string[];
}
const entries: Record<string, Translation> = {
  'pub-aaai2026': {
    title:'MRPD · 面向三维点云的多模态鲁棒提示蒸馏', role:'共同第一作者，署名第一', alt:'MRPD 的图像、文本及点云教师共同指导三维学生模型。',
    fields:['训练时，图像、文本和点云教师共同指导一组精简的三维提示；推理时只运行三维学生模型。','在 ModelNet40 的八类扰动下，平均鲁棒准确率由标准三维对抗训练的 65.89% 提升至 72.58%。','我参与设计蒸馏方法，完成 PointNet、DGCNN 和 PointBERT 的基准实验，并撰写论文初稿。'] },
  pub1: {title:'DMMPT · 动态多模态提示调优',role:'第一作者',alt:'DMMPT 根据输入点云的形状生成提示。',
    fields:['保持基础模型冻结，用轻量生成器根据每个点云的几何结构生成视觉和文本提示。','在 ModelNet40 每类四个样本的设置下，准确率从 PointCLIPV2 的 78.9% 提升至 88.5%。相关专利 CN119399577B 已获授权。','我提出提示生成器，完成少样本基准实验并撰写论文初稿。']},
  'pub-iccv2025': {title:'CIARD · 迭代式鲁棒性蒸馏',role:'第四作者',alt:'CIARD 的迭代蒸馏流程及两个教师模型。',
    fields:['固定教师维持干净样本的预测表现，周期性更新的第二个教师提供鲁棒性监督。','在 CIFAR-10 上，相比 MTARD，ResNet-18 学生模型的干净准确率从 87.36% 提升至 88.87%，FGSM 准确率从 61.20% 提升至 61.88%。','我负责核心实现，并在多种攻击条件下进行评估。']},
  'pub-quest': {title:'QuEST · 量化后的模型行为审计',role:'第四作者',alt:'QuEST 对比全精度和量化模型的评估设置。',
    fields:['对比同一网络的全精度版本与量化版本，检查部署前的审计可能遗漏哪些行为。','在 CIFAR-10 上，干净准确率只变化了 0.10 个百分点，模型对安全探针的响应却发生了明显变化。','我负责核心实现，并完成全精度与量化模型的评估。']},
  pub2: {title:'TriEn-Net · 大规模三维点云分割',role:'第四作者',alt:'TriEn-Net 的点云语义分割架构。',
    fields:['使用三角编码和注意力机制，为大规模三维场景中的点分配语义标签。','模型使用 157 万个参数，在 SemanticKITTI 上取得 57.8% 的平均交并比。','我在南京理工大学本科期间参与开发了分割框架。']},
  'pub-dream': {title:'DREAM · 跨环境的智能体安全评估',role:'第二作者',meta:'arXiv 预印本',alt:'DREAM 在相连环境中评估智能体的框架。',
    fields:['跟踪调用工具的智能体在多个相连环境中的活动，观察早先的操作是否影响后续任务。','在十二个语言模型上，上下文隔离的平均得分为 50.74/100。单独测试每个环境会遗漏部分跨环境影响。','我参与提出跨环境评估问题，并设计实验方法。']},
  'pub-e2at': {title:'E²AT · 具身多模态安全',role:'第二作者',meta:'arXiv 预印本',alt:'多模态模型安全训练与机械臂验证流程。',
    fields:['训练多模态模型在保留正常回答能力的同时拒绝危险指令，并在 JetCobot 机械臂上检验效果。','在 JailBreakV-28K 上，LLaVA-1.5-7B 的加权攻击成功率从 0.452 降至 0.054。','我参与研究，将多模态防御评估与真实机械操作联系起来。']},
  'pub-squirl': {title:'SQUIRL · 面向工具调用的安全技能检索',role:'索引流程开发',meta:'已投稿',alt:'SQUIRL 的离线技能库与运行时检索流程。',
    fields:['在智能体执行工具调用之前，系统从技能库检索与当前操作相关的安全指引。','在团队的同条件开发评估中，400 条轨迹里有 351 条被判定为安全，GuardAgent 为 318 条。','我重建了约 4.7 万条记录的初始化流程，加入语义索引、断点恢复和结构化日志。']},
  'pub-camel': {title:'CAMEL · 三维生成场景的共同所有权',role:'合作作者',meta:'已投稿',
    fields:['研究如何在生成的三维高斯表示中嵌入所有权信息，并从生成场景中恢复这些信息。','在报告的 LGM 设置下，32 位消息恢复准确率为 100%，PSNR 为 68.30 dB。','我参与了三维场景水印的合作研究。']},
  'work-amber': {title:'Amber Group · NEX 与 WeKnora',role:'AI 研究实习生',meta:'2026 年 4 月至今',alt:'AMBR 官方标志。',
    fields:['我开发了跨智能体、跨会话的 Go 工作流层。它记录任务归属、前置依赖和审核过的产物版本，让下一个智能体在暂停后从已有状态继续工作。','MeetingBot 将会议录音转成文字稿和纪要。我维护了 WeKnora 的本体模型，让员工画像的每次更新都能追溯到对应版本的会议记录。','员工从相同的 Buddy 智能体出发，逐渐教会它们不同的工作方法。同事经常需要修正交接结果，这让我想研究智能体能否从这些修正中学到技能。']},
  'work-novoai': {title:'NOVOAI · 保险条款核验',role:'大模型全栈实习生',meta:'2025 年 10 月至 2026 年 4 月',
    fields:['一个智能体从可能超过百页的香港医疗保险保单中提取结论，另一个独立智能体对照原始条款逐项核查。','我实现了双智能体核验流程，分别处理证据检索、结论生成与条款复核。','这段经历启发了博士计划中的独立验证机制：只有同伴的修正能改善新任务的结果，系统才会保留它。']},
  'work-ximalaya': {title:'喜马拉雅 · 语音数据与评测',role:'AI 数据开发实习生',meta:'2024 年 8 月至 11 月',
    fields:['多语种语音合成需要对齐音频与文本、保持说话人一致，并让不同系统接受可比较的听测。','我参与语音数据质量工作，开发了 MOS_Test 盲听平台，用于比较合成语音。']},
  'work-luxshare': {title:'立讯精密 · 可穿戴设备质量',role:'项目管理实习生',meta:'2024 年 5 月至 6 月',
    fields:['协调智能手表故障分析，跟进硬件和传感器问题的测试与验收。','在真机上核验结果，让我直观看到了漏检与额外测试各自的成本。']},
  'work-whispercare': {title:'WhisperCare · 辅助语音交互',role:'技术负责人 · 四人团队',meta:'团队项目',
    fields:['面向老年使用者的回忆对话原型，将语音识别与个人记忆检索结合起来。','我带领四人团队完成架构设计与建模，针对不流畅语音和方言适配 Whisper-large-v3，并接入情景记忆检索。']},
  'work-skyrail': {title:'Skyrail · 人与智能体的任务交接',role:'开发者',meta:'开源项目',alt:'Skyrail 展示 Codex 对话与正在控制的 Mac 窗口。',
    fields:['Skyrail 在 Mac 上运行 Codex，将工作区传输到手机或桌面浏览器。使用者可以查看应用、接管操作，再把控制权交还给智能体。','我围绕 Codex 运行时开发了本地优先的工作区，包括实时应用画面和人工接管界面。']},
};
const labels: Record<string,string> = {
  Method:'方法',Finding:'结果','My contribution':'我的工作',System:'系统',Data:'数据',Work:'工作内容',Application:'应用','Research link':'研究联系',
  'NEX · Multi-agent workflows':'NEX · 多智能体工作流','WeKnora · Enterprise knowledge':'WeKnora · 企业知识层',
  'Read paper':'阅读论文',Code:'代码','NEX architecture':'NEX 架构','Meeting-to-profile ontology':'会议到员工画像的本体模型','AMBR agents':'AMBR 智能体',
  'View the verification workflow':'查看核验流程','MOS_Test on GitHub':'MOS_Test 源码',Portfolio:'作品集','Source code':'源代码',
};
export function chineseWork(work: WorkEntry): WorkEntry {
  const text = entries[work.id];
  return { ...work, title:text.title, meta:text.meta ?? work.meta, role:text.role, alt:text.alt,
    fields:work.fields.map(([key], i) => [labels[key],text.fields[i]]),
    links:work.links.map(([key,url]) => [labels[key],url.replace('/slides/index.html','/slides/zh.html')]) };
}
