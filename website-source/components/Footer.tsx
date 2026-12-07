import { useLocale } from '../locale';

export function Footer({ name }: { name: string }) {
  const { t, slidePath } = useLocale();
  return (
    <footer className="portfolio-footer ground-paper" id="contact">
      <div className="wrap">
        <div className="footer-close">
          <div>
            <p className="kicker">{t('Contact', '联系')}</p>
            <p className="footer-statement">
              {t(
                'Open to PhD and research engineering opportunities in Hong Kong for 2027.',
                '我正在寻找 2027 年香港的博士及研究工程岗位。'
              )}
            </p>
          </div>
          <a className="btn btn-primary" href="mailto:XiangGu2003@icloud.com">
            <span>XiangGu2003@icloud.com</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="footer-legal">
          <small>© {new Date().getFullYear()} {name} · {t('Hong Kong', '香港')}</small>
          <div className="footer-links">
            <a className="text-link" href={slidePath}>{t('Slides', '作品集')}</a>
            <a className="text-link" href="https://github.com/eminentgu">GitHub</a>
            <a className="text-link" href="https://hk.linkedin.com/in/xianggu2003">LinkedIn</a>
            <a className="text-link" href="#web3">Web3</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
