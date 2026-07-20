import './NavBar.css';

import logoImg from '../../assets/Icons/Logo.svg';
import menuImg from '../../assets/Icons/Menu.svg';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useState } from 'react';

export default function NavBar() {
    const [openMenu, setMenuOpen] = useState(false);
    

    useGSAP(() => {
        gsap.from ("nav", {
            opacity: 0,
            duration: 1,
            scrollTrigger: {
                trigger: document.body,
                start: "top -300px",
                toggleActions: "play none none reverse",
            }
        })
    })

    const toggleMenu = () => {
        setMenuOpen(!openMenu)
    }

    return (
        <nav id='home'>
            <img src={logoImg} alt="logo" class="logo"/>

            <button className='menu-hamburger' onClick={toggleMenu}>
                <img src={menuImg} alt="menu"/>
            </button>

            <div className={`links ${openMenu ? 'open' : ''}`}>
                <a href="#products" onClick={()=>setMenuOpen(false)}>Produtos</a>
                <a href="#about" onClick={()=>setMenuOpen(false)}>Sobre Nós</a>
                <a href="#qualities" onClick={()=>setMenuOpen(false)}>Vantagens</a>
                <a href="#clients" onClick={()=>setMenuOpen(false)}>Clientes</a>
            </div>
        </nav>
    )
}