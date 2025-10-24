import './App.css'
import { Briefcase, Code, Palette, BarChart, Users, Globe, Database, Smartphone, Megaphone, Shield } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

function App() {
  const internships = [
    {
      id: 1,
      title: "Software Development",
      icon: Code,
      description: "Learn full-stack development with modern frameworks and technologies. Work on real-world projects and build scalable applications.",
      duration: "3-6 months",
      skills: ["React", "Node.js", "TypeScript", "Git"],
      color: "bg-blue-500"
    },
    {
      id: 2,
      title: "UI/UX Design",
      icon: Palette,
      description: "Create beautiful and intuitive user interfaces. Master design tools and principles while working with experienced designers.",
      duration: "3-6 months",
      skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
      color: "bg-purple-500"
    },
    {
      id: 3,
      title: "Data Analytics",
      icon: BarChart,
      description: "Dive into data analysis and visualization. Learn to extract insights from complex datasets and present findings effectively.",
      duration: "3-6 months",
      skills: ["Python", "SQL", "Tableau", "Statistics"],
      color: "bg-green-500"
    },
    {
      id: 4,
      title: "Digital Marketing",
      icon: Megaphone,
      description: "Master digital marketing strategies including SEO, content marketing, and social media campaigns to drive business growth.",
      duration: "3-6 months",
      skills: ["SEO", "Content Strategy", "Analytics", "Social Media"],
      color: "bg-orange-500"
    },
    {
      id: 5,
      title: "Human Resources",
      icon: Users,
      description: "Gain experience in talent acquisition, employee engagement, and HR operations. Learn modern HR practices and tools.",
      duration: "3-6 months",
      skills: ["Recruitment", "Employee Relations", "HR Software", "Communication"],
      color: "bg-pink-500"
    },
    {
      id: 6,
      title: "Web Development",
      icon: Globe,
      description: "Build responsive and dynamic websites. Master frontend and backend technologies to create complete web solutions.",
      duration: "3-6 months",
      skills: ["HTML/CSS", "JavaScript", "APIs", "Responsive Design"],
      color: "bg-cyan-500"
    },
    {
      id: 7,
      title: "Database Management",
      icon: Database,
      description: "Learn database design, optimization, and management. Work with both SQL and NoSQL databases in production environments.",
      duration: "3-6 months",
      skills: ["MySQL", "MongoDB", "Database Design", "Query Optimization"],
      color: "bg-indigo-500"
    },
    {
      id: 8,
      title: "Mobile App Development",
      icon: Smartphone,
      description: "Create native and cross-platform mobile applications. Learn iOS and Android development with modern frameworks.",
      duration: "3-6 months",
      skills: ["React Native", "Flutter", "iOS", "Android"],
      color: "bg-teal-500"
    },
    {
      id: 9,
      title: "Cybersecurity",
      icon: Shield,
      description: "Protect systems and networks from cyber threats. Learn security best practices, penetration testing, and incident response.",
      duration: "3-6 months",
      skills: ["Network Security", "Ethical Hacking", "Risk Assessment", "Security Tools"],
      color: "bg-red-500"
    },
    {
      id: 10,
      title: "Business Development",
      icon: Briefcase,
      description: "Drive business growth through strategic partnerships and market expansion. Learn sales, negotiation, and relationship management.",
      duration: "3-6 months",
      skills: ["Sales", "Market Research", "Negotiation", "CRM"],
      color: "bg-yellow-500"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-blue-600" />
            <h1 className="text-3xl font-bold text-gray-900">Internship Opportunities</h1>
          </div>
          <p className="mt-2 text-gray-600">Discover your perfect internship and kickstart your career</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore Our 10 Internship Programs</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer diverse internship opportunities designed to help you gain practical experience and develop valuable skills in your chosen field.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {internships.map((internship) => {
            const IconComponent = internship.icon
            return (
              <Card key={internship.id} className="hover:shadow-lg transition-shadow duration-300 border-2 hover:border-blue-200">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`${internship.color} p-3 rounded-lg`}>
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <Badge variant="secondary">{internship.duration}</Badge>
                  </div>
                  <CardTitle className="mt-4 text-xl">{internship.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {internship.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-700">Key Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {internship.skills.map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="mt-16 bg-white rounded-lg shadow-md p-8 border">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Our Internships?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Expert Mentorship</h4>
              <p className="text-sm text-gray-600">Learn from industry professionals with years of experience</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <Briefcase className="w-8 h-8 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Real Projects</h4>
              <p className="text-sm text-gray-600">Work on actual projects that make a real impact</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <BarChart className="w-8 h-8 text-purple-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Career Growth</h4>
              <p className="text-sm text-gray-600">Build your portfolio and expand your professional network</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600">Ready to start your journey? Contact us to learn more about our internship programs.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
