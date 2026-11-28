import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  template: `
    <div class="announcement"><span class="pulse"></span> Különjárat, ami az Ön terveihez igazodik <a href="#kapcsolat">Kérjen ajánlatot <span>↗</span></a></div>
    <header class="site-header">
      <a class="brand" href="#top" aria-label="RMBUSZ — RM, Rehák Miklós (Miki)"><span class="brand-mark brand-initials">RM</span><span class="brand-name">RMBUSZ<span>.</span><small>RM — Rehák Miklós (Miki)</small></span></a>
      <nav class="desktop-nav"><a href="#szolgaltatasok">Szolgáltatások</a><a href="#flotta">Flottánk</a><a href="#rolunk">Rólunk</a><a href="#kapcsolat">Kapcsolat</a></nav>
      <a mat-flat-button class="header-cta" href="#kapcsolat">Ajánlatot kérek <mat-icon>arrow_outward</mat-icon></a>
    </header>

    <main id="top">
      <section class="hero">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-line"></span> KÉT BUSSZAL · SZEMÉLYES EGYEZTETÉSSEL</div>
          <h1>Ön mondja,<br>hová induljunk.<br><span>Mi visszük.</span></h1>
          <p class="hero-lead">Különjáratos személyszállítás két busszal — kirándulásra, céges programra és egyedi utakra. Egyeztessünk az indulásról, az útvonalról és a társaságról.</p>
          <div class="hero-actions"><a mat-flat-button class="primary-cta" href="#kapcsolat">Meséljen az útjáról <mat-icon>arrow_forward</mat-icon></a><a class="text-cta" href="#szolgaltatasok">Ismerje meg szolgáltatásainkat <mat-icon>south</mat-icon></a></div>
          <div class="hero-trust"><div class="avatar-stack"><span>✓</span><span>✓</span><span>✓</span></div><div><strong>Jó kezekben az út.</strong><small>Személyes figyelem, az első hívástól.</small></div><span class="trust-star">✳</span></div>
        </div>
        <div class="hero-visual">
          <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1500&q=85" alt="Modern turistabusz egy napsütötte úton" fetchpriority="high">
          <div class="image-shade"></div>
          <div class="visual-top"><span class="live-dot"></span> ÚTON VAGYUNK</div>
          <div class="visual-caption"><span>01 / 02 — A FLOTTA</span><strong>Induljunk együtt.</strong><span>Az úti cél már csak Önön múlik.</span></div>
          <div class="floating-note"><span class="note-icon"><mat-icon>near_me</mat-icon></span><span><strong>Az Ön útja.</strong><small>Mi igazodunk hozzá.</small></span><mat-icon class="note-arrow">north_east</mat-icon></div>
          <span class="visual-index">01<span> / 02</span></span>
        </div>
        <div class="hero-side-label">UTAZZON VELÜNK <span>—</span> ÉRKEZZEN MEG JÓL</div>
      </section>

      <section class="metrics" aria-label="A szolgáltatás előnyei"><div class="metric-intro">Kis csapat.<br><strong>Nagy odafigyelés.</strong></div><div class="metric"><strong>2<span>×</span></strong><span>megbízható busz<br>az induláshoz</span></div><div class="metric"><strong>100<span>%</span></strong><span>az Ön programjához<br>igazítva</span></div><div class="metric"><mat-icon>favorite</mat-icon><span>emberközeli<br>hozzáállás</span></div><a class="metric-link" href="#rolunk">Ez mit jelent Önnek? <mat-icon>north_east</mat-icon></a></section>

      <section class="services section-pad" id="szolgaltatasok">
        <div class="section-heading"><div><div class="eyebrow"><span class="eyebrow-line"></span> AMIRE ELINDULUNK</div><h2>Az Ön programja.<br><span>A mi utunk.</span></h2></div><p>Ön megálmodja az alkalmat — mi gondoskodunk róla, hogy az utazás is gördülékeny legyen.</p></div>
        <div class="service-grid">
          <a class="service-card card-trips" href="#kapcsolat"><span class="card-number">01 — KIRÁNDULÁS</span><span class="service-icon"><mat-icon>landscape</mat-icon></span><span class="service-bottom"><span><strong>Kirándulás &amp; élmény</strong><small>Barátokkal, családdal, csoporttal.</small></span><mat-icon>north_east</mat-icon></span></a>
          <a class="service-card card-events" href="#kapcsolat"><span class="card-number">02 — ESEMÉNY</span><span class="service-icon"><mat-icon>celebration</mat-icon></span><span class="service-bottom"><span><strong>Esemény &amp; különjárat</strong><small>Amikor minden perc számít.</small></span><mat-icon>north_east</mat-icon></span></a>
          <a class="service-card card-team" href="#kapcsolat"><span class="card-number">03 — CSAPAT</span><span class="service-icon"><mat-icon>groups</mat-icon></span><span class="service-bottom"><span><strong>Céges &amp; csapatszállítás</strong><small>Jó társaságban gyorsabban telik.</small></span><mat-icon>north_east</mat-icon></span></a>
        </div>
      </section>

      <section class="fleet" id="flotta"><div class="fleet-copy"><div class="eyebrow"><span class="eyebrow-line"></span> ISMERJE MEG A FLEETTÁT</div><h2>Két busz.<br><span>Számtalan</span><br>úti cél.</h2><p>Kisebb csapattól a nagyobb társaságig segítünk megtalálni az ideális megoldást. Kényelmes utazás, átgondolt szervezés, figyelmes sofőrök.</p><a mat-flat-button class="dark-cta" href="#kapcsolat">Kérdezzen a buszokról <mat-icon>arrow_forward</mat-icon></a></div><div class="fleet-photo"><img src="https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1300&q=85" alt="Kényelmes busz várja az utasokat" loading="lazy"><span class="fleet-badge"><mat-icon>directions_bus</mat-icon> 2 BUSZ, 1 CÉL<span>— az Ön kényelme</span></span><span class="fleet-caption">INDULÁSRA KÉSZ. AMIKOR ÖN IS.</span></div></section>

      <section class="promise section-pad" id="rolunk"><div class="promise-title"><div class="eyebrow"><span class="eyebrow-line"></span> NEM CSAK ELJUTTATJUK</div><h2>Jó érzéssel<br><span>megérkezni.</span></h2></div><div class="promise-copy"><p>Az utazás nem a felszállásnál kezdődik — hanem amikor először felhív minket. Meghallgatjuk, mire van szüksége, és együtt megtervezzük az utat.</p><div class="promise-points"><div><span>01</span> Rugalmas tervezés</div><div><span>02</span> Figyelmes kommunikáció</div><div><span>03</span> Utazás az Ön tempójában</div></div><div class="owner-signature"><span class="owner-initials">RM</span><span><strong>Rehák Miklós (Miki)</strong><small>AZ RMBUSZ SZEMÉLYSZÁLLÍTÁS MÖGÖTT</small></span></div></div><span class="promise-spark">✳</span></section>

      <section class="contact" id="kapcsolat"><div class="contact-mark"><mat-icon>near_me</mat-icon></div><div class="contact-copy"><div class="eyebrow"><span class="eyebrow-line"></span> MÁR LÁTJA MAGA ELŐTT?</div><h2>Induljunk el<br><span>együtt.</span></h2><p>Meséljen az úti célról, a társaságról és az alkalomról. Hamarosan felvesszük Önnel a kapcsolatot.</p></div><div class="contact-action"><a mat-flat-button class="light-cta" href="mailto:hello&#64;rmbusz.hu?subject=Aj%C3%A1nlatk%C3%A9r%C3%A9s%20%E2%80%94%20szem%C3%A9lysz%C3%A1ll%C3%ADt%C3%A1s">Ajánlatot kérek <mat-icon>arrow_outward</mat-icon></a><span>Vagy hívjon minket — a szám hamarosan érkezik.</span><small>IDEIGLENES KAPCSOLATI ADATOK</small></div><span class="contact-orbit orbit-one"></span><span class="contact-orbit orbit-two"></span></section>
    </main>

    <footer class="footer"><a class="brand footer-brand" href="#top"><span class="brand-mark brand-initials">RM</span><span class="brand-name">RMBUSZ<span>.</span><small>RM — Rehák Miklós (Miki)</small></span></a><span class="footer-note">Az út is az élmény része.</span><div class="footer-links"><a href="#szolgaltatasok">Szolgáltatások</a><a href="#flotta">Flottánk</a><a href="#kapcsolat">Kapcsolat</a></div><span class="copyright">© 2026 RMBUSZ <span>·</span> Minden út egy jó döntéssel kezdődik.</span></footer>
  `,
})
export class AppComponent {}
