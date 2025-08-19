import React, { useState, useEffect } from 'react'
import { FaHeart, FaCode, FaRocket, FaLinkedin, FaGithub, FaTwitter, FaInstagram } from 'react-icons/fa'
import { MdEmail, MdLocationOn } from 'react-icons/md'
import { BiCoffee } from 'react-icons/bi'
import { BsArrowUp } from 'react-icons/bs'

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [currentYear] = useState(new Date().getFullYear())

  // Show scroll to top button when user scrolls down
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const socialLinks = [
    { icon: <FaGithub />, url: 'https://github.com/iscodejourney', label: 'GitHub', color: 'hover:text-gray-300' },
    { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/samir-azelmad-439a75357/', label: 'LinkedIn', color: 'hover:text-blue-400' },
    { icon: <FaInstagram />, url: 'https://www.instagram.com/azelmad_samir/', label: 'Instagram', color: 'hover:text-pink-400' },
  ]

  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className='relative bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white overflow-hidden'>
      {/* Background Animation */}
      <div className='absolute inset-0 opacity-10'>
        <div className='absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-blob'></div>
        <div className='absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000'></div>
        <div className='absolute -bottom-20 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000'></div>
      </div>

      {/* Main Footer Content */}
      <div className='relative z-10 container mx-auto px-4 md:px-6 py-16'>
        <div className='grid md:grid-cols-3 gap-12 mb-12'>
          
          {/* Brand Section */}
          <div className='space-y-6 text-center md:text-left'>
            <div>
              <h3 className='text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent'>
                Samir Azelmad
              </h3>
              <p className='text-gray-400 mt-2'>Full Stack Developer</p>
            </div>
            
            <div className='flex items-center justify-center md:justify-start space-x-2 text-gray-300'>
              <MdLocationOn className='text-blue-400' />
              <span>Dakhla, Morocco</span>
            </div>
            
            <div className='flex items-center justify-center md:justify-start space-x-2 text-gray-300'>
              <MdEmail className='text-purple-400' />
              <span>samirdevforweb@gmail.com</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className='space-y-6'>
            <h4 className='text-xl font-semibold text-white text-center md:text-left'>Quick Links</h4>
            <ul className='space-y-3 text-center md:text-left'>
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className='text-gray-400 hover:text-white transition-all duration-300 hover:translate-x-2 inline-block'
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Fun Stats */}
          <div className='space-y-6'>
            <h4 className='text-xl font-semibold text-white text-center md:text-left'>Let's Connect</h4>
            
            {/* Social Links */}
            <div className='flex space-x-4 justify-center md:justify-start'>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  aria-label={social.label}
                  className={`text-2xl text-gray-400 ${social.color} transition-all duration-300 hover:scale-125 hover:-translate-y-1`}
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Fun Stats */}
            <div className='space-y-3 text-sm'>
              <div className='flex items-center justify-center md:justify-start space-x-2 text-gray-300'>
                <BiCoffee className='text-yellow-500' />
                <span>Coffee consumed: ∞ cups</span>
              </div>
              <div className='flex items-center justify-center md:justify-start space-x-2 text-gray-300'>
                <FaCode className='text-green-400' />
                <span>Lines of code: 30,000+</span>
              </div>
              <div className='flex items-center justify-center md:justify-start space-x-2 text-gray-300'>
                <FaRocket className='text-blue-400' />
                <span>Projects launched: 10+</span>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className='border-t border-gray-800 mb-8'></div>

        {/* Bottom Section */}
        <div className='flex flex-col md:flex-row justify-center md:justify-between items-center space-y-4 md:space-y-0'>
          <div className='flex items-center space-x-2 text-gray-400'>
            <span>© {currentYear} Samir / Azelmad.dev Crafted with</span>
            <FaHeart className='text-red-500 animate-pulse' />
            
          </div>
          
          <div className='flex items-center space-x-4 text-sm text-gray-400'>
            <a href='#' className='hover:text-white transition-colors'>Privacy Policy</a>
            <span>•</span>
            <a href='#' className='hover:text-white transition-colors'>Terms of Service</a>
          </div>
        </div>

        {/* Easter Egg */}
        <div className='text-center mt-8'>
          <p className='text-xs text-gray-600 hover:text-purple-400 transition-colors cursor-default'>
            "Code is like humor. When you have to explain it, it's bad." - Cory House
          </p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {isVisible && (
        <button
          onClick={scrollToTop}
          className='fixed bottom-8 right-8 z-40 p-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 animate-bounce'
          aria-label='Scroll to top'
        >
          <BsArrowUp size={20} />
        </button>
      )}

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </footer>
  )
}

export default Footer