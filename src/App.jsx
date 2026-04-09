import React, { useState } from 'react';
import { Mail, Phone, Linkedin, Github, MapPin, Download, ExternalLink, Menu, X, Code, Map, Database, TrendingUp } from 'lucide-react';

export default function GISPortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Healthcare Accessibility Analysis - Uttar Pradesh",
      category: "Spatial Analysis",
      thumbnail: " https://i.postimg.cc/PqX6tNVg/4-map.png ",
      description: "Conducted comprehensive spatial analysis to identify healthcare service gaps across 25 UP districts using buffer and overlay analysis.",
      problem: "Government needed to identify healthcare gaps across UP districts to plan new hospital locations strategically.",
      approach: [
        "Collected and validated hospital location data for 18 major facilities",
        "Created 5km service area buffers around each hospital using QGIS buffer tool",
        "Applied Difference tool to identify underserved districts through overlay analysis",
        "Generated statistical summary and actionable recommendations"
      ],
      tools: ["QGIS 3.x", "Buffer Analysis", "Overlay Analysis", "Geoprocessing", "Spatial Join"],
      findings: [
        "15 of 25 districts have hospital access within 5km radius",
        "10 districts identified as critically underserved",
        "Eastern and northern regions show largest healthcare gaps",
        "Recommended 6 priority locations for new hospital facilities"
      ],
      impact: "Analysis provides data-driven guidance for government healthcare planning, potentially improving access for millions.",
      skills: ["Spatial Analysis", "Buffer Analysis", "Geoprocessing", "Data Visualization", "Professional Cartography"],
      date: "January 2025"
    },
    {
      id: 2,
      title: "Population Density Mapping - India States",
      category: "Thematic Mapping",
      thumbnail: "https://i.postimg.cc/X7NXkbPH/3-map.png",
      description: "Created professional thematic map visualizing population density patterns across Indian states using Census 2011 data.",
      problem: "Need for clear visualization of population distribution patterns across India to support demographic analysis and planning.",
      approach: [
        "Integrated Census 2011 population data with state boundary shapefiles",
        "Performed table joins to link demographic data with spatial features",
        "Applied graduated symbology using 5-class Natural Breaks (Jenks) classification",
        "Designed professional cartographic output with complete metadata"
      ],
      tools: ["QGIS", "Data Joins", "Graduated Symbology", "Thematic Mapping", "Statistical Classification"],
      findings: [
        "Bihar shows highest population density (1,102 persons/km²)",
        "5 states have density below 100 persons/km²",
        "Clear density gradient from coastal to mountainous regions",
        "Urban-rural divide clearly visible in spatial distribution"
      ],
      impact: "Enables data-driven decision making for urban planning, resource allocation, and policy development.",
      skills: ["Thematic Mapping", "Data Joins", "Attribute Analysis", "Color Theory", "Statistical Methods"],
      date: "January 2025"
    },
    {
      id: 3,
      title: "India Administrative Boundaries Visualization",
      category: "Cartography",
      thumbnail: "https://i.postimg.cc/90mXbdLx/2-map.png",
      description: "Comprehensive geographic visualization of India showing all state and union territory boundaries with professional cartographic design.",
      problem: "Create reference map showcasing India's administrative structure with clear state delineation and professional presentation.",
      approach: [
        "Sourced and validated official state boundary shapefiles",
        "Implemented multi-class symbology with distinct colors per state",
        "Added comprehensive labeling for all states and union territories",
        "Incorporated professional cartographic elements (scale, north arrow, legend)"
      ],
      tools: ["QGIS", "Vector Styling", "Print Composer", "Label Management", "Color Design"],
      findings: [
        "Successfully mapped all 28 states and 8 union territories",
        "Clear visual distinction between all administrative units",
        "Proper representation of disputed territories",
        "Professional-grade output suitable for reports and presentations"
      ],
      impact: "Serves as reference visualization for educational, governmental, and business purposes.",
      skills: ["Professional Cartography", "Vector Styling", "Layout Design", "Label Management"],
      date: "December 2024"
    }
  ];

  const skills = [
    {
      category: "GIS Software",
      items: ["QGIS 3.x (Advanced)", "Google Earth Pro", "ArcGIS Online (Familiar)"],
      icon: <Map className="w-6 h-6" />
    },
    {
      category: "Spatial Analysis",
      items: ["Buffer Analysis", "Overlay Analysis", "Proximity Analysis", "Hot Spot Analysis", "Network Analysis"],
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      category: "Programming",
      items: ["Python (GeoPandas, PyQGIS)", "JavaScript", "React.js", "SQL"],
      icon: <Code className="w-6 h-6" />
    },
    {
      category: "Data Management",
      items: ["CSV/Excel Processing", "Attribute Joins", "Spatial Joins", "Data Cleaning", "Database Management"],
      icon: <Database className="w-6 h-6" />
    }
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Map className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Pankaj Kumar</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition">About</button>
              <button onClick={() => scrollToSection('projects')} className="text-gray-700 hover:text-blue-600 transition">Projects</button>
              <button onClick={() => scrollToSection('skills')} className="text-gray-700 hover:text-blue-600 transition">Skills</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition">Contact</button>
              <a href="#" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2">
                <Download className="w-4 h-4" />
                <span>Resume</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-gray-700">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4">
              <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-600">About</button>
              <button onClick={() => scrollToSection('projects')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-600">Projects</button>
              <button onClick={() => scrollToSection('skills')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-600">Skills</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-gray-700 hover:text-blue-600">Contact</button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">GIS Analyst & Spatial Data Specialist</h1>
            <p className="text-xl mb-8 text-blue-100">Creating data-driven maps and spatial solutions for better decision making</p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <span className="bg-blue-700 px-4 py-2 rounded-full">QGIS Expert</span>
              <span className="bg-blue-700 px-4 py-2 rounded-full">Spatial Analysis</span>
              <span className="bg-blue-700 px-4 py-2 rounded-full">Python + GIS</span>
              <span className="bg-blue-700 px-4 py-2 rounded-full">Web Mapping</span>
            </div>
            <div className="flex justify-center space-x-4">
              <button onClick={() => scrollToSection('projects')} className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition">
                View Projects
              </button>
              <button onClick={() => scrollToSection('contact')} className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">About Me</h2>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              I'm a passionate GIS Analyst specializing in spatial analysis, thematic mapping, and data visualization. With expertise in QGIS, Python, and web development, I transform complex geographic data into actionable insights.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              My work focuses on creating data-driven maps and conducting spatial analysis to support decision-making in healthcare, urban planning, and demographic research. I combine technical GIS skills with programming knowledge to deliver efficient, scalable solutions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">3+</div>
                <div className="text-gray-700">GIS Projects</div>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">5+</div>
                <div className="text-gray-700">Technical Skills</div>
              </div>
              <div className="text-center p-6 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
                <div className="text-gray-700">Dedication</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-2"
                onClick={() => setActiveProject(project)}
              >
                <img src={project.thumbnail} alt={project.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="text-sm text-blue-600 font-semibold mb-2">{project.category}</div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{project.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tools.slice(0, 3).map((tool, idx) => (
                      <span key={idx} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                        {tool}
                      </span>
                    ))}
                  </div>
                  <button className="text-blue-600 font-semibold flex items-center space-x-2 hover:text-blue-800 transition">
                    <span>View Details</span>
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {activeProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-6 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{activeProject.title}</h2>
              <button onClick={() => setActiveProject(null)} className="p-2 hover:bg-gray-100 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6">
              <img src={activeProject.thumbnail} alt={activeProject.title} className="w-full h-64 object-cover rounded-lg mb-6" />

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900">Problem Statement</h3>
                <p className="text-gray-700">{activeProject.problem}</p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900">My Approach</h3>
                <ul className="space-y-2">
                  {activeProject.approach.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900">Tools & Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {activeProject.tools.map((tool, idx) => (
                    <span key={idx} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-semibold">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900">Key Findings</h3>
                <ul className="space-y-2">
                  {activeProject.findings.map((finding, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-600 mr-2">✓</span>
                      <span className="text-gray-700">{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-3 text-gray-900">Impact</h3>
                <p className="text-gray-700">{activeProject.impact}</p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-lg font-bold mb-2 text-gray-900">Skills Demonstrated</h3>
                <div className="flex flex-wrap gap-2">
                  {activeProject.skills.map((skill, idx) => (
                    <span key={idx} className="bg-white text-gray-700 px-3 py-1 rounded text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Technical Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skills.map((skillCategory, idx) => (
              <div key={idx} className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="text-blue-600">{skillCategory.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900">{skillCategory.category}</h3>
                </div>
                <ul className="space-y-2">
                  {skillCategory.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Get In Touch</h2>
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Email</div>
                    <a href="mailto:pankajsaini9639a@gmail.com" className="text-lg font-semibold text-gray-900 hover:text-blue-600">
                      pankajsaini9639a@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Phone</div>
                    <a href="tel:+919639668719" className="text-lg font-semibold text-gray-900 hover:text-blue-600">
                      +91-9639668719
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Location</div>
                    <div className="text-lg font-semibold text-gray-900">Bijnor, Uttar Pradesh, India</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Linkedin className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">LinkedIn</div>
                    <a 
                      href="https://linkedin.com/in/pankaj-kumar-069275301" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                    >
                      linkedin.com/in/pankaj-kumar-069275301
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Github className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">GitHub</div>
                    <a 
                      href="https://github.com/Sainipankajp" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                    >
                      github.com/Sainipankajp
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t">
                <p className="text-center text-gray-600 mb-4">
                  Open to GIS Analyst positions, freelance projects, and collaboration opportunities
                </p>
                <div className="flex justify-center space-x-4">
                  <a href="mailto:pankajsaini9639a@gmail.com" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                    Send Email
                  </a>
                  <a href="https://pankaj-gis.tiiny.site/  " className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
                    Download Resume
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">© 2025 Pankaj Kumar - GIS Analyst & Spatial Data Specialist</p>
          <p className="text-gray-500 mt-2">Built with React.js & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}