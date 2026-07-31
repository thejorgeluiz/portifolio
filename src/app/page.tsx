import Image from "next/image";
import {
  BsBarChartFill,
  BsEnvelopeFill,
  BsFileEarmarkExcelFill,
  BsGithub,
  BsLinkedin,
  BsTelephoneFill,
} from "react-icons/bs";
import ScrollAnimations from "./scroll-animations";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const technologyGroups = [
  {
    title: "Back-end",
    description: "Construção de APIs e regras de negócio.",
    items: [
      {
        name: "Java",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
      },
      {
        name: "Spring Boot",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
      },
    ],
  },
  {
    title: "Front-end",
    description: "Interfaces modernas, responsivas e acessíveis.",
    items: [
      {
        name: "React",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
      },
      {
        name: "Next.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
      },
      {
        name: "HTML",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
      },
      {
        name: "CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
      },
      {
        name: "Bootstrap",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
      },
    ],
  },
  {
    title: "Bancos de dados",
    description: "Modelagem, consultas e persistência de dados.",
    items: [
      {
        name: "PostgreSQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
      },
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
      },
      {
        name: "SQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg",
      },
    ],
  },
  {
    title: "Dados e ferramentas",
    description: "Conhecimentos que complementam meu desenvolvimento.",
    items: [
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
      },
      {
        name: "Pandas",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg",
      },
      {
        name: "Power BI",
      },
      {
        name: "Excel",
      },
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
      },
      {
        name: "GitHub",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      },
    ],
  },
];

const featuredProjects = [
  {
    title: "Bloco de Notas Full Stack",
    image: `${basePath}/images/bloco-de-notas.png`,
    alt: "Tela da aplicação Bloco de Notas Full Stack",
    description:
      "Aplicação para criar, editar, excluir, buscar e fixar notas. O front-end em React consome uma API REST construída com Java e Spring Boot, com persistência no PostgreSQL.",
    technologies: [
      "React",
      "Bootstrap",
      "Java",
      "Spring Boot",
      "PostgreSQL",
    ],
    github: "https://github.com/thejorgeluiz/bloco-de-notas-react-spring",
    deploy: "https://bloco-de-notas-zeta.vercel.app/",
  },
  {
    title: "EBAC Food",
    image: `${basePath}/images/delivery.png`,
    alt: "Tela da aplicação de delivery EBAC Food",
    description:
      "Aplicação web de delivery que simula o fluxo de compra, desde a escolha dos produtos até o checkout, com foco em componentização, responsividade e experiência do usuário.",
    technologies: ["React", "TypeScript", "Redux", "Styled Components"],
    github: "https://github.com/thejorgeluiz/restaurante_delivery",
    deploy: "https://restaurante-delivery.vercel.app/",
  },
  {
    title: "Dashboard de Vendas",
    image: `${basePath}/images/dashboard-vendas.png`,
    alt: "Dashboard de vendas com indicadores de faturamento e lucro",
    description:
      "Projeto de análise de dados com fluxo de ETL: dados extraídos do Excel, tratados com Python e Pandas, armazenados no PostgreSQL e apresentados no Power BI.",
    technologies: ["Python", "Pandas", "SQL", "PostgreSQL", "Power BI"],
    github:
      "https://github.com/thejorgeluiz/dashboard-vendas-python-sql-powerbi",
  },
  {
    title: "Eplay",
    image: `${basePath}/images/play.png`,
    alt: "Tela do projeto de e-commerce Eplay",
    description:
      "E-commerce de jogos desenvolvido com foco em uma interface moderna, organização de componentes e uma experiência de compra clara para o usuário.",
    technologies: ["React", "TypeScript", "Redux", "Styled Components"],
    github: "https://github.com/thejorgeluiz/eplay",
    deploy: "https://eplay-one.vercel.app/",
  },
  {
    title: "Clone Disney+",
    image: `${basePath}/images/disney.png`,
    alt: "Tela do projeto Clone Disney Plus",
    description:
      "Reprodução responsiva da interface do Disney+, criada para praticar estruturação de páginas, estilização, interações e fidelidade visual.",
    technologies: ["HTML", "CSS", "JavaScript", "Sass", "Gulp"],
    github: "https://github.com/thejorgeluiz/clone_disneyplus",
    deploy: "https://clone-disneyplus-tau-six.vercel.app/",
  },
  {
    title: "Sorteador Grunt",
    image: `${basePath}/images/sorte.png`,
    alt: "Tela da aplicação Sorteador Grunt",
    description:
      "Aplicação que realiza o sorteio de números, desenvolvida para praticar JavaScript e automação de tarefas de front-end com o Grunt.",
    technologies: ["HTML", "Less", "JavaScript", "Grunt"],
    github: "https://github.com/thejorgeluiz/sorteador_grunt",
    deploy: "https://sorteadorgruntjorge.vercel.app/",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#07111f] text-slate-100">
      <ScrollAnimations />
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-28 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]" />
        <div className="absolute -right-32 top-0 h-[30rem] w-[30rem] rounded-full bg-blue-400/10 blur-[140px]" />
        <div className="tech-grid absolute inset-0 opacity-30" />
      </div>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07111f]/85 backdrop-blur-xl">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex min-h-16 max-w-[70rem] items-center justify-between gap-6 px-5 py-3"
        >
          <a
            href="#inicio"
            className="text-2xl font-black tracking-tight text-white"
            aria-label="Ir para o início"
          >
            JL<span className="text-cyan-400">.</span>
          </a>

          <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-2 text-xs font-bold text-slate-200 sm:gap-x-7 sm:text-sm">
            <a className="transition hover:text-cyan-300" href="#inicio">
              Sobre
            </a>
            <a className="transition hover:text-cyan-300" href="#tecnologias">
              Tecnologias
            </a>
            <a className="transition hover:text-cyan-300" href="#projetos">
              Projetos
            </a>
            <a className="transition hover:text-cyan-300" href="#contato">
              Contato
            </a>
          </div>

        </nav>
      </header>

      <section
        id="inicio"
        className="relative z-10 mx-auto grid min-h-screen max-w-[70rem] items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20"
      >
        <div className="max-w-3xl text-center lg:text-left" data-reveal>
          <div className="mb-5 inline-block text-sm font-bold tracking-wide text-cyan-300 sm:text-base">
            Olá, eu sou o Jorge Luiz 👋
          </div>

          <h1 className="max-w-3xl text-5xl font-black leading-[0.98] tracking-[-0.06em] text-white sm:text-6xl lg:text-[5.4rem]">
            Desenvolvedor
            <span className="mt-2 block text-blue-400">
              Full Stack em formação
            </span>{" "}
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-slate-200 lg:mx-0">
            Desenvolvo projetos web para praticar a integração entre interfaces,
            APIs, regras de negócio e bancos de dados.
          </p>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400 lg:mx-0">
            No back-end, estudo Java, Spring Boot, APIs REST, PostgreSQL, MySQL e
            SQL. No front-end, trabalho com React, JavaScript, HTML, CSS e
            Bootstrap. Também exploro Python, Pandas, Power BI e Excel como
            conhecimentos complementares.
          </p>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-400 lg:mx-0">
            Busco uma oportunidade de estágio em Desenvolvimento de Software para
            aprofundar meus conhecimentos, aprender com profissionais e
            contribuir em soluções reais.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#projetos"
              className="inline-flex min-h-12 items-center justify-center rounded-[10px] bg-blue-500 px-6 font-bold text-white shadow-[0_12px_28px_rgba(58,134,255,0.25)] transition hover:-translate-y-0.5 hover:bg-blue-600"
            >
              Ver projetos
            </a>
            <a
              href="#contato"
              className="inline-flex min-h-12 items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.04] px-6 font-bold text-slate-100 transition hover:-translate-y-0.5 hover:border-cyan-300 hover:bg-cyan-300/8"
            >
              Entrar em contato
            </a>
          </div>

        </div>

        <div
          className="relative mx-auto order-first w-full max-w-80 lg:order-none"
          data-reveal
        >
          <div className="absolute -inset-7 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="relative aspect-square rounded-full border border-cyan-300/30 bg-gradient-to-br from-blue-500/15 to-cyan-300/5 p-4">
            <div className="relative h-full w-full overflow-hidden rounded-full border-[3px] border-blue-400 bg-slate-900 shadow-[0_0_32px_rgba(58,134,255,0.28)]">
              <Image
                src="https://github.com/thejorgeluiz.png"
                alt="Foto de Jorge Luiz"
                fill
                priority
                sizes="(max-width: 1024px) 320px, 320px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="tecnologias"
        className="relative z-10 border-t border-white/8 bg-[#07111f] px-5 py-24"
      >
        <div className="mx-auto max-w-[62.5rem] text-center">
          <h2 className="text-3xl font-black tracking-tight text-blue-400 sm:text-4xl">
            Tecnologias
          </h2>

          <div className="mt-10 grid gap-10">
            {technologyGroups.map((group) => (
              <article
                key={group.title}
              >
                <h3 className="mb-4 text-lg font-bold text-white">
                  {group.title}
                </h3>

                <ul className="flex flex-wrap justify-center gap-4">
                  {group.items.map((technology) => (
                    <li
                      key={technology.name}
                      data-reveal
                      className="flex min-h-28 w-[calc(50%-0.5rem)] flex-col items-center justify-center gap-3 rounded-xl border border-[#25304f] bg-[#1c2541] px-3 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl hover:shadow-black/25 sm:w-36"
                    >
                      {technology.name === "Power BI" ? (
                        <BsBarChartFill
                          aria-hidden="true"
                          className="h-12 w-12 shrink-0 transition group-hover:scale-105"
                          style={{ color: "#F2C811" }}
                        />
                      ) : technology.name === "Excel" ? (
                        <BsFileEarmarkExcelFill
                          aria-hidden="true"
                          className="h-12 w-12 shrink-0 transition group-hover:scale-105"
                          style={{ color: "#217346" }}
                        />
                      ) : (
                        <img
                          src={technology.icon}
                          alt=""
                          aria-hidden="true"
                          width="48"
                          height="48"
                          loading="lazy"
                          className={`h-12 w-12 object-contain transition hover:scale-105 ${
                            technology.name === "Next.js" ? "invert" : ""
                          }`}
                        />
                      )}
                      {technology.name}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="projetos"
        className="relative z-10 border-t border-white/8 bg-[#091524] px-5 py-24"
      >
        <div className="mx-auto max-w-[56.25rem] text-center">
          <h2 className="text-3xl font-black tracking-tight text-blue-400 sm:text-4xl">
            Projetos
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.title}
                data-reveal
                className="group flex rounded-xl bg-[#1c2541] p-5 text-left transition hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/30"
              >
                <div className="flex w-full flex-col">
                  <div className="relative h-40 overflow-hidden rounded-lg border border-[#25304f] bg-slate-900">
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col pt-5">
                    <h3 className="text-xl font-bold text-blue-400">
                      {project.title}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-6 text-slate-300">
                      {project.description}
                    </p>

                    <p className="mt-4 text-xs leading-5 text-slate-400">
                      <strong className="text-slate-200">Tecnologias:</strong>{" "}
                      {project.technologies.join(", ")}.
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-md bg-blue-500 px-4 py-2 text-center text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-blue-600"
                      >
                        GitHub
                      </a>
                      {project.deploy && (
                        <a
                          href={project.deploy}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-md bg-cyan-500 px-4 py-2 text-center text-sm font-bold text-white transition hover:-translate-y-0.5 hover:brightness-110"
                        >
                          Deploy
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contato"
        className="relative z-10 border-t border-white/8 bg-[#07111f] px-6 py-24 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <div
            className="relative overflow-hidden rounded-[2rem] border border-cyan-400/15 bg-gradient-to-br from-blue-600/15 via-white/[0.035] to-blue-400/10 p-7 sm:p-10 lg:p-14"
            data-reveal
          >
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-400">
                  Contato
                </p>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                  Vamos conversar sobre uma oportunidade?
                </h2>
                <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
                  Estou em busca de estágio em Desenvolvimento de Software e
                  disponível para conversar sobre desafios, aprendizado e como
                  posso contribuir com sua equipe.
                </p>
                <a
                  href="mailto:thejljorgeluiz@gmail.com"
                  className="mt-8 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-3.5 font-bold text-white shadow-[0_16px_40px_-16px_rgba(34,211,238,0.7)] transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  Enviar um e-mail
                  <span aria-hidden="true" className="ml-2">
                    →
                  </span>
                </a>
              </div>

              <address className="grid gap-3 not-italic">
                <a
                  href="mailto:thejljorgeluiz@gmail.com"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#07111f]/65 p-4 transition hover:border-cyan-400/30 hover:bg-[#0b1929]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <BsEnvelopeFill aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      E-mail
                    </span>
                    <span className="mt-1 block truncate text-sm font-semibold text-slate-200">
                      thejljorgeluiz@gmail.com
                    </span>
                  </span>
                </a>

                <a
                  href="tel:+5521992244213"
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#07111f]/65 p-4 transition hover:border-cyan-400/30 hover:bg-[#0b1929]"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <BsTelephoneFill aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Telefone
                    </span>
                    <span className="mt-1 block text-sm font-semibold text-slate-200">
                      (21) 99224-4213
                    </span>
                  </span>
                </a>

                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href="https://github.com/thejorgeluiz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#07111f]/65 p-4 font-semibold text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-300"
                  >
                    <BsGithub
                      aria-hidden="true"
                      className="h-6 w-6 text-cyan-300"
                    />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jorge-luiz-front-end/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#07111f]/65 p-4 font-semibold text-slate-200 transition hover:border-cyan-400/30 hover:text-cyan-300"
                  >
                    <BsLinkedin
                      aria-hidden="true"
                      className="h-6 w-6 text-cyan-300"
                    />
                    LinkedIn
                  </a>
                </div>
              </address>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/8 bg-[#050d18] px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center text-sm text-slate-500 sm:flex-row sm:text-left">
          <p>© 2026 Jorge Luiz. Desenvolvido com Next.js e Tailwind CSS.</p>
          <a
            href="#inicio"
            className="font-semibold text-slate-400 transition hover:text-cyan-300"
          >
            Voltar ao início ↑
          </a>
        </div>
      </footer>
    </main>
  );
}
