import './About.css';
import AboutImages from './AboutImages.jsx';
import logoImg from '../../assets/Icons/Logo.svg';

export default function About(){
    return (
        <div className="about" id="about">
            <h2>Quem Somos</h2>
            <div className='about-content'>
                <div className='about-info'>   
                    <img src={logoImg} alt="logo" className="logo"/>
                    <p>Nascemos da profunda <span class="text-emphasis">insatisfação com o ordinário.</span> Em um mundo onde a música muitas vezes é tratada como um produto de prateleira, recusamo-nos a aceitar a mediocridade. Acreditamos veementemente que um instrumento não deve, em hipótese alguma, ser apenas mais um código de barras ou um número de série sem alma, cuspido por uma linha de montagem em uma fábrica fria e cinza. <span class="text-emphasis">Nós enxergamos além da automação; </span>nós buscamos a <span class="text-emphasis">essência.</span> Para nós, a construção de um instrumento é um ritual. Cada curva é esculpida para se fundir perfeitamente ao corpo do músico. Cada circuito magnético é projetado e testado com precisão cirúrgica para capturar até a mais sutil das intenções e dinâmicas da sua palhetada. Cada pedaço de madeira não é apenas matéria-prima, mas um organismo vivo, selecionado a dedo por sua ressonância, densidade e caráter acústico. Tudo isso é orquestrado em nossa oficina com uma única e inabalável obsessão: a <span class="text-emphasis">excelência absoluta.</span></p>
                </div>
                <AboutImages/> 
            </div>
        </div>
        
    )
}