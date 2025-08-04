import { Trophy, Medal, GraduationCap, Code } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Achievement {
  title: string;
  description: string;
  date: string;
  icon: React.ReactNode;
}

export default function AchievementsSection() {
  const achievements: Achievement[] = [
    {
      title: "College Admission Excellence",
      description: "Successfully secured admission to ECE program at Sitams Engineering College through competitive entrance examination with outstanding performance.",
      date: "2024",
      icon: <Trophy className="h-4 w-4 text-white" />
    },
    {
      title: "Technical Workshop Participation",
      description: "Actively participated in multiple technical workshops on Arduino programming, digital electronics, and circuit design during first semester.",
      date: "2024",
      icon: <Medal className="h-4 w-4 text-white" />
    },
    {
      title: "High School Graduation",
      description: "Completed higher secondary education with strong performance in Science and Mathematics, establishing foundation for engineering studies.",
      date: "2024",
      icon: <GraduationCap className="h-4 w-4 text-white" />
    },
    {
      title: "First Programming Project",
      description: "Successfully completed first programming project using C language, demonstrating strong analytical and problem-solving skills.",
      date: "2024",
      icon: <Code className="h-4 w-4 text-white" />
    }
  ];

  return (
    <section id="achievements" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Achievements</h2>
          <div className="w-20 h-1 bg-professional-blue mx-auto mb-4"></div>
          <p className="text-slate-gray max-w-2xl mx-auto">
            Key milestones and recognitions in my academic and technical journey.
          </p>
        </div>
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px h-full w-0.5 bg-professional-blue"></div>
            
            {/* Achievement items */}
            {achievements.map((achievement, index) => (
              <div key={index} className="relative flex items-center mb-8">
                <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-professional-blue rounded-full border-4 border-white shadow-lg flex items-center justify-center">
                  {achievement.icon}
                </div>
                <div className={`ml-12 md:ml-0 ${index % 2 === 0 ? 'md:w-5/12 md:pr-8 md:text-right' : 'md:w-5/12 md:pl-8 md:ml-auto'}`}>
                  <Card className="shadow-lg">
                    <CardContent className="p-6">
                      <h3 className="text-lg font-bold text-slate-900 mb-2">{achievement.title}</h3>
                      <p className="text-slate-gray text-sm mb-3">{achievement.description}</p>
                      <span className="text-professional-blue font-semibold text-sm">{achievement.date}</span>
                    </CardContent>
                  </Card>
                </div>
                {index % 2 !== 0 && <div className="hidden md:block md:w-5/12"></div>}
                {index % 2 === 0 && <div className="hidden md:block md:w-5/12"></div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
