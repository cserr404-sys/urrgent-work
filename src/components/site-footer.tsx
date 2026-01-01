import { Code } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="py-6 md:px-8 md:py-0 border-t border-border/40">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <div className="flex items-center gap-2">
          <Code className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by{' '}
            <a
              href="#"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-4"
            >
              KD Labs
            </a>
            . The source code is available on GitHub.
          </p>
        </div>
        <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} KD Labs. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
