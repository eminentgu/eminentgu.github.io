import { useId } from 'react';
import { GallerySwitch } from './GallerySwitch';
import { useLocale } from '../locale';

export function AmberCase({ index, onChange }: { index: number; onChange: (index: number) => void }) {
  const { t } = useLocale();
  const id = useId();
  const steps = index === 0
    ? [
        [t('Growth', '增长'), t('Support enterprise marketing and customer acquisition.', '支持市场营销和获客。')],
        [t('Management', '管理'), t('Turn goals into work that teams can track.', '把目标转成团队可跟踪的工作。')],
        [t('Security', '安全'), t('Help enterprises govern how agents are used.', '协助企业管理智能体的使用。')],
      ]
    : [
        [t('Plan', '制定计划'), t('Turn a goal into a plan for review.', '把目标转为待审核的计划。')],
        [t('Assign', '分配任务'), t('Give task cards owners and deadlines.', '给任务卡明确负责人和截止时间。')],
        [t('Track', '跟踪交付'), t('Follow progress and bring results back for approval.', '跟进进度并提交成果供审批。')],
      ];
  return (
    <div className="amber-case">
      <GallerySwitch
        className="amber-switch"
        aria-label={t('AMBR products', 'AMBR 产品')}
        aria-controls={id}
        items={[{ value: 'mia', label: 'MIA' }, { value: 'nex', label: 'NEX' }]}
        value={index === 0 ? 'mia' : 'nex'}
        onValueChange={value => onChange(value === 'mia' ? 0 : 1)}
      />
      {index === 0 && (
        <p className="amber-public-stat">
          <strong>1,250+</strong>{' '}
          {t('automated workflows at MIA’s September 2026 launch, as reported by AMBR.', '项自动化工作流，数据来自 AMBR 官网对 MIA 2026 年 9 月发布时的披露。')}
        </p>
      )}
      <ol id={id} className="amber-steps" aria-live="polite">
        {steps.map(([label, detail]) => (
          <li key={label}><strong>{label}</strong><span>{detail}</span></li>
        ))}
      </ol>
    </div>
  );
}
