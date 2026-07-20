import VinilImg from "../../assets/About/Vinil.jpg"
import AmplifierImg from "../../assets/About/Amplifier.jpg"
import GuitarImg from "../../assets/About/Guitar.jpg"

import gsap from 'gsap';
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from 'gsap/ScrollTrigger';
export default function AboutImages(){
    
    useGSAP(() => {
         gsap.from(".img", {
            x: 500, 
            duration: 0.5,
            stagger: 0.1,
            ease: 1,
            scrollTrigger: {
                trigger: ".about",
                start: "top 60%",
                end: "bottom center+=300px",
                scrub: 1,
                
            }
        })
    })
        

    return (
        <div className="about-imgs">
            <img className="vinil-img img" src={VinilImg} alt="vinil"/>
            <img className="amp-img img" src={AmplifierImg} alt="amplificador"/>
            <img className="guitar-img img" src={GuitarImg} alt="guitarra"/>
        </div>
        
    )
}

