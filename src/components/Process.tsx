const steps = [
  { n: '01', title: 'We talk', body: 'You tell me what the business needs people to do — call, book, visit, buy. I listen.' },
  { n: '02', title: 'I map the pages', body: 'A simple plan: home, services, about, contact — only what you need.' },
  { n: '03', title: 'Build & revise', body: 'I design and build, you review on your phone, we tighten until it feels right.' },
  { n: '04', title: 'Launch', body: 'Go live, connect your domain, and you’ve got a site you can send people to with confidence.' },
]

export default function Process() {
  return (
    <section className="section alt" id="process">
      <div className="container">
        <h2 className="section-title">How it works</h2>
        <p className="section-lead">No 40-page proposals. Just a clear path from hello to live site.</p>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.n}>
              <span className="step-n">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
