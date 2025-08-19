import React, { useState, useEffect } from 'react'
import { BsGithub } from 'react-icons/bs'
import { DiGit, DiPython } from 'react-icons/di'
import { FaNodeJs, FaReact } from 'react-icons/fa'
import { MdCss } from 'react-icons/md'
import { SiExpress, SiJavascript, SiMongodb, SiRedux, SiTailwindcss } from 'react-icons/si'
import { TbBrandThreejs, TbHtml } from 'react-icons/tb'
import gsap from "gsap"
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)

  gsap.registerPlugin(ScrollTrigger)

  const skills = [
    { name: 'React.js', level: 90, icon: <FaReact className="text-blue-400" />, category: 'Frontend' },
    { name: 'Html', level: 95, icon: <TbHtml className="text-red-400" />, category: 'Frontend' },
    { name: 'Css', level: 95, icon: <MdCss className="text-blue-600" />, category: 'Frontend' },
    { name: 'JavaScript', level: 90, icon: <SiJavascript className="text-yellow-400" />, category: 'Frontend' },
    { name: 'Redux', level: 70, icon: <SiRedux className="text-blue-600" />, category: 'Frontend' },
    { name: 'Tailwind CSS', level: 88, icon: <SiTailwindcss className="text-cyan-400" />, category: 'Frontend' },
    { name: 'Three.js', level: 40, icon: <TbBrandThreejs className="text-slate-100" />, category: 'Frontend' },
    { name: 'Node.js', level: 85, icon: <FaNodeJs className="text-green-400" />, category: 'Backend' },
    { name: 'MongoDB', level: 80, icon: <SiMongodb className="text-green-500" />, category: 'Backend' },
    { name: 'Express.js', level: 82, icon: <SiExpress className="text-gray-400" />, category: 'Backend' },
    { name: 'Python', level: 60, icon: <DiPython className="text-blue-300" />, category: 'Backend' },
    { name: 'GitHub', level: 68, icon: <BsGithub className="text-cyan-400" />, category: 'Tools' },
    { name: 'Git', level: 88, icon: <DiGit className="text-gray-600" />, category: 'Tools' },
    { name: 'Gsap', level: 40, icon: <p className='text-md text-green-400 font-bold'>G</p>, category: 'Frontend' },
  ]

  const categories = ['All', 'Frontend', 'Backend', 'Tools']

  const filteredSkills = activeFilter === 'All' 
    ? skills 
    : skills.filter(skill => skill.category === activeFilter)

  const displayedSkills = showAll ? filteredSkills : filteredSkills.slice(0, 6)
  const hasMoreSkills = filteredSkills.length > 6

  // GSAP ScrollTrigger animations
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Initial setup
      gsap.set(".skills-header", { opacity: 0, y: 50 });
      gsap.set(".skills-filter", { opacity: 0, y: 30 });
      gsap.set(".skill-card", { opacity: 0, y: 50, scale: 0.8 });
      gsap.set(".show-more-btn", { opacity: 0, y: 30 });

      // Main timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#skills",
          start: "top 80%",
          end: "center center",
          scrub: 1,
          markers: false,
        }
      });

      // Header animation
      tl.to(".skills-header", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
      })
      // Filter buttons animation
      .to(".skills-filter", {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out"
      }, "-=0.4")
      // Skill cards staggered animation
      .to(".skill-card", {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)"
      }, "-=0.3")
      // Show more button
      .to(".show-more-btn", {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: "power2.out"
      }, "-=0.2");

      // Individual skill bar animations
      gsap.utils.toArray(".skill-progress").forEach((progressBar, i) => {
        const skill = skills[i];
        
        gsap.fromTo(progressBar, 
          { 
            width: "0%",
            boxShadow: "0 0 0px rgba(59, 130, 246, 0)"
          },
          {
            width: `${skill?.level || 0}%`,
            boxShadow: "0 0 10px rgba(59, 130, 246, 0.5)",
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: progressBar.closest('.skill-card'),
              start: "top 85%",
              end: "bottom 15%",
              toggleActions: "play none none reverse"
            }
          }
        );
      });

      // Hover animations for skill cards
      gsap.utils.toArray(".skill-card").forEach((card) => {
        const icon = card.querySelector(".skill-icon");
        
        card.addEventListener("mouseenter", () => {
          gsap.to(card, { scale: 1.05, duration: 0.3, ease: "power2.out" });
          gsap.to(icon, { rotation: 360, duration: 0.6, ease: "back.out(1.7)" });
        });
        
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { scale: 1, duration: 0.3, ease: "power2.out" });
          gsap.to(icon, { rotation: 0, duration: 0.3, ease: "power2.out" });
        });
      });

    });

    return () => ctx.revert();
  }, []);

  // Re-animate when filter changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.fromTo(".skill-card", 
        { opacity: 0, y: 30, scale: 0.9 },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 0.4, 
          stagger: 0.08,
          ease: "back.out(1.7)"
        }
      );
    }
  }, [activeFilter, showAll]);

  return (
    <section id="skills" className='bg-black text-white py-20 min-h-screen flex justify-center items-center overflow-hidden'>
      <div className='container mx-auto px-4 md:px-6'>
        <div className='text-center mb-16 skills-header'>
          <h2 className='text-4xl md:text-5xl font-bold mb-4'>Skills & Technologies</h2>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
            Technologies I work with to bring ideas to life
          </p>
        </div>

        {/* Filter Buttons */}
        <div className='flex justify-center mb-12 skills-filter'>
          <div className='flex flex-wrap gap-4 p-2 bg-gray-900 rounded-xl border border-gray-800'>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveFilter(category)
                  setShowAll(false)
                }}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                  activeFilter === category
                    ? 'bg-subtle-blue hover:bg-pure-white hover:text-pure-black font-system text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Skills Grid */}
        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {displayedSkills.map((skill, index) => (
            <div 
              key={`${skill.name}-${index}`} 
              className='skill-card bg-gray-900 p-6 rounded-xl border border-gray-800 hover:border-blue-500 transition-all duration-300 hover:shadow-2xl cursor-pointer'
            >
              <div className='flex items-center mb-4'>
                <div className='skill-icon text-3xl mr-3'>{skill.icon}</div>
                <div>
                  <h3 className='text-xl font-semibold'>{skill.name}</h3>
                  <span className='text-xs text-gray-500 uppercase tracking-wider'>
                    {skill.category}
                  </span>
                </div>
              </div>
              <div className='mb-2'>
                <div className='flex justify-between mb-2'>
                  <span className='text-sm font-medium'>{skill.name}</span>
                  <span className='text-sm text-blue-400 font-semibold'>{skill.level}%</span>
                </div>
                <div className='w-full bg-gray-700 rounded-full h-2 overflow-hidden'>
                  <div
                    className='bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out'
                    style={{ 
                      width: `${skill.level}%`,
                      boxShadow: '0 0 10px rgba(59, 130, 246, 0.5)'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Show More/Less Button */}
        {hasMoreSkills && (
          <div className='text-center mt-12 show-more-btn'>
            <button
              onClick={() => setShowAll(!showAll)}
              className='px-8 py-4 bg-subtle-blue hover:bg-pure-white hover:text-pure-black font-system text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg'
            >
              {showAll ? 'Show Less' : `Show More (${filteredSkills.length - 6} more)`}
            </button>
          </div>
        )}

        {/* No results message */}
        {filteredSkills.length === 0 && (
          <div className='text-center py-12'>
            <p className='text-gray-400 text-lg'>No skills found for this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default Skills