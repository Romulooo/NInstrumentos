import './Footer.css';
import logoImg from '../../assets/Icons/Logo.svg';
import facebookIcon from "../../assets/Icons/Facebook.svg";
import linkedinkIcon from "../../assets/Icons/LinkedIn.svg";
import instaIcon from "../../assets/Icons/Insta.svg";

export default function Footer(){
    return (
        <footer>
            <div class="mark">
                <img src={logoImg} alt="logo" class="logo"/>
                <h3>NInstrumentos</h3>
            </div>
            <div class="fast-acess">
                <h4>Acesso Rápido</h4>
                <a href="#home">Inicio</a>
                <a href="#products">Produtos</a>
                <a href="#about">Sobre Nós</a>
                <a href="#qualities">Vantagens</a>
                <a href="#clients">Clientes</a>
            </div>
            <div class="contact">
                <h4>Contato</h4>
                <a>Contate-nos</a>
                <a>Política de privacidade</a>
                <a>Termos</a>
            </div>
            <div class="social">
                <h4>Redes</h4>
                <div className='network'>
                    <img src={linkedinkIcon} alt="" />
                    <img src={instaIcon} alt="" />
                    <img src={facebookIcon} alt="" />
                </div>
            </div>
        </footer>
    )
}