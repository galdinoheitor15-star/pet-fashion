// Pet Fashion: óculos que põem a página em foco, crescem com a rolagem e viram duas lentes
import Lenis from '../vendor/lenis.mjs';
import { selo, oculos, gigante } from './marca.js';

const { gsap, ScrollTrigger } = window;
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const toque = matchMedia('(pointer: coarse)').matches;
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const emPe = () => matchMedia('(max-width:899px)').matches && !matchMedia('(orientation:landscape)').matches;
const ZAP = 'https://wa.me/5562984643296?text=';
const { interpolate: lerp, clamp } = gsap.utils, trecho = (a, b, v) => clamp(0, 1, (v - a) / (b - a));
const suave = gsap.parseEase('power2.inOut');
$$('[data-selo]').forEach((e, i) => { e.innerHTML = i ? selo.replaceAll('fita"', `fita${i}"`) : selo; });
$$('[data-oc]').forEach(e => { e.innerHTML = oculos; });
const giga = $('[data-gigante]'); giga.innerHTML = gigante;

/* ---------- Rolagem ---------- */
let lenis = null;
if (!calmo) {
  lenis = new Lenis({ lerp: .1, autoRaf: false });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'), alvo = a && $(a.getAttribute('href'));
  if (!alvo || a.classList.contains('pular')) return;
  e.preventDefault();
  if (a.dataset.servico) { $(`[name=servico][value="${a.dataset.servico}"]`).checked = true; atualizar(); }
  if (lenis) lenis.scrollTo(a.hash === '#inicio' ? 0 : alvo, { duration: 1.6 }); else alvo.scrollIntoView();
  alvo.setAttribute('tabindex', '-1'); alvo.focus({ preventScroll: true });
  history.replaceState(null, '', a.hash);
});
const topo = $('#topo'), fixo = $('[data-fixo]'), inicio = $('#inicio');
let antes = 0, naAgenda = false, fimInicio = 0;
const mostraFixo = () => fixo.classList.toggle('ve', scrollY > fimInicio && !naAgenda);
new IntersectionObserver(([e]) => { naAgenda = e.isIntersecting; mostraFixo(); }, { rootMargin: '-30% 0px -20% 0px' }).observe($('#agenda'));
addEventListener('scroll', () => {
  const y = scrollY;
  topo.classList.toggle('rolou', y > fimInicio);
  if (y < 100 || y < antes - 2) topo.classList.remove('some'); else if (y > antes + 2) topo.classList.add('some');
  mostraFixo(); antes = y;
}, { passive: true });

/* ---------- Óculos: do rosto do cachorro até ocupar a tela ---------- */
const palco = $('[data-palco]'), olhar = $('.olhar'), txt = $('[data-txt]'), dupla = $('[data-dupla]'), ocCao = $('[data-oc-cao]'), ocs = $$('[data-oc]');
const fotos = $('[data-fotos]'), frase = $('[data-frase]'), lados = $$('[data-lado]');
const est = { p: 0 };
let M;
function medir() {
  fimInicio = inicio.offsetHeight - innerHeight * .4;
  if (calmo) return;
  const guarda = [giga, dupla, ocCao].map(e => e.style.transform);
  [giga, dupla, ocCao].forEach(e => { e.style.transform = 'none'; });
  const b = palco.getBoundingClientRect(), g = giga.getBoundingClientRect(), o = ocCao.getBoundingClientRect();
  M = { W: b.width, H: b.height, gx: g.left - b.left + g.width / 2, gy: g.top - b.top + g.height / 2, gw: g.width, ox: o.left - b.left + o.width / 2, oy: o.top - b.top + o.height / 2, ow: ocCao.offsetWidth, pe: emPe() };
  [giga, dupla, ocCao].forEach((e, i) => { e.style.transform = guarda[i]; });
}
const A = gsap.utils.interpolate('#fbd03c', '#0c5f6e');
function desenhar() {
  if (!M) return;
  const { p } = est, { W, H, gx, gy, gw, ox, oy, ow, pe } = M, v = suave(trecho(.03, .42, p));
  const voando = p > .03;
  olhar.style.visibility = voando ? 'visible' : 'hidden';
  ocCao.style.visibility = voando ? 'hidden' : 'visible';
  // no celular os óculos são mais largos que a tela: a câmera passa de uma lente para a outra
  const lenteE = W / 2 + gw * (80 / 360), lenteD = W / 2 - gw * (80 / 360);
  const alvoX = pe ? lerp(lenteE, lenteD, suave(trecho(.58, .84, p))) : gx;
  const s = lerp(ow / gw, 1, v);
  giga.style.transform = `translate(${(lerp(ox, alvoX, v) - gx).toFixed(1)}px,${(lerp(oy, gy, v) - gy - Math.sin(v * Math.PI) * H * .06).toFixed(1)}px) rotate(${(-4.4 * (1 - v) + Math.sin(v * Math.PI) * 10).toFixed(2)}deg) scale(${s.toFixed(4)})`;
  fotos.style.opacity = trecho(.18, .38, p);
  palco.style.backgroundColor = A(trecho(.16, .4, p));
  const t = trecho(.03, .3, p);
  txt.style.transform = `translate3d(0,${(-t * H * .5).toFixed(1)}px,0)`; txt.style.opacity = 1 - trecho(.04, .22, p);
  txt.style.visibility = p >= .22 ? 'hidden' : 'visible';
  dupla.style.transform = `translate3d(0,${(suave(trecho(.06, .4, p)) * H * 1.05).toFixed(1)}px,0)`;
  dupla.style.visibility = p > .42 ? 'hidden' : 'visible';
  const f = trecho(.34, .5, p); frase.style.opacity = f; frase.style.transform = `translateY(${(1 - f) * 40}px)`;
  lados.forEach((l, i) => {
    const o = pe ? (i ? trecho(.72, .84, p) : trecho(.44, .52, p) - trecho(.6, .7, p)) : trecho(.46 + i * .12, .58 + i * .12, p);
    l.style.opacity = o; l.style.transform = `translateY(${(1 - Math.min(1, o)) * 30}px)`;
  });
}
const voo = calmo ? null : gsap.to(est, { p: 1, ease: 'none', onUpdate: desenhar, scrollTrigger: { trigger: '.inicio', start: 'top top', end: 'bottom bottom', scrub: .5 } });
let largura = innerWidth;
addEventListener('resize', () => { if (innerWidth === largura && toque) return; largura = innerWidth; medir(); desenhar(); });
addEventListener('orientationchange', () => setTimeout(() => { largura = innerWidth; medir(); desenhar(); ScrollTrigger.refresh(); }, 350));

/* ---------- Abertura: tudo borrado até os óculos caírem no rosto ---------- */
function abrir() {
  if (calmo || scrollY > 50) return;
  const cena = $('[data-cena]'), atras = $$('main, .topo, .zap, .rodape, .pular');
  lenis.stop(); atras.forEach(x => { x.inert = true; });
  const solta = () => { clearTimeout(trava); gsap.set([cena, ...ocs], { clearProps: 'filter,transform' }); lenis.start(); atras.forEach(x => { x.inert = false; }); medir(); desenhar(); };
  const b = toque ? 9 : 16;
  const trava = setTimeout(() => { tl.kill(); solta(); }, 5000); // se a abertura travar, libera a página
  const tl = gsap.timeline()
    .set(cena, { filter: `blur(${b}px)` })
    .from(dupla, { yPercent: 14, duration: 1, ease: 'power3.out', clearProps: 'transform' }, 0)
    .from(ocs, { y: () => -innerHeight, rotation: i => (i ? 40 : -50), duration: .85, stagger: .16, ease: 'bounce.out' }, .55)
    .to(cena, { filter: 'blur(0px)', duration: .45, ease: 'power2.out' }, 1.3)
    .from('.topo', { y: -90, duration: .7, ease: 'power3.out', clearProps: 'transform' }, 1.35)
    .add(solta, 1.8);
  addEventListener('pointerdown', () => tl.timeScale(3), { once: true });
}

/* ---------- Seções ---------- */
if (!calmo) {
  $$('[data-sobe]').forEach(t => gsap.fromTo(t, { clipPath: 'inset(0% 0% 100% 0%)', y: '.6em' }, { clipPath: 'inset(-5% 0% -12% 0%)', y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: t.parentElement, start: 'top 75%' } }));
  // quadro de exame de vista: cada linha entra em foco
  $$('[data-quadro] li').forEach(l => ScrollTrigger.create({ trigger: l, start: 'top 74%', onToggle: s => l.classList.toggle('ve', s.isActive || s.progress === 1), end: 'max' }));
  gsap.fromTo('.clinica__foto img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.clinica', start: 'top bottom', end: 'bottom top', scrub: true } });
  $$('.lente').forEach((l, i) => {
    gsap.from(l, { rotation: i % 2 ? 16 : -16, x: i % 2 ? 90 : -90, duration: 1.1, ease: 'back.out(1.5)', scrollTrigger: { trigger: l, start: 'top 85%' } });
    gsap.fromTo($('img', l), { filter: 'blur(10px)', scale: 1.15 }, { filter: 'blur(0px)', scale: 1.02, duration: .9, delay: .35, ease: 'power2.out', scrollTrigger: { trigger: l, start: 'top 85%' } });
  });
  gsap.fromTo('[data-foco] img', { scale: 1.22 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.banho', start: 'top bottom', end: 'bottom bottom', scrub: .4 } });
  gsap.from('.loja__selo svg', { rotation: -50, scale: .7, duration: 1.2, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.loja__selo', start: 'top 80%' } });
}

/* ---------- Agenda ---------- */
const ficha = $('[data-ficha]'), balao = $('[data-balao]'), enviar = $('[data-enviar]'), obsRot = $('[data-obs-rot]'), tarde = $('[name=periodo] [value="à tarde"]');
const ROTULO = { consulta: 'O que está acontecendo?', vacina: 'Qual vacina?', exame: 'Qual exame?', banho: 'Algum cuidado especial?', 'banho e tosa': 'Como você quer a tosa?' };
let servicoAntes = 'consulta';
function atualizar() {
  const s = new FormData(ficha).get('servico');
  if (s !== servicoAntes) { servicoAntes = s; ficha.obs.value = ''; } // a pergunta muda com o serviço
  obsRot.textContent = ROTULO[s];
  tarde.textContent = $('[name=dia]').value === 'sábado' ? 'Tarde, até 14h' : 'Tarde';
  const d = new FormData(ficha), v = n => d.get(n).trim();
  const m = `Oi, Pet Fashion! Quero agendar ${s} para meu ${d.get('pet')}${v('nome') ? `, ${v('nome')}` : ''}${v('raca') ? ` (${v('raca')})` : ''}.${v('obs') ? ` ${v('obs')}${/[.!?]$/.test(v('obs')) ? '' : '.'}` : ''} Melhor horário: ${d.get('dia')} ${d.get('periodo')}.`;
  balao.textContent = m; enviar.href = ZAP + encodeURIComponent(m);
}
ficha.addEventListener('input', atualizar);
// o navegador pode devolver os campos preenchidos ao voltar para a página
addEventListener('pageshow', () => { servicoAntes = new FormData(ficha).get('servico'); atualizar(); });
ficha.addEventListener('submit', e => e.preventDefault());
ficha.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('input[type=text]')) { e.preventDefault(); enviar.click(); } });
atualizar();

const falhou = () => { gsap.set('[data-cena]', { clearProps: 'filter' }); $$('[inert]').forEach(x => { x.inert = false; }); lenis?.start(); window.__pronto = true; };
const tudo = Promise.all([document.fonts.ready, ...$$('.rosto img').map(i => i.decode().catch(() => {}))]);
Promise.race([tudo, new Promise(r => setTimeout(r, 4000))]) // em rede lenta, começa sem esperar tudo
  .then(() => { document.documentElement.classList.add('js'); ScrollTrigger.refresh(); if (voo) { voo.progress(voo.scrollTrigger.progress); est.p = voo.scrollTrigger.progress; } medir(); desenhar(); abrir(); window.__pronto = true; }).catch(falhou);
addEventListener('load', () => ScrollTrigger.refresh());
