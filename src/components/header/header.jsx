import "./header.css"
import Link from "next/link";

const Header = (props) => {
    return (
        <header className="header_home">
            <div className="layout_grid container_header">
                <img src="../imgs/Logo VH Burguer.svg" alt="Logo do VH Burguer que contém como plano de fundo um hamburguer"
                    className="logo_vhburguer" />
                {props.showLogin && (
                    <nav className="link_nav_header">
                        <a href="">Cardápio</a>
                        <a href="">Unidades</a>
                        <a href="">Contato</a>
                        <Link href="/login">Login</Link>
                    </nav>
                )}
                {props.showIcon && (
                    <button className="btn_sair" type="button" >
                        <img className="btn_img_sair" src="../imgs/opcao-de-sair.svg" alt="Opção de sair da conta." />
                    </button>
                )}
            </div>
        </header>
    )
}

export default Header;