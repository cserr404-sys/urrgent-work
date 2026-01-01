import { notFound } from 'next/navigation';
import { projects } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/helpers';
import { AiSummaryGenerator } from '@/components/ai-summary-generator';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Layers } from 'lucide-react';
import Link from 'next/link';

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const architectureImage = getPlaceholderImage(project.architectureImage);

  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="space-y-4 mb-8">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">{project.title}</h1>
          <p className="text-lg text-muted-foreground">{project.longDescription}</p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-sm">{tag}</Badge>
              ))}
            </div>
            <div className="flex items-center gap-2">
              {project.repoLink && (
                  <Button asChild variant="outline" size="sm">
                      <Link href={project.repoLink} target="_blank">
                          <Github className="mr-2 h-4 w-4" />
                          View Code
                      </Link>
                  </Button>
              )}
              {project.liveLink && (
                  <Button asChild variant="outline" size="sm">
                      <Link href={project.liveLink} target="_blank">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                      </Link>
                  </Button>
              )}
            </div>
          </div>
        </div>

        <AiSummaryGenerator projectDescription={project.longDescription} />

        <Card className="mt-8">
          <CardContent className="p-6">
            <h2 className="text-2xl font-headline mb-4">Technical Documentation</h2>
            <div className="prose prose-blue dark:prose-invert max-w-none text-foreground/90">
              <pre className="bg-secondary/50 p-4 rounded-md overflow-x-auto">
                <code className="font-code">{project.markdown}</code>
              </pre>
            </div>
          </CardContent>
        </Card>

        {project.architectureImage && (
          <div className="mt-8">
            <h2 className="text-2xl font-headline mb-4 flex items-center"><Layers className="mr-3 h-6 w-6 text-accent" /> Architecture Diagram</h2>
            <Card className="overflow-hidden">
                <div className="relative aspect-video">
                <Image
                    src={architectureImage.imageUrl}
                    alt={architectureImage.description}
                    data-ai-hint={architectureImage.imageHint}
                    fill
                    className="object-cover transition-transform hover:scale-105"
                />
                </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
