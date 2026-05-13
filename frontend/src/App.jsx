import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Mail, Phone, MapPin, ExternalLink, Award, BookOpen, Code, Briefcase } from 'lucide-react';
import './App.css';

const LinkedInIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

function App() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/projects');
        setProjects(response.data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-700 tracking-tight">Kailashsinh Rajput</h1>
          <nav className="space-x-6 hidden md:block">
            <a href="#about" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">About</a>
            <a href="#skills" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Skills</a>
            <a href="#projects" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Projects</a>
            <a href="#education" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Education</a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-12 space-y-24">
        

        <section id="about" className="flex flex-col-reverse md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight text-slate-900">
              Full Stack Developer <br/>
              <span className="text-indigo-600 text-3xl md:text-4xl">(MERN) | Python Developer</span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
              Recent BCA student with a strong academic record (CGPA 8.9) and hands-on experience in MERN stack and Python development. Skilled in React, Node.js, MongoDB, and Java, with practical exposure through projects like ElectroCare. Strong foundation in data structures, OOP, and DBMS. Seeking an entry-level software developer role to develop scalable and efficient applications.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="mailto:kailashsinhrajput25@gmail.com" className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-md font-medium">
                <Mail size={18} /> Email Me
              </a>
              <a href="https://linkedin.com/in/kailashsinh-rajput-235" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors shadow-sm font-medium">
                <LinkedInIcon size={18} className="text-blue-600" /> LinkedIn
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-4 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 w-full md:w-80">
            <div className="flex items-center gap-3 text-slate-700">
              <Phone size={18} className="text-indigo-500" />
              <span>9712360092</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <Mail size={18} className="text-indigo-500" />
              <span className="break-all text-sm">kailashsinhrajput25@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <Code size={18} className="text-indigo-500" />
              <a href="https://kailashsinh-developer.vercel.app" className="text-indigo-600 hover:underline break-all text-sm">Portfolio Link</a>
            </div>
            <div className="flex items-center gap-3 text-slate-700">
              <MapPin size={18} className="text-indigo-500" />
              <span>Ahmedabad, Gujarat, 380007</span>
            </div>
          </div>
        </section>


        <section id="skills" className="space-y-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
              <Award size={24} />
            </div>
            <h3 className="text-3xl font-bold text-slate-800">Skills</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {['Python', 'React', 'Node.js', 'Express.js', 'MongoDB', 'SQL', 'numpy', 'pandas', 'Google AngularJS', 'C++', 'Git', 'postmanAPI'].map(skill => (
              <span key={skill} className="px-4 py-2 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-full font-medium shadow-sm hover:shadow-md hover:bg-indigo-100 transition-all cursor-default">
                {skill}
              </span>
            ))}
          </div>
        </section>


        <section id="projects" className="space-y-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
              <Briefcase size={24} />
            </div>
            <h3 className="text-3xl font-bold text-slate-800">Projects</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.length > 0 ? projects.map((project, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-md border border-slate-100 hover:shadow-xl transition-shadow flex flex-col h-full group">
                <h4 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">{project.title}</h4>
                <p className="text-slate-600 mb-4 flex-grow">{project.description}</p>
                
                {project.highlights && project.highlights.length > 0 && (
                  <ul className="mb-4 space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                        <span className="text-indigo-400 mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
                
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.techStack.map(tech => (
                    <span key={tech} className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-800 transition-colors">
                  <ExternalLink size={16} /> View Project
                </a>
              </div>
            )) : (
              <div className="col-span-full py-12 text-center text-slate-500">
                <div className="animate-pulse flex flex-col items-center gap-4">
                  <div className="h-12 w-12 bg-slate-200 rounded-full"></div>
                  <div className="h-4 w-48 bg-slate-200 rounded"></div>
                  <p>Loading projects from backend...</p>
                </div>
              </div>
            )}
          </div>
        </section>


        <section id="education" className="space-y-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
              <BookOpen size={24} />
            </div>
            <h3 className="text-3xl font-bold text-slate-800">Education</h3>
          </div>
          
          <div className="relative border-l-2 border-indigo-100 pl-8 ml-4 space-y-12">
            <div className="relative">
              <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-indigo-500 shadow-sm"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                <h4 className="text-xl font-bold text-slate-800">GLS Induben And Ratilal K. Desai Institute Of Computer Applications, GLS UNIVERSITY</h4>
                <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold whitespace-nowrap self-start">May 2026</span>
              </div>
              <p className="text-lg font-medium text-slate-700 mb-1">Bachelor of Computer Applications - Computer Applications</p>
              <p className="text-indigo-600 font-medium mb-3">CGPA: 8.9 | Ahmedabad, Gujarat</p>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start gap-2"><span className="text-indigo-400">•</span> Consistently ranked in the top 5-10% of the batch across all semesters</li>
                <li className="flex items-start gap-2"><span className="text-indigo-400">•</span> Maintained a CGPA of 8.9, with strong foundation in programming and software development</li>
              </ul>
            </div>

            <div className="relative">
              <div className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-white bg-indigo-500 shadow-sm"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                <h4 className="text-xl font-bold text-slate-800">Centre For Development Of Advanced Computing, C-DAC</h4>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm font-semibold whitespace-nowrap self-start">Dec 2021</span>
              </div>
              <p className="text-lg font-medium text-slate-700 mb-1">Diploma in multilingual in Computer Operations - Web Fundamentals</p>
              <p className="text-slate-500 mb-3">Score: 80% | Ahmedabad, Gujarat</p>
              <ul className="space-y-2 text-slate-600">
                <li className="flex items-start gap-2"><span className="text-indigo-400">•</span> Developed proficiency in MS Office (Word, Excel, PowerPoint)</li>
                <li className="flex items-start gap-2"><span className="text-indigo-400">•</span> Gained foundational knowledge of HTML, CSS, and JavaScript</li>
                <li className="flex items-start gap-2"><span className="text-indigo-400">•</span> Learned essential computer operations and digital tools</li>
              </ul>
            </div>
          </div>
        </section>


        <section className="space-y-8 pb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
              <Award size={24} />
            </div>
            <h3 className="text-3xl font-bold text-slate-800">Certifications</h3>
          </div>
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-md border border-slate-100">
            <h4 className="text-xl font-bold text-slate-800 mb-4">HackerRank Certification</h4>
            <ul className="space-y-3 text-slate-600 mb-6">
              <li className="flex items-start gap-2"><span className="text-indigo-400">•</span> Demonstrated proficiency in Python programming and problem-solving</li>
              <li className="flex items-start gap-2"><span className="text-indigo-400">•</span> Applied concepts like data structures, control flow, and functions to solve coding challenges</li>
            </ul>
            <div className="space-y-2 text-sm">
              <p><span className="font-semibold text-slate-700">Credential ID:</span> a0a595c59427</p>
              <p><span className="font-semibold text-slate-700">Certificate:</span> <a href="https://www.hackerrank.com/certificates/a0a595c59427" className="text-indigo-600 hover:underline break-all" target="_blank" rel="noreferrer">https://www.hackerrank.com/certificates/a0a595c59427</a></p>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-slate-900 text-slate-400 py-8 text-center">
        <p>© 2026 Kailashsinh Rajput. Built with React, Tailwind CSS, and Node.js.</p>
      </footer>
    </div>
  );
}

export default App;
