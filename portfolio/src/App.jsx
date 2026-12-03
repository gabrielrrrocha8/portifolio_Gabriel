import ListaProjetos from "./components/ListaProjetos/ListaProjetos.jsx"
import Header from "./components/Header/Header"
import Hero from "./components/Hero/Hero.jsx"
import { perfil } from "./data/perfil.js"
import Formacao from './components/Formacao/Formacao.jsx'
import { projetos } from './data/projetos.js'
import { coresDasTecnologias } from './data/tecnologias.js'
import Footer from './components/Footer/Footer.jsx'
import Secao from './components/Secao/Secao.jsx'
import Perfil from './components/Perfil/Perfil.jsx'
import Card from './components/Card/Card.jsx'
import Badge from './components/Badge/Badge.jsx'
import CardProjeto from './components/CardProjeto/CardProjeto.jsx'
import Icone from './components/Icone/Icone.jsx'
import { useEffect, useLayoutEffect, useState } from 'react'
import {
  siCss,
  siGit,
  siHtml5,
  siJavascript,
  siPython,
  siReact,
} from 'simple-icons'

const iconesDasTecnologias = {
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  Python: siPython,
  Git: siGit,
  React: siReact,
}

function carregarTema() {
  try {
    return window.localStorage.getItem('portfolio-tema') === 'light'
      ? 'light'
      : 'dark'
  } catch (erro) {
    console.warn('Não foi possível carregar a preferência de tema.', erro)
    return 'dark'
  }
}

function App() {
  const [tema, setTema] = useState(carregarTema)

  useEffect(()=>{
    document.title = `${perfil.nome} - Portfolio`
  },[])

  useLayoutEffect(() => {
    document.documentElement.dataset.tema = tema

    try {
      window.localStorage.setItem('portfolio-tema', tema)
    } catch (erro) {
      console.warn('Não foi possível salvar a preferência de tema.', erro)
    }
  }, [tema])

  function alternarTema() {
    setTema((temaAtual) => temaAtual === 'dark' ? 'light' : 'dark')
  }

  return (
    <>
      <Header
        usuario={perfil.usuario}
        tema={tema}
        onAlternarTema={alternarTema}
      />
      <main>
        <Hero
          nome={perfil.nome}
          cargo={perfil.cargo}
          hero={perfil.hero}
          cidade={perfil.cidade} />

        <Secao id="sobre">
          <p className="etiqueta-secao">01 / sobre</p>
          <h2 className="secao__titulo">Quem sou eu</h2>
          <div className="sobre">
            <Perfil
              nome={perfil.nome}
              cidade={perfil.cidade}
              resumo={perfil.resumo}
              bio={perfil.bio}
            />
                        <Card>
              <h3 className="rotulo">Habilidades</h3>
              <div className="lista-etiquetas lista-etiquetas--grande">
                {perfil.habilidades.map((habilidade) => (
                  <Badge
                    key={habilidade}
                    texto={habilidade}
                    cor={coresDasTecnologias[habilidade]}
                    icone={iconesDasTecnologias[habilidade]}
                  />
                ))}
              </div>
            </Card>
          </div>
        </Secao>

        <Secao id="projetos">
          <p className="etiqueta-secao">03 / projetos</p>
          <h2 className="secao__titulo">Projetos</h2>
          <ListaProjetos  projetos = {projetos}/>
        </Secao>

        <Secao id="contato">
          <div className="chamada">
            <div className="chamada__texto">
              <h2>
                Vamos <span>conversar?</span>
              </h2>
              <p>Estou em busca do primeiro estágio. Me mande uma mensagem!</p>
            </div>
            <a
              className="botao botao--primario"
              href={`mailto:${perfil.email}`}
            >
              mandar e-mail <Icone nome="seta" tamanho={18} />
            </a>
          </div>
        </Secao>
        <Secao id="formacao" alternada>
          <p className="etiqueta-secao">02 / formação</p>
          <h2 className="secao__titulo">Onde estudei</h2>
          <Formacao itens={perfil.formacao} />
        </Secao>

      </main>
      <Footer nome={perfil.nome} email={perfil.email} />
    </>
  )
}

export default App