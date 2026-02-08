export default function Home() {
  return (
    <div className="page">
      <main className="sheet">
        <header className="hero">
          <div className="hero-top">
            <div>
              <div className="eyebrow">PROJETO DE SOFTWARE</div>
              <h1 className="title">Aula Prática - Metodologia SCRUM</h1>
              <p className="subtitle">
                Documento de planejamento para uma funcionalidade mínima de
                Micro-Reconhecimento.
              </p>
            </div>
          </div>
          <div className="pill-row">
            <span className="pill">Disciplina: Projeto de Software</span>
            <span className="pill">Unidade: U2</span>
            <span className="pill">Aula: A2 - SCRUM</span>
          </div>
        </header>

        <section className="info-grid">
          <div className="info-card">
            <h2>Aluno</h2>
            <p>Emanuel Inácio Pereira</p>
          </div>
          <div className="info-card">
            <h2>Curso</h2>
            <p>Análise e Desenvolvimento de Sistemas (ADS)</p>
          </div>
          <div className="info-card">
            <h2>Instituição</h2>
            <p>Faculdade Anhanguera</p>
          </div>
          <div className="info-card">
            <h2>Polo</h2>
            <p>Ribeirão das Neves</p>
          </div>
        </section>

        <div className="content-grid">
          <div className="main-col">
            <section className="section-card" id="product-backlog">
              <div className="section-title">
                <span>1.</span>
                <h2>Criação do Product Backlog (Priorizado)</h2>
              </div>
              <ol className="list">
                <li>
                  Envio de Reconhecimento Básico - Permite ao colaborador enviar
                  um badge de reconhecimento a outro colega.
                </li>
                <li>
                  Seleção de Usuário Destinatário - Possibilita a escolha do
                  colaborador que receberá o reconhecimento.
                </li>
                <li>
                  Catálogo de Badges Simples - Disponibiliza badges pré-definidos
                  para reconhecimento.
                </li>
                <li>
                  Notificação de Recebimento - Informa ao usuário quando um
                  badge é recebido.
                </li>
                <li>
                  Visualização do Histórico Pessoal - Exibe os reconhecimentos
                  recebidos.
                </li>
              </ol>
            </section>

            <section className="section-card" id="sprint-goal">
              <div className="section-title">
                <span>2.</span>
                <h2>Meta da Sprint</h2>
              </div>
              <p className="body-text">
                Entregar uma funcionalidade mínima de Micro-Reconhecimento que
                permita o envio e recebimento de badges simples, promovendo
                engajamento da equipe remota.
              </p>
            </section>

            <section className="section-card" id="sprint-backlog">
              <div className="section-title">
                <span>3.</span>
                <h2>Backlog da Sprint</h2>
              </div>
              <div className="backlog-grid">
                <article className="backlog-card">
                  <h3>Item 1 - Envio de Reconhecimento Básico</h3>
                  <ul>
                    <li>Desenvolver interface de envio</li>
                    <li>Criar API de envio</li>
                    <li>Validar dados</li>
                    <li>Testes funcionais</li>
                  </ul>
                </article>
                <article className="backlog-card">
                  <h3>Item 2 - Seleção de Usuário Destinatário</h3>
                  <ul>
                    <li>Tela de usuários</li>
                    <li>Busca por nome</li>
                    <li>Integração com envio</li>
                    <li>Testes</li>
                  </ul>
                </article>
                <article className="backlog-card">
                  <h3>Item 3 - Catálogo de Badges Simples</h3>
                  <ul>
                    <li>Definir badges</li>
                    <li>Estrutura de dados</li>
                    <li>Interface de seleção</li>
                    <li>Integração</li>
                  </ul>
                </article>
              </div>
            </section>
          </div>

          <aside className="aside">
            <div className="aside-card">
              <h3>Resumo do Projeto</h3>
              <div className="aside-row">
                <span>Disciplina</span>
                <strong>Projeto de Software</strong>
              </div>
              <div className="aside-row">
                <span>Unidade</span>
                <strong>U2</strong>
              </div>
              <div className="aside-row">
                <span>Aula</span>
                <strong>A2 - SCRUM</strong>
              </div>
              <div className="aside-row">
                <span>Status</span>
                <strong>Em planejamento</strong>
              </div>
            </div>
            <div className="aside-card accent">
              <h3>Entrega Alvo</h3>
              <p>
                Micro-Reconhecimento mínimo com envio e recebimento de badges
                simples.
              </p>
            </div>
            <section className="section-card" id="project-structure">
              <div className="section-title">
                <span>4.</span>
                <h2>Estrutura do Projeto</h2>
              </div>
              <pre className="structure">
{`/micro-reconhecimento
  eslint.config.mjs
  next-env.d.ts
  next.config.ts
  package.json
  postcss.config.mjs
  README.md
  tsconfig.json
  public/
  src/
    app/
      globals.css
      layout.tsx
      page.tsx`}
              </pre>
            </section>
          </aside>
        </div>

        <footer className="footer-note">
          Projeto de Software - Aula prática sobre metodologias ágeis.
        </footer>
      </main>
    </div>
  );
}
