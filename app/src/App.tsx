import * as React from "react"
import MarginaliaPortfolioTemplate from "./marginalia"
import { content, PORTRAIT, type Lang } from "./content"

const NAME = "Osman Eray Erdoğan"
const EMAIL = "smnryrdgn@gmail.com"

function startLang(): Lang {
  try {
    const s = localStorage.getItem("lang")
    if (s === "tr" || s === "en") return s
  } catch {}
  return (navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en"
}

export default function App() {
  const [lang, setLang] = React.useState<Lang>(startLang)
  const [cert, setCert] = React.useState(-1)
  const dlg = React.useRef<HTMLDialogElement>(null)
  const c = content(lang)

  React.useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem("lang", lang) } catch {}
    const d = document.querySelector('meta[name="description"]')
    if (d) d.setAttribute("content", NAME + (lang === "tr" ? ", elektrik-elektronik mühendisi. Projeler, deneyim, sertifikalar ve CV." : ", electrical-electronics engineer. Projects, experience, certificates and CV."))
  }, [lang])

  React.useEffect(() => {
    const d = dlg.current
    if (!d) return
    if (cert >= 0 && !d.open) d.showModal()
    if (cert < 0 && d.open) d.close()
  }, [cert])

  // #proje-psd gibi bağlantılar ilgili projeye kaydırır
  React.useEffect(() => {
    const go = () => {
      const id = location.hash.slice(1)
      if (!id.startsWith("proje-")) return
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 400)
    }
    go()
    window.addEventListener("hashchange", go)
    return () => window.removeEventListener("hashchange", go)
  }, [])

  const langSwitch = (
    <span className="mgn-langsw" role="group" aria-label="Dil / Language">
      {(["tr", "en"] as Lang[]).map((l) => (
        <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </span>
  )

  const ct = cert >= 0 ? c.certs[cert] : null
  return (
    <>
      <MarginaliaPortfolioTemplate
        name={NAME}
        role={c.role}
        year="2026"
        location="Ankara"
        title="Portfolio"
        docLabel={c.docLabel}
        portrait={PORTRAIT}
        traits={c.traits}
        greeting={c.greeting}
        bio={c.bio}
        educationIntro=""
        education={c.education}
        cvUrl={c.cvUrl}
        cvNote={c.cvNote}
        languages={c.languages}
        tools={c.tools}
        toolNote={c.toolNote}
        skillsIntro={c.skillsIntro}
        skills={c.skills}
        books={[]}
        projectsNote={c.projectsNote}
        projects={c.projects}
        facts={c.facts}
        factsNote={c.factsNote}
        thanks={c.thanks}
        email={EMAIL}
        links={c.links}
        letter={c.letter}
        labels={c.labels}
        experience={c.jobs}
        certs={c.certs}
        onCert={setCert}
        barExtra={langSwitch}
        sections={["cover", "hello", "education", "experience", "skills", "projects", "cases", "certs", "facts", "thanks"]}
      />
      <dialog ref={dlg} className="lb" onClose={() => setCert(-1)} onClick={(e) => { if (e.target === e.currentTarget) setCert(-1) }} aria-label={ct ? ct.title : ""}>
        {ct && (
          <div className="lb-in">
            <button className="lb-x" onClick={() => setCert(-1)}>{c.labels.close}</button>
            <h2>{ct.title}</h2>
            <p>{ct.org} · {ct.when}</p>
            <img src={ct.image} alt={ct.org + " " + ct.title} width={1200} height={849} />
            <a className="lb-pdf" href={ct.href} target="_blank" rel="noopener">{c.labels.openCert}</a>
          </div>
        )}
      </dialog>
    </>
  )
}
