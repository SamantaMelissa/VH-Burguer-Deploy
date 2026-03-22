
"use client"
import Header from "@/components/header/header";
import CardProduto from "@/components/cardProduto/cardProduto";
import "./home.css"
import { useEffect, useState } from "react";

const Home = () => {

  const [produtos, setProdutos] = useState([]);

  const produtosReais = [
    {
      id: 1,
      nome: "VH Classic Burguer",
      descricao: "Pão brioche, hambúrguer bovino de 150g, queijo cheddar, alface, tomate e molho especial da casa.",
      preco: 28.9,
      imagem: "../imgs/burguer-classic.png"
    },
    {
      id: 2,
      nome: "VH Bacon Supreme",
      descricao: "Hambúrguer bovino de 180g, cheddar cremoso, bacon crocante em fatias e maionese defumada.",
      preco: 34.9,
      imagem: "../imgs/burguer-bacon.png"
    },
    {
      id: 3,
      nome: "VH Chicken Crispy",
      descricao: "Filé de frango empanado, queijo prato, alface americana e molho ranch no pão australiano.",
      preco: 29.9,
      imagem: "../imgs/burguer-frango.png"
    }
  ];

  function listarProdutos(){
    setProdutos(produtosReais);
  }

  useEffect(() => {
    listarProdutos();
  }, []);

  return (
    <>
      <Header showLogin={true} />
      <section className="banner_hamburguer">
        <div className="layout_grid container_flex_section">
          <h1>Bem-vindo ao VH Burguer</h1>
          <img
            src="../imgs/foto de hamburgueres.png"
            alt="Três hamburgueres com carne, queijo, salada e bacon."
          />
          <div className="botoes_banner_hamburguer">
            <button className="btn_atendimento">Chamar atendente</button>
            <button className="btn_cardapio">Ver cardárpio</button>
          </div>
        </div>
      </section>
      <section className="cardapio_cliente" id="cardapio">
        <div className="layout_grid container_flex_cardapio_cliente">
          <h2>Cardápio</h2>
          <div className="cards_produtos">
            {produtos.length ? (
              produtos.map((p) => {
                return(
                  <CardProduto
                    id={p.id}
                    imagem={p.imagem}
                    nome={p.nome}
                    desc={p.descricao}
                    valor={p.preco} />
                )
              })
            ) : (
                <p>Nenhum produto cadastrado.</p>
            )}
          </div>
        </div>
      </section>
      <section className="contato" id="contatos">
        <div className="layout_grid container_flex_contato">
          <h2>Contato</h2>
          <form className="htmlForm_contato">
            <div className="htmlForm_campos">
              <div className="campo_esquerda">
                <div className="campo">
                  <label htmlFor="nome">Nome</label>
                  <input type="text" id="nome" placeholder="Nome completo" />
                </div>
                <div className="campo">
                  <label htmlFor="email">E-mail</label>
                  <input type="email" id="email" placeholder="email@exemplo.com" />
                </div>
              </div>
              <div className="campo_direita">
                <div className="campo">
                  <label htmlFor="observacao">Observação</label>
                  <textarea id="observacao" placeholder="Nome completo"></textarea>
                </div>
              </div>
            </div>
            <button type="submit" className="btn_contato">Entrar</button>
          </form>
        </div>
      </section>
      <section className="unidades" id="unidades">
        <div className="layout_grid container_flex_unidades">
          <img
            src="../imgs/Rectangle 20.png"
            alt="Interior de uma lanchonete à noite, com mesas e bancos estofados vermelhos, iluminação quente e janelas de vidro refletindo o ambiente."
          />
          <div className="texto_unidades">
            <h2>Unidades</h2>
            <ul className="lista_unidades">
              <li>Centro - Av. Aurora, 742</li>
              <li>Jardim - Av. das Palmeiras, 1280</li>
              <li>Norte - Av. Horizonte, 305</li>
              <li>Sul - Av. Nova Esperança, 910</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home;