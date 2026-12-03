import { useState } from 'react'
import Icone from '../Icone/Icone.jsx'

function Header({ usuario, tema, onAlternarTema }) {
    const [menuAberto, setMenuAberto] = useState(false)

  function fecharMenu() {
    setMenuAberto(false)
  }
    return(
        <header className="cabecalho">
            <div className="container cabecalho__linha">
                <a className="logo" href="#topo">
                    -/{usuario}
                    <span>-</span>
                </a>
                <button
                type="button"
                className="menu-botao"
                onClick={() => setMenuAberto(!menuAberto)}
                aria-expanded={menuAberto}
                aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}>
    
                    <Icone nome={menuAberto ? 'fechar' : 'menu'} />
                </button>

                <nav className={menuAberto ? 'menu menu--aberto' : 'menu'}>
                  <a className="menu__link" href="#sobre" onClick={fecharMenu}>
                   sobre
                  </a>
                  <a className="menu__link" href="#projetos" onClick={fecharMenu}>
                    projetos
                  </a>
                  <a className="menu__link" href="#contato" onClick={fecharMenu}>
                  contato
                  </a>
              </nav>
              <button
                type="button"
                className="botao-tema"
                onClick={onAlternarTema}
                aria-label={tema === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
                aria-pressed={tema === 'light'}
              >
                <Icone nome={tema === 'dark' ? 'sol' : 'lua'} />
                <span className="botao-tema__rotulo">
                  {tema === 'dark' ? 'Modo claro' : 'Modo escuro'}
                </span>
              </button>
            </div>    
        </header>
    )
}
export default Header