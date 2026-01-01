import Link from "next/link";
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Code, Database, Layers, ShieldCheck, Briefcase, GraduationCap, Award, CheckCircle, ExternalLink, Download, Zap } from "lucide-react";
import { skills, projects, experience, certificates } from "@/lib/data";
import { getPlaceholderImage } from '@/lib/helpers';
import { JumbleText } from "@/components/ui/jumble-text";

export default function Home() {
  const avatarImage = getPlaceholderImage('kd-avatar');
  const featuredProjects = projects.filter(p => p.tags.includes('featured'));
  const whatIDoImage = getPlaceholderImage('what-i-do');
  
  return (
    <div className="flex flex-col items-center justify-center">
      <section className="w-full py-20 md:py-32 lg:py-40 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-primary">
                  KD Labs: Engineering Digital <JumbleText text="Solutions" />
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  A personal portfolio showcasing dynamic, database-driven projects with a focus on robust architecture, clean code, and seamless user experiences.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row flex-wrap">
                <Button asChild size="lg" className="group">
                  <Link href="/projects">
                    View Projects
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <Link href="/experience">
                    My Experience
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="/resume.pdf" download="resume.pdf">
                    <Download className="mr-2 h-5 w-5" />
                    Download Resume
                  </a>
                </Button>
              </div>
            </div>
            <div className="hidden lg:flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4">
                    <Card className="p-6 flex flex-col items-center justify-center text-center bg-primary/5 hover:bg-primary/10 transition-colors">
                        <Database className="w-12 h-12 mb-2 text-accent"/>
                        <p className="font-semibold">Dynamic Content</p>
                    </Card>
                    <Card className="p-6 flex flex-col items-center justify-center text-center bg-primary/5 hover:bg-primary/10 transition-colors">
                        <Code className="w-12 h-12 mb-2 text-accent"/>
                        <p className="font-semibold">Markdown Docs</p>
                    </Card>
                    <Card className="p-6 flex flex-col items-center justify-center text-center bg-primary/5 hover:bg-primary/10 transition-colors">
                        <Layers className="w-12 h-12 mb-2 text-accent"/>
                        <p className="font-semibold">ER Diagrams</p>
                    </Card>
                    <Card className="p-6 flex flex-col items-center justify-center text-center bg-primary/5 hover:bg-primary/10 transition-colors">
                        <ShieldCheck className="w-12 h-12 mb-2 text-accent"/>
                        <p className="font-semibold">Admin Dashboard</p>
                    </Card>
                </div>
            </div>
          </div>
        </div>
      </section>
      
      <section id="skills" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
                <Image
                    src={whatIDoImage.imageUrl}
                    alt={whatIDoImage.description}
                    data-ai-hint={whatIDoImage.imageHint}
                    width={500}
                    height={500}
                    className="object-contain"
                />
            </div>
            <div className="space-y-8">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What I do</h2>
                    <p className="text-muted-foreground text-lg">A full-stack developer passionate about building modern web applications and exploring new technologies.</p>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-4">
                    {skills.map((skill) => (
                    <div key={skill.name} className="flex flex-col items-center justify-center space-y-2 text-center group">
                        <div className="p-3 bg-background rounded-full shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110">
                            <skill.icon className="h-8 w-8 text-primary" />
                        </div>
                        <p className="text-sm font-medium">{skill.name}</p>
                    </div>
                    ))}
                </div>
                 <ul className="space-y-4 text-lg">
                    <li className="flex items-start">
                        <Zap className="h-6 w-6 mr-3 text-accent flex-shrink-0 mt-1" />
                        <span>Develop highly interactive Front-end / User Interfaces for web and mobile applications.</span>
                    </li>
                    <li className="flex items-start">
                        <Zap className="h-6 w-6 mr-3 text-accent flex-shrink-0 mt-1" />
                        <span>Build robust and scalable back-end services and APIs.</span>
                    </li>
                    <li className="flex items-start">
                        <Zap className="h-6 w-6 mr-3 text-accent flex-shrink-0 mt-1" />
                        <span>Integrate third-party services such as Firebase and AWS.</span>
                    </li>
                </ul>
            </div>
        </div>
    </section>

      <section id="projects" className="w-full py-12 md:py-24 lg:py-32 border-t">
        <div className="container py-12 md:py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary">My Work</h2>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
              A collection of projects showcasing my skills in building robust and scalable applications.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2">
            {featuredProjects.map((project) => {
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
      </section>

      <section id="experience" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
        <div className="container py-12 md:py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary">My Journey</h2>
            <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
              A timeline of my professional experience and academic achievements.
            </p>
          </div>

          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
            
            {experience.map((item, index) => {
              const isLeft = index % 2 === 0;
              const Icon = item.type === 'work' ? Briefcase : GraduationCap;
              return (
                <div key={item.id} className={`mb-8 flex justify-between items-center w-full ${isLeft ? 'flex-row-reverse' : ''}`}>
                  <div className="w-5/12"></div>
                  <div className="z-10 flex items-center justify-center w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="w-5/12">
                    <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                      <CardHeader>
                        <CardTitle className="font-headline text-xl">{item.role}</CardTitle>
                        <CardDescription>{item.entity} &bull; {item.duration}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2 list-disc pl-5 text-sm text-muted-foreground">
                          {item.description.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="about" className="w-full py-12 md:py-24 lg:py-32 border-t">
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
                <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
                  About Me
                </h2>
                <p className="text-lg text-muted-foreground">
                  I'm a passionate software engineer with a knack for building elegant, efficient, and scalable digital solutions. With a background in computer science and years of hands-on experience, I thrive on solving complex problems and turning innovative ideas into reality.
                </p>
                <p className="text-muted-foreground">
                  My approach to development is grounded in clean code principles, agile methodologies, and a user-centric mindset. I believe that the best products are not only technically robust but also intuitive and enjoyable to use. This portfolio is a curated showcase of my journey, skills, and the projects I've brought to life.
                </p>
              </div>
            </div>

            <div className="mt-16">
              <h3 className="text-2xl font-headline font-bold text-center mb-8">My Skillset & Certifications</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center text-xl font-headline">
                      <CheckCircle className="mr-3 h-5 w-5 text-accent" />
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
                    <CardTitle className="flex items-center text-xl font-headline">
                      <Award className="mr-3 h-5 w-5 text-accent" />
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
      </section>
    </div>
  );
}
