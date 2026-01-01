import { experience } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Briefcase, GraduationCap } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function ExperiencePage() {
  const workExperience = experience.filter(e => e.type === 'work');
  const educationExperience = experience.filter(e => e.type === 'education');

  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">My Journey</h1>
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
  );
}
