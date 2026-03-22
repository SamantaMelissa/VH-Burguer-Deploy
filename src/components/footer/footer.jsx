import "./footer.css"

const Footer = () => {
    return (
        <footer className="footer_home" id="contatos">
            <div className="layout_grid container_flex_footer">
                <div className="footer_icons">
                    <span>VH Burguer</span>
                    <div className="icons">
                        <img src="../imgs/tiktok.png" alt="" />
                        <img src="../imgs/face.png" alt="" />
                        <img src="../imgs/insta.png" alt="" />
                        <img src="../imgs/youtube.png" alt="" />
                    </div>
                </div>
                <div className="linha"></div>
                <p>Copyright © 2025 VH Burguer | Todos os direitos reservados</p>
            </div>
        </footer>
    )
}

export default Footer;