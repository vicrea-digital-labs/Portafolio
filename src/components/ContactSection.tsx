import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import type { LocaleContent, PortfolioProfile } from '../data/portfolio';

interface ContactSectionProps {
  profile: PortfolioProfile;
  content: LocaleContent;
}

export function ContactSection({ profile, content }: ContactSectionProps) {
  const { contact } = content;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-zinc-900/10 pt-20 pb-12 sm:pt-28 sm:pb-16 dark:border-zinc-100/10"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          {/* Left Call to Action Narrative */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs text-zinc-500">
              {contact.index}
            </span>
            <h2 className="mt-2 text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.1] font-medium tracking-[-0.03em] text-zinc-900 dark:text-zinc-100">
              {contact.title}
            </h2>
            <p className="mt-5 max-w-[50ch] text-base leading-[1.68] text-zinc-600 dark:text-zinc-400">
              {contact.description}
            </p>
          </div>

          {/* Right Direct Email Panel */}
          <div className="rounded-[1.25rem] border border-zinc-900/10 bg-white p-6 sm:p-8 lg:col-span-6 dark:border-zinc-100/10 dark:bg-[#18181b]">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
              <span className="inline-flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" strokeWidth={1.75} />
                Email
              </span>
              <span className="text-[#9a7b3e] dark:text-[#d4b46a]">
                {contact.directLabel}
              </span>
            </div>

            <p className="mt-4 break-all text-xl font-medium tracking-[-0.02em] text-zinc-900 sm:text-2xl dark:text-zinc-100">
              {profile.email}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-5 text-sm font-medium text-[#faf9f6] transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 active:scale-[0.98] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <span>{contact.sendEmail}</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-zinc-900/15 bg-transparent px-5 text-sm font-medium text-zinc-900 transition-all duration-200 hover:border-zinc-900/35 hover:bg-[#f4f3ef] active:scale-[0.98] dark:border-zinc-100/15 dark:text-zinc-100 dark:hover:border-zinc-100/35 dark:hover:bg-[#222226]"
              >
                {copied ? (
                  <>
                    <Check
                      className="h-4 w-4 text-[#9a7b3e] dark:text-[#d4b46a]"
                      strokeWidth={2}
                    />
                    <span className="font-mono text-xs text-[#9a7b3e] dark:text-[#d4b46a]">
                      {contact.copied}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" strokeWidth={1.75} />
                    <span>{contact.copyEmail}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Footer Row */}
        <div className="mt-20 flex flex-col gap-6 border-t border-zinc-900/10 pt-8 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-100/10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-serif text-base italic text-zinc-700 dark:text-zinc-300">
              {contact.tagline}
            </span>
            {profile.socials.length > 0 &&
              profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 text-sm text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-zinc-100"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 opacity-60"
                    strokeWidth={1.75}
                  />
                </a>
              ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 sm:justify-end">
            <p className="font-mono text-xs text-zinc-500">
              © {new Date().getFullYear()} {profile.fullName}. {contact.rights}
            </p>

            <a
              href="#top"
              className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-xs text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              <span>{contact.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
