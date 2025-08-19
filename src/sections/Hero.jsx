import { Suspense } from 'react'
import { BsFacebook, BsGithub, BsInstagram, BsLinkedin, BsWhatsapp } from 'react-icons/bs'
import Header from '../components/Header'
import Dron from '../components/Dron'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls } from '@react-three/drei'


const Hero = () => {

    return (
        <div className=' bg-pure-black text-pure-white overflow-x-hidden' >
            <Header />
            <div className='container mx-auto px-4 md:px-6 py-3 relative   display-show'>
                <div className='box-bg absolute top-[20%] opacity-50'></div>
                <div className='box-bg absolute top-[80%] left-[50%] opacity-50'></div>
                <div className='box-bg-two absolute top-[30%] left-[50%] opacity-60'></div>

                <div className='flex justify-center lg:justify-between items-center flex-col lg:flex-row gap-5 px-3 min-h-[90vh]'>
                    <div className="w-full lg:w-1/2  flex flex-col justify-center ">
                        <h1 className="text-4xl  font-bold mb-2 text-pure-white/80 title1home font-title">Hi There,</h1>
                        <h2 className="text-2xl md:text-7xl font-semibold mb-4 flex gap-2 items-center text-nowrap flex-wrap title2home">
                            I am Samir
                            <div className='animate-pulse transition duration-500'> Azelmad</div>
                            <b className='text-sm'>.dev</b>
                        </h2>
                        <p className="text-lg md:text-md text-pure-white/90 font-body phome">
                            I’m a passionate <strong className='text-primary'>MERN Stack Developer</strong> from Morocco,
                            specializing in building modern, responsive, and high-performance web applications.
                            With experience in React, Node.js, Express, and MongoDB, I create full-stack solutions
                            that combine elegant UI design with robust backend functionality. I’m constantly
                            exploring new technologies, especially in AI and computer vision, to bring innovative
                            ideas to life.
                        </p>
                        <div>
                            <ul className="flex gap-4 mt-4 text-3xl text-dark/50 iconshome">
                                <li><a className='hover:text-pure-white text-pure-white/50' href="https://www.instagram.com/azelmad_samir/"><BsInstagram /></a></li>
                                <li><a className='hover:text-pure-white text-pure-white/50' href="https://www.linkedin.com/in/samir-azelmad-439a75357/"><BsLinkedin /></a></li>
                                <li><a className='hover:text-pure-white text-pure-white/50' href="https://www.facebook.com/profile.php?id=61565410192698"><BsFacebook /></a></li>
                                <li><a className='hover:text-pure-white text-pure-white/50' href="https://github.com/iscodejourney"><BsGithub /></a></li>
                                <li><a className='hover:text-pure-white text-pure-white/50' href="https://wa.me/212752157552"><BsWhatsapp /></a></li>
                            </ul>
                        </div>
                        <div className="mt-4 flex gap-5 btnshome">
                            <a className="bg-subtle-blue font-system hover:bg-pure-white hover:text-pure-black duration-100 transition-all ease-in-out px-5 py-2 rounded-full text-lg font-bold text-pure-white h-14 flex justify-center items-center" href={"#about"}>About me</a>
                            <a className="bg-subtle-blue font-system hover:bg-pure-white hover:text-pure-black duration-100 transition-all ease-in-out px-5 py-2 rounded-full text-lg font-bold text-pure-white h-14 flex justify-center items-center" href={"#contact"}>Contact me</a>
                        </div>
                    </div>


                    <div className='w-full lg:w-1/2 h-fit xl:flex justify-center lg:justify-end items-center hidden'>
                        <Canvas
                            className="w-full"
                            style={{ height: "600px" }}
                            camera={{ position: [0, 5, 30], fov: 50 }}
                        >
                            <Suspense fallback={null}>
                                <Environment preset="sunset" />
                                <OrbitControls enabled={false} />
                                <ambientLight intensity={0.5} />
                                <directionalLight position={[10, 10, 5]} />
                                <Dron scale={5} position={[0, 1, 1]} />
                            </Suspense>
                        </Canvas>



                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero
