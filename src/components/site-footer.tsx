import { Code, Github, Linkedin } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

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
            . © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="icon">
                <Link href="https://github.com" target="_blank" rel="noreferrer">
                    <Github className="h-5 w-5" />
                    <span className="sr-only">GitHub</span>
                </Link>
            </Button>
            <Button asChild variant="ghost" size="icon">
                <Link href="https://linkedin.com" target="_blank" rel="noreferrer">
                    <Linkedin className="h-5 w-5" />
                    <span className="sr-only">LinkedIn</span>
                </Link>
            </Button>
        </div>
      </div>
    </footer>
  );
}
