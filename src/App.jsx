import { useState, useEffect, Suspense } from 'react';
import './App.css';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import Footer from './components/Footer';
import About from './sections/About';
import Contact from './sections/Contact';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Loading from './components/Loading';

function App() {
  const [load, setLoad] = useState(true);

  useEffect(() => {
    const assets = [
      '/comic_drone.glb',
      '/mercenary_astronaut.glb',
      '/assets/image.png',
      '/assets/image2.png',
      '/assets/image3.png',
      '/assets/about.png',
    ];

    const loadAsset = (src) => {
      return new Promise((resolve, reject) => {
        if (src.endsWith('.glb')) {
          const loader = new GLTFLoader();
          loader.load(src, () => resolve(), undefined, reject);
        } else {
          const img = new Image();
          img.src = src;
          img.onload = () => resolve();
          img.onerror = reject;
        }
      });
    };

    Promise.all(assets.map(loadAsset))
      .then(() => setLoad(false))
      .catch((err) => {
        setLoad(false); 
      });
  }, []);

  return (
    <div>
      {load ? (
        <Loading />
      ) : (
        <div className="min-h-screen font-display overflow-x-hidden">
          <Suspense fallback={<div className='bg-black text-white min-h-screen flex justify-center items-center'>Loading...</div>}>
            <Hero />
          </Suspense>
          <About />
          <Skills />
          <Projects />
          <Suspense fallback={<div className='bg-black text-white min-h-screen flex justify-center items-center'>Loading...</div>}>
           <Contact />
          </Suspense>
          
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;
