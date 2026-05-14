import "./study.css";

export default function Study() {
  return (
    <section id="study" className="study-section">
      <div className="container">
        <p className="section-label">Studi & Passioni</p>
        <h2 className="section-title">Studies</h2>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3 className="timeline-title">📍 Da dove vengo</h3>
              <p className="timeline-text">
                Mi sono laureata in <strong>Lingue e Culture Moderne</strong> —
                un percorso che mi ha insegnato a leggere il mondo da
                prospettive diverse, a entrare dentro le cose invece di
                guardarle da fuori. Non ho abbandonato quella mentalità: l'ho
                portata con me nel codice. La svolta è arrivata durante tre mesi
                trascorsi in America. Stavo cercando una direzione post-laurea,
                e a contatto con realtà nuove ho iniziato a chiedermi
                seriamente: e la programmazione? Quel corso di Informatica
                all'università aveva lasciato qualcosa — una curiosità mai
                spenta. Abbastanza per decidere di scommetterci.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3 className="timeline-title">🏫 Come ci sono arrivata</h3>
              <p className="timeline-text">
                Ho trovato <strong>Boolean</strong>, una scuola che aveva
                esattamente quello che cercavo:{" "}
                <strong>pratica dal primo giorno</strong>, niente teoria fine a
                se stessa. Già dalle prime lezioni di HTML e CSS scrivevo codice
                — e quello era il segnale che stavo andando nella direzione
                giusta. La parte che non mi aspettavo è stata il{" "}
                <strong>valore dei colleghi</strong>. Confrontarmi con loro mi
                ha insegnato a studiare in modo diverso — non fermarmi al "come
                si scrive questa riga" ma chiedermi sempre cosa succede sotto al
                cofano. Capire i processi, non solo eseguirli. Ho imparato a
                gestire scadenze reali, a fare debugging senza panico, a
                chiedere aiuto quando serve. Piccole cose che nella pratica
                cambiano tutto.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <h3 className="timeline-title">
                💻 Il progetto che mi ha convinta
              </h3>
              <p className="timeline-text">
                Il progetto finale è stato il momento in cui tutti i pezzi si
                sono uniti: un <strong>mini e-commerce di abbigliamento</strong>{" "}
                costruito a tutto tondo — backend in{" "}
                <strong>PHP con Laravel</strong> e autenticazione via Breeze,
                <strong>operazioni CRUD</strong> complete per la gestione
                prodotti, e frontend in <strong>React</strong> per l'interfaccia
                utente. Prima scrivevo codice. Con quel progetto ho capito di
                saper costruire qualcosa di funzionante. Questo lavoro mi
                permette di essere parte attiva della tecnologia che uso ogni
                giorno, non semplice utente inconsapevole. Sono all'inizio, e il
                mio spirito competitivo è il motore che mi spinge a restare
                aggiornata, confrontarmi con la community e ricordare che si
                impara soprattutto sbagliando.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
