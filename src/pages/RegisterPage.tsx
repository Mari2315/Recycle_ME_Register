import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Definições de Tipos: Apenas o tipo de cadastro permanece
type CadastroType = 'pf' | 'pj';

function RegisterPage() {
    const [showPassword, setShowPassword] = useState(false);
    
    // 1. ESTADOS DE CONTROLE: Foco apenas em PF/PJ
    const [cadastroType, setCadastroType] = useState<CadastroType>('pf'); // Padrão: Pessoa Física

    // Estados de PF
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    // Estados de PJ
    const [cnpj, setCnpj] = useState('');
    const [razaoSocial, setRazaoSocial] = useState('');

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setLoading(true);
        setError(null);

        // COLETA DOS DADOS CONFORME TIPO
        let bodyData: { [key: string]: any } = { 
            email, 
            password, 
            type: cadastroType,
        };

        if (cadastroType === 'pf') {
            bodyData = { ...bodyData, name };
        } else {
            bodyData = { ...bodyData, cnpj, razaoSocial };
        }

        try {
            const response = await fetch('http://localhost:3000/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bodyData),
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || 'Erro ao tentar cadastrar');
            }

            alert('Cadastro realizado com sucesso! Faça login para continuar.');
            navigate('/login', { replace: true });

        } catch (err: unknown) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('Ocorreu um erro desconhecido.');
            }
        } finally {
            setLoading(false);
        }
    };

    // Componente de Input Reutilizável (inalterado)
    const InputField = ({ id, label, value, onChange, placeholder, type = 'text', required = true, iconClass = 'fa-user' }: any) => (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
            <div className="mt-1 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i className={`fas ${iconClass} text-gray-400`}></i></div>
                <input type={type} id={id} name={id} required={required} placeholder={placeholder}
                    className="block w-full pl-10 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green"
                    value={value}
                    onChange={onChange}
                />
            </div>
        </div>
    );

    return (
        // Manter max-w-6xl para a largura
        <main className="min-h-screen flex items-center justify-center bg-brand-cream dark:bg-brand-dark p-6">
            <div className="max-w-6xl w-full grid md:grid-cols-2 rounded-2xl shadow-2xl overflow-hidden bg-white dark:bg-gray-900 border-t border-l border-gray-100 dark:border-gray-700/50 border-b border-r border-gray-300 dark:border-black/20">

                <div className="hidden md:block">
                    <img
                        src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1913&auto=format&fit=crop"
                        alt="Mãos a segurar um punhado de terra com uma planta a brotar"
                        className="w-full h-full object-cover"
                    />
                </div>

                <div className="p-8 md:p-12">
                    <div className="text-center mb-8">
                        <Link to="/" className="inline-block text-2xl font-extrabold tracking-tighter text-brand-dark dark:text-white">
                            RECYCLE_ME
                        </Link>
                        <h1 className="mt-4 text-3xl font-bold text-brand-dark dark:text-white">Crie sua Conta</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-2">Comece sua jornada de sustentabilidade hoje!</p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        {error && (
                            <div className="bg-red-100 dark:bg-red-900/50 border border-red-400 text-red-700 dark:text-red-300 px-4 py-3 rounded-md relative mb-4" role="alert">
                                <span className="block sm:inline">{error}</span>
                            </div>
                        )}
                        {/* MUDANÇA 1: Usando space-y-4 para reduzir o espaçamento vertical entre os grupos */}
                        <div className="space-y-4"> 
                            
                            {/* SELEÇÃO DO TIPO DE CONTA (PESSOAL OU EMPRESA) - Mantida */}
                            <div className="flex justify-around bg-gray-50 dark:bg-gray-800 p-2 rounded-lg">
                                <button 
                                    type="button" 
                                    onClick={() => setCadastroType('pf')}
                                    className={`flex-1 py-2 rounded-md transition-colors duration-200 ${
                                        cadastroType === 'pf' 
                                        ? 'bg-brand-green text-white font-semibold shadow-md' 
                                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    }`}
                                >
                                    Conta Pessoal
                                </button>
                                <button 
                                    type="button" 
                                    onClick={() => setCadastroType('pj')}
                                    className={`flex-1 py-2 rounded-md transition-colors duration-200 ${
                                        cadastroType === 'pj' 
                                        ? 'bg-brand-green text-white font-semibold shadow-md' 
                                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                                    }`}
                                >
                                    Conta de Empresa
                                </button>
                            </div>
                            
                            {/* MUDANÇA 2: Agrupando Email e Senha em colunas (grid md:grid-cols-2) */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <InputField 
                                    id="email" 
                                    label="Email" 
                                    type="email" 
                                    placeholder="seu@email.com" 
                                    value={email} 
                                    onChange={(e: any) => setEmail(e.target.value)}
                                    iconClass="fa-envelope"
                                />
                                
                                {/* Bloco Senha */}
                                <div>
                                    <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Senha</label>
                                    <div className="mt-1 relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i className="fas fa-lock text-gray-400"></i></div>
                                        <input type={showPassword ? 'text' : 'password'} id="password" name="password" required placeholder="Crie uma senha segura"
                                            className="block w-full pl-10 pr-10 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-brand-green focus:border-brand-green"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-brand-green">
                                            <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                        </button>
                                    </div>
                                </div>
                            </div> {/* Fim do grid de Email e Senha */}
                            
                            {/* CAMPOS ESPECÍFICOS PARA PESSOA FÍSICA (Mantido em coluna única) */}
                            {cadastroType === 'pf' && (
                                <InputField 
                                    id="name" 
                                    label="Seu Nome Completo" 
                                    placeholder="Seu nome" 
                                    value={name} 
                                    onChange={(e: any) => setName(e.target.value)}
                                    iconClass="fa-user"
                                />
                            )}

                            {/* MUDANÇA 3: Agrupando Razão Social e CNPJ em colunas (grid md:grid-cols-2) */}
                            {cadastroType === 'pj' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <InputField 
                                        id="razaoSocial" 
                                        label="Nome da Empresa (Razão Social)" 
                                        placeholder="Ex: Recycle Me Sustentabilidade Ltda" 
                                        value={razaoSocial} 
                                        onChange={(e: any) => setRazaoSocial(e.target.value)}
                                        iconClass="fa-building"
                                    />
                                    <InputField 
                                        id="cnpj" 
                                        label="CNPJ" 
                                        placeholder="00.000.000/0000-00" 
                                        value={cnpj} 
                                        onChange={(e: any) => setCnpj(e.target.value)}
                                        iconClass="fa-file-alt"
                                    />
                                </div>
                            )}

                            {/* Botão de Cadastro (Mantido) */}
                            <div>
                                <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-base font-bold text-white bg-brand-green hover:scale-105 transform transition-all duration-300 btn-glow-green focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-green disabled:opacity-50 disabled:cursor-not-allowed">
                                    {loading ? 'Cadastrando...' : 'Cadastrar'}
                                </button>
                            </div>
                        </div>
                    </form>
                    
                    <div className="mt-8 text-center">
                        <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
                            Já tem uma conta?{' '}
                            <Link to="/login" className="font-medium text-brand-green hover:underline">Faça Login</Link>
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default RegisterPage;