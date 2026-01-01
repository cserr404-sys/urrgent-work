import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Code, Database, Layers, ShieldCheck } from "lucide-react";
import { skills } from "@/lib/data";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center">
      <section className="w-full py-20 md:py-32 lg:py-40 bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline text-primary">
                  KD Labs: Engineering Digital Solutions
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  A personal portfolio showcasing dynamic, database-driven projects with a focus on robust architecture, clean code, and seamless user experiences.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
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
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Core Competencies</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Leveraging a modern tech stack to build scalable and efficient applications.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 py-12">
            {skills.map((skill) => (
              <div key={skill.name} className="flex flex-col items-center justify-center space-y-2">
                <div className="p-4 bg-background rounded-full shadow-md hover:shadow-lg transition-shadow">
                  <skill.icon className="h-10 w-10 text-primary" />
                </div>
                <p className="text-lg font-medium">{skill.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="w-full py-12 md:py-24 lg:py-32 border-t">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl">
              Ready to see more?
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Dive deeper into my work, learn about my journey, or get in touch.
            </p>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button asChild size="lg">
                <Link href="/projects">Projects</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/experience">Experience</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/about">About</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
