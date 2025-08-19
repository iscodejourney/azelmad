import gsap from "gsap"
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react';

const About = () => {
  gsap.registerPlugin(ScrollTrigger)

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#about",
          start: "top 80%",
          end: "bottom 20%",
          scrub: 1,
          markers: false, // Set to true for debugging
        }
      });

      // Set initial states
      gsap.set(".about-header", { opacity: 0, y: 50 });
      gsap.set(".about-text-content", { opacity: 0, x: -50 });
      gsap.set(".about-image", { opacity: 0, x: 50, scale: 0.8 });

      // Animation timeline
      tl.addLabel('start')
        .to(".about-header", { 
          opacity: 1, 
          y: 0, 
          duration: 0.8,
          ease: "back.out(1.7)"
        })
        .to(".about-text-content", { 
          opacity: 1, 
          x: 0, 
          duration: 0.6 
        }, "-=0.4")
        .to(".about-image", { 
          opacity: 1, 
          x: 0, 
          scale: 1, 
          duration: 0.8,
          ease: "back.out(1.7)"
        }, "-=0.3")
        

      // Additional scroll-based animations
      gsap.to(".about-image img", {
        rotation: 5,
        scale: 1.05,
        scrollTrigger: {
          trigger: ".about-image",
          start: "top bottom",
          end: "bottom top",
          scrub: 2,
        }
      });

      
    });

    return () => ctx.revert(); // cleanup
  }, []);

  return (
    <section id="about" className='bg-rich-black min-h-screen flex justify-center items-center text-white py-20 overflow-hidden'>
      <div className='container mx-auto px-4 md:px-6'>
        <div className='text-center mb-16 about-header'>
          <h2 className='text-4xl md:text-5xl font-bold mb-4'>About Me</h2>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
            Get to know more about who I am and what I do
          </p>
        </div>

        <div className='grid md:grid-cols-2 gap-16 items-center'>
          <div className='about-text-content'>
            <h3 className='text-3xl font-semibold mb-6 text-blue-400'>Full-Stack Developer ...</h3>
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
              <div className='leading-relaxed bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-blue-400 transition-colors duration-300'>
                <h4 className='font-semibold mb-2 text-blue-400'>10+ Projects</h4>
                <p className='text-gray-400 text-sm'>Completed successfully</p>
              </div>
              <div className='leading-relaxed bg-gray-800 p-4 rounded-lg border border-gray-700 hover:border-blue-400 transition-colors duration-300'>
                <h4 className='font-semibold mb-2 text-blue-400'>1+ Years</h4>
                <p className='text-gray-400 text-sm'>Development experience</p>
              </div>
            </div>
          </div>

          <div className='flex justify-center about-image'>
            <div className='p-8 rounded-2xl'>
              <img
                src="/assets/about.png"
                alt="Coding"
                className="rounded-3xl h-full hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About