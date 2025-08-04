import { Download, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const downloadResume = () => {
    // Create a placeholder resume download
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('Vignatha Royal - Resume\n\nElectronics & Communication Engineering Student\nSitams Engineering College, Chittoor\n\nThis is a placeholder resume file.');
    link.download = 'Vignatha_Royal_Resume.txt';
    link.click();
  };

  return (
    <section id="hero" className="pt-20 pb-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-6">
              Hi, I'm <span className="text-professional-blue">Vignatha Royal</span>
            </h1>
            <p className="text-xl text-slate-600 mb-4">
              Electronics & Communication Engineering Student
            </p>
            <p className="text-lg text-slate-gray mb-8 leading-relaxed">
              Passionate about electronics, innovation, and creating solutions that make a difference. Currently pursuing my degree at Sitams Engineering College, Chittoor, with a focus on cutting-edge technology and practical applications.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                onClick={scrollToProjects}
                className="bg-professional-blue text-white px-8 py-3 hover:bg-blue-700"
              >
                View My Projects
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={downloadResume}
                className="border-2 border-professional-blue text-professional-blue px-8 py-3 hover:bg-professional-blue hover:text-white"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800"
              alt="Vignatha Royal - Professional headshot"
              className="w-80 h-80 rounded-full object-cover shadow-2xl border-8 border-white"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
