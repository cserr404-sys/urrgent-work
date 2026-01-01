import Image from 'next/image';
import { certificates, skills } from '@/lib/data';
import { getPlaceholderImage } from '@/lib/helpers';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, CheckCircle, ExternalLink } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  const avatarImage = getPlaceholderImage('kd-avatar');

  return (
    <div className="container py-12 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="md:col-span-1 flex justify-center md:justify-start">
            <Image
              src={avatarImage.imageUrl}
              alt={avatarImage.description}
              data-ai-hint={avatarImage.imageHint}
              width={250}
              height={250}
              className="rounded-full shadow-lg object-cover"
            />
          </div>
          <div className="md:col-span-2 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
              About Me
            </h1>
            <p className="text-lg text-muted-foreground">
              I'm a passionate software engineer with a knack for building elegant, efficient, and scalable digital solutions. With a background in computer science and years of hands-on experience, I thrive on solving complex problems and turning innovative ideas into reality.
            </p>
            <p className="text-muted-foreground">
              My approach to development is grounded in clean code principles, agile methodologies, and a user-centric mindset. I believe that the best products are not only technically robust but also intuitive and enjoyable to use. This portfolio is a curated showcase of my journey, skills, and the projects I've brought to life.
            </p>
          </div>
        </div>

        <div className="mt-16">
          <h2 className="text-3xl font-headline font-bold text-center mb-8">My Skillset & Certifications</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl font-headline">
                  <CheckCircle className="mr-3 h-6 w-6 text-accent" />
                  Core Skills
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4">
                  {skills.map((skill) => (
                    <div key={skill.name} className="flex items-center gap-2 rounded-full border bg-secondary/50 px-3 py-1 text-sm">
                      <skill.icon className="h-4 w-4 text-primary" />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-2xl font-headline">
                  <Award className="mr-3 h-6 w-6 text-accent" />
                  Certifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {certificates.map((cert) => (
                    <li key={cert.id} className="flex items-center justify-between">
                        <div>
                            <p className="font-semibold">{cert.name}</p>
                            <p className="text-sm text-muted-foreground">{cert.issuer} - {cert.date}</p>
                        </div>
                        <Link href={cert.url} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-accent transition-colors">
                            <ExternalLink className="h-4 w-4" />
                        </Link>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
