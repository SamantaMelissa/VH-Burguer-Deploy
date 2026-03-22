import "./cardProduto.css"

const CardProduto = (props) => {
    return (
        <div class="card_produto" key={props.id}>
            <img src={"../imgs/"+ props.imagem} alt={props.nome}/>
                <p class="titulo_produto">{props.nome}</p>
                <p class="desc_produto">{props.desc}</p>
                <p class="valor_produto">{props.valor}</p>
        </div>
    )
}

export default CardProduto;