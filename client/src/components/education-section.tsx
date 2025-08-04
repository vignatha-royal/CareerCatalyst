import { University, Calendar, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function EducationSection() {
  return (
    <section id="education" className="py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Education</h2>
          <div className="w-20 h-1 bg-professional-blue mx-auto"></div>
        </div>
        <div className="max-w-4xl mx-auto space-y-8">
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3">
                  <img
                    src="https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400"
                    alt="Modern engineering college campus with academic buildings"
                    className="rounded-lg w-full h-48 object-cover"
                  />
                </div>
                <div className="md:w-2/3">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Bachelor of Technology</h3>
                      <p className="text-lg text-professional-blue font-semibold">Electronics & Communication Engineering</p>
                    </div>
                    <Badge className="bg-professional-blue text-white">Current</Badge>
                  </div>
                  <p className="text-slate-gray mb-4 flex items-center">
                    <University className="h-4 w-4 mr-2 text-professional-blue" />
                    Sitams Engineering College, Chittoor
                  </p>
                  <p className="text-slate-gray mb-4 flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-professional-blue" />
                    2024 - 2028 (Expected)
                  </p>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-slate-900 mb-2">Key Coursework:</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm text-slate-gray">
                      <span>• Circuit Analysis</span>
                      <span>• Digital Electronics</span>
                      <span>• Programming Fundamentals</span>
                      <span>• Mathematics & Physics</span>
                      <span>• Engineering Drawing</span>
                      <span>• Communication Systems</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/3">
                  <img
                    src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400"
                    alt="High school campus with academic buildings and students"
                    className="rounded-lg w-full h-48 object-cover"
                  />
                </div>
                <div className="md:w-2/3">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">Higher Secondary Education</h3>
                      <p className="text-lg text-professional-blue font-semibold">Mathematics, Physics, Chemistry</p>
                    </div>
                    <Badge variant="secondary" className="bg-green-100 text-green-800">Completed</Badge>
                  </div>
                  <p className="text-slate-gray mb-4 flex items-center">
                    <University className="h-4 w-4 mr-2 text-professional-blue" />
                    Senior Secondary School, Chittoor
                  </p>
                  <p className="text-slate-gray mb-4 flex items-center">
                    <Calendar className="h-4 w-4 mr-2 text-professional-blue" />
                    2022 - 2024
                  </p>
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-slate-900 mb-2">Achievement:</h4>
                    <p className="text-slate-gray text-sm">Strong foundation in Science and Mathematics, preparing for engineering entrance examinations</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
