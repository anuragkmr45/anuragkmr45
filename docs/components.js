// Original drawings for the two failure scenarios. Each group fits a 160 by 117 artboard.
export const devices = `<g id="ak-rack">
          <path class="side" d="M31 41l30-16 69 13v19L101 74 31 61Z"/>
          <path class="lit" d="M31 41l30-16 69 13-29 17Z"/>
          <path class="front" d="M31 41l70 14v19L31 61Z"/>
          <path class="detail" stroke-width="1" d="M107 57v8m4-10v8m4-10v8m4-11v8m4-10v8"/>
          <g transform="matrix(1 .2 0 1 38 48)">
            <rect width="23" height="6" rx="1.4" class="side"/>
            <path d="M4 1.5v3m4-3v3m4-3v3m4-3v3" stroke-width=".9"/>
            <rect x="32" y="1" width="7" height="4" rx=".8" class="lit"/>
            <circle class="ok" cx="50" cy="3" r="2.1"/><circle class="highlight" cx="57" cy="3" r="2.1"/>
          </g>
        </g>
        <g id="ak-lesson">
          <path fill="var(--jade)" stroke="none" d="M0 0h100v58H0Z"/>
          <circle cx="23" cy="20" r="8" class="ok"/>
          <path class="ok" d="M8 47q0-17 15-17t15 17z"/>
          <g fill="none" stroke="var(--on)" stroke-width="2.6"><path d="M48 14h38M48 21h23M48 41l10-10 10 6 16-10"/></g>
          <path stroke="var(--on)" d="M8 52h82"/><circle class="ok" cx="34" cy="52" r="2.6"/>
        </g>
        <g id="ak-backup">
          <path fill="var(--plate)" stroke="none" d="M0 0h100v58H0Z"/>
          <circle cx="72" cy="15" r="7" class="highlight"/>
          <path fill="var(--deep)" stroke="var(--edge)" d="M1 52l27-31L41 35l12-12 22 29Z"/>
          <path class="highlight" d="M18 53l16-14 11 7 12-13 6 6 15-13 21 24v6H1v-3Z"/>
          <path class="lit" d="M36 42V31l14-8 14 8v11M33 42h34v3H33Zm0-11 17-11 17 11Z"/>
          <path d="M41 32v9m6-9v9m6-9v9m6-9v9" stroke="var(--edge)" stroke-width="2.5"/>
        </g>
        <g id="ak-video">
          <ellipse class="shadow" cx="80" cy="95" rx="54" ry="11"/>
          <use href="#ak-rack" y="20"/><use href="#ak-rack" y="-3"/>
          <g transform="matrix(1 .2 0 1 54 7)">
            <rect width="45" height="29" rx="4" class="side"/>
            <rect x="3" y="-2" width="45" height="29" rx="4" class="lit"/>
            <path class="usual ok" d="M20 4l15 8-15 9Z"/>
            <path class="alt" d="M18 6l14 14m0-14L18 20" fill="none" stroke="var(--stop)" stroke-width="3.3"/>
            <path d="M51 6q7 6 0 13m5-17q12 10 0 21" class="usual detail" stroke="var(--cu)" stroke-width="1.7"/>
          </g>
        </g>
        <g id="ak-cache">
          <ellipse class="shadow" cx="81" cy="96" rx="56" ry="10"/>
          <use href="#ak-rack" y="23"/>
          <g class="backup">
            <path class="side" d="M37 37l26-14 58 12v11l-26 14-58-12Z"/>
            <path class="lit" d="M37 37l26-14 58 12-26 15Z"/>
            <path d="M37 37l58 13v10L37 48Z"/>
            <path class="detail" d="M42 43l16 3m3 1 9 2"/>
            <path d="M60 32l7-4 33 7-7 4Z" class="highlight"/>
            <g transform="matrix(1 .2 0 1 73 4)">
              <path class="lit" d="M0 0h25v20L12.5 30 0 20Z"/>
              <path d="M6 13l4 5L19 8" stroke="var(--on)" stroke-width="3" fill="none"/>
            </g>
          </g>
        </g>
        <g id="ak-screen">
          <ellipse class="shadow" cx="83" cy="100" rx="44" ry="8"/>
          <path class="side" d="M74 75h12v18l17 5-13 6-38-7 12-6 10 2Z"/>
          <path class="lit" d="M64 91l39 7-13 4-38-6Z"/>
          <path class="front" d="M73 68l13 1v24l-6 3-7-1Z"/>
          <path class="side" d="M22 21l6-5 110 17v63l-6 4L22 80Z"/>
          <g transform="matrix(1 .155 0 1 21 20)">
            <rect class="front" width="112" height="65" rx="3.2"/>
            <g transform="translate(5 4)"><use class="usual" href="#ak-lesson"/><use class="alt" href="#ak-backup"/></g>
          </g>
        </g>
        <g id="ak-laptop">
          <ellipse class="shadow" cx="78" cy="98" rx="58" ry="10"/>
          <path class="side" d="M13 85l34-18 93 15v6l-35 19-92-17Z"/>
          <path class="front" d="M13 85l34-18 93 15-35 20Z"/>
          <path class="lit" d="M39 82l18-10 66 11-19 11Z"/>
          <path class="detail" d="M46 80l61 10M52 77l60 10M59 74l59 10M65 73L48 83m28-8L59 85m28-8L70 87m28-8L81 89m28-8L92 91"/>
          <path class="fade" d="M45 89l8-4 23 4-8 4Z"/>
          <g transform="matrix(1 .17 -.09 1 50 8)">
            <rect class="side" x="4" y="-2" width="92" height="60" rx="3"/>
            <rect class="front" width="92" height="61" rx="3"/>
            <rect class="lit" x="5" y="5" width="82" height="51" rx="1"/>
            <rect x="14" y="16" width="64" height="29" rx="3" class="front"/>
            <circle cx="28" cy="26" r="4" class="highlight"/>
            <path class="highlight" d="M20 38q0-7 8-7t8 7Z"/>
            <path d="M42 25h25m-25 5h16m-16 5h11" class="detail" stroke-width="2"/>
            <circle cx="71" cy="43" r="10" class="ok"/>
            <path d="M66 43l3 3 7-7" fill="none" stroke="var(--glass)" stroke-width="2.4"/>
          </g>
        </g>
        <g id="ak-gateway">
          <ellipse class="shadow" cx="81" cy="98" rx="57" ry="9"/>
          <use href="#ak-rack" y="23"/>
          <g transform="matrix(1 .15 0 1 52 6)">
            <path class="side" d="M-5 5l6-4 29 8 28-9 0 29Q58 52 30 68L24 70Q-5 56-5 30Z"/>
            <path class="restrict" d="M0 1L28 9 58 0v28Q58 52 29 68Q0 55 0 28Z" fill="var(--jade)" stroke="var(--on)" stroke-width="1.7"/>
            <path class="usual" d="M14 31L24 41 44 20" fill="none" stroke="var(--on)" stroke-width="5"/>
            <g class="alt">
              <rect x="16" y="29" width="26" height="21" rx="3" fill="var(--stop)" stroke="none"/>
              <path d="M21 29v-5a8 8 0 1 1 16 0v5" stroke="var(--stop)" stroke-width="3.5" fill="none"/>
              <path d="M29 37v5" stroke="var(--glass)" stroke-width="3.5"/>
            </g>
          </g>
        </g>
        <g id="ak-erp">
          <ellipse class="shadow" cx="79" cy="98" rx="58" ry="9"/>
          <g class="disable">
            <g transform="matrix(1 .16 0 1 38 7)">
              <rect class="side" width="100" height="65" rx="4"/>
              <path class="detail" d="M0 12h100m-90 9h60m-60 9h33"/>
            </g>
            <g transform="matrix(1 .16 0 1 22 19)">
              <rect class="side" width="104" height="69" rx="4"/>
              <rect class="lit" x="0" y="0" width="101" height="67" rx="4"/>
              <path class="detail" d="M0 12h100M27 12v54M6 21h14M6 28h10M6 35h14M35 56h55"/>
              <circle cx="7" cy="6" r="1.6" class="highlight"/><circle cx="13" cy="6" r="1.6" class="highlight"/>
              <rect class="fade" x="34" y="20" width="23" height="7" rx="1"/>
              <rect class="fade" x="62" y="20" width="27" height="7" rx="1"/>
              <path d="M39 52v-8h8v8Zm13 0V37h8v15Zm13 0V41h8v11Zm13 0V31h8v21Z" class="highlight"/>
            </g>
          </g>
          <g class="alt" transform="translate(111 77)">
            <circle r="16" fill="var(--glass)" stroke="var(--stop)" stroke-width="2.5"/>
            <path d="M-10-10L10 10" stroke="var(--stop)" stroke-width="3"/>
          </g>
        </g>`
