import React from 'react';
import { useLocale } from '../locale';
import { GitHubActivity } from './GitHubActivity';

export const Hero: React.FC = () => {
  const { t, slidePath: slidesHref } = useLocale();
  return (
    <section className="hero-section" id="hero" tabIndex={-1} aria-labelledby="name">
      <div className="wrap identity">
        <div className="identity-copy">
          <p className="hero-meta">
            {t(
              'Hong Kong · MSc Data Science, HKU · AI Research Intern, Amber Group',
              '香港 · 香港大学数据科学硕士 · Amber Group AI 研究实习生'
            )}
          </p>

          <h1 id="name">
            <strong>{t('Xiang Gu', '顾翔')}</strong>
            <span>{t('顧翔', 'Xiang Gu')}</span>
          </h1>

          <p className="intro">
            {t(
              'I study how agents learn skills they can use with a new partner, in software and in the physical world.',
              '我研究智能体如何习得技能，以及换一位协作者或进入真实环境后，这些技能能否继续发挥作用。'
            )}
          </p>

          <div className="btn-row">
            <a className="btn btn-primary" href="#publications">
              <span>{t('View publications', '浏览科研成果')}</span>
            </a>
            <a className="btn btn-secondary" href="#experience">
              <span>{t('Work experience', '工作经历')}</span>
            </a>
          </div>

          <div className="profile-dossier">
            <dl className="profile-facts" aria-label={t('Education, publications and experience', '教育、论文与经历')}>
              <div id="education">
                <dt>{t('Education', '教育背景')}</dt>
                <dd>
                  <strong>{t('MSc', '硕士')}</strong>
                  <span>
                    {t('Data Science, HKU', '香港大学 · 数据科学')}
                    <br />
                    {t('BEng, NJUST', '南京理工大学 · 工学学士')}
                  </span>
                </dd>
              </div>
              <div>
                <dt>{t('Publications', '学术发表')}</dt>
                <dd>
                  <strong>5</strong>
                  <span>
                    {t('Peer-reviewed papers', '篇同行评审论文')}
                    <br />
                    {t('2 first or co-first', '2 篇第一或共同第一作者')}
                  </span>
                </dd>
              </div>
              <div>
                <dt>{t('Experience', '业界研发')}</dt>
                <dd>
                  <strong>4</strong>
                  <span>
                    {t('Industry internships', '段科技与研究实习')}
                    <br />
                    {t('2024–present', '2024 年至今')}
                  </span>
                </dd>
              </div>
            </dl>

            <GitHubActivity />

            <div className="hero-links" aria-label={t('Direct links', '常用链接')}>
              <a className="text-link" href={slidesHref}>{t('Portfolio slides ↗', '学术作品集 ↗')}</a>
              <a className="text-link" href="/documents/xianggu_resume.pdf">{t('Résumé (PDF)', '英文简历（PDF）')}</a>
              <a className="text-link" href="mailto:XiangGu2003@icloud.com">{t('Email', '邮箱')}</a>
              <a className="text-link" href="https://hk.linkedin.com/in/xianggu2003">LinkedIn</a>
              <a className="text-link" href="https://x.com/eminentgu">X</a>
            </div>
          </div>
        </div>

        <figure className="conference-print" id="notes">
          <a
            className="photo-frame"
            href="https://x.com/eminentgu/status/2027225743659602253"
            aria-label={t('AAAI 2026 conference photograph and MRPD poster presentation on X', '在 X 上查看 AAAI 2026 会议照片与 MRPD 海报展示')}
          >
            <img
              data-glisse-backdrop=""
              src="/media/aaai-2026.webp"
              alt={t(
                'Xiang Gu at the AAAI 2026 conference venue with the conference letters in the foreground',
                '顾翔在 AAAI 2026 会场拍摄的照片，前景是大会标识'
              )}
              width="1400"
              height="1050"
              fetchPriority="high"
            />
          </a>
        </figure>
      </div>
    </section>
  );
};
