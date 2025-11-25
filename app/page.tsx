import Image from 'next/image';

export default function Page() {
  return (
    <main>
      <div className="container">
        <section className="hero">
          <div>
            <span className="badge">?? Formule naturelle ? Foie & Digestion</span>
            <h1 className="title">Fatigue constante ? Ballonnements ? Digestion lente ?</h1>
            <p className="subtitle">
              Et si votre foie ?tait surcharg? ? Avec <strong>Liver Cleanse & Detox</strong>, offrez ? votre foie un nettoyage profond et naturel.
              Chardon-Marie, pissenlit, curcuma? tout pour ?liminer les toxines et retrouver votre ?nergie.
            </p>
            <div className="cta">
              <a className="button" href="#acheter" aria-label="Acheter Liver Cleanse & Detox">
                Acheter maintenant
              </a>
              <a className="button secondary" href="#ingredients" aria-label="Voir les ingr?dients">
                Voir les ingr?dients
              </a>
            </div>
            <ul className="list" style={{marginTop: 18}}>
              <li><span className="check">?</span> Soutien h?patique au quotidien</li>
              <li><span className="check">?</span> Confort digestif et l?g?ret?</li>
              <li><span className="check">?</span> Vitalit? et ?nergie retrouv?es</li>
            </ul>
          </div>
          <div className="img-wrap">
            <Image src="/leaf.svg" alt="Illustration botanique" fill priority />
            <div className="pill">Sans OGM ? V?g?tal ? Qualit? contr?l?e</div>
          </div>
        </section>

        <section id="ingredients" className="section">
          <p className="kicker">Ingr?dients cl?s</p>
          <h2>Une synergie de plantes reconnues</h2>
          <div className="grid">
            <div className="card">
              <h3>Chardon-Marie (Silymarine)</h3>
              <p>Traditionnellement utilis? pour soutenir la fonction h?patique et prot?ger le foie.</p>
            </div>
            <div className="card">
              <h3>Pissenlit</h3>
              <p>Participe au drainage et ? l??limination, pour une sensation de l?g?ret?.</p>
            </div>
            <div className="card">
              <h3>Curcuma</h3>
              <p>Connu pour ses propri?t?s antioxydantes et son soutien digestif.</p>
            </div>
          </div>
        </section>

        <section className="section" id="acheter">
          <p className="kicker">Passez ? l?action</p>
          <h2>Prenez soin de votre foie. Prenez soin de votre vitalit?.</h2>
          <p className="subtitle">Programme 30 jours. Livraison rapide. Satisfaction garantie.</p>
          <div className="cta">
            <a className="button" href="#" aria-label="Proc?der ? l'achat">Ajouter au panier</a>
            <a className="button secondary" href="#faq" aria-label="Voir la FAQ">FAQ</a>
          </div>
        </section>

        <section id="faq" className="section">
          <p className="kicker">Questions fr?quentes</p>
          <div className="grid">
            <div className="card">
              <h3>Combien de temps avant de ressentir les effets ?</h3>
              <p>La plupart des utilisateurs ressentent des b?n?fices en 1 ? 2 semaines, avec un effet optimal apr?s 30 jours.</p>
            </div>
            <div className="card">
              <h3>Y a-t-il des effets secondaires ?</h3>
              <p>La formule est g?n?ralement bien tol?r?e. En cas de doute ou de traitement en cours, demandez conseil ? un professionnel de sant?.</p>
            </div>
            <div className="card">
              <h3>Convient-il ? tous ?</h3>
              <p>D?conseill? en cas d?allergie aux Ast?rac?es (chardon-marie, pissenlit) ou de calculs biliaires connus. Consultez un professionnel en cas de condition sp?cifique.</p>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="container" style={{padding:0}}>
            <p className="disclaimer">
              Informations et compl?ments alimentaires destin?s au bien-?tre g?n?ral. Ne se substituent pas ?
              une alimentation vari?e, ?quilibr?e et ? un mode de vie sain. Tenir hors de port?e des enfants.
              Si vous ?tes enceinte, allaitez, prenez un traitement ou avez une condition m?dicale, demandez l?avis d?un
              professionnel de sant?.
            </p>
            <p style={{marginTop:12}}>? {new Date().getFullYear()} Liver Cleanse & Detox ? Tous droits r?serv?s</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
