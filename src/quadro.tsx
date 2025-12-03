import { useEffect, useState } from "react";
import axios from "axios";

interface Nota {
  id: number;
  titulo: string;
  conteudo: string;
  dataCriacao: string;
  prioridade: string;
}
interface NotaAux {
  titulo: string;
  conteudo: string;
  dataCriacao: string;
   prioridade: string;
}

export const Quadro = () => {
  const [zoom, setZoom] = useState<number>(100);
  const [pesquisa, setPesquisa] = useState<string>("");
  const [notas, setNotas] = useState<Nota[]>([]);
  const [procurar, setProcurar] = useState<boolean>(false);
  const [ordenarAZ, setOrdenarAZ] = useState<boolean>(false);
  const [addNota, setAddNota] = useState<boolean>(false);
  const [notaAux, setNotaAux] = useState<NotaAux>({
    titulo: "",
    conteudo: "",
    prioridade: "baixa",
    dataCriacao: "",
  });


  useEffect(()=>{
    notas.map((a)=>{
      console.log(a)
    })
  },[notas])
  useEffect(()=>{
    console.log(notaAux)
  },[notaAux])

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get("https://localhost:7158/api/Nota/minhas", {
        headers: {
          Authorization: "Bearer " + token,
        },
      })
      .then((response) => {
        setNotas(response.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  const ZoomTela = (a: number) => {
    setZoom((prev) => {
      const novo = prev + a;
      if (novo < 60) return 60;
      if (novo > 100) return 100;
      return novo;
    });
  };

  const handlePesquisa = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPesquisa(e.target.value);
  };

  const pesquisar = () => {
    if (pesquisa.trim() === "") {
      setProcurar(false);
    } else {
      setProcurar(true);
    }
  };

  const apagarNota = async (id: number) => {
    try {
      await axios.delete(`https://localhost:7158/api/Nota/${id}`, {
        headers: {
          Authorization: "Bearer " + token,
        },
      });

      // Remove do estado depois de excluir no servidor
      setNotas((prev) => prev.filter((nota) => nota.id !== id));
    } catch (error) {
      console.error("Erro ao deletar nota:", error);
    }
  };

  // 🔎 FILTRAR SE ESTIVER PROCURANDO
  let listaFinal = procurar
    ? notas.filter(
        (n) =>
          n.titulo.toLowerCase().includes(pesquisa.toLowerCase()) ||
          n.conteudo.toLowerCase().includes(pesquisa.toLowerCase())
      )
    : [...notas];

  // 🔤 ORDENAR A-Z
  if (ordenarAZ) {
    listaFinal.sort((a, b) => a.titulo.localeCompare(b.titulo));
  }



  const enviarNota = async()=>{
    try {
    const nova = {
      titulo: notaAux.titulo,
      conteudo: notaAux.conteudo,
      prioridade: notaAux.prioridade,
      dataCriacao: new Date().toISOString()
    };

    const response = await axios.post(
      "https://localhost:7158/api/Nota",
      nova,
      {
        headers: {
          Authorization: "Bearer " + token,
        },
      }
    );

    // adiciona a nota nova na lista sem recarregar
    setNotas((prev) => [...prev, response.data]); 

    // limpa o formulário
    setNotaAux({
      titulo: "",
      conteudo: "",
      prioridade: "baixa",
      dataCriacao: "",
    });

    // fecha o modal
    setAddNota(false);

  } catch (error) {
    console.error("Erro ao criar nota:", error);
  }
  }

  return (
    <div className="h-dvh w-full bg-white flex flex-col">
      {/* TOPO */}
      <div className="w-full bg-[#3c3c3c] h-30 flex justify-center items-center relative">
        <div className="relative w-80">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 z-10 cursor-pointer">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              onClick={pesquisar}
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </span>

          <input
            onChange={handlePesquisa}
            type="text"
            placeholder="Pesquisar..."
            className="h-[50px] w-full pl-10 pr-4 py-2 rounded-xl bg-white/20 text-white placeholder-white/60
               focus:outline-none focus:ring-2 focus:ring-white/40 transition-all duration-200"
          />
        </div>

        {/* ZOOM */}
        <div className="text-2xl absolute top-8 right-10 w-34 h-11 bg-white flex flex-row justify-center items-center rounded-md">
          <span
            className="cursor-pointer absolute left-3 select-none p-1"
            onClick={() => ZoomTela(-10)}
          >
            -
          </span>
          <span className="select-none"> {zoom} </span>
          <span
            className="cursor-pointer absolute right-3 select-none p-1"
            onClick={() => ZoomTela(10)}
          >
            +
          </span>
        </div>
      </div>

      <div className="w-full h-dvh flex">
        {/* LATERAL */}
        <aside className="w-1/6 flex flex-col items-center">
          <h1 className="text-3xl mt-10">Ordenar:</h1>
          <div className="flex flex-row justify-center mt-5 items-center">
            <input
              type="checkbox"
              className="mr-2 w-4 h-4"
              checked={ordenarAZ}
              onChange={() => setOrdenarAZ(!ordenarAZ)}
            />
            <label className="text-lg">A → Z</label>
          </div>
        </aside>

        {/* LISTA DE NOTAS */}
        <section className="fundo w-5/6 flex flex-row flex-wrap">
          {listaFinal.map((a: Nota) => (
            <div
              key={a.id}
              style={{
                height: `${zoom + 80}px`,
                width: `${zoom + 200}px`,
                fontSize: `${zoom / 10 + 8}px`,
              }}
              className={`bg-white p-4 rounded-2xl m-10 relative shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 cursor-pointer ${a.prioridade}`}
            >
              <h2 className="font-semibold text-gray-800 mb-1">{a.titulo}</h2>

              <p className="text-gray-600 mb-3 line-clamp-2">{a.conteudo}</p>

              <p className="text-xs text-gray-400 mt-auto">
                Criado em: {a.dataCriacao}
              </p>
              <div
                className="absolute top-2 right-2"
                onClick={() => apagarNota(a.id)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="25"
                  height="25"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#dc3545"
                  stroke-width="2.5"
                  stroke-linecap="square"
                  stroke-linejoin="bevel"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="15" y1="9" x2="9" y2="15"></line>
                  <line x1="9" y1="9" x2="15" y2="15"></line>
                </svg>
              </div>
            </div>
          ))}
        </section>
      </div>
      <div
        className="absolute bottom-5 right-5 cursor-pointer"
        onClick={() => (addNota ? setAddNota(false) : setAddNota(true))}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="44"
          height="44"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="square"
          stroke-linejoin="bevel"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="16"></line>
          <line x1="8" y1="12" x2="16" y2="12"></line>
        </svg>
      </div>
      {addNota && (
        <section
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
             bg-white p-6 rounded-2xl shadow-xl w-[320px] h-[380px] flex flex-col gap-5 "
        >
          <div
            className="absolute top-2 right-2 cursor-pointer"
            onClick={() => (addNota ? setAddNota(false) : setAddNota(true))}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="25"
              height="25"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#dc3545"
              stroke-width="3"
              stroke-linecap="square"
              stroke-linejoin="bevel"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="15" y1="9" x2="9" y2="15"></line>
              <line x1="9" y1="9" x2="15" y2="15"></line>
            </svg>
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="titulo"
              className="text-sm font-semibold text-gray-700"
            >
              Título
            </label>
            <input
              type="text"
              name="titulo"
              className="mt-1 border border-gray-300 rounded-lg px-3 py-2 
                 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) =>
                setNotaAux({ ...notaAux, titulo: e.target.value })
              }
            />
          </div>

          <div className="flex flex-col">
            <label
              htmlFor="conteudo"
              className="text-sm font-semibold text-gray-700"
            >
              Conteúdo
            </label>
            <input
              type="text"
              name="conteudo"
              className="mt-1 border border-gray-300 rounded-lg px-3 py-2 
                 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) =>
                setNotaAux({ ...notaAux, conteudo: e.target.value })
              }
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-semibold text-gray-700">
              Prioridade
            </label>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 mt-1 
                 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) =>
                setNotaAux({ ...notaAux, prioridade: e.target.value })
              }
            >
              <option value="baixa">Baixa</option>
              <option value="media">Média</option>
              <option value="alta">Alta</option>
            </select>
          </div>

          <button
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium
               hover:bg-blue-700 active:bg-blue-800 transition-all cursor-pointer"
               onClick={enviarNota}
          >
            Enviar
          </button>
        </section>
      )}
    </div>
  );
};
