"use client";
import { useEffect, useState } from "react";
import "./login.css"

import { useRouter } from "next/navigation";

const Login = () => {

    const router = useRouter();

    const [usuarios, setUsuarios] = useState([
        { id: 1, nome: 'Alice', email: "alice@email.com", senha: 123456 },
        { id: 2, nome: 'Bob', email: "bob@email.com", senha: 123654 }
    ]);

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    // useEffect(() => {
    //     console.log("teste")
    // }, [email])

    function ValidarLogin(e) {
        e.preventDefault();
        const usuarioEncontrado = usuarios.find(
            (u) => u.email === email && u.senha == senha
        );
        if(usuarioEncontrado){
            console.log("eba deu certo!🤗");

            router.push("/cadastroProduto");
        }else{
            console.log("não deu bom! 😥")
        }
    }

    return (
        <main className="main_login">
            <img src="../imgs/hamburgui-bonito.png"
                alt="Hambúrguer com ingredientes separados em camadas flutuantes, incluindo pão com gergelim, pepino, empanado, bacon, queijo derretido, carne grelhada, cebola roxa, tomate e alface sobre fundo escuro."/>
                <div className="formulario">
                    <h1>Login</h1>
                    <form onSubmit={ValidarLogin}>
                        <div className="campo_form">
                            <label for="email">E-mail</label>
                            <input type="email" name="email" id="email"
                            value={email} onChange={(e) => setEmail(e.target.value)}/>
                            {/* {console.log(email)} */}
                        </div>
                        <div className="campo_form">
                            <label for="senha">Senha</label>
                            <input type="password" name="senha" id="senha"
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}/>
                        </div>
                        <a href="">Esqueceu sua senha?</a>

                        <button type="submit">Entrar</button>
                    </form>
                </div>
        </main>
    )
}

export default Login;