import { ArrowUpRight, Clock3 } from "lucide-react"

const afternoonDays = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"]
const afternoonTimes = ["16h", "17h", "18h", "19h"]
const morningDays = ["Terça-feira", "Quarta-feira", "Quinta-feira"]

export function ScheduleSection() {
  return (
    <section id="horarios" className="section schedule-section">
      <div className="site-container schedule-layout">
        <div className="schedule-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> Encontre seu horário</p>
          <h2>Movimento que cabe<br /><span>na sua rotina.</span></h2>
          <p className="section-intro">
            Estes são os horários divulgados. As aulas acontecem em horários específicos, não em atendimento contínuo.
          </p>
          <a className="text-link" href="https://wa.me/5521974762687?text=Ol%C3%A1%21%20Gostaria%20de%20consultar%20a%20disponibilidade%20de%20hor%C3%A1rios." target="_blank" rel="noopener noreferrer">
            Consulte pelo WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="schedule-cards">
          <article className="schedule-card morning-card">
            <div className="schedule-card-title">
              <span className="schedule-icon"><Clock3 size={19} aria-hidden="true" /></span>
              <div><p className="schedule-label">Período da manhã</p><h3>7h às 11h</h3></div>
            </div>
            <p className="schedule-days-label">Terça, quarta e quinta-feira</p>
            <div className="weekday-list">
              {morningDays.map((day) => <span className="weekday-pill morning-pill" key={day}>{day}</span>)}
            </div>
          </article>
          <article className="schedule-card afternoon-card">
            <div className="schedule-card-title">
              <span className="schedule-icon"><Clock3 size={19} aria-hidden="true" /></span>
              <div><p className="schedule-label">Período da tarde</p><h3>A partir das 16h</h3></div>
            </div>
            <p className="schedule-days-label">Segunda a sexta-feira · horários divulgados</p>
            <div className="time-list">
              {afternoonTimes.map((time) => <span className="time-pill" key={time}>{time}</span>)}
            </div>
            <p className="schedule-footnote">Consulte a disponibilidade de vagas e confirme seu horário pelo WhatsApp.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
