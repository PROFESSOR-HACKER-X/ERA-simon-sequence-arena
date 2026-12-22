const colours=['#e8eef4','#8fa2b5','#f0c75e','#7fd1a8'],freq=[329.6,392,494,587.3];
let seq=[],input=0,playing=false,best=+localStorage.getItem('eraSimonBest')||0,audio;
document.getElementById('best').textContent=best;
const pads=document.getElementById('pads');
colours.forEach((col,i)=>{const d=document.createElement('button');d.className='pad';d.style.background=col;d.setAttribute('aria-label','Pad '+(i+1));d.onclick=()=>press(i);pads.appendChild(d)});
function tone(i){try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain();o.frequency.value=freq[i];o.connect(g);g.connect(audio.destination);g.gain.setValueAtTime(.18,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.35);o.start();o.stop(audio.currentTime+.36)}catch(e){}}
function flash(i){const el=pads.children[i];el.classList.add('on');tone(i);setTimeout(()=>el.classList.remove('on'),380)}
function show(){playing=true;document.getElementById('msg').textContent='Watch';seq.forEach((v,i)=>setTimeout(()=>flash(v),600*(i+1)));
setTimeout(()=>{playing=false;input=0;document.getElementById('msg').textContent='Your turn'},600*seq.length+500)}
function next(){seq.push(Math.floor(Math.random()*4));document.getElementById('level').textContent=seq.length;show()}
function press(i){if(playing||!seq.length)return;flash(i);
if(i!==seq[input]){document.getElementById('msg').textContent='Wrong — Game Over';best=Math.max(best,seq.length-1);localStorage.setItem('eraSimonBest',best);document.getElementById('best').textContent=best;seq=[];return}
input++;if(input===seq.length){document.getElementById('msg').textContent='Correct!';setTimeout(next,800)}}
document.getElementById('start').onclick=()=>{seq=[];document.getElementById('level').textContent=0;next()};
