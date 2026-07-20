import './Action.css';

import logoImg from '../../assets/Icons/Logo.svg';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function Action() {
    return (
        <div className='action'>
            <h2>O PALCO ESPERA POR VOCÊ</h2>
            <p>Excelência em luthieria, design impecável e performance sem concessões.</p>
            <img src={logoImg} alt="logo" class="logo"/>
            <button>Falar com um Especialista</button>
        </div>
        
    )
}