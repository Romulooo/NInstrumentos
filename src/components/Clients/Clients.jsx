import './Clients.css';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

// Icone
import starIcon from '../../assets/Icons/Star.svg';

// Imagens
import bilieJoeImg from '../../assets/Clients/BillieJoe.jpg';
import pittyImg from '../../assets/Clients/Pitty.avif';
import slashImg from '../../assets/Clients/Slash.jpg';
import tonyIommiImg from '../../assets/Clients/TonyIommi.webp';
import jimiImg from '../../assets/Clients/JimiHendrix.jpg';
import betoImg from '../../assets/Clients/BetoHinoto.jpg';


import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const data = [
  {
    name: "Billie Joe Armstrong",
    img: bilieJoeImg,
    review: '“A primeira vez que peguei minha guitarra da NInstrumentos, soube que a busca pelo timbre tinha acabado. O setup de luthier fez toda a diferença na estrada. Já fiz mais de 40 shows com ela e a afinação continua impecável, mesmo sob luzes quentes e viagens constantes.”',
  },
  {
    name: "Pitty",
    img: pittyImg,
    review: '“No estúdio, qualquer mínimo ruído ou falta de sustain aparece na mixagem. O instrumento que a equipe montou para mim tem a captação mais limpa e orgânica que já microfonei. Ela se encaixa em qualquer estilo, do jazz ao rock pesado.”',
  },
  {
    name: "Tony Iommi",
    img: tonyIommiImg,
    review: '“O braço dessa guitarra é literalmente uma pista de corrida. Nunca vi uma ação de cordas tão baixa que não trastejasse em nenhum ponto da escala. É a ferramenta definitiva para quem precisa de velocidade e precisão absurda nos solos.”',
  },
  {
    name: "Slash",
    img: slashImg,
    review: '“O nível de detalhe no acabamento, o verniz e a escolha exótica das madeiras são de outro mundo. É uma verdadeira obra de arte que chama atenção quando está no suporte, mas que ruge como um monstro quando eu ligo no amplificador valvulado.”',
  },
  {
    name: "Jimi Hendrix",
    img: jimiImg,
    review: '“Comprei minha guitarra com uma certa expectativa, mas ela superou tudo logo no primeiro ensaio. A tocabilidade é surreal de confortável e a pegada do braço parece que foi feita sob medida pra minha mão.”',
  },
  {
    name: "Beto Hinoto",
    img: betoImg,
    review: '“O nível de detalhe no acabamento dessa N chama a atenção de longe, mas o que realmente impressiona é a resposta sonora. O sustain é incrível e os captadores entregam uma definição de nota que nunca consegui tirar de outro instrumento. Virou minha guitarra principal instantaneamente.”',
  }
]


export default function Clients() {
    useGSAP(()=> {
        gsap.from(".clientCard", {
            opacity: 0,
            y: 30,
            scale: 0.75,
            duration: 1,
            stagger: 0.25 ,
            scrollTrigger: {
                trigger: ".clients",
                start: "top 50%",
            }
        })
    })


    return (
        <div className='clients' id='clients'>
            <h2>O Palco Não Mente</h2>
            <p>Não acredite apenas em nós. Ouça quem já levou nossos instrumentos para o estúdio e para o palco.</p>
        
            <div className='clientsCaroussel'>
                <Swiper 
                    modules={[Pagination]}
                    slidesPerView={1.4}
                    spaceBetween={20}

                    breakpoints={{
                    768: {
                        slidesPerView: 3,
                        spaceBetween: 50,
                    },
                    1024: {
                        slidesPerView: 4,
                        spaceBetween: 40,
                    },
                    2148: {
                        slidesPerView: 4,
                        spaceBetween: 132,
                    }
                }}
                >

                {data.map((d, index) => (
                    <SwiperSlide key={index}>
                        <div className="clientCard">
                            <div>
                                <img src={d.img} className='clientImg' />
                            </div>
                            <div className='clientReview'>
                                <h3>{d.name}</h3>
                                <p>{d.review}</p>
                            </div>
                            <div className='stars'>
                                <img src={starIcon} alt="Estrela" />
                                <img src={starIcon} alt="Estrela" />
                                <img src={starIcon} alt="Estrela" />
                                <img src={starIcon} alt="Estrela" />
                                <img src={starIcon} alt="Estrela" />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
                </Swiper>
            </div>
        </div>
    )
}



