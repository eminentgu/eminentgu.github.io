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
            {t('How do identical agents develop ', '起点相同的智能体，如何学会')}
            <span className="muted">{t('different skills?', '不同的技能？')}</span>
          </h2>
          <p className="map-lead">
            {t(
              'At Amber, I watched people teach different routines to agents that began with the same template. I want to test whether agents can learn those routines from the repairs their partners make, then use them with a new partner or in a new physical setting.',
              '在 Amber，我看到同事从同一个模板出发，教会各自的智能体不同的工作方法。我想检验：智能体能否从同伴对交接结果的修正中学会这些方法，并把它们用在新的协作者或物理环境中。'
            )}
          </p>
        </header>

        <ResearchTree />

        <div className="study-plan" id="transfer">
          <header className="study-header">
            <div>
              <p className="kicker">{t('Proposed study', '实验设计')}</p>
              <h3>{t('What would count as specialization?', '怎样判断智能体形成了专长？')}</h3>
            </div>
            <a className="btn btn-secondary" href={slidesHref + '#proposal-experiments'}>
              <span>{t('Explore the experimental design', '查看完整实验设计')}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </header>

          <ol className="study-grid">
            <li className="arch-card study-card" id="handoff">
              <span className="step-num">01</span>
              <h4>{t('Replay the same handoff', '重放同一次交接')}</h4>
              <p>
                {t(
                  'Start agents with the same model, tools and memory budget. At a saved checkpoint, give one the recipient’s exact repair. Compare it with its own trace, a failure flag and a neutral message of the same length.',
                  '让智能体使用相同的模型、工具和记忆预算。从同一检查点出发，分别提供接收方的具体修正、自身执行记录、失败标记或等长的中性消息，比较它们的表现。'
                )}
              </p>
            </li>

            <li className="arch-card study-card">
              <span className="step-num">02</span>
              <h4>{t('Keep a rule only if it transfers', '在新任务上验证规则')}</h4>
              <p>
                {t(
                  'An independent verifier checks the repair on held-out tasks. Split a skill library only when a rule helps one family of tasks and hurts another. Measure the rework saved against the cost of storing and retrieving the rule.',
                  '由独立验证器在留出任务上检验修正。只有当一条规则有利于一类任务、却妨碍另一类任务时，才拆分技能库，并比较节省的返工和存储、检索的成本。'
                )}
              </p>
            </li>

            <li className="arch-card study-card">
              <span className="step-num">03</span>
              <h4>{t('Change the partner', '更换协作者')}</h4>
              <p>
                {t(
                  'Clear the shared history and test the agent alone and with a stranger. Swap the learned skills, then merge them into an equally sized shared pool. If the gains vanish with a new partner, they depended on that pairing.',
                  '清除共享历史，让智能体独立工作，再与陌生伙伴合作。交换学到的技能，再将它们合入容量相同的共享库。如果更换伙伴后收益消失，原来的提升就依赖于特定配对。'
                )}
              </p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
};
