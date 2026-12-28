import { useLocale } from '../locale';
import { ResearchTree } from './ResearchTree';

export const ResearchMap = () => {
  const { t, slidePath: slidesHref } = useLocale();
  return (
    <section id="research" className="map-section ground-stone" aria-labelledby="proposal-title">
      <div className="wrap">
        <header className="map-copy">
          <p className="kicker">{t('PhD research proposal', '博士研究计划')}</p>
          <h2 id="proposal-title">
            {t('When should LLM agents ', '什么时候需要')}
            <span className="muted">{t('specialize?', '专门的智能体？')}</span>
          </h2>
          <p className="map-lead">
            {t(
              'MIA NEX at AMBR tracks how teams turn goals into tasks and hand work to the next owner. That workflow motivates my research on whether agents can learn from repairs and use what they learned with a new partner.',
              'AMBR 的 MIA NEX 用来管理目标、任务和交接。这个流程启发了我的研究：智能体能从搭档的修改中学到什么，换一个搭档后还能用吗？'
            )}
          </p>
          <div className="proposal-links">
            <a className="btn btn-primary" href="/documents/xianggu_research_proposal.pdf">
              <span>{t('Read the proposal (PDF)', '阅读英文研究计划（PDF）')}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn-secondary" href="https://github.com/eminentgu/eminentgu.github.io/tree/master/documents/research">
              <span>{t('View the handoff example', '查看可运行的交接示例')}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <ResearchTree />

        <div className="study-plan" id="transfer">
          <header className="study-header">
            <div>
              <p className="kicker">{t('Proposed study', '实验设计')}</p>
              <h3>{t('What would count as specialization?', '怎样判断智能体形成了专长？')}</h3>
            </div>
            <a className="btn btn-secondary" href={slidesHref + '#proposal-experiments'}>
              <span>{t('View research slides', '查看研究演示')}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </header>

          <ol className="study-grid">
            <li className="arch-card study-card" id="handoff">
              <span className="step-num">01</span>
              <h4>{t('What did the repair teach?', '实际修改多教会了什么？')}</h4>
              <p>
                {t(
                  'Replay one delivery from the same checkpoint. Both copies of the worker see the same diagnosis and failing example. Only one sees the exact edit that passed an independent check.',
                  '从同一份交付记录出发，复制原执行者的状态。两组都看到问题说明和失败样例，只有一组能看到通过独立验收的具体修改。'
                )}
              </p>
            </li>

            <li className="arch-card study-card">
              <span className="step-num">02</span>
              <h4>{t('When does sharing fail?', '何时需要分开保存？')}</h4>
              <p>
                {t(
                  'Compare separate procedures with a shared library that can select rules by task. Under the same memory budget, does separating a new rule protect older skills without losing the gain?',
                  '让共享库也能按任务选择规则。在总容量相同的条件下，单独保存新规则能否减少对旧任务的干扰，同时保住新任务的收益？'
                )}
              </p>
            </li>

            <li className="arch-card study-card">
              <span className="step-num">03</span>
              <h4>{t('Does the skill travel?', '换个搭档还有用吗？')}</h4>
              <p>
                {t(
                  'Freeze updates and clear the conversation. Test each worker alone and with a new partner on unseen tasks. Count failed deliveries and missed defects alongside the repairs saved.',
                  '冻结更新，清空对话。让每名成员先独立做新题，再和陌生搭档合作。记录省下的返工，也统计未能交付的任务和漏掉的错误。'
                )}
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
};
