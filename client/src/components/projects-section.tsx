import { ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  color: string;
}

export default function ProjectsSection() {
  const projects: Project[] = [
    {
      title: "LED Matrix Display System",
      description: "Designed and implemented an Arduino-based LED matrix display system capable of showing text messages and basic animations. Features include scrolling text, pattern displays, and remote control functionality.",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Arduino", "C++", "Electronics"],
      color: "blue"
    },
    {
      title: "Digital Logic Calculator",
      description: "Built a basic calculator using digital logic gates and integrated circuits. Performs arithmetic operations (addition, subtraction) using binary logic and displays results on 7-segment displays.",
      image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Digital Logic", "IC Design", "Circuit Analysis"],
      color: "green"
    },
    {
      title: "Smart Home Automation",
      description: "Developed a prototype smart home system using sensors and microcontrollers. Features automatic lighting control, temperature monitoring, and basic security alerts using IoT principles.",
      image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["IoT", "Sensors", "Automation"],
      color: "purple"
    },
    {
      title: "RF Communication System",
      description: "Designed a basic radio frequency communication system for short-range data transmission. Implemented using RF modules and studied signal propagation characteristics.",
      image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["RF Engineering", "Antennas", "Signal Processing"],
      color: "orange"
    },
    {
      title: "Signal Processing Lab",
      description: "Conducted various signal processing experiments including filter design, amplifier circuits, and waveform analysis using laboratory equipment and simulation software.",
      image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Signal Processing", "MATLAB", "Circuit Design"],
      color: "red"
    },
    {
      title: "Programming Portfolio",
      description: "Collection of programming projects including data structures implementation, algorithm visualization, and embedded programming for microcontrollers and engineering applications.",
      image: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["C Programming", "Python", "Algorithms"],
      color: "indigo"
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap: Record<string, string> = {
      blue: "bg-blue-100 text-blue-800",
      green: "bg-green-100 text-green-800",
      purple: "bg-purple-100 text-purple-800",
      orange: "bg-orange-100 text-orange-800",
      red: "bg-red-100 text-red-800",
      indigo: "bg-indigo-100 text-indigo-800"
    };
    return colorMap[color] || "bg-gray-100 text-gray-800";
  };

  return (
    <section id="projects" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Projects</h2>
          <div className="w-20 h-1 bg-professional-blue mx-auto mb-4"></div>
          <p className="text-slate-gray max-w-2xl mx-auto">
            Explore my hands-on projects in electronics and communication engineering, showcasing practical applications of theoretical knowledge.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
                <p className="text-slate-gray mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      className={`text-xs font-medium ${getColorClasses(project.color)}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <Button variant="link" className="text-professional-blue hover:text-blue-700 font-semibold text-sm p-0">
                  View Details <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
