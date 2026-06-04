"use client";
import { useState } from "react";
import { motion } from "framer-motion";

// --- Vibe Coder Intro Component ---
function VibeCoderStart() {
  return (
    <div className="relative w-full h-screen shrink-0 bg-gray-950 flex flex-col items-center justify-center font-sans overflow-hidden">
      
      {/* Background Neon "Flow" Effects */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 -left-40 w-80 h-80 bg-cyan-600 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 -right-40 w-80 h-80 bg-purple-600 rounded-full blur-[100px]" />
      </div>

      {/* 1. Neon Figure Animation */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="z-10 mb-10 flex flex-col items-center"
      >
        <div className="p-8 border-2 rounded-full border-cyan-500/50 shadow-[0_0_60px_-5px_rgba(6,182,212,0.6)] relative">
          <span className="text-[120px] filter drop-shadow-[0_0_15px_rgba(6,182,212,1)] opacity-90">
            👾
          </span>
          <div className="absolute top-2 -right-12 px-3 py-1 bg-green-500/20 text-green-300 font-mono text-xs rounded border border-green-500/30 shadow-[0_0_15px_rgba(74,222,128,0.5)]">SQL/GCP</div>
          <div className="absolute top-1/2 left-[-110px] transform -translate-y-1/2 px-3 py-1 bg-blue-500/20 text-blue-300 font-mono text-xs rounded border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.5)]">C#/.NET</div>
          <div className="absolute bottom-2 -right-8 px-3 py-1 bg-purple-500/20 text-purple-300 font-mono text-xs rounded border border-purple-500/30 shadow-[0_0_15px_rgba(168,85,247,0.5)]">React/Next.js</div>
          <div className="absolute bottom-[-60px] left-[-30px] px-3 py-1 bg-cyan-500/20 text-cyan-300 font-mono text-xs rounded border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.5)]">Python/Javascript</div>
        </div>
      </motion.div>

      {/* 2. Neon Title Animation */}
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
        className="z-10 text-center"
      >
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-emerald-300 to-purple-400 filter drop-shadow-[0_0_20px_rgba(6,182,212,1)] opacity-95">
          THE CODER
        </h1>
        <p className="text-sm font-mono text-cyan-200 mt-4 opacity-70">
          *Nihal Sharma // AI/Software Engineer // Full-Stack & Cloud Architecture*
        </p>
      </motion.div>

      {/* 3. Interactive Scroll Indicator */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 z-10 flex flex-col items-center gap-2 cursor-pointer text-cyan-300"
        onClick={() => {
          document.getElementById('portfolio-grid')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <p className="text-xs font-mono tracking-widest uppercase">SCROLL DOWN TO REVEAL</p>
        <div className="w-6 h-10 border-2 border-cyan-500/70 rounded-full flex justify-center p-1 relative shadow-[0_0_10px_rgba(6,182,212,0.5)]">
          <motion.div
            className="w-2 h-2 bg-cyan-400 rounded-full"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </div>
  );
}

// --- Main Portfolio Component ---
export default function InteractivePortfolio() {
  // Initial state populated with professional data
  const defaultData = {
    themeColor: "slate",
    personal: {
      name: "Nihal Sharma",
      title: "Software Engineer",
      location: "Dallas, TX (Hybrid/ Remote) |",
      phone: "(502)550-7244 |",
      email: "sharmanihal171@gmail.com",
      links: "github.com/nihal0l | linkedin.com/in/nihal-sharma-2a493517b"
    },
    summary: "Dynamic software engineer with a strong foundation in designing, building, debugging, and maintaining production applications. Specializing in C#, Python, and SQL. Expertise in managing complex data operations and migrating workflows to scalable cloud environments such as GCP and AWS ensures seamless integration and enhanced performance. Proven ability to collaborate effectively within teams to deliver high-quality software solutions that adapt to evolving project requirements. Recognized for strong problem-solving skills, effective communication, and a results-driven approach that fosters a reliable and adaptable work environment.",
    education: [
      {
        degree: "Master of Science, Business Analytics and AI",
        institution: "The University of Texas at Dallas - Naveen Jindal School of Management",
        date: "May 2026"
      },
      {
        degree: "Bachelor of Science, Computer Science and Engineering",
        institution: "The University of Louisville - J.B. Speed School of Engineering",
        date: "Dec 2021"
      }
    ],
    certifications: [
      {
        name: "Fundamentals of Machine Learning and Artificial Intelligence",
        issuer: "Amazon Web Services",
        date: "Earned May 2026"
      },
      {
        name: "Introduction to Generative AI",
        issuer: "Google Cloud Platform",
        date: "Earned June 2026"
      },
      {
        name: "Infrastructure as Code with Terraform",
        issuer: "Google Cloud Platform",
        date: "Earned June 2026"
      },
      {
        name: "Introduction to Data Engineering",
        issuer: "IBM",
        date: "In-progress"
      }
    ],
    experience: [
      {
        role: "Software Engineer II",
        company: "The Rawlings Group",
        dates: "Feb 2022 - Aug 2024",
        highlights: [
          "Spearheaded end-to-end backend automation using C# and .NET, successfully deploying scalable solutions that reduced manual processing time by up to 100% across the software development lifecycle",
          "Architected and optimized complex SQL Server database schemas, streamlining data pipelines and reducing query execution times by 40% to accelerate business decision-making",
          "Led Git-based code reviews, decreasing post-deployment bugs by 25%",
          "Directed critical production support and software troubleshooting, proactively resolving system incidents and reducing overall system downtime by 15% to ensure robust performance"
        ]
      },
      {
        role: "Software Engineer I",
        company: "The Rawlings Group",
        dates: "Jan 2020 - Feb 2021",
        highlights: [
          "Engineered a custom SQL querying framework and real-time data analysis dashboard, successfully managing large datasets and reducing data retrieval times for C-suite by 50%",
          "Optimized core backend systems by refining C# algorithms and streamlining client-server communications, which enhanced overall processing efficiency by 30%",
          "Developed, tested, and deployed robust client-facing services, proactively analyzing and resolving software incidents to improve overall system stability and user experience"
        ]
      }
    ],
    projects: [
      {
        name: "Stock Options Dashboard",
        tech: "Fast API, CSS/HTML, Node.js",
        description: "Built a real-time, full-stack financial UI tool for modeling options income strategies and visualizing interactive payoff curves using live market data"
      },
      {
        name: "GCP Cloud Project",
        tech: "Python, JavaScript, GCP",
        description: "Designed a full-stack bookstore website allowing mock purchasing of products"
      },
      {
        name: "Real-World Problem Tool",
        tech: "XGBoost, NASA DEM, Multi-Scale Buffering",
        description: "Architected a UHI prediction model for Sierra Leone"
      },
      {
        name: "Data Mining Tool",
        tech: "Nylas API, Relational Database, MySQL",
        description: "Extracted company email data to provide insights"
      }
    ],
    skills: ["C/C#", ".NET", "Python", "R", "SQL", "GCP", "AWS", "LLMs/ RAG/ API", "Git/GitHub", "Azure DevOps", "HTML/Java/CSS", "React", "Microsoft Excel"]
  };

  const [jsonData, setJsonData] = useState(JSON.stringify(defaultData, null, 2));
  const [parsedData, setParsedData] = useState(defaultData);
  const [error, setError] = useState(false);

  const handleEditorChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const input = e.target.value;
    setJsonData(input);
    try {
      const parsed = JSON.parse(input);
      setParsedData(parsed);
      setError(false);
    } catch (err) {
      setError(true);
    }
  };

  const themeColors: Record<string, string> = {
    blue: "bg-blue-900 text-blue-50 border-blue-500",
    green: "bg-emerald-900 text-emerald-50 border-emerald-500",
    slate: "bg-slate-900 text-slate-50 border-slate-500",
  };

  const currentTheme = themeColors[parsedData.themeColor] || themeColors.slate;

  return (
    <div className="flex flex-col min-h-screen bg-gray-950 font-sans text-gray-200 overflow-x-hidden">
      
      {/* THE VIBE CODER START SECTION */}
      <VibeCoderStart />

      {/* PORTFOLIO GRID SECTION */}
      <div id="portfolio-grid" className="flex flex-col lg:flex-row h-screen border-t border-gray-800 shrink-0">
        
        {/* LEFT PANEL: The Code Editor */}
        <div className="w-full lg:w-5/12 p-6 flex flex-col border-r border-gray-800 bg-[#0d1117]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-mono text-emerald-400">~/resume/data.json</h2>
            {error && <span className="text-red-400 text-xs font-mono bg-red-900/30 px-2 py-1 rounded">JSON Syntax Error</span>}
          </div>
          <textarea
            className={`flex-grow w-full p-4 font-mono text-sm bg-[#161b22] text-gray-300 border rounded outline-none resize-none transition-colors ${error ? 'border-red-500/50' : 'border-gray-700 focus:border-emerald-500/50'}`}
            value={jsonData}
            onChange={handleEditorChange}
            spellCheck="false"
          />
        </div>

        {/* RIGHT PANEL: The Rendered UI */}
        <div className="w-full lg:w-7/12 overflow-y-auto bg-gray-50 text-gray-900">
          
          {/* Header Section */}
          <header className={`p-10 transition-colors duration-500 ${currentTheme}`}>
            <h1 className="text-5xl font-bold tracking-tight">{parsedData.personal?.name}</h1>
            <h2 className="text-2xl mt-3 font-medium text-opacity-90">{parsedData.personal?.title}</h2>
            <div className="mt-4 flex flex-col gap-2 text-sm font-mono opacity-80">
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                <span>{parsedData.personal?.location}</span>
                <span>{parsedData.personal?.phone}</span>
                <span>{parsedData.personal?.email}</span>
              </div>
              <div>
                <span>{parsedData.personal?.links}</span>
              </div>
            </div>
          </header>

          <main className="p-10 max-w-4xl mx-auto space-y-12">
            
            {/* Summary */}
            <section>
              <p className="text-lg leading-relaxed text-gray-700">{parsedData.summary}</p>
            </section>

            {/* Skills Grid */}
            <section>
              <h3 className="text-xl font-bold uppercase tracking-wider text-gray-400 border-b border-gray-200 pb-2 mb-6">Technical Skills</h3>
              <div className="flex flex-wrap gap-2">
                {parsedData.skills?.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1.5 bg-gray-200 hover:bg-gray-300 transition-colors text-gray-800 rounded text-sm font-semibold">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section>
              <h3 className="text-xl font-bold uppercase tracking-wider text-gray-400 border-b border-gray-200 pb-2 mb-6">Experience</h3>
              <div className="space-y-8">
                {parsedData.experience?.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="font-bold text-xl text-gray-900">{exp.role}</h4>
                      <span className="text-sm font-mono text-gray-500">{exp.dates}</span>
                    </div>
                    <h5 className="text-md font-medium text-blue-600 mb-3">{exp.company}</h5>
                    <ul className="list-disc list-inside space-y-2 text-gray-700">
                      {exp.highlights?.map((item, i) => (
                        <li key={i} className="leading-relaxed">{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects */}
            <section>
              <h3 className="text-xl font-bold uppercase tracking-wider text-gray-400 border-b border-gray-200 pb-2 mb-6">Projects</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {parsedData.projects?.map((proj, idx) => (
                  <div key={idx} className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                    <h4 className="font-bold text-lg text-gray-900">{proj.name}</h4>
                    <p className="text-xs font-mono text-blue-600 my-2">{proj.tech}</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{proj.description}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Certifications */}
            <section>
              <h3 className="text-xl font-bold uppercase tracking-wider text-gray-400 border-b border-gray-200 pb-2 mb-6">Certifications</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {parsedData.certifications?.map((cert, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <h4 className="font-bold text-gray-900">{cert.name}</h4>
                    <p className="text-sm text-blue-600 font-medium my-1">{cert.issuer}</p>
                    <p className="text-xs font-mono text-gray-500">{cert.date}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Education */}
            <section>
              <h3 className="text-xl font-bold uppercase tracking-wider text-gray-400 border-b border-gray-200 pb-2 mb-6">Education</h3>
              <div className="space-y-4">
                {parsedData.education?.map((edu, idx) => (
                  <div key={idx} className="flex justify-between items-center">
                    <div>
                      <h4 className="font-bold text-gray-900">{edu.degree}</h4>
                      <p className="text-gray-600">{edu.institution}</p>
                    </div>
                    <span className="text-sm font-mono text-gray-500">{edu.date}</span>
                  </div>
                ))}
              </div>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
}