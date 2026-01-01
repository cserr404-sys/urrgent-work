import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Briefcase, Award, FileText, Sparkles } from "lucide-react"
import { projects, skills, experience, certificates } from "@/lib/data"

const stats = [
    { title: "Projects", value: projects.length, icon: FileText },
    { title: "Skills", value: skills.length, icon: Sparkles },
    { title: "Experience Entries", value: experience.length, icon: Briefcase },
    { title: "Certificates", value: certificates.length, icon: Award },
]

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
            <Card key={stat.title}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                    {stat.title}
                    </CardTitle>
                    <stat.icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-muted-foreground">
                    Total {stat.title.toLowerCase()} managed
                    </p>
                </CardContent>
            </Card>
        ))}
      </div>
       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Welcome, Admin!</CardTitle>
        </CardHeader>
        <CardContent>
          <p>You can manage all portfolio content from the navigation on the left. Use the corresponding sections to add, edit, or remove projects, skills, work experience, and certifications.</p>
        </CardContent>
      </Card>
    </div>
  )
}
