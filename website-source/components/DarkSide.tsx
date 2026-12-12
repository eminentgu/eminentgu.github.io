import { usePhoneBackdrop } from './usePhoneBackdrop';
import { GlassSurface } from './GlassSurface';
import { useState } from 'react';
import { GallerySwitch } from './GallerySwitch';
import { ProjectLoupe } from './ProjectLoupe';
import { useCardTrack } from './useCardTrack';
import { LanguageSwitch, useLocale } from '../locale';

interface DarkSideProps {
  onBack: () => void;
}

const CERTS = [
  {
    title: 'Smart Contracts',
    issuer: 'University at Buffalo',
    url: '/media/certificate-1.webp',
  },
  {
    title: 'Blockchain Basics',
    issuer: 'University at Buffalo',
    url: '/media/certificate-2.webp',
  },
  {
    title: 'Decentralized Applications (Dapps)',
    issuer: 'The State University of New York',
    url: '/media/certificate-3.webp',
  },
];

const gallery = [
  {
    name: 'VAST',
    label: 'VAST',
    sector: ['Commercial spaceflight', '商业航天'],
    alt: ['Vast spacecraft above the curve of the Earth', '地球弧面上方的 Vast 航天器'],
    round: 'Series A',
    roundZh: 'A 轮',
    descriptionZh: 'Vast 开发商业空间站，已将自有航天器送入轨道并运行，为人类在太空中的长期活动建设基础设施。',
    url: 'https://www.vastspace.com/',
    imageUrl: '/media/vast.webp',
    description:
      'Vast is the only operational commercial space station company to have flown and operated its own spacecraft in orbit. Building the infrastructure for the future of human presence in space.',
  },
  {
    name: 'FortyTwo',
    label: 'FortyTwo',
    sector: ['Distributed AI', '分布式人工智能'],
    alt: ['FortyTwo on a conference stage', '会议舞台上的 FortyTwo'],
    round: 'Seed Round',
    roundZh: '种子轮',
    descriptionZh: 'FortyTwo 将混合专家（MoE）模型中的每个专家拆为网络上独立的专用模型，使模型群可以持续扩展和演化。',
    url: 'https://fortytwo.network/',
    imageUrl: '/media/fortytwo.webp',
    description:
      'FortyTwo redesigns the Mixture of Experts (MoE) LLM architecture by turning each expert into a standalone specialized model on the network. This creates a new way to build AI — an infinitely growing and evolving swarm.',
  },
  {
    name: 'Apptronik',
    label: 'Apptronik',
    sector: ['Humanoid robotics', '人形机器人'],
    alt: ['The Apollo humanoid robot on stage', '舞台上的 Apollo 人形机器人'],
    round: 'Series B',
    roundZh: 'B 轮',
    descriptionZh:
      '我通过 SPV 参与了估值 50 亿美元的 B 轮。Apptronik 开发 Apollo 等人形机器人，面向约 40 万亿美元的体力劳动市场，与 Google DeepMind 合作探索物流和制造领域的具身智能。',
    url: 'https://apptronik.com/',
    imageUrl: '/media/apptronik.webp',
    description:
      'Participated in the $5B valuation Series B via SPV. Apptronik develops AI-powered humanoid robots like Apollo, designed to address the $40T physical labor market. Partnering exclusively with Google DeepMind, they are leading the frontier of embodied intelligence for global logistics and manufacturing.',
  },
  {
    name: 'NEURA Robotics',
    label: 'NEURA',
    sector: ['Cognitive robotics', '认知机器人'],
    alt: ['NEURA robot in an industrial setting', '工业环境中的 NEURA 机器人'],
    round: 'Series C',
    roundZh: 'C 轮',
    descriptionZh: 'NEURA Robotics 自主设计并制造认知机器人，希望让协作机器人在与人共同工作时具备感知和判断能力。',
    url: 'https://neura-robotics.com/',
    imageUrl: '/media/neura.webp',
    description:
      'NEURA is the only company worldwide that designs and manufactures intelligent, cognitive robots in-house. Their mission is to expand the capabilities of collaborative robots with cognitive skills, creating seamless interaction between humans and machines.',
  },
  {
    name: 'Beezie',
    label: 'Beezie',
    sector: ['On-chain collectibles', '链上收藏品'],
    alt: ['Beezie collectibles artwork', 'Beezie 收藏品海报'],
    round: 'Pre-TGE / Strategic',
    roundZh: '代币发行前／战略轮',
    descriptionZh:
      'Beezie 在 Base 和 Flow 上运营数字抓娃娃机及收藏品市场，覆盖卡牌、腕表等实物。平台结合链上交易、Brink’s 托管以及与 OpenSea、TAG Grading 的合作。',
    url: 'https://docs.beezie.com/',
    imageUrl: '/media/beezie.webp',
    description:
      "Beezie is a digital claw machine and marketplace live on Base & Flow, transforming the world of collectibles from trading cards to watches. Merging real-world assets with digital experiences, Beezie makes it simple to trade and vault real assets on-chain with instant liquidity, secure Brink's vaulting, and partnerships with platforms like OpenSea and TAG Grading.",
  },
];

const choices = gallery.map(({ name, label }) => ({ value: name, label }));

export function DarkSide({ onBack }: DarkSideProps) {
  const bar = usePhoneBackdrop();
  const { t, lang } = useLocale();
  const [selected, setSelected] = useState(gallery[0].name);
  const project = gallery.find(({ name }) => name === selected) ?? gallery[0];
  const index = gallery.indexOf(project);
  const slots = [gallery[gallery.length - 1], ...gallery, gallery[0]];
  const { track, imagesReady, moveTo } = useCardTrack('investments', 'investments', setSelected);

  function select(name: string) {
    const next = gallery.findIndex(entry => entry.name === name);
    if (next >= 0 && moveTo(next + 1, Math.abs(next - index) === 1)) setSelected(name);
  }

  function step(direction: -1 | 1) {
    select(gallery[(index + direction + gallery.length) % gallery.length].name);
  }

  return (
    <div className="portfolio web-edition" data-theme="light">
      <header ref={bar} className="portfolio-header">
        <div className="wrap web-nav glass-surface">
          <GlassSurface clear />
          <a className="btn btn-secondary btn-nav" href="#hero">
            <span aria-hidden="true">←</span>
            <span>{t('Research homepage', '研究主页')}</span>
          </a>
          <LanguageSwitch />
        </div>
      </header>

      <main>
        <section className="web-hero ground-paper">
          <div className="wrap web-intro">
            <div>
              <p className="kicker">{t('Xiang Gu · Venture portfolio', '顾翔 · 投资作品集')}</p>
              <h1 lang="en">Web3 &amp; Frontier</h1>
            </div>
            <p className="web-lead">
              {t(
                'My investments span distributed AI, humanoid and cognitive robotics, on-chain real-world assets, and commercial spaceflight.',
                '我的投资从链上资产与消费应用延伸到分布式 AI、具身智能机器人与商业航天。'
              )}
            </p>
          </div>

          <div className="wrap web-gallery" aria-label={t('Investment portfolio', '投资项目')}>
            <GallerySwitch
              className="project-index"
              items={choices}
              value={project.name}
              onValueChange={select}
              aria-label={t('Choose an investment', '选择投资项目')}
              aria-controls="project-detail"
            />

            <article
              className="record-detail project-rail"
              id="project-detail"
              aria-labelledby="project-name"
              aria-busy={!imagesReady}
              data-entry={project.name}
              tabIndex={0}
              onKeyDown={event => {
                if (!imagesReady || event.target !== event.currentTarget) return;
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                step(event.key === 'ArrowLeft' ? -1 : 1);
              }}
            >
              {!imagesReady && <p className="record-loading" role="status">{t('Preparing projects…', '正在准备项目…')}</p>}
              <div className="record-track" ref={track} data-multiple data-ready={imagesReady || undefined} tabIndex={-1}>
                {slots.map((entry, slot) => {
                  const active = slot === index + 1;
                  return (
                    <div key={slot + ':' + entry.name} className="record-stack" data-slide={entry.name} data-current={active || undefined}>
                      <div
                        className="arch-card project-feature glass-surface"
                        aria-hidden={!active || undefined}
                        ref={node => { if (node) node.inert = !active; }}
                      >
                        <GlassSurface clear />
                        <div className="project-scene">
                          <img
                            className="project-image"
                            data-rail-image=""
                            data-glisse-backdrop={active ? '' : undefined}
                            src={entry.imageUrl}
                            alt={t(entry.alt[0], entry.alt[1])}
                          />
                          {active && <ProjectLoupe src={entry.imageUrl} />}
                        </div>
                        <div className="project-notes">
                          <header className="project-header">
                            <p className="byline">
                              <span>{t(entry.sector[0], entry.sector[1])}</span>
                              <span className="byline-dot" aria-hidden="true">·</span>
                              <span>{t(entry.round, entry.roundZh)}</span>
                            </p>
                            <h2 id={active ? 'project-name' : undefined} lang="en">{entry.name}</h2>
                          </header>
                          <p className="project-description">{t(entry.description, entry.descriptionZh)}</p>
                          <div>
                            <a className="btn btn-primary" href={entry.url}>
                              <span>{t('Visit', '访问')} {entry.name}</span>
                              <span aria-hidden="true">↗</span>
                            </a>
                          </div>
                        </div>
                      </div>
                      {!active && (
                        <button
                          className="record-preview-hit"
                          type="button"
                          tabIndex={-1}
                          aria-label={t('View ', '查看') + entry.name}
                          onClick={() => select(entry.name)}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          </div>
        </section>

        <section className="web-section ground-stone">
          <div className="wrap">
            <div className="arch-card web-profile">
              <div className="web-profile-copy">
                <p className="kicker">{t('On-chain record', '链上经历')}</p>
                <h2>{t('On Ethereum', '以太坊经历')}</h2>
                <p>
                  {t(
                    'I have spent over seven years managing assets and building in the Ethereum ecosystem.',
                    '我在以太坊生态从事资产管理和项目开发已有七年多。'
                  )}
                </p>
                <code className="ens-code">iloveyou1314.eth</code>
              </div>
              <div className="onchain-frame">
                <img src="/media/on-chain.webp" alt={t('On-chain activity', '链上活动')} loading="lazy" />
              </div>
            </div>

            <div className="credentials">
              <header className="credentials-head">
                <p className="kicker">{t('Coursework', '学术与课程认证')}</p>
                <h2>{t('Certificates', '课程证书')}</h2>
              </header>
              <div className="web-certs">
                {CERTS.map((cert, i) => (
                  <a className="arch-card cert-card" key={cert.url} href={cert.url}>
                    <div className="cert-thumb">
                      <img src={cert.url} alt="" loading="lazy" />
                    </div>
                    <div className="cert-meta">
                      <strong>{t(cert.title, ['智能合约', '区块链基础', '去中心化应用'][i])}</strong>
                      <small>{lang === 'en' ? cert.issuer : i === 2 ? '纽约州立大学' : '布法罗大学'}</small>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="web-return-bar">
              <button type="button" className="btn btn-secondary" onClick={onBack}>
                {t('Back to research homepage ↑', '返回研究主页 ↑')}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
