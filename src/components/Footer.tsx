import { Github, Mail, Youtube } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PORTFOLIO_PAGES, useRouter } from '../context/RouterContext';

export function Footer() {
  const { currentPath, navigate } = useRouter();

  return (
    <footer className="bg-[#4A0808] text-[#FAF6F0] pt-8 pb-12 px-4 sm:px-8">
      <div className="max-w-[1320px] mx-auto border-t border-[#FAF6F0]/15 pt-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#FAF6F0]/12">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="font-condensed text-3xl tracking-wider text-[#FAF6F0]"
            >
              NK<span className="text-[#FAF6F0]/60">.</span>
            </a>
            <p className="mt-1.5 text-sm text-[#FAF6F0]/80">
              {PERSONAL_INFO.mainTagline}
            </p>
            <p className="mt-1 font-mono text-xs text-[#FAF6F0]/65">
              {PERSONAL_INFO.name} · {PERSONAL_INFO.roleTitle} &amp; {PERSONAL_INFO.creatorIdentity}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {PORTFOLIO_PAGES.map((page) => {
              const isActive = currentPath === page.path;
              return (
                <a
                  key={page.path}
                  href={page.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(page.path);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#FAF6F0] font-semibold underline underline-offset-4'
                      : 'text-[#FAF6F0]/75 hover:text-[#FAF6F0]'
                  }`}
                >
                  {page.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF6F0]/70">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#FAF6F0] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#FAF6F0] transition-colors"
            >
              <Youtube className="w-3.5 h-3.5" />
              {PERSONAL_INFO.creatorIdentity}
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#FAF6F0] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
