import { site } from "@/content/site";
import { LocalClock } from "./LocalClock";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="footer-row">
        <p>{site.footerNote}</p>
        <p>
          <LocalClock />
        </p>
      </div>
      <div className="footer-row">
        <p>&copy; 2026. All rights reserved.</p>
        <p>
          <a href="#top">
            Back to top <span aria-hidden="true">&#8593;</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
