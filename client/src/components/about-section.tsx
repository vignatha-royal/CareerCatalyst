export default function AboutSection() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-professional-blue mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-slate-900 mb-6">My Journey in Electronics & Communication</h3>
            <p className="text-slate-gray mb-6 leading-relaxed">
              As a first-year ECE student at Sitams Engineering College, I'm building a strong foundation in electronics and communication systems. My passion lies in understanding how technology connects our world and creating innovative solutions for real-world challenges.
            </p>
            <p className="text-slate-gray mb-6 leading-relaxed">
              I believe in continuous learning and hands-on experience. Beyond classroom studies, I actively engage in practical projects, workshops, and technical competitions to enhance my skills and knowledge in the field.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-2xl font-bold text-professional-blue">1st</div>
                <div className="text-sm text-slate-gray">Year ECE Student</div>
              </div>
              <div className="text-center p-4 bg-slate-50 rounded-lg">
                <div className="text-2xl font-bold text-professional-blue">5+</div>
                <div className="text-sm text-slate-gray">Projects Completed</div>
              </div>
            </div>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Student working on electronics project with breadboard and components"
              className="rounded-xl shadow-lg w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
