import './Service.css';

import logoImg from '../../assets/Icons/Logo.svg';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { ScrollTrigger } from 'gsap/ScrollTrigger';


export default function Service() {
    useGSAP(()=>{
        gsap.from(".service", {
            opacity: 0, 
            y: 100, 
            duration: 1,
            scrollTrigger: {
                trigger: ".service",
                start: "top 80%",

            }
        })
    })

    return (
        <div class="service">
            <img src={logoImg} alt="logo" class="logo"/>
            <p>O nosso serviço vai muito além de apenas vender instrumentos de alta performance. Nós oferecemos uma <span class="text-emphasis">consultoria especializada</span> para encontrar o timbre <span class="text-emphasis">perfeito para você.</span> Cada guitarra passa pelas mãos dos nossos luthiers para um ajuste fino e rigoroso. Trabalhamos com  <span class="text-emphasis">customização sob medida,</span> adaptando a elétrica e a ergonomia ao seu estilo.</p>
        </div>
    )
}