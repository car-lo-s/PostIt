import { useState } from 'react';
import logo from './assets/logo.png';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

interface Login {
    email: string;
    senha: string;
}

interface Cadastro {
    email: string;
    senha: string;
    nome: string;
}

export const Login = () => {
    const [cadastro, setCadastro] = useState<Cadastro>({
        nome: "",
        email: "",
        senha: ""
    });

    const [telaLogin, setTelaLogin] = useState<boolean>(true);

    const [login, setLogin] = useState<Login>({
        email: "",
        senha: ""
    });

    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await axios.post("https://localhost:7158/api/Usuario/login", {
                email: login.email,
                senha: login.senha
            });

            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
            }

            if (response.data.usuario) {
                localStorage.setItem("usuario", JSON.stringify(response.data.usuario));
            }

            navigate("/quadro");

        } catch (error: any) {
            alert("Usuário ou senha incorretos!");
        }
    };

    const handleCadastro = async () => {

        if (!cadastro.nome.trim() || !cadastro.email.trim() || !cadastro.senha.trim()) {
            alert("Preencha todos os campos!");
            return;
        }

        if (!cadastro.email.includes("@") || !cadastro.email.includes(".")) {
            alert("Email inválido!");
            return;
        }

        try {
            await axios.post("https://localhost:7158/api/Usuario/cadastrar", {
                email: cadastro.email,
                nome: cadastro.nome,
                senha: cadastro.senha
            });

            alert("Cadastro realizado com sucesso!");
            setTelaLogin(true);

        } catch (error: any) {
            alert("Erro ao cadastrar usuário!");
        }
    };

    return (
        <div className="flex flex-col items-center justify-center shadow-lg rounded-xl bg-white h-[550px] w-[450px]">

            {/* LOGO CENTRALIZADA */}
            <div className="flex flex-col items-center justify-center h-[120px] w-[120px] mt-3">
                <img src={logo} alt="logo" className="logo" />
            </div>

            {telaLogin ? (
                <div className="flex flex-col items-center">

                    <div className='flex flex-col w-80 mt-6'>
                        <label className='font-medium mb-1 text-gray-700'>Email:</label>
                        <input
                            type="text"
                            className='border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            value={login.email}
                            onChange={(e) =>
                                setLogin({ ...login, email: e.target.value })
                            }
                        />
                    </div>

                    <div className='flex flex-col w-80 mt-3'>
                        <label className='font-medium mb-1 text-gray-700'>Senha:</label>
                        <input
                            type="password"
                            className='border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            value={login.senha}
                            onChange={(e) =>
                                setLogin({ ...login, senha: e.target.value })
                            }
                        />
                    </div>

                    <div className='cursor-pointer text-[#0000EE] mt-3' onClick={() => setTelaLogin(false)}>
                        Cadastrar novo usuário.
                    </div>

                    <div className='mt-3 w-80'>
                        <input
                            type="button"
                            value="Entrar"
                            className='w-full bg-[#3ac0d5] text-white p-3 rounded-lg hover:bg-[#007287] transition cursor-pointer'
                            onClick={handleLogin}
                        />
                    </div>
                </div>
            ) : (
                <div className="flex flex-col items-center">

                    <div className='flex flex-col w-80 mt-6'>
                        <label className='font-medium mb-1 text-gray-700'>Nome:</label>
                        <input
                            type="text"
                            className='border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            value={cadastro.nome}
                            onChange={(e) =>
                                setCadastro({ ...cadastro, nome: e.target.value })
                            }
                        />
                    </div>

                    <div className='flex flex-col w-80'>
                        <label className='font-medium mb-1 text-gray-700'>Email:</label>
                        <input
                            type="text"
                            className='border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            value={cadastro.email}
                            onChange={(e) =>
                                setCadastro({ ...cadastro, email: e.target.value })
                            }
                        />
                    </div>

                    <div className='flex flex-col w-80 mt-3'>
                        <label className='font-medium mb-1 text-gray-700'>Senha:</label>
                        <input
                            type="password"
                            className='border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            value={cadastro.senha}
                            onChange={(e) =>
                                setCadastro({ ...cadastro, senha: e.target.value })
                            }
                        />
                    </div>

                    <div className='cursor-pointer text-[#0000EE] mt-3' onClick={() => setTelaLogin(true)}>
                        Voltar para o login.
                    </div>

                    <div className='mt-3 w-80'>
                        <input
                            type="button"
                            value="Cadastrar"
                            className='w-full bg-[#3ac0d5] text-white p-3 rounded-lg hover:bg-[#007287] transition cursor-pointer'
                            onClick={handleCadastro}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};
