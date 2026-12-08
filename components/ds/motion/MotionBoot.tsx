// Componente de servidor: o script entra no HTML e roda antes da primeira pintura.
/**
 * Marca <html> antes da primeira pintura para que os elementos animados comecem
 * no estado inicial (sem piscar). Respeita prefers-reduced-motion e a simulação
 * salva pelo MotionProvider. Sem JS, nada fica escondido.
 */
const script = `try{var d=document.documentElement,p={};try{p=JSON.parse(localStorage.getItem('ss-motion-prefs')||'{}')}catch(e){}
var r=matchMedia('(prefers-reduced-motion: reduce)').matches||p.override==='reduced';
var l=r?'reduced':(p.override&&p.override!=='auto'?p.override:(matchMedia('(pointer: coarse)').matches||matchMedia('(max-width: 1023px)').matches?'lite':'full'));
d.dataset.ssMotion=l;if(!r)d.classList.add('ss-motion');if(p.paused)d.dataset.ssPaused=''}catch(e){}`;

export function MotionBoot() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
