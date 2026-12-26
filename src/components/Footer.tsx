import Link from "next/link";
import { site } from "@/data/site";
import { Icon } from "./Icon";
import { Pulse } from "./ui";

const columns = [
  { title: "The College", links: [["About the College", "/about"], ["Faculty & Teachers", "/faculty"], ["Learning Environment", "/learning-environment"], ["Facilities", "/facilities"]] },
  { title: "Study", links: [["All Programs", "/programs"], ["B.Sc Nursing", "/programs/bsc-nursing"], ["GNM", "/programs/gnm"], ["Admissions", "/admissions"]] },
  { title: "Campus", links: [["Activities & Events", "/activities"], ["Photo Gallery", "/gallery"], ["Contact Us", "/contact"]] },
];

export function Footer() {
  return (
    <footer className="footer">
      <Pulse className="footer-pulse" />
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Link className="brand" href="/" aria-label={`${site.name}, home`}><img src="/sims-crest.webp" width={58} height={77} alt="" loading="lazy" /><span><b>SIMS</b><small>College of Nursing</small></span></Link>
          <p className="motto">Learn. Heal. Lead.</p>
          <p>Nursing education in Guntur, part of the {site.group}.</p>
          <ul>
            <li><a href={site.phone.href}><Icon name="phone" size={16} />{site.phone.label}</a></li>
            <li><a href={`mailto:${site.email}`}><Icon name="mail" size={16} />{site.email}</a></li>
            <li><a href={site.map} target="_blank" rel="noreferrer"><Icon name="pin" size={16} />{site.address}</a></li>
          </ul>
          {site.social.length > 0 && <div className="row">{site.social.map((s) => <a key={s.href} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>)}</div>}
        </div>
        {columns.map((col) => <nav key={col.title} aria-label={col.title}><h2>{col.title}</h2><ul>{col.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>)}
      </div>
      <p className="footer-mark" aria-hidden="true">SIMS Nursing</p>
      <div className="wrap footer-end"><p>© 2026 {site.name}, {site.group}</p><a href={site.groupUrl} target="_blank" rel="noreferrer">Visit the SIMS Group website</a></div>
    </footer>
  );
}
