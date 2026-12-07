import { useLocale } from "../locale";
export function Footer({ name }: { name: string }) {
  const { t } = useLocale();
  return (
    <footer className="portfolio-footer wrap" id="contact">
      <div><p className="folio">{t("Contact", "联系")}</p><p>{t("Open to PhD and research engineering opportunities in Hong Kong for 2027.", "我正在寻找 2027 年香港的博士及研究工程岗位。")}</p></div>
      <a className="text-link" href="mailto:XiangGu2003@icloud.com">XiangGu2003@icloud.com ↗</a>
      <small>© {new Date().getFullYear()} {name}</small>
    </footer>
  );
}
