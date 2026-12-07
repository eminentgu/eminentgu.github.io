export function Footer({ name }: { name: string }) {
  return (
    <footer className="portfolio-footer wrap" id="contact">
      <div><p className="folio">Contact</p><p>Open to PhD and research engineering opportunities in Hong Kong for 2027.</p></div>
      <a className="text-link" href="mailto:XiangGu2003@icloud.com">XiangGu2003@icloud.com ↗</a>
      <small>© {new Date().getFullYear()} {name}</small>
    </footer>
  );
}
