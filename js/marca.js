// Marca da Pet Fashion redesenhada em vetor a partir do logo das artes da loja (cerca de 190 px).
const V = '#4d130a', N = '#17100e', T = `stroke="${N}" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"`;

// Armação dos óculos: centro em 0,0 e lentes em x = -80 e 80.
const LENTE = 'M-60-46Q0-58 58-44 66-40 62-18 56 34 22 46-8 54-34 44-58 30-64-18-66-40-60-46Z';
const ESPELHO = 'M60-46Q0-58-58-44-66-40-62-18-56 34-22 46 8 54 34 44 58 30 64-18 66-40 60-46Z';
export const lentes = { E: LENTE, D: ESPELHO };
const armacao = (w, cor = N) => `<g fill="none" stroke="${cor}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"><path transform="translate(-80)" d="${LENTE}"/><path transform="translate(80)" d="${ESPELHO}"/><path d="M-20-30Q0-44 20-30M-144-38-168-44M144-38 168-44"/></g>`;

// Óculos para pôr no rosto das fotos. Os olhos ficam em 100,65 e 260,65 no quadro de 360 x 130.
export const oculos = `<svg viewBox="0 0 360 130" aria-hidden="true" focusable="false"><g transform="translate(180 65)"><g fill="#fff" opacity=".07"><path transform="translate(-80)" d="${LENTE}"/><path transform="translate(80)" d="${ESPELHO}"/></g>${armacao(13)}<path d="M-112-26-92-34M48-26 68-34" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/></g></svg>`;

// Óculos gigantes, com uma foto em cada lente.
export const gigante = `<svg viewBox="0 0 360 130" aria-hidden="true" focusable="false"><defs><clipPath id="lE"><path transform="translate(100 65)" d="${LENTE}"/></clipPath><clipPath id="lD"><path transform="translate(260 65)" d="${ESPELHO}"/></clipPath></defs><g data-fotos><g clip-path="url(#lE)"><image data-lente="E" href="img/consulta-1400.webp" x="20" y="8" width="172" height="115" preserveAspectRatio="xMidYMid slice"/></g><g clip-path="url(#lD)"><image data-lente="D" href="img/banho-700.webp" x="190" y="4" width="140" height="122" preserveAspectRatio="xMidYMid slice"/></g></g><g transform="translate(180 65)">${armacao(11)}</g></svg>`;

const onda = () => {
  let d = '';
  for (let i = 0; i <= 168; i++) { const a = i / 168 * Math.PI * 2, r = 462 + Math.sin(a * 28) * 12; d += `${i ? 'L' : 'M'}${(650 + Math.cos(a) * r).toFixed(0)} ${(735 + Math.sin(a) * r).toFixed(0)}`; }
  return d + 'Z';
};
export const selo = `<svg viewBox="50 40 1200 1180" aria-hidden="true" focusable="false">
<path fill="#fbe05e" stroke="${V}" stroke-width="18" d="${onda()}"/><circle cx="650" cy="735" r="375" fill="none" stroke="${V}" stroke-width="22"/>
<g class="s-cao"><path fill="${N}" ${T} d="M735 140C715 70 640 50 600 75 560 105 520 180 518 205 530 235 580 255 620 250 635 215 650 150 690 140ZM885 170C910 120 970 110 1010 150 1050 200 1070 270 1068 310 1050 340 990 335 965 325 960 270 955 200 930 185Z"/><path fill="#fff" ${T} d="M745 145C820 135 890 165 905 215 925 300 905 400 900 460 880 510 800 535 730 510 650 490 610 440 620 390 640 300 660 240 680 200 695 165 715 148 745 145Z"/><ellipse cx="757" cy="408" rx="55" ry="32" fill="${N}"/><path fill="none" ${T} stroke-width="10" d="M665 435C710 490 790 495 840 465M750 435 742 470"/><circle cx="722" cy="287" r="22" fill="${N}"/><circle cx="848" cy="310" r="22" fill="${N}"/><g transform="translate(785 298) rotate(9) scale(.84)">${armacao(17)}</g></g>
<g class="s-gato"><path fill="#e2e0dc" ${T} d="M190 255 275 310 375 275 412 178C470 200 500 250 492 305L580 425C560 510 470 590 350 600 290 605 250 590 225 565 205 500 205 440 195 400 160 370 150 300 190 255Z"/><path fill="${N}" d="M198 292 245 332 202 372ZM420 215 470 285 412 262Z"/><path fill="none" ${T} stroke-width="10" d="M400 500C410 560 340 580 335 525M400 500C430 540 490 520 480 480M490 440 555 408M500 462 560 440M215 535 310 525M235 560 312 545"/><path fill="${N}" d="M375 482 430 466 402 506Z"/><circle cx="297" cy="440" r="22" fill="${N}"/><circle cx="447" cy="388" r="22" fill="${N}"/><g transform="translate(368 412) rotate(-17)">${armacao(15)}</g></g>
<path fill="#fff" ${T} d="M930 395C960 360 1040 400 1060 460 1060 500 1030 510 1010 495 990 490 990 470 980 460 950 455 920 420 930 395ZM190 585C230 570 250 600 240 640 235 660 240 690 225 700 220 730 190 750 170 735 140 700 145 620 190 585Z"/>
<path fill="none" stroke="${V}" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" d="M540 705C550 650 570 590 590 545M470 625C540 540 640 510 665 560 680 610 610 640 565 640M630 665C680 660 700 620 670 615 630 620 620 700 660 690 690 685 710 670 722 655M755 545C740 600 725 660 745 668 765 670 785 650 795 625M700 600 790 580"/>
<path fill="#5aa9b5" d="M62 880Q650 580 1232 870L1118 1092Q650 862 200 1088Z"/><path fill="none" stroke="#d8ec8f" stroke-width="9" d="M82 898Q650 608 1214 888M190 1064Q650 842 1130 1068"/>
<path id="fita" fill="none" d="M208 1012Q650 792 1104 1004"/><text fill="#fff" font-family="Rokkitt,Rockwell,serif" font-weight="900" font-size="190"><textPath href="#fita" startOffset="50%" text-anchor="middle" textLength="880">FASHION</textPath></text>
<g fill="#f58f3c" stroke="${V}" stroke-width="16"><path d="M655 1085C700 1085 722 1150 700 1168 680 1180 630 1180 610 1168 588 1150 610 1085 655 1085Z"/><ellipse cx="592" cy="1070" rx="23" ry="30"/><ellipse cx="633" cy="1032" rx="24" ry="34"/><ellipse cx="682" cy="1032" rx="24" ry="34"/><ellipse cx="722" cy="1070" rx="23" ry="30"/></g></svg>`;
