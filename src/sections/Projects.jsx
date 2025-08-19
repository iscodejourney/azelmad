import React, { useEffect } from 'react'
import gsap from "gsap"
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const Projects = () => {
  gsap.registerPlugin(ScrollTrigger)

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured e-commerce platform for buying and selling products.',
      technologies: ['React', 'Redux', 'Tailwind CSS', 'Express', 'Node.js', 'Mongoose'],
      image: "/assets/image.png",
      demo: '/',
      github: 'https://github.com/iscodejourney/Mech-Pro-Front-End'
    },
    {
      id: 2,
      title: 'Solo Leveling Loading Page',
      description: 'A stylish loading page inspired by Solo Leveling anime.',
      technologies: ['React', 'GSAP', 'Tailwind CSS'],
      image: "/assets/image3.png",
      demo: 'https://solo-lv.netlify.app/',
      github: 'https://github.com/iscodejourney/slv'
    },
    {
      id: 3,
      title: 'Gym Loading Page',
      description: 'A simple loading page for a gym website.',
      technologies: ['React', 'Tailwind CSS'],
      image: "/assets/image2.png",
      demo: 'https://gym-demo.com',
      github: 'https://github.com/iscodejourney/gym'
    }
  ];

  useEffect(() => {
    let ctx = gsap.context(() => {
      // Set initial states
      gsap.set(".projects-header", { opacity: 0, y: 50 });
      gsap.set(".project-card", { opacity: 0, y: 60, rotationY: 15, scale: 0.9 });
      gsap.set(".project-image", { scale: 1.2, opacity: 0 });
      gsap.set(".project-content", { opacity: 0, y: 30 });
      gsap.set(".tech-tag", { opacity: 0, scale: 0.8, y: 10 });
      gsap.set(".project-links", { opacity: 0, x: -20 });

      // Main timeline for section entrance
      const mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#projects",
          start: "top 80%",
          end: "center center",
          scrub: 1,
          markers: false,
        }
      });

      // Header animation
      mainTl.to(".projects-header", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
      });

      // Project cards staggered entrance
      gsap.utils.toArray(".project-card").forEach((card, index) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "center center",
            scrub: 1,
            markers: false,
          }
        });

        tl.to(card, {
          opacity: 1,
          y: 0,
          rotationY: 0,
          scale: 1,
          duration: 0.8,
          ease: "power2.out"
        })
        .to(card.querySelector(".project-image"), {
          scale: 1,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out"
        }, "-=0.4")
        .to(card.querySelector(".project-content"), {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out"
        }, "-=0.3")
        .to(card.querySelectorAll(".tech-tag"), {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.05,
          ease: "back.out(1.7)"
        }, "-=0.2")
        .to(card.querySelector(".project-links"), {
          opacity: 1,
          x: 0,
          duration: 0.4,
          ease: "power2.out"
        }, "-=0.1");
      });

      // Hover animations for project cards
      gsap.utils.toArray(".project-card").forEach((card) => {
        const image = card.querySelector(".project-image");
        const content = card.querySelector(".project-content");
        const techTags = card.querySelectorAll(".tech-tag");

        card.addEventListener("mouseenter", () => {
          gsap.to(card, {
            scale: 1.05,
            rotationY: -2,
            z: 50,
            duration: 0.4,
            ease: "power2.out"
          });
          
          gsap.to(image, {
            scale: 1.1,
            duration: 0.4,
            ease: "power2.out"
          });

          gsap.to(techTags, {
            scale: 1.05,
            duration: 0.3,
            stagger: 0.02,
            ease: "power2.out"
          });

          gsap.to(content, {
            y: -5,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        card.addEventListener("mouseleave", () => {
          gsap.to(card, {
            scale: 1,
            rotationY: 0,
            z: 0,
            duration: 0.4,
            ease: "power2.out"
          });

          gsap.to(image, {
            scale: 1,
            duration: 0.4,
            ease: "power2.out"
          });

          gsap.to(techTags, {
            scale: 1,
            duration: 0.3,
            stagger: 0.02,
            ease: "power2.out"
          });

          gsap.to(content, {
            y: 0,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });

      // Parallax effect for images
      gsap.utils.toArray(".project-image").forEach((img) => {
        gsap.to(img, {
          yPercent: -20,
          ease: "none",
          scrollTrigger: {
            trigger: img.closest('.project-card'),
            start: "top bottom",
            end: "bottom top",
            scrub: 2
          }
        });
      });

      // Floating animation for tech tags
      gsap.utils.toArray(".tech-tag").forEach((tag, i) => {
        gsap.to(tag, {
          y: "random(-3, 3)",
          rotation: "random(-1, 1)",
          duration: "random(2, 4)",
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: i * 0.1
        });
      });

    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className='bg-rich-black min-h-screen flex justify-center items-center text-white py-20 overflow-hidden'>
      <div className='container mx-auto px-4 md:px-6'>
        <div className='text-center mb-16 projects-header'>
          <h2 className='text-4xl md:text-5xl font-bold mb-4'>Featured Projects</h2>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
            A showcase of my recent work and personal projects
          </p>
        </div>

        <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000'>
          {projects.map((project, index) => (
            <div key={index} className='project-card bg-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-blue-500 transition-colors duration-300 cursor-pointer transform-style-3d'>
              <div className='relative overflow-hidden'>
                <img
                  src={project.image}
                  alt={project.title}
                  className='project-image w-full h-48 object-cover'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent'></div>
              </div>

              <div className='project-content p-6'>
                <h3 className='text-xl font-semibold mb-3 text-blue-400'>{project.title}</h3>
                <p className='text-gray-300 mb-4 text-sm leading-relaxed'>{project.description}</p>

                <div className='flex flex-wrap gap-2 mb-4'>
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex} 
                      className='tech-tag bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded border border-blue-500/30 hover:bg-blue-500/30 transition-colors duration-200'
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className='project-links flex space-x-4'>
                  <a 
                    href={project.demo} 
                    className='text-blue-400 hover:text-white transition-colors hover:underline font-medium'
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                  <a 
                    href={project.github} 
                    className='text-blue-400 hover:text-white transition-colors hover:underline font-medium'
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-3d {
          transform-style: preserve-3d;
        }
      `}</style>
    </section>
  )
}

export default Projects