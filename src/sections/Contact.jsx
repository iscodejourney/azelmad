import { Environment, OrbitControls } from '@react-three/drei'
import { Canvas } from '@react-three/fiber'
import { Suspense, useState, useRef, useEffect } from 'react'
import { BsWhatsapp } from 'react-icons/bs'
import { MdEmail } from 'react-icons/md'
import gsap from "gsap"
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Astronaut from '../components/Astronaut'

const Contact = () => {
  gsap.registerPlugin(ScrollTrigger)

  const [data, setData] = useState({ name: "", email: "", message: "" })
  const [animation, setAnimation] = useState(2) 
  const typingTimeout = useRef(null)
  

  const handleChange = (field, value) => {
    setData({ ...data, [field]: value })
    setAnimation(1) 

    if (typingTimeout.current) clearTimeout(typingTimeout.current)

    typingTimeout.current = setTimeout(() => {
      setAnimation(2)
    }, 2000)
  }


  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.set(".contact-header", { opacity: 0, y: 50 });
      gsap.set(".form-section", { opacity: 0, x: -80, scale: 0.95 });
      gsap.set(".contact-input", { opacity: 0, y: 30, scale: 0.9 });
      gsap.set(".send-btn", { opacity: 0, y: 20, scale: 0.8 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#contact",
          start: "top 75%",
          end: "center center",
          scrub: 1,
          markers: false,
        }
      });

      tl.to(".contact-header", {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
      })
      .to(".form-section", {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.4")
     
      .to(".contact-input", {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)"
      }, "-=0.3")
      .to(".send-btn", {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        ease: "elastic.out(1, 0.7)"
      }, "-=0.1");

      gsap.utils.toArray(".contact-input").forEach((input) => {
        input.addEventListener("focus", () => {
          gsap.to(input, {
            scale: 1.02,
            duration: 0.3,
            ease: "power2.out"
          });
        });

        input.addEventListener("blur", () => {
          gsap.to(input, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      });

      const sendButton = document.querySelector(".send-btn");
      if (sendButton) {
        sendButton.addEventListener("mouseenter", () => {
          gsap.to(sendButton, {
            scale: 1.05,
            duration: 0.3,
            ease: "back.out(1.7)"
          });
        });

        sendButton.addEventListener("mouseleave", () => {
          gsap.to(sendButton, {
            scale: 1,
            duration: 0.3,
            ease: "power2.out"
          });
        });
      }

      gsap.to(".form-section", {
        yPercent: -5,
        ease: "none",
        scrollTrigger: {
          trigger: "#contact",
          start: "top bottom",
          end: "bottom top",
          scrub: 2
        }
      });

     

    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" className='bg-black text-white py-20 min-h-screen flex justify-center items-center overflow-hidden'>
      <div className='container mx-auto px-4 md:px-6'>
        <div className='text-center mb-16 contact-header'>
          <h2 className='text-4xl md:text-5xl font-bold mb-4'>Let's Work Together</h2>
          <p className='text-gray-400 text-lg max-w-2xl mx-auto'>
            Have a project in mind? Let's discuss how we can bring your ideas to life
          </p>
        </div>
          
        <div className='grid md:grid-cols-2 gap-12 md:max-w-4xl  md:mx-auto'>
          {/* 📝 Form */}
          <form action="https://formspree.io/f/mnnzydew" method="POST" className='form-section space-y-6 flex flex-col items-center justify-center '>
            <input
              type="text"
              placeholder="Your Name"
              name='name'
              value={data.name}
              onChange={(e) => handleChange("name", e.target.value)}
              className='contact-input w-full   p-4 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-400 focus:outline-none transition-all duration-300 text-white placeholder-gray-400 hover:border-gray-600'
            />
            <input
              type="email"
              placeholder="Your Email"
              name='email'
              value={data.email}
              onChange={(e) => handleChange("email", e.target.value)}
              className='contact-input w-full   p-4 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-400 focus:outline-none transition-all duration-300 text-white placeholder-gray-400 hover:border-gray-600'
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              name='message'
              value={data.message}
              onChange={(e) => handleChange("message", e.target.value)}
              className='contact-input w-full   p-4 bg-gray-800 border border-gray-700 rounded-lg focus:border-blue-400 focus:outline-none transition-all duration-300 text-white placeholder-gray-400 resize-none hover:border-gray-600'
            />
            <button
              type='submit'
              className='send-btn w-full   bg-subtle-blue hover:bg-pure-white hover:text-pure-black font-system py-4 rounded-lg font-semibold transition-all duration-300 text-white shadow-lg'
            >
              Send Message
            </button>
           </form>

          {/* 🚀 Astronaut - Completely untouched */}
          <div >
            <Canvas>
              <Suspense>
                <Environment preset="sunset" />
                <OrbitControls enabled={false} />
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} />
                <Astronaut scale={1.5} position={[0, -2, 1.5]} animation={animation} />
              </Suspense>
            </Canvas>
          </div>
          </div>
       
        <div className='grid md:grid-cols-2 gap-12 max-w-4xl mx-auto mt-10'>
          <div className=' w-full h-24 rounded-lg bg-gradient-to-t from-subtle-blue/50 to-subtle-purple/30 flex justify-center items-center gap-2 text-lg transition-transform duration-200 text-green-300 hover:scale-105 '>
            <BsWhatsapp /> WhatsApp (+212 752-157552)
          </div>
          <div className=' w-full h-24 rounded-lg bg-gradient-to-t from-subtle-blue/50 to-subtle-purple/30 flex justify-center items-center gap-2 text-lg transition-transform duration-200 text-red-300 hover:scale-105'>
            <MdEmail /> Email (samirdevforweb@gmail.com)
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact