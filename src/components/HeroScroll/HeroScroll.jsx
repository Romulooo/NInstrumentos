import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

// ScrollTrigger 
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import imageHero from '../../assets/HeroImg.jpg';

import NavBar from '../NavBar/NavBar.jsx';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function HeroScroll() {
    const triggerRef = useRef(null); // Área do scroll
    const sectionRef = useRef(null); // Pin
    const imageRef = useRef(null);   // Imagem
    
    useGSAP(() => {
        gsap.to ("h1", {
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: document.body,
                start: "top -1200px",
                toggleActions: "play none none reverse",
            }
        })
    })

    useGSAP(() => {
        const timeline = gsap.timeline({
            scrollTrigger: {
                trigger: triggerRef.current,
                start: "top top",
                end: "+=2000",
                scrub: true,
                pin: sectionRef.current,
                anticipatePin: 1,
            }
        });

        timeline.to(imageRef.current, {
            scale: 0.4,
            ease: "none"
        })
    });

    return (
        <div ref={triggerRef} className="hero-trigger">
            <section ref={sectionRef} className="hero-pin">
                <NavBar/>

                <div className='text-carousel'>

                    <div className="anim-left">
                        <div className="carousel-group">
                            <h2 className="text-purple">AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME •</h2>
                        </div>
                        <div className="carousel-group" aria-hidden="true">
                            <h2 className="text-purple">AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME • AUMENTE O VOLUME •</h2>
                        </div>
                    </div>

                    <div className="anim-right">
                        <div className="carousel-group">
                            <h2 className="text-white">QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO •</h2>
                        </div>
                        <div className="carousel-group" aria-hidden="true">
                            <h2 className="text-white">QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO • QUEBRE O SILÊNCIO •</h2>
                        </div>
                    </div>
                </div>

                <div ref={imageRef} className="hero-img" style={{ backgroundImage: `url(${imageHero})`}}>
                    <h1>
                        A física do som, 
                        <br /> 
                        traduzida em arte.
                    </h1>
                </div>
            </section>
        </div>
    )
}