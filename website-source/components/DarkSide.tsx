import { LanguageSwitch, useLocale } from '../locale';

interface DarkSideProps {
  onBack: () => void;
}

const CERTS = [
  {
    title: "Smart Contracts",
    issuer: "University at Buffalo",
    url: "/media/certificate-1.webp"
  },
  {
    title: "Blockchain Basics",
    issuer: "University at Buffalo",
    url: "/media/certificate-2.webp"
  },
  {
    title: "Decentralized Applications (Dapps)",
    issuer: "The State University of New York",
    url: "/media/certificate-3.webp"
  }
];

const INVESTMENTS = [
  {
    name: "FortyTwo",
    round: "Seed Round",
    url: "https://fortytwo.network/",
    imageUrl: "/media/fortytwo.webp",
    description: "FortyTwo redesigns the Mixture of Experts (MoE) LLM architecture by turning each expert into a standalone specialized model on the network. This creates a new way to build AI — an infinitely growing and evolving swarm."
  },
  {
    name: "VAST",
    round: "Series A",
    url: "https://www.vastspace.com/",
    imageUrl: "/media/vast.webp",
    description: "Vast is the only operational commercial space station company to have flown and operated its own spacecraft in orbit. Building the infrastructure for the future of human presence in space."
  },
  {
    name: "Apptronik",
    round: "Series B",
    url: "https://apptronik.com/",
    imageUrl: "/media/apptronik.webp",
    description: "Participated in the $5B valuation Series B via SPV. Apptronik develops AI-powered humanoid robots like Apollo, designed to address the $40T physical labor market. Partnering exclusively with Google DeepMind, they are leading the frontier of embodied intelligence for global logistics and manufacturing."
  },
  {
    name: "NEURA Robotics",
    round: "Series C",
    url: "https://neura-robotics.com/",
    imageUrl: "/media/neura.webp",
    description: "NEURA is the only company worldwide that designs and manufactures intelligent, cognitive robots in-house. Their mission is to expand the capabilities of collaborative robots with cognitive skills, creating seamless interaction between humans and machines."
  },
  {
    name: "Beezie",
    round: "Pre-TGE / Strategic",
    url: "https://docs.beezie.com/",
    imageUrl: "/media/beezie.webp",
    description: "Beezie is a digital claw machine and marketplace live on Base & Flow, transforming the world of collectibles from trading cards to watches. Merging real-world assets with digital experiences, Beezie makes it simple to trade and vault real assets on-chain with instant liquidity, secure Brink's vaulting, and partnerships with platforms like OpenSea and TAG Grading."
  }
];

const portfolioZh = [
  ['种子轮','FortyTwo 将混合专家（MoE）模型中的每个专家拆为网络上独立的专用模型，使模型群可以持续扩展和演化。'],
  ['A 轮','Vast 开发商业空间站，已将自有航天器送入轨道并运行，为人类在太空中的长期活动建设基础设施。'],
  ['B 轮','我通过 SPV 参与了估值 50 亿美元的 B 轮。Apptronik 开发 Apollo 等人形机器人，面向约 40 万亿美元的体力劳动市场，与 Google DeepMind 合作探索物流和制造领域的具身智能。'],
  ['C 轮','NEURA Robotics 自主设计并制造认知机器人，希望让协作机器人在与人共同工作时具备感知和判断能力。'],
  ['代币发行前／战略轮','Beezie 在 Base 和 Flow 上运营数字抓娃娃机及收藏品市场，覆盖卡牌、腕表等实物。平台结合链上交易、Brink’s 托管以及与 OpenSea、TAG Grading 的合作。'],
];
export function DarkSide({ onBack }: DarkSideProps) {
  const { t, lang } = useLocale();
  return <div className="portfolio web-edition">
    <header className="portfolio-header"><div className="portfolio-shell web-nav">
      <a href="#hero">← {t('Research homepage','研究主页')}</a><LanguageSwitch /></div></header>
    <main className="wrap">
      <div className="web-intro"><p className="folio">{t('Xiang Gu','顾翔')}</p><h1>Web3</h1>
        <p>{t('AI, robotics and space investments','人工智能、机器人与航天投资')}</p></div>
      <section className="web-profile"><div><h2>{t('On Ethereum','以太坊经历')}</h2>
        <p>{t('I have spent over seven years managing assets and building in the Ethereum ecosystem.','我在以太坊生态从事资产管理和项目开发已有七年多。')}</p>
        <code>iloveyou1314.eth</code></div><img src="/media/on-chain.webp" alt={t('On-chain activity','链上活动')} /></section>
      <section><h2>{t('Investments','投资项目')}</h2>{INVESTMENTS.map((inv,i) =>
        <article key={inv.name} className="web-investment"><img src={inv.imageUrl} alt={inv.name} loading="lazy"/>
          <div><small>{t(inv.round,portfolioZh[i][0])}</small><h3>{inv.name}</h3>
            <p>{t(inv.description,portfolioZh[i][1])}</p><a href={inv.url}>{t('Project website','项目网站')} ↗</a></div></article>)}</section>
      <section><h2>{t('Certificates','课程证书')}</h2><div className="web-certs">{CERTS.map((cert,i) =>
        <a key={cert.url} href={cert.url}><img src={cert.url} alt="" loading="lazy"/><strong>{t(cert.title,['智能合约','区块链基础','去中心化应用'][i])}</strong>
        <small>{lang === 'en' ? cert.issuer : i === 2 ? '纽约州立大学' : '布法罗大学'}</small></a>)}</div></section>
      <button className="text-link" type="button" onClick={onBack}>{t('Back to research homepage','返回研究主页')} ↑</button>
    </main></div>;
}
