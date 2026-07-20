import './Qualities.css';
import QualityCard from './QualityCard';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Icones
import soundIcon from '../../assets/Icons/Sound.svg';
import brainIcon from '../../assets/Icons/Brain.svg';
import checkIcon from '../../assets/Icons/Check.svg';
import diamondIcon from '../../assets/Icons/Diamond.svg';
import guitarIcon from '../../assets/Icons/Guitar.svg';
import timeIcon from '../../assets/Icons/Time.svg';


export default function Qualities(){
    useGSAP(() => {
        gsap.to(".quality-card img", { 
            delay: 0.2,
            rotate: 360,
            duration: 0.75,
            stagger: 0.4 ,
            scrollTrigger: {
                trigger: ".qualities",
                start: "top 30%",
            }
        })
        gsap.from(".quality-card", {
            opacity: 0, 
            y: 50, 
            scale: 0.75,
            duration: 1,
            stagger: 0.4 ,
            scrollTrigger: {
                trigger: ".qualities",
                start: "top 30%",
            }
        })
    })

    return (
        <div className="qualities" id="qualities">
            <h2>Por que a NInstrumentos?</h2>
            <div className='qualities-cards'>
                <QualityCard icon={soundIcon} title={"Timbre de Alta Fidelidade"} description={"Madeiras rigorosamente selecionadas e circuitos magnéticos de ponta garantem uma ressonância pura. Nossos instrumentos entregam graves encorpados, agudos cristalinos e um sustain que preenche qualquer ambiente."}></QualityCard>
                <QualityCard icon={checkIcon} title={"Confiabilidade no Palco"} description={"Não construímos apenas para o estúdio, mas para a estrada. Utilizamos hardware de grau cirúrgico, tarraxas de alta precisão e elétrica blindada que resistem aos shows mais intensos sem desafinar ou gerar ruídos."}></QualityCard>
                <QualityCard icon={guitarIcon} title={"Setup Premium de Luthier"} description={"Nenhuma guitarra é entregue com configurações de fábrica. Cada instrumento passa por um rigoroso ajuste manual de tensor, altura das cordas e afinação de oitavas, chegando às suas mãos perfeitamente pronto para o palco."}></QualityCard>
            </div>
            <div className='qualities-cards'>
                <QualityCard icon={diamondIcon} title={"Acabamento de Alto Nível"} description={"A física do som aliada ao impacto visual. Nossos vernizes e texturas são aplicados com precisão artesanal, garantindo que o seu instrumento seja o centro das atenções tanto pelo som quanto pelo design exclusivo."}></QualityCard>
                <QualityCard icon={brainIcon} title={"Zero Limites Criativos"} description={"Nossos produtos são projetados para não interferir na sua técnica, mas sim potencializá-la. É uma verdadeira extensão do seu corpo que responde instantaneamente a cada nuance da sua dinâmica e intensidade."}></QualityCard>
                <QualityCard icon={timeIcon} title={"Construção Feita para Durar"} description={"Utilizamos métodos de colagem de alta resistência e curadoria de madeiras perfeitamente estabilizadas. Isso garante imunidade a mudanças climáticas e faz com que a ressonância da sua guitarra apenas melhore e valorize com o passar dos anos."}></QualityCard>
            </div>
        </div>
        
    )
}