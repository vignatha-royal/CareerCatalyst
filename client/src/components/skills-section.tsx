import { Cpu, Code, Radio, Users, Award, Languages } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, Clock } from "lucide-react";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: string;
  skills: Skill[];
}

export default function SkillsSection() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Electronics & Hardware",
      icon: <Cpu className="h-8 w-8 text-white" />,
      color: "bg-professional-blue",
      skills: [
        { name: "Circuit Analysis", level: 85 },
        { name: "Digital Electronics", level: 80 },
        { name: "Arduino Programming", level: 75 },
        { name: "PCB Design", level: 60 }
      ]
    },
    {
      title: "Programming",
      icon: <Code className="h-8 w-8 text-white" />,
      color: "bg-green-600",
      skills: [
        { name: "C Programming", level: 90 },
        { name: "Python", level: 70 },
        { name: "MATLAB", level: 65 },
        { name: "Embedded C", level: 70 }
      ]
    },
    {
      title: "Communication & Tools",
      icon: <Radio className="h-8 w-8 text-white" />,
      color: "bg-purple-600",
      skills: [
        { name: "Signal Processing", level: 70 },
        { name: "RF Engineering", level: 60 },
        { name: "CAD Tools", level: 75 },
        { name: "Laboratory Equipment", level: 80 }
      ]
    },
    {
      title: "Soft Skills",
      icon: <Users className="h-8 w-8 text-white" />,
      color: "bg-orange-600",
      skills: [
        { name: "Problem Solving", level: 85 },
        { name: "Team Collaboration", level: 90 },
        { name: "Communication", level: 85 },
        { name: "Time Management", level: 80 }
      ]
    }
  ];

  const certifications = [
    { name: "Arduino Programming Basics", status: "completed" },
    { name: "Digital Electronics Fundamentals", status: "completed" },
    { name: "C Programming", status: "in-progress" },
    { name: "MATLAB Certification", status: "planned" }
  ];

  const languages = [
    { name: "English", proficiency: "Fluent", level: 90 },
    { name: "Telugu", proficiency: "Native", level: 100 },
    { name: "Hindi", proficiency: "Conversational", level: 75 }
  ];

  return (
    <section id="skills" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Skills & Competencies</h2>
          <div className="w-20 h-1 bg-professional-blue mx-auto mb-4"></div>
          <p className="text-slate-gray max-w-2xl mx-auto">
            Technical skills and competencies acquired through coursework, projects, and self-directed learning.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="bg-slate-50">
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 ${category.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span className="text-slate-gray text-sm">{skill.name}</span>
                        <span className="text-slate-gray text-sm">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}

          {/* Certifications */}
          <Card className="bg-slate-50">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Certifications</h3>
              </div>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center gap-3">
                    {cert.status === "completed" && <CheckCircle className="h-5 w-5 text-green-600" />}
                    {cert.status !== "completed" && <Clock className="h-5 w-5 text-yellow-600" />}
                    <span className="text-slate-gray text-sm">{cert.name}</span>
                    {cert.status === "in-progress" && <span className="text-xs text-yellow-600">(In Progress)</span>}
                    {cert.status === "planned" && <span className="text-xs text-blue-600">(Planned)</span>}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Languages */}
          <Card className="bg-slate-50">
            <CardContent className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Languages className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Languages</h3>
              </div>
              <div className="space-y-4">
                {languages.map((lang, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="text-slate-gray text-sm">{lang.name}</span>
                      <span className="text-slate-gray text-sm">{lang.proficiency}</span>
                    </div>
                    <Progress value={lang.level} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
