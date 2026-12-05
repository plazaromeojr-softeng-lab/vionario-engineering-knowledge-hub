// Studio After Hours preferences and short, gesture-triggered Web Audio cues.
(() => {
const $ = id => document.getElementById(id);
const themeButton=$('themeButton'),soundButton=$('soundButton');
function saved(k){try{return localStorage.getItem('vionario-hub-'+k)}catch{return null}}
function remember(k,v){try{localStorage.setItem('vionario-hub-'+k,v)}catch{}}
let theme=saved('theme')==='light'?'light':'dark',soundOn=saved('sound-v7')!=='off',audioCtx;
function applyTheme(){
  document.documentElement.dataset.theme=theme;
  const label=theme==='light'?'Daylight':'After Hours';
  themeButton.setAttribute('aria-label','Theme: '+label+'. Switch to '+(theme==='light'?'After Hours':'Daylight'));
  themeButton.title='Switch to '+(theme==='light'?'After Hours':'Daylight');
  themeButton.querySelector('.icon').textContent=theme==='light'?'☀':'☾';
}
function applySound(){
  soundButton.setAttribute('aria-pressed',String(soundOn));
  soundButton.setAttribute('aria-label','Sound '+(soundOn?'on':'off'));
  soundButton.querySelector('.mode-text').textContent=soundOn?'Sound on':'Sound off';
  soundButton.querySelector('.icon').textContent=soundOn?'♫':'♪';
}
// A single sheet brushing past: two soft folds in one filtered noise envelope.
function paperTurn(context, output, start) {
  const duration = .145;
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const gain = context.createGain();
  source.buffer = buffer;
  filter.type = 'bandpass';
  filter.Q.value = .8;
  filter.frequency.setValueAtTime(2350, start);
  filter.frequency.exponentialRampToValueAtTime(1150, start + duration);
  gain.gain.setValueAtTime(.0001, start);
  gain.gain.linearRampToValueAtTime(.19, start + .009);
  gain.gain.exponentialRampToValueAtTime(.035, start + .044);
  gain.gain.linearRampToValueAtTime(.09, start + .065);
  gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(output);
  source.onended = () => {
    source.disconnect();
    filter.disconnect();
    gain.disconnect();
    output.disconnect();
  };
  source.start(start);
}
async function cue(type){
  if(!soundOn)return;
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context)return;
  try{
    audioCtx??=new Context();
    if(audioCtx.state==='suspended')await audioCtx.resume();
    if(!soundOn || audioCtx.state!=='running')return;
    const t=audioCtx.currentTime;
    const mix=audioCtx.createGain();
    mix.gain.value=.62;
    mix.connect(audioCtx.destination);
    function voice(shape, frequencies, level, offset, duration, last=false){
      const at=t+offset, end=at+duration;
      const wave=audioCtx.createOscillator(), amp=audioCtx.createGain();
      wave.type=shape;
      wave.frequency.setValueAtTime(frequencies[0],at);
      frequencies.slice(1).forEach(([f,fraction])=>wave.frequency.exponentialRampToValueAtTime(f,at+duration*fraction));
      amp.gain.setValueAtTime(.0001,at);
      amp.gain.exponentialRampToValueAtTime(level,at+.006);
      amp.gain.exponentialRampToValueAtTime(.0001,end);
      wave.connect(amp);amp.connect(mix);
      wave.onended=()=>{wave.disconnect();amp.disconnect();if(last)mix.disconnect()};
      wave.start(at);wave.stop(end+.004);
    }
    if(type==='page'){
      paperTurn(audioCtx,mix,t);
    }else if(type==='filter'){
      voice('triangle',[960,[510,.85]],.085,0,.026,true);
    }else if(type==='gate'){
      voice('sine',[820,[1280,.19],[520,.92]],.16,0,.119);
      voice('sine',[1260,[1720,.30],[690,.90]],.035,.021,.118,true);
    }else{
      voice('triangle',[1530,[680,.26],[360,.92]],.105,0,.076);
      voice('sine',[355,[810,.42],[580,.91]],.070,.018,.077,true);
    }
  }catch{}
}
themeButton.addEventListener('click',()=>{theme=theme==='light'?'dark':'light';applyTheme();remember('theme',theme);cue('setting')});
soundButton.addEventListener('click',()=>{soundOn=!soundOn;applySound();remember('sound-v7',soundOn?'on':'off');if(soundOn)cue('setting')});
applyTheme();applySound();
window.hubCue = cue;
function linkCue(event) {
  const link = event.target.closest('a[href^="#/"]');
  if (!link || event.defaultPrevented) return;
  if (link.hash !== location.hash || event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1 || link.target === '_blank') {
    cue(link.closest('#primary') ? 'section' : 'page');
  }
}
document.addEventListener('click', linkCue);
document.addEventListener('auxclick', event => { if (event.button === 1) linkCue(event); });
})();

// Animate the highlight between the actual controls, including a scrolled gate strip.
window.moveHubLens = function (from, to) {
  if (!from || !to.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const bar = to.parentElement;
  let lens = bar.querySelector('.slider, .gate-lens');
  if (!lens) {
    lens = document.createElement('span');
    lens.className = 'gate-lens';
    lens.setAttribute('aria-hidden', 'true');
    bar.append(lens);
  }
  const start = from.offsetLeft, end = to.offsetLeft;
  const width = to.offsetWidth, stretch = Math.min(22, Math.abs(end - start) * .14);
  lens.getAnimations().forEach(animation => animation.cancel());
  lens.animate([
    {left:start+'px', width:from.offsetWidth+'px'},
    {left:((start+end)/2)+'px', width:(width+stretch)+'px', offset:.4},
    {left:(end+Math.sign(end-start)*3)+'px', width:(width-3)+'px', offset:.77},
    {left:end+'px', width:width+'px'}
  ], {duration:500, easing:'cubic-bezier(.22,.63,.26,1)'});
};
