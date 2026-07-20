import './ProductSlider.css';

import RedStratocasterImg from '../../assets/Products/RedStratocaster.png';
import WhiteStratocasterImg from '../../assets/Products/WhiteStratocaster.webp';
import FirebirdImg from '../../assets/Products/Firebird.webp';
import SGImg from '../../assets/Products/SG.webp';
import FlyingVImg from '../../assets/Products/FlyingV.webp';
import LesPaulImg from '../../assets/Products/LesPaul.webp';
import AcousticImg from '../../assets/Products/Acoustic.png';



import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const data = [
  {
    name: 'American Vintage',
    img: RedStratocasterImg,
    model: 'Stratocaster',
    color: 'Red',
    price: '1.999,99'

  },
  {
    name: 'Epiphone Firebird',
    model: 'Firebird',
    img: FirebirdImg,
    color: 'Tobacco Sunburst',
    price: '2.499,99'
  },
  {
    name: 'Gibson SG Standard',
    model: 'SG',
    img: SGImg,
    color: 'Cherry Red',
    price: '3.299,99'
  },
  {
    name: 'Fender American ',
    model: 'Stratocaster',
    img: WhiteStratocasterImg,
    color: 'White',
    price: '1.499,99'
  },
  {
    name: 'Gibson Flying V',
    model: 'Flying V',
    img: FlyingVImg,
    color: 'Vintage Sunburst',
    price: '2.599,99'
  },
  {
    name: 'Gibson Les Paul',
    model: 'Les Paul',
    img: LesPaulImg,
    color: 'Bourbon Burst',
    price: '3.999,99'
  },
  {
    name: 'Violão Acústico',
    model: 'Tradicional',
    img: AcousticImg,
    color: 'Oak',
    price: '1.169,99'
  },
  {
    name: 'Gibson SG Standard',
    model: 'SG',
    img: SGImg,
    color: 'Cherry Red',
    price: '3.299,99'
  }
]


export default function ProductSlider() {

  useGSAP(() => {
    gsap.from(".productCard", {
      opacity: 0, 
      x: -100, 
      duration: 1,
      stagger: 0.25 ,
      scrollTrigger: {
        trigger: ".products",
        start: "top 50%",
      }
    })
  })

  return (
    <div className='products' id='products'>
        <h2>Nossos Produtos</h2>
        <p>Clássicos absolutos. Desempenho sem concessões. Escolha a sua.</p>
    
        <div className='productsCaroussel'>
            <Swiper 
                modules={[Pagination]}
                slidesPerView={1.4}
                spaceBetween={20}

                breakpoints={{
                  768: {
                    slidesPerView: 2.5,
                    spaceBetween: 40,
                  },
                  1024: {
                    slidesPerView: 5,
                    spaceBetween: 132,
                  },
                  2148: {
                    slidesPerView: 7,
                    spaceBetween: 132,
                  }
              }}
            >

            {data.map((d, index) => (
                <SwiperSlide key={index}>
                    <div className="productCard">
                        <div>
                            <img src={d.img} className='productImg' />
                        </div>
                        <div className='productInfo'>
                            <h3>{d.name}</h3>
                            <p>{d.model}</p>
                            <p>{d.color}</p>
                            <p>R$ {d.price}</p>
                        </div>
                    </div>
                </SwiperSlide>
            ))}
            </Swiper>
        </div>
    </div>
  )
}



