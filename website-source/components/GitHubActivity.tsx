import { useLocale } from '../locale';

export function GitHubActivity() {
  const { t } = useLocale();
  return (
    <div id="github" className="github-inline" aria-label={t('Public GitHub activity on 7 December 2026', '截至 2026 年 12 月 7 日的公开 GitHub 活动')}>
      <a className="text-link" href="https://github.com/eminentgu">GitHub ↗</a>
      <span>{t('38 repos · 62 stars · 89 commits in 2026', '38 个仓库 · 62 颗星 · 2026 年 89 次提交')}</span>
      <a
        className="text-link"
        href="https://github.com/open-goat/pequalnp-proofs/pulls?q=is%3Apr+is%3Amerged+author%3Aeminentgu"
        title={t(
          '4 merged contributions to pequalnp-proofs (403 repository stars), 7 December 2026',
          '截至 2026 年 12 月 7 日，向 pequalnp-proofs（403 颗星）贡献的 4 个 PR 已合并'
        )}
      >
        {t('4 upstream PRs ↗', '4 个上游 PR ↗')}
      </a>
    </div>
  );
}
