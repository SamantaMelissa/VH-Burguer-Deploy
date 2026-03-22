"use client";

import Header from "@/components/header/header";
import { useEffect, useState } from "react";
import CardProduto from "@/components/cardProduto/cardProduto";

import "./cadastroProduto.css"
const CadastroProduto = () => {

    const [produtos, setProdutos] = useState([]);

    const [nomeProduto, setNomeProduto] = useState("");
    const [descProduto, setDescProduto] = useState("");
    const [precoProduto, setPrecoProduto] = useState("");
    const [imagemFile, setImagemFile] = useState(null);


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

    function listarProdutos() {
        setProdutos(produtosReais);
    }

    useEffect(() => {
        listarProdutos();
    }, [])

    function cadastrarProdutos(e) {

        e.preventDefault();
        
        if(nomeProduto && descProduto && precoProduto && imagemFile){
            const novoProduto = {
                id: Date.now(),
                nome: nomeProduto,
                descricao: descProduto,
                preco: Number(precoProduto),
                imagem: URL.createObjectURL(imagemFile)
            }

            setProdutos((prev) => [novoProduto, ...prev]);

            setNomeProduto("");
            setDescProduto("");
            setPrecoProduto("");
            setImagemFile(null);

            alert("Cadastro realizado com sucesso!")
        }else{
            alert("Preencha todos os campos!");
        }
    }

    return (
        <>
            <Header showIcon={true} />
            <section className="cad_produto">
                <div className="layout_grid container_flex_cad_produto">
                    <h2>Cadastre um produto</h2>
                    <form onSubmit={cadastrarProdutos}>
                        <div className="campos_cad">
                            <div className="campo_cad">
                                <label htmlFor="nomeProduto">Nome do produto</label>
                                <input type="text" name="nomeProduto"
                                    value={nomeProduto}
                                    onChange={(e) => setNomeProduto(e.target.value)}
                                />
                            </div>
                            <div className="campo_cad">
                                <label htmlFor="descProduto">Descrição</label>
                                <input type="text" name="descProduto"
                                    value={descProduto}
                                    onChange={(e) => setDescProduto(e.target.value)}
                                />
                            </div>
                            <div className="campo_cad">
                                <label htmlFor="precoProduto">Preço(R$)</label>
                                <input type="number" name="precoProduto"
                                    value={precoProduto}
                                    onChange={(e) => setPrecoProduto(e.target.value)} />
                            </div>
                            <div className="campo_cad">
                                <label htmlFor="imagemProduto">Imagem</label>
                                <input type="file" name="imagemProduto" accept="image/*"
                                    onChange={(e) => setImagemFile(e.target.files?.[0] ?? null)}
                                />
                            </div>
                        </div>
                        <button type="submit">Adicionar produto</button>
                    </form>
                </div>
            </section>
            <section className="cardapio" id="cardapio">
                <div className="layout_grid container_flex_cardapio">
                    <h2>Cardápio</h2>
                    <div className="filtros">
                        <select
                            className="select_filtro"
                        >
                            <option value="">Ordenar por preço</option>
                            <option value="menor">Menor preço</option>
                            <option value="maior">Maior preço</option>
                        </select>
                    </div>
                    <div className="cards_produtos">
                        {produtos.length ? (
                            produtos.map((p) => {
                                return (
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
        </>
    )
}

export default CadastroProduto;