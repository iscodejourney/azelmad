import React, { useState, useRef, useEffect } from 'react'
import { BiMenu, BiStar } from 'react-icons/bi'
import { BsX, BsFacebook, BsGithub, BsInstagram, BsLinkedin, BsWhatsapp } from 'react-icons/bs'
import { GrGroup } from 'react-icons/gr'
import { FaReact, FaNodeJs, FaDatabase, FaCode, FaMobile, FaLaptopCode } from 'react-icons/fa'
import { SiMongodb, SiExpress, SiTailwindcss, SiJavascript } from 'react-icons/si'

const Portfolio = () => {
  const [menuState, setMenuState] = useState(false)
  const heroRef = useRef(null)
  const aboutRef = useRef(null)
  const skillsRef = useRef(null)
  const projectsRef = useRef(null)
  const contactRef = useRef(null)

  // Header Component
  const Header = () => (
    <div className='bg-pure-black text-pure-white fixed w-full top-0 z-50'>
      <div className='container mx-auto px-4 md:px-6 py-3 min-h-20 flex items-center justify-center w-full'>
        <div className='flex justify-between items-center w-full'>
          <div>
            <h1 className='text-xl hover:text-pure-white px-3 py-2 text-slate-300 font-bold cursor-pointer'>
              A.<span className='text-blue-400'>DEV</span>
            </h1>
          </div>
          
          <div className='hidden lg:block'>
            <ul className='flex items-center gap-4'>
              <li><a href="#home" className='text-sm hover:text-pure-white px-3 py-2 text-slate-300 hover:underline transition-colors'>Home</a></li>
              <li><a href="#about" className='text-sm hover:text-pure-white px-3 py-2 text-slate-300 hover:underline transition-colors'>About me</a></li>
              <li><a href="#skills" className='text-sm hover:text-pure-white px-3 py-2 text-slate-300 hover:underline transition-colors'>My Skills</a></li>
              <li><a href="#projects" className='text-sm hover:text-pure-white px-3 py-2 text-slate-300 hover:underline transition-colors'>My projects</a></li>
              <li><a href="#contact" className='text-sm hover:text-pure-white px-3 py-2 text-slate-300 hover:underline transition-colors'>Contact me</a></li>
            </ul>
          </div>
          
          {/* Mobile Menu */}
          <div className={`flex lg:hidden w-full h-screen fixed top-0 left-0 bg-pure-black transition-transform duration-500 ease-in-out ${menuState ? 'translate-x-0' : 'translate-x-full'} z-50`}>
            <ul className='flex items-center justify-center flex-col gap-6 w-full h-full'>
              <li>
                <button onClick={() => setMenuState(false)} className='text-3xl font-medium text-white px-3 py-2 hover:text-blue-400 cursor-pointer absolute top-10 right-10'>
                  <BsX />
                </button>
              </li>
              <li><a href="#home" onClick={() => setMenuState(false)} className='text-3xl text-gray-400 hover:text-white font-light tracking-wider uppercase transition-colors duration-300'>Home</a></li>
              <li><a href="#about" onClick={() => setMenuState(false)} className='text-3xl text-gray-400 hover:text-white font-light tracking-wider uppercase transition-colors duration-300'>About me</a></li>
              <li><a href="#skills" onClick={() => setMenuState(false)} className='text-3xl text-gray-400 hover:text-white font-light tracking-wider uppercase transition-colors duration-300'>My Skills</a></li>
              <li><a href="#projects" onClick={() => setMenuState(false)} className='text-3xl text-gray-400 hover:text-white font-light tracking-wider uppercase transition-colors duration-300'>My projects</a></li>
              <li><a href="#contact" onClick={() => setMenuState(false)} className='text-3xl text-gray-400 hover:text-white font-light tracking-wider uppercase transition-colors duration-300'>Contact me</a></li>
            </ul>
          </div>
          
          <div className='flex items-center gap-1'>
            <button className='text-3xl font-medium hover:text-pure-white px-3 py-2 text-slate-300 cursor-pointer lg:hidden' onClick={() => setMenuState(true)}>
              <BiMenu />
            </button>
            <button className='text-xl font-medium hover:text-pure-white px-3 py-2 text-slate-300 cursor-pointer'>
              <GrGroup />
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  // Hero Section
  const HeroSection = () => (
    <section id="home" className='bg-black text-white overflow-x-hidden min-h-screen pt-20' ref={heroRef}>
      <div className='container mx-auto px-4 md:px-6 py-3 relative'>
        {/* Background Elements */}
        <div className='absolute top-[20%] left-[10%] w-32 h-32 bg-blue-500 opacity-10 rounded-full blur-xl'></div>
        <div className='absolute top-[80%] left-[50%] w-24 h-24 bg-purple-500 opacity-20 rounded-full blur-xl'></div>
        <div className='absolute top-[30%] left-[70%] w-40 h-40 bg-blue-400 opacity-15 rounded-full blur-xl'></div>

        <div className='flex justify-center lg:justify-between items-center flex-col lg:flex-row gap-5 px-3 min-h-[90vh]'>
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <h1 className="text-4xl font-bold mb-2 text-white/80 animate-fadeInUp">Hi There,</h1>
            <h2 className="text-2xl md:text-7xl font-semibold mb-4 flex gap-2 items-center text-nowrap flex-wrap animate-fadeInUp">
              I am Samir
              <div className='animate-pulse transition duration-500 text-blue-400'> Azelmad</div>
              <b className='text-sm'>.dev</b>
            </h2>
            <p className="text-lg md:text-xl text-white/90 animate-fadeInUp">
              I'm a passionate <strong className='text-blue-400'>MERN Stack Developer</strong> from Morocco,
              specializing in building modern, responsive, and high-performance web applications.
              With experience in React, Node.js, Express, and MongoDB, I create full-stack solutions
              that combine elegant UI design with robust backend functionality.
            </p>
            
            <div className="animate-fadeInUp">
              <ul className="flex gap-4 mt-4 text-3xl">
                <li><a className='hover:text-white text-white/50 transition-all hover:scale-125 transform' href="#"><BsInstagram /></a></li>
                <li><a className='hover:text-white text-white/50 transition-all hover:scale-125 transform' href="#"><BsLinkedin /></a></li>
                <li><a className='hover:text-white text-white/50 transition-all hover:scale-125 transform' href="#"><BsFacebook /></a></li>
                <li><a className='hover:text-white text-white/50 transition-all hover:scale-125 transform' href="#"><BsGithub /></a></li>
                <li><a className='hover:text-white text-white/50 transition-all hover:scale-125 transform' href="#"><BsWhatsapp /></a></li>
              </ul>
            </div>
            
            <div className="mt-4 flex gap-5 animate-fadeInUp">
              <a href="#about" className="bg-blue-500 hover:bg-white hover:text-black duration-300 transition-all px-5 py-2 rounded-full text-lg font-bold text-white h-14 flex justify-center items-center hover:scale-105 transform">
                About me
              </a>
              <a href="#contact" className="bg-blue-500 hover:bg-white hover:text-black duration-300 transition-all px-5 py-2 rounded-full text-lg font-bold text-white h-14 flex justify-center items-center hover:scale-105 transform">
                Contact me
              </a>
            </div>
          </div>

          <div className='w-full lg:w-1/2 lg:flex justify-center lg:justify-end items-center hidden animate-fadeInRight'>
            <div className='relative'>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop&crop=face" 
                alt="hero image" 
                className='md:h-[600px] md:w-[400px] rounded-3xl transform transition-all duration-300 hover:scale-105 shadow-2xl' 
              />
              <div className='absolute inset-0 bg-gradient-to-t from-blue-500/20 to-transparent rounded-3xl'></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  // About Section
  const AboutSection = () => (
    <section id="about" className='bg-gray-900 text-white py-20' ref={aboutRef}>
      <div className='container mx-auto px-4 md:px-6'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-bold mb-4'>About Me</h2>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
            Get to know more about who I am and what I do
          </p>
        </div>
        
        <div className='grid md:grid-cols-2 gap-16 items-center'>
          <div>
            <h3 className='text-3xl font-semibold mb-6 text-blue-400'>Full-Stack Developer & Tech Enthusiast</h3>
            <p className='text-gray-300 mb-6 leading-relaxed'>
              I'm a passionate MERN stack developer from Morocco with a keen interest in creating 
              innovative web solutions. My journey in web development started with curiosity 
              about how things work on the internet, and it has evolved into a full-fledged career.
            </p>
            <p className='text-gray-300 mb-8 leading-relaxed'>
              I specialize in React, Node.js, Express, and MongoDB, creating full-stack applications 
              that are not only functional but also provide excellent user experiences. I'm constantly 
              learning and exploring new technologies, especially in AI and computer vision.
            </p>
            
            <div className='grid grid-cols-2 gap-6'>
              <div className='bg-gray-800 p-4 rounded-lg border border-gray-700'>
                <h4 className='font-semibold mb-2 text-blue-400'>50+ Projects</h4>
                <p className='text-gray-400 text-sm'>Completed successfully</p>
              </div>
              <div className='bg-gray-800 p-4 rounded-lg border border-gray-700'>
                <h4 className='font-semibold mb-2 text-blue-400'>3+ Years</h4>
                <p className='text-gray-400 text-sm'>Development experience</p>
              </div>
            </div>
          </div>
          
          <div className='flex justify-center'>
            <div className='bg-gray-800 p-8 rounded-2xl border border-gray-700'>
              <img 
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&h=400&fit=crop" 
                alt="Coding" 
                className="rounded-lg w-full hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  // Skills Section
  const SkillsSection = () => {
    const skills = [
      { name: 'React.js', level: 95, icon: <FaReact className="text-blue-400" /> },
      { name: 'Node.js', level: 85, icon: <FaNodeJs className="text-green-400" /> },
      { name: 'MongoDB', level: 80, icon: <SiMongodb className="text-green-500" /> },
      { name: 'Express.js', level: 82, icon: <SiExpress className="text-gray-400" /> },
      { name: 'JavaScript', level: 90, icon: <SiJavascript className="text-yellow-400" /> },
      { name: 'Tailwind CSS', level: 88, icon: <SiTailwindcss className="text-cyan-400" /> }
    ]

    return (
      <section id="skills" className='bg-black text-white py-20' ref={skillsRef}>
        <div className='container mx-auto px-4 md:px-6'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-bold mb-4'>Skills & Technologies</h2>
            <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
              Technologies I work with to bring ideas to life
            </p>
          </div>
          
          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {skills.map((skill, index) => (
              <div key={index} className='bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition-all hover:scale-105'>
                <div className='flex items-center mb-4'>
                  <div className='text-3xl mr-3'>{skill.icon}</div>
                  <h3 className='text-xl font-semibold'>{skill.name}</h3>
                </div>
                <div className='mb-2'>
                  <div className='flex justify-between mb-1'>
                    <span className='text-sm'>{skill.name}</span>
                    <span className='text-sm text-blue-400'>{skill.level}%</span>
                  </div>
                  <div className='w-full bg-gray-700 rounded-full h-2'>
                    <div 
                      className='bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000'
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Projects Section
  const ProjectsSection = () => {
    const projects = [
      {
        title: 'E-Commerce Platform',
        description: 'Full-stack e-commerce solution built with MERN stack, featuring user authentication, payment integration, and admin dashboard.',
        technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop',
        demo: '#',
        github: '#'
      },
      {
        title: 'Task Management App',
        description: 'Collaborative task management application with real-time updates, drag-and-drop functionality.',
        technologies: ['React', 'Socket.io', 'Express', 'JWT'],
        image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop',
        demo: '#',
        github: '#'
      },
      {
        title: 'AI Chat Application',
        description: 'Modern chat application with AI integration, featuring real-time messaging and intelligent assistance.',
        technologies: ['Next.js', 'OpenAI', 'WebSocket', 'Prisma'],
        image: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=400&h=250&fit=crop',
        demo: '#',
        github: '#'
      }
    ]

    return (
      <section id="projects" className='bg-gray-900 text-white py-20' ref={projectsRef}>
        <div className='container mx-auto px-4 md:px-6'>
          <div className='text-center mb-16'>
            <h2 className='text-4xl md:text-5xl font-bold mb-4'>Featured Projects</h2>
            <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
              A showcase of my recent work and personal projects
            </p>
          </div>
          
          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {projects.map((project, index) => (
              <div key={index} className='bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-all hover:scale-105 group'>
                <div className='relative overflow-hidden'>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className='w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300'
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-black/50 to-transparent'></div>
                </div>
                
                <div className='p-6'>
                  <h3 className='text-xl font-semibold mb-3 text-blue-400'>{project.title}</h3>
                  <p className='text-gray-300 mb-4 text-sm leading-relaxed'>{project.description}</p>
                  
                  <div className='flex flex-wrap gap-2 mb-4'>
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className='bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded border border-blue-500/30'>
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className='flex space-x-4'>
                    <a href={project.demo} className='text-blue-400 hover:text-white transition-colors hover:underline'>
                      Live Demo
                    </a>
                    <a href={project.github} className='text-blue-400 hover:text-white transition-colors hover:underline'>
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  // Contact Section
  const ContactSection = () => (
    <section id="contact" className='bg-black text-white py-20' ref={contactRef}>
      <div className='container mx-auto px-4 md:px-6'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-bold mb-4'>Let's Work Together</h2>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
            Have a project in mind? Let's discuss how we can bring your ideas to life
          </p>
        </div>
        
        <div className='grid md:grid-cols-2 gap-12 max-w-4xl mx-auto'>
          <div>
            <h3 className='text-2xl font-semibold mb-6 text-blue-400'>Get In Touch</h3>
            <div className='space-y-4'>
              <div className='flex items-center space-x-4'>
                <div className='w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center'>
                  <i className="fas fa-envelope text-blue-400"></i>
                </div>
                <span>samir.azelmad@example.com</span>
              </div>
              <div className='flex items-center space-x-4'>
                <div className='w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center'>
                  <i className="fas fa-phone text-blue-400"></i>
                </div>
                <span>+212 XXX XXX XXX</span>
              </div>
              <div className='flex items-center space-x-4'>
                <div className='w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center'>
                  <i className="fas fa-map-marker-alt text-blue-400"></i>
                </div>
                <span>Casablanca, Morocco</span>
              </div>
            </div>
            
            <div className='flex space-x-6 text-2xl mt-8'>
              <a href="#" className='text-gray-400 hover:text-blue-400 transition-colors hover:scale-125 transform'><BsGithub /></a>
              <a href="#" className='text-gray-400 hover:text-blue-400 transition-colors hover:scale-125 transform'><BsLinkedin /></a>
              <a href="#" className='text-gray-400 hover:text-blue-400 transition-colors hover:scale-125 transform'><BsInstagram /></a>
              <a href="#" className='text-gray-400 hover:text-blue-400 transition-colors hover:scale-125 transform'><BsWhatsapp /></a>
            </div>
          </div>
          
          <div>
            <div className='space-y-6'>
              <div>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className='w-full p-4 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-400 focus:outline-none transition-colors text-white placeholder-gray-400'
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="Your Email" 
                  className='w-full p-4 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-400 focus:outline-none transition-colors text-white placeholder-gray-400'
                />
              </div>
              <div>
                <textarea 
                  placeholder="Your Message" 
                  rows={5}
                  className='w-full p-4 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-400 focus:outline-none transition-colors text-white placeholder-gray-400 resize-none'
                />
              </div>
              <button 
                onClick={() => alert('Message sent! (This is a demo)')}
                className='w-full bg-gradient-to-r from-blue-500 to-purple-500 py-4 rounded-lg font-semibold hover:scale-105 transition-transform text-white'
              >
                Send Message
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  // Footer
  const Footer = () => (
    <footer className='bg-gray-900 text-white py-8 border-t border-gray-800'>
      <div className='container mx-auto px-4 md:px-6 text-center'>
        <p className='text-gray-400'>
          © 2025 Samir Azelmad. Crafted with ❤️ and lots of ☕
        </p>
      </div>
    </footer>
  )

  return (
    <div className="bg-black text-white">
      <Header />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
      
      <style jsx>{`
        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out;
        }
        
        .animate-fadeInRight {
          animation: fadeInRight 1s ease-out;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  )
}

export default Portfolio