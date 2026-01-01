import { projects } from '@/lib/data';
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getPlaceholderImage } from '@/lib/helpers';
import { ArrowRight } from 'lucide-react';

export default function ProjectsPage() {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">My Work</h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          A collection of projects showcasing my skills in building robust and scalable applications.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
        {projects.map((project) => {
          const image = getPlaceholderImage(project.image);
          return (
            <Link href={`/projects/${project.slug}`} key={project.id} className="group">
              <Card className="h-full overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1">
                <div className="relative h-60 w-full">
                   <Image
                    src={image.imageUrl}
                    alt={image.description}
                    data-ai-hint={image.imageHint}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 right-4">
                    <div className="flex items-center justify-center rounded-full bg-primary/80 p-2 text-primary-foreground backdrop-blur-sm transition-transform group-hover:scale-110">
                        <ArrowRight className="h-5 w-5" />
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl font-headline group-hover:text-accent transition-colors">{project.title}</CardTitle>
                  <CardDescription className="pt-2">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
