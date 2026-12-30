/* 二番手くじ：トップのロゴを長押しして離すと、1曲出る。
   タップは今までどおり年表へ。 D=[曲名,元アーティスト,バンド,回,日付,動画id,秒] */
window.Kuji=(lg,D,tap)=>{
const LK=[['大吉の次','大吉は、前の人が引いていきました。'],['トリ前','客席がいちばん温まっている時間です。'],['銀メダル','近くで見ると、けっこうきれい。'],['B面の1曲目','好きな人は、とことん好き。'],['準優勝','打ち上げの酒がうまい。'],['第二希望','通ってみたら、こっちでよかった。'],['二枚目','男前、という意味です。'],['二度寝','今日はもう、これでいい。'],['次点','名前は覚えてもらえました。'],['二塁打','足を止めなければ、まだ行ける。'],['二番のサビ前','歌詞を間違えやすいので注意。'],['アンコール2曲目','予定になかった、いい曲が来ます。']];
const SV=[['Apple Music',q=>'https://music.apple.com/jp/search?term='+q],['Spotify',q=>'https://open.spotify.com/search/'+q],['YouTube Music',q=>'https://music.youtube.com/search?q='+q]];
const add=(t,o,p)=>{const e=Object.assign(document.createElement(t),o);p.append(e);return e};
add('link',{rel:'stylesheet',href:'https://fonts.googleapis.com/css2?family=Shippori+Mincho+B1:wght@800&display=swap'},document.head);
add('style',{textContent:`
#go{position:relative;background:none;touch-action:none;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
#go i{position:absolute;inset:0;background:url(img/logo.png) center/contain no-repeat}
#go svg{position:absolute;inset:-9%;width:118%;height:118%;transform:rotate(-90deg);pointer-events:none;opacity:0}
#go circle{fill:none;stroke:#ff5a3c;stroke-width:.8;stroke-dasharray:100;stroke-dashoffset:100}
#go.hold svg{opacity:1;transition:opacity .1s .2s}#go.hold circle{stroke-dashoffset:0;transition:stroke-dashoffset .65s .2s linear}
#go.ready i,#go.shake i{animation:kjs .24s ease-in-out infinite}@keyframes kjs{25%{transform:translateY(-12px) rotate(-7deg)}75%{transform:translateY(9px) rotate(7deg)}}
#go b{position:absolute;left:50%;top:62%;width:26px;height:64%;margin-left:-13px;background:#e9c58c;border-radius:3px;border-bottom:26px solid #d8371d;color:#3a2410;font:800 17px/1.1 "Shippori Mincho B1","Hiragino Mincho ProN","Yu Mincho",serif;display:grid;place-items:end center;padding:0 4px 8px;text-align:center;opacity:0;transform:translateY(-70%)}
#go.out b{opacity:1;transform:none;transition:transform .45s cubic-bezier(.2,1.3,.4,1),opacity .1s}
#go em{position:absolute;left:-30%;right:-30%;top:calc(100% + 2.4vh);text-align:center;font-style:normal;font-weight:900;font-size:20px;opacity:0}
#go.ready em{opacity:1}
#go:is(.ready,.shake,.out)~*{opacity:0!important;pointer-events:none;transition:opacity .12s!important}
#go.peek i{animation:kjs .26s ease-in-out 6}
#go.peek~#kh::before,#kh:hover::before{animation:kjk .26s ease-in-out 8}@keyframes kjk{25%{transform:rotate(-24deg) translateY(-4px)}75%{transform:rotate(40deg) translateY(2px)}}
#go.peek b{animation:kjp 2.8s cubic-bezier(.3,1,.4,1)}@keyframes kjp{0%,18%{opacity:1;transform:translateY(-48%)}30%,84%{opacity:1;transform:translateY(-27%)}100%{opacity:1;transform:translateY(-50%)}}
#go~h1,#go~p{position:relative}
#kh{position:absolute;left:50%;bottom:calc(max(12px,env(safe-area-inset-bottom)) + 52px);transform:translateX(-50%);height:44px;padding:0 18px;white-space:nowrap;font-weight:700;font-size:14px;display:flex;align-items:center;gap:9px;transition:opacity .4s}
#kh::before{content:"";width:6px;height:22px;border-radius:1px;background:linear-gradient(#e9c58c 68%,#d8371d 68%);transform:rotate(14deg)}
.neta-on #kh{opacity:0}
@media(max-height:480px){#kh{bottom:max(12px,env(safe-area-inset-bottom))}}
#kj{position:fixed;inset:0;margin:auto;padding:0;border:0;background:none;width:min(390px,calc(100vw - 32px));max-width:none;height:min(720px,calc(100dvh - 32px));max-height:none;overflow:visible;color:#1c1712}
#kj::backdrop{background:rgba(4,6,40,.7)}
#kj .in{height:100%;animation:none;background:#fbf7ec;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;padding:clamp(12px,2.4vh,24px) 24px clamp(8px,1.6vh,18px);border:7px double #d8371d;transform-origin:50% 0;font-weight:500}
#kj[open] .in{animation:kju .5s cubic-bezier(.2,.9,.3,1) both}@keyframes kju{from{transform:translateY(-60px) scaleY(.04);opacity:0}}
#kj .no{text-align:center;font:800 clamp(44px,9vh,72px)/1.1 "Shippori Mincho B1","Hiragino Mincho ProN","Yu Mincho",serif;color:#d8371d}
#kj .no b{display:inline-block;font-weight:800}#kj .no .fl{animation:kjf .7s both}@keyframes kjf{45%{transform:rotateX(90deg)}}
#kj .ln{text-align:center;font-size:14px;padding:clamp(6px,1.4vh,14px) 0;border-bottom:1px solid #cdbf9f}#kj .ln strong{display:block;font:800 clamp(20px,3.2vh,26px)/1.3 "Shippori Mincho B1","Hiragino Mincho ProN","Yu Mincho",serif}
#kj .sg{display:grid;align-content:center;justify-items:center;text-align:center;gap:4px;overflow:hidden;font-size:14px}
#kj h2{font-size:clamp(22px,4.4vh,34px);line-height:1.25;font-weight:900;margin:0;overflow-wrap:anywhere;text-wrap:balance}#kj h2.l{font-size:clamp(18px,3vh,24px)}
#kj .by{margin-top:clamp(4px,1.6vh,16px);line-height:1.6}#kj .by b{font-size:17px;display:block}
#kj .go{height:52px;background:#141a5e;color:#fff;display:grid;place-items:center;font-size:17px;font-weight:700}#kj .go:hover{background:#26309a}
#kj .sv{display:flex;justify-content:space-between;align-items:center;font-size:13px}#kj .sv a{height:44px;display:grid;place-items:center;font-weight:700;text-decoration:underline;text-underline-offset:3px}
#kj .bt2{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #cdbf9f}#kj .bt2 button{height:46px;text-align:center;font-weight:700}#kj .bt2 button:hover{color:#d8371d}
@media(max-height:560px){#kj{width:min(720px,calc(100vw - 24px));height:calc(100dvh - 16px)}#kj .in{grid-template:auto auto minmax(0,1fr)/1fr 1.5fr;column-gap:22px;padding:10px 20px}#kj .no{grid-area:1/1}#kj .ln{grid-area:2/1;border:0}#kj .sg{grid-area:1/2/3/3}#kj .ac2{grid-area:3/1/4/3;align-self:end}#kj .go{height:42px}#kj .bt2 button{height:38px}#kj .sv{display:none}}
@media(prefers-reduced-motion:reduce){#kj *{animation:none!important;transition:none!important}#go.ready i,#go.shake i,#go.peek i{animation:kjm .5s ease-in-out infinite!important}#go.peek b{animation:kjp 2.8s!important}#go.out b{transition:none!important}@keyframes kjm{25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}}`},document.head);
lg.innerHTML='<svg viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15.915"/></svg><b aria-hidden="true">二番</b><i></i><em aria-hidden="true">離すと出ます</em>';
const kh=add('button',{id:'kh',textContent:'ロゴ長押しで 二番手くじ'},lg.parentNode);
const kj=add('dialog',{id:'kj'},document.body);kj.setAttribute('aria-label','二番手くじ');
kj.innerHTML='<div class="in"><div class="no">第<b>二</b>番</div><p class="ln"><strong></strong><span></span></p><div class="sg"><small></small><h2></h2><p class="by"></p></div><div class="ac2"><a class="go" target="_blank" rel="noopener">この演奏を見る</a><div class="sv"><span>元曲を聴く</span></div><div class="bt2"><button class="bk2">閉じる</button><button class="ag">もう一回引く</button></div></div></div>';
const $=q=>kj.querySelector(q);SV.forEach(s=>add('a',{textContent:s[0],target:'_blank',rel:'noopener'},$('.sv')));

/* 効果音（音声ファイルは使わず、その場で鳴らす） */
let ac=null,mx=null;
const FX=c=>{const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const m=c.createDynamicsCompressor(),g=c.createGain();g.gain.value=.8;m.connect(g);g.connect(c.destination);
  const env=(t,v,l)=>{const e=c.createGain();e.gain.setValueAtTime(v,t);e.gain.exponentialRampToValueAtTime(.0001,t+l);e.connect(m);return e};
  const ns=(t,f,q,v,l,ty='bandpass')=>{const s=c.createBufferSource(),b=c.createBiquadFilter();s.buffer=nb;b.type=ty;b.frequency.value=f;b.Q.value=q;s.connect(b);b.connect(env(t,v,l));s.start(t,Math.random()*.6,l+.02)};
  const tn=(t,a,z,v,l,ty='sine')=>{const o=c.createOscillator();o.type=ty;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(z,t+l*.6);o.connect(env(t,v,l));o.start(t);o.stop(t+l+.02)};
  const wood=(t,f,v,l=.06)=>{tn(t,f,f*.96,v,l);tn(t,f*2.7,f*2.6,v*.35,l*.5);ns(t,f*2,3,v*.9,.014)};
  const don=(t,v)=>{tn(t,150,58,v,.6);tn(t,240,90,v*.4,.2);ns(t,500,.7,v*.6,.05,'lowpass')};
  return{
    rattle(t){for(let i=0,n=4+Math.random()*3|0;i<n;i++)wood(t+Math.random()*.085,800+Math.random()*900,.16+Math.random()*.2,.035+Math.random()*.03)},   /* ジャラッ */
    stick(t){ns(t,2600,1.2,.25,.16);wood(t+.17,1050,.8,.12);wood(t+.29,1180,.4,.09);wood(t+.37,1250,.2,.07)},   /* シュッ、カラン */
    paper(t){for(let i=0;i<7;i++)ns(t+i*.03+Math.random()*.015,3500+Math.random()*2500,.8,.1+Math.random()*.1,.04);don(t+.3,.95)},   /* パラッ、ドン */
    flip(t){don(t,.7);don(t+.17,1)}}};   /* ドドン */
Kuji.FX=FX;
const wake=async()=>{try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();mx=FX(ac)}if(ac.state!='running')await Promise.race([ac.resume(),new Promise(r=>setTimeout(r,250))])}catch(e){}};
const snd=k=>{if(mx&&ac.state=='running')mx[k](ac.currentTime+.01)};
let rt=0;const shake=on=>{clearInterval(rt);if(on){snd('rattle');rt=setInterval(()=>snd('rattle'),120)}};

const wait=t=>new Promise(r=>setTimeout(r,t));
const bag=n=>{let b=[];return()=>{if(!b.length){b=[...Array(n).keys()];for(let i=n-1;i>0;i--){const j=Math.random()*(i+1)|0;[b[i],b[j]]=[b[j],b[i]]}}return b.pop()}};
const nd=bag(D.length),nl=bag(LK.length);let n=0,busy=false,ready=false,tm=0,eat=false;
const fill=()=>{const[t,o,c,v,d,y,s]=D[nd()],l=LK[nl()];n++;
  $('.ln strong').textContent=l[0];$('.ln span').textContent=l[1];$('.sg small').textContent=o;$('h2').textContent=t;$('h2').className=t.length>14?'l':'';
  const b=document.createElement('b');b.textContent=c;$('.by').replaceChildren('演奏',b,v+'　'+d);
  $('.go').href='https://www.youtube.com/watch?v='+y+(s?'&t='+s+'s':'');
  const q=encodeURIComponent(t+' '+o);kj.querySelectorAll('.sv a').forEach((a,i)=>a.href=SV[i][1](q));
  const k=$('.no b'),m=n;k.className='';k.textContent='二';
  if(n==3||n>3&&Math.random()<.12){k.textContent='一';setTimeout(()=>{if(m!=n)return;k.className='fl';if(kj.open)snd('flip');setTimeout(()=>k.textContent='二',310)},1300)}};
const draw=async()=>{if(busy)return;busy=true;document.body.classList.remove('neta-on');lg.className='shake';await wake();navigator.vibrate?.([40,60,40]);shake(1);await wait(850);shake(0);
  lg.className='out';snd('stick');await wait(850);fill();kj.showModal();snd('paper');lg.className='';busy=false};
const down=()=>{if(busy)return;eat=ready=false;lg.className='hold';clearTimeout(tm);tm=setTimeout(()=>{ready=eat=true;document.body.classList.remove('neta-on');lg.className='ready';shake(1)},850)};
const up=()=>{clearTimeout(tm);if(busy)return;shake(0);if(ready){ready=false;draw()}else lg.className=''};
lg.addEventListener('pointerdown',e=>{if(e.button)return;try{lg.setPointerCapture(e.pointerId)}catch(_){}down()});
['pointerup','pointercancel'].forEach(k=>lg.addEventListener(k,up));lg.addEventListener('contextmenu',e=>e.preventDefault());
lg.addEventListener('keydown',e=>{if(e.key==' '&&!e.repeat)down()});lg.addEventListener('keyup',e=>{if(e.key==' '){if(ready)e.preventDefault();up()}});
kh.onclick=()=>draw();
/* 気づいてもらうため、ときどきロゴが揺れて棒がのぞく */
const peek=()=>{if(lg.className||kj.open||document.hidden||!document.body.classList.contains('top')||document.body.classList.contains('neta-on'))return;lg.className='peek';setTimeout(()=>{if(lg.className=='peek')lg.className=''},2800)};setTimeout(peek,2200);setInterval(peek,7000);
lg.onclick=()=>{if(eat||busy){eat=false;return}tap()};
$('.bk2').onclick=()=>kj.close();$('.ag').onclick=()=>{kj.close();draw()};kj.addEventListener('click',e=>{if(e.target==kj)kj.close()});
return()=>busy||ready||kj.open||lg.className=='hold'};
