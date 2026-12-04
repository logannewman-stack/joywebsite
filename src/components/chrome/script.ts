/*
 * The opening's small inline scripts (the signature curtain, Curtain.tsx).
 * Brought over from the live site unchanged in behaviour: they only set
 * classes and CSS variables; the styles that read them are in
 * src/styles/curtain.css.
 *
 *   <html class="js">                 scripts run (every load).
 *   <html class="intro intro-hold">   a full page load with motion on (first
 *                                     arrival or reload, not Back/Forward):
 *                                     the signature curtain is showing. Its
 *                                     clock is CSS: the writing, the beat and
 *                                     the lift are animations that start with
 *                                     the first paint. intro-hold keeps the
 *                                     page's on-load entrances on their first
 *                                     frame until the lift begins.
 *   <html class="intro-late">         the page took long to arrive: the
 *                                     same signing, shorter pauses.
 *   <html class="intro-lift">         from the moment the lift begins until
 *                                     the header has settled.
 *   document "dj:intro-lift" event    fired once, as the lift begins (or at
 *                                     once if the visitor skips). The page
 *                                     behaviours (src/lib/behaviour.ts) wait
 *                                     for it, so a page's entrances play as
 *                                     the curtain rises instead of under it.
 *
 * It also creates the theme-color meta tag (the phone browser's own chrome):
 * black under the curtain, white (the header's colour) once it has lifted.
 */

import { INTRO_LIFT_EVENT } from "./events";

/**
 * The curtain's one off-switch, for tooling and tests: with this key set to "1"
 * in sessionStorage the curtain is skipped. The site itself never writes it.
 */
export const INTRO_OFF = "dj-intro-off";


/**
 * Inline script for <head>. It decides, before first paint, whether this load
 * gets the curtain: every full page load with JavaScript on and reduced motion
 * off, first arrival and reload alike, but not a Back/Forward load (the visitor
 * is returning to a page already seen) and not when the off-switch is set.
 * Moving between pages inside the site never runs it.
 */
export const CHROME_HEAD_SCRIPT = `(function(d){d.classList.add('js');var m=false,o=false,b=false;try{m=!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window}catch(e){}try{o=sessionStorage.getItem('${INTRO_OFF}')==='1'}catch(e){}try{b=performance.getEntriesByType('navigation')[0].type==='back_forward'}catch(e){}if(m&&!o&&!b)d.classList.add('intro','intro-hold');var t=document.createElement('meta');t.name='theme-color';t.content=d.classList.contains('intro')?'#0b0b0b':'#ffffff';document.head.appendChild(t)})(document.documentElement)`;

/** A page that needed longer than this to arrive (ms since navigation) gets shorter pauses around the signing. */
const LATE = 2500;

/**
 * Inline script placed right after the curtain's markup, so it runs before
 * the first paint. The curtain keeps its own time in CSS: the signature is
 * written, a thin line draws under it, the curtain lifts and the header
 * settles, all as animations that start with the first paint and move only
 * transform and opacity, so they run on the compositor and a busy main thread
 * (hydration on a slow phone) cannot stretch them. This script only
 *   - shortens the pauses around the signing when the page arrived late
 *     (intro-late),
 *   - lets the visitor skip, from the first frame: a click, tap, key, wheel
 *     or touch-move moves the running animations to the start of the lift and
 *     plays it at twice the speed,
 *   - releases the page's held entrances when the lift begins (and tells the
 *     page behaviours, with the dj:intro-lift event),
 *   - clears up when the animations end: the curtain goes, and the browser
 *     chrome takes the header's white.
 * A timer started with the first frame (11s: the opening ends near 3.5s) is the
 * safety net if an animation event never comes; nothing waits on it otherwise.
 */
export const CURTAIN_SCRIPT = `(function(){
var d=document.documentElement,L=d.classList;if(!L.contains('intro'))return;
var c=document.querySelector('.intro-curtain'),t=0,H=0,R=0,o={capture:true,passive:true};
var E=['animationstart','animationend','animationcancel'],K=['pointerdown','keydown','wheel','touchmove'];
function rise(){L.remove('intro-hold');L.add('intro-lift');if(!R){R=1;try{document.dispatchEvent(new Event('${INTRO_LIFT_EVENT}'))}catch(x){}}}
function done(){
  if(!L.contains('intro'))return;
  rise();L.remove('intro');
  document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute('content','#ffffff')});
}
// While the curtain is up, the keys that scroll do not: a Space or Page Down that skips it would also carry the page a screen past its opening.
function keys(e){if(L.contains('intro')&&/^( |Spacebar|PageDown|PageUp|ArrowDown|ArrowUp|End|Home)$/.test(e.key))e.preventDefault()}
function rest(){
  window.removeEventListener('keydown',keys,true);
  done();clearTimeout(t);L.remove('intro-lift','intro-late');
  E.forEach(function(k){document.removeEventListener(k,on)});K.forEach(function(k){window.removeEventListener(k,skip,o)});
}
function on(e){
  var n=e.animationName,s=e.type==='animationstart';
  if(n==='intro-lift'){if(s)rise();else{done();if(H)rest()}}
  else if(n==='intro-header'&&!s){H=1;if(!L.contains('intro'))rest()}
}
function skip(){
  var all,a,i,n,left;
  try{
    all=document.getAnimations();
    for(i=0;i<all.length;i++)if(all[i].animationName==='intro-lift')a=all[i];
    left=a.effect.getComputedTiming().delay-(a.currentTime||0);
    if(!(left>0))return;
    for(i=0;i<all.length;i++){
      a=all[i];n=a.animationName;
      if(n==='intro-lift'||n==='intro-drift'||n==='intro-fade'){a.currentTime=(a.currentTime||0)+left;a.playbackRate=2}
      else if(n==='intro-header')a.currentTime=(a.currentTime||0)+left;
    }
    rise();
  }catch(x){rest()}
}
if(!c){rest();return}
if(performance.now()>${LATE})L.add('intro-late');
E.forEach(function(k){document.addEventListener(k,on)});
K.forEach(function(k){window.addEventListener(k,skip,o)});
window.addEventListener('keydown',keys,true);
requestAnimationFrame(function(){t=setTimeout(rest,11000)});
})();`;
