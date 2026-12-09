(function(){
var $=function(i){return document.getElementById(i)};
var pages=[].slice.call(document.querySelectorAll('.page')),cur=0;
function go(n){
  pages[cur].classList.remove('on');cur=n;pages[cur].classList.add('on');window.scrollTo(0,0);
  if(n===7)setTimeout(party,300);
}
[].slice.call(document.querySelectorAll('[data-go]')).forEach(function(b){
  b.addEventListener('click',function(){go(+b.dataset.go)})
});

/* floating hearts, butterflies */
var sy=['💗','💕','💖','🦋','🌸','✨','🎀','💞','🦋'],bg=$('bg');
function spawn(){
  var e=document.createElement('div');e.className='fl';e.textContent=sy[Math.floor(Math.random()*sy.length)];
  e.style.left=Math.random()*100+'%';e.style.fontSize=(14+Math.random()*22)+'px';
  e.style.animationDuration=(7+Math.random()*7)+'s';bg.appendChild(e);setTimeout(function(){e.remove()},15000);
}
setInterval(spawn,650);

/* confetti */
function party(){
  var em=['💗','💕','✨','🌸','🎉','💖','🦋','🎀'];
  for(var i=0;i<90;i++)(function(i){setTimeout(function(){
    var c=document.createElement('div');c.className='cf';c.textContent=em[Math.floor(Math.random()*em.length)];
    c.style.left=Math.random()*100+'vw';c.style.fontSize=(12+Math.random()*18)+'px';
    c.style.animationDuration=(2+Math.random()*3)+'s';document.body.appendChild(c);setTimeout(function(){c.remove()},5200);
  },i*25)})(i);
}


/* PIN */
var PIN='1227',val='',pad=$('pad');
[].slice.call(pad.children).forEach(function(b){var k=b.dataset.k;b.onpointerdown=function(e){e.preventDefault();press(k)};b.onclick=function(e){if(e.detail===0)press(k)}});
var fails=0;
function draw(){[].slice.call($('dots').children).forEach(function(d,i){d.classList.toggle('f',i<val.length)})}
function press(k){
  if(k==='C')val='';else if(k==='⌫')val=val.slice(0,-1);else if(val.length<4)val+=k;
  $('err').textContent='';draw();
  if(val.length===4){
    if(val===PIN){$('err').textContent='Sahi PIN! Welcome Simran 💖';setTimeout(function(){go(1)},250)}
    else{fails++;var d=$('dots');d.classList.remove('bad');void d.offsetWidth;d.classList.add('bad');
      $('err').textContent=fails>1?'Galat PIN! Hint: 12/27 yaani teri tareekh 💔':'Galat PIN! Phir se koshish karo 💔';
      setTimeout(function(){val='';draw()},300)}
  }
}
document.addEventListener('keydown',function(e){if(cur!==0)return;if(/^\d$/.test(e.key))press(e.key);else if(e.key==='Backspace')press('⌫')});
function clock(){var d=new Date();$('clk').textContent=d.getHours()%12||12+':'+('0'+d.getMinutes()).slice(-2);$('clk').textContent=(d.getHours()%12||12)+':'+('0'+d.getMinutes()).slice(-2)}
clock();setInterval(clock,20000);



/* YES / NO */
var nom=['Pakka? 🥺','Soch le na 🥹','Bhai ka dil toot jayega 💔','Ab to YES hi dabana padega 😜'],ni=0,ys=20;
$('yes').onclick=function(){go(2)};
$('no').onclick=function(){
  $('ynmsg').textContent=nom[Math.min(ni,nom.length-1)];ni++;ys+=5;$('yes').style.fontSize=ys+'px';
  var b=$('no'),w=$('yn');b.style.transform='translate('+(Math.random()*120-60)+'px,'+(Math.random()*30-15)+'px) scale('+Math.max(.5,1-ni*.1)+')';
};

/* gifts */
var gm=[
 'Ek wada: jab bhi tujhe zaroorat padegi, main sabse pehle tere saath khada milunga. Chahe raat ke 2 baje hi kyun na ho. 🤝',
 'Coupon: aaj ke din main teri koi bhi baat bina behes kiye maanunga. Sirf aaj ke liye valid hai 😄🎟️',
 'Teri pasand ki treat meri taraf se! Bas bol dena kab aur kahan chahiye. 🍰🍫'
],opened={};
[].slice.call(document.querySelectorAll('.g')).forEach(function(b){
  b.onclick=function(){
    var i=+b.dataset.g;b.classList.add('open');b.textContent=['🎀','🧸','🍫'][i];opened[i]=1;
    $('rev').textContent=gm[i];var n=Object.keys(opened).length;$('gc').textContent=n+' / 3 khule';
    if(n===3)$('g-next').disabled=false;party2();
  };
});
function party2(){for(var i=0;i<14;i++)(function(i){setTimeout(function(){
  var c=document.createElement('div');c.className='cf';c.textContent=['💗','✨','🌸'][i%3];
  c.style.left=Math.random()*100+'vw';c.style.fontSize='18px';c.style.animationDuration='1.8s';
  document.body.appendChild(c);setTimeout(function(){c.remove()},2000)},i*40)})(i)}

/* letter */
var L='Dear Simran,\n\nTu meri zindagi ka sabse pyaara tohfa hai. Hum chahe kitna bhi ladein, meri favourite behen tu hi rahegi, hamesha.\n\nBhagwan kare tujhe khushi, pyaar, kamyaabi aur dher saari achhi yaadein mile. Bas aise hi muskurati reh aur chamakti reh, meri pagli.\n\nLots of love,\nTera bhai, Geto ❤️';
var typing=false;
$('env').onclick=function(){
  if(typing)return;typing=true;$('envw').style.display='none';
  var l=$('letter');l.classList.add('show','caret');var i=0;
  (function t(){l.textContent=L.slice(0,i);i++;
    if(i<=L.length)setTimeout(t,i%40===0?160:38);else{l.classList.remove('caret');$('l-next').disabled=false}})();
};

/* countdown */
function tick(){
  var n=new Date(),t=new Date(n.getFullYear(),11,27);
  if(n.getMonth()===11&&n.getDate()===27){t=n}
  else if(n>t)t=new Date(n.getFullYear()+1,11,27);
  var s=Math.max(0,Math.floor((t-n)/1000));
  $('d').textContent=Math.floor(s/86400);$('h').textContent=Math.floor(s%86400/3600);
  $('m').textContent=Math.floor(s%3600/60);$('s').textContent=s%60;
}
tick();setInterval(tick,1000);
$('party').onclick=party;
$('again').onclick=$('again2').onclick=function(){vd.pause();vd.currentTime=0;ckS=0;$('ck').setAttribute('class','bobc');$('cktxt').textContent='Pehle dil se wish maango, phir candles bujhao.';$('ckbtn').textContent='Candles bujhao 🕯️';$('ckbtn').disabled=false;$('ck-next').disabled=true;
  val='';fails=0;draw();opened={};ni=0;ys=20;$('yes').style.fontSize='20px';$('no').style.transform='';$('ynmsg').textContent='';
  [].slice.call(document.querySelectorAll('.g')).forEach(function(b){b.classList.remove('open');b.textContent='🎁'});
  $('rev').textContent='Kisi bhi gift par tap karo 👆';$('gc').textContent='0 / 3 khule';$('g-next').disabled=true;
  bp=0;fn={};$('b-next').disabled=true;$('r-next').disabled=true;$('wish').textContent='Koi balloon tap karo 🎈';[].slice.call(document.querySelectorAll('.bln')).forEach(function(b){b.classList.remove('p')});[].slice.call(document.querySelectorAll('.rs')).forEach(function(b){b.classList.remove('f')});typing=false;$('envw').style.display='';$('letter').className='letter';$('letter').textContent='';$('l-next').disabled=true;go(0);
};


/* balloons */
var bw=['Tu hamesha khush rahe, bas yahi meri sabse badi wish hai. 💗','Tere saare sapne poore hon, aur main har kadam tere saath rahun. ✨','Ladai toh chalti rahegi, par tu meri jaan hai pagli. 😄','Is saal tujhe wo sab mile jo tu dil se maangti hai. 🌸','Teri hansi se ghar mein raunak hai, aise hi hansti reh. 😊','Sabse pyaari behen ko sabse pyaara birthday! 🎂'],bp=0;
bw.forEach(function(t){var b=document.createElement('button');b.className='bln';b.textContent='🎈';b.setAttribute('aria-label','Balloon');
  b.onclick=function(){if(b.classList.contains('p'))return;b.classList.add('p');$('wish').textContent=t;party2();if(++bp===bw.length)$('b-next').disabled=false};$('bl').appendChild(b)});
/* flip cards */
var fc=[['🌸','Tu meri sabse pyaari ladli behen hai.'],['😊','Teri muskaan meri sabse badi khushi hai.'],['🦋','Udti reh, khul ke jee. Bhai neeche se pakad ke rakhega.'],['🎀','Tu jaisi hai, bilkul waisi pyaari hai.'],['💫','Khud par bharosa rakhna, tu sab kar sakti hai.'],['💗','Aaj tera din hai, khoob enjoy kar!']],fn={};
fc.forEach(function(c,i){var b=document.createElement('button');b.className='rs';b.setAttribute('aria-label','Card palto');
  b.innerHTML='<div class="ri"><div class="fr">'+c[0]+'</div><div class="bk">'+c[1]+'</div></div>';
  b.onclick=function(){b.classList.toggle('f');fn[i]=1;if(Object.keys(fn).length===fc.length)$('r-next').disabled=false};$('rs').appendChild(b)});
/* share */
$('share').onclick=function(){var u=location.href,t='🎂 Happy Birthday Simran! Bhai ne ek surprise banaya hai 💗';
  if(navigator.share){navigator.share({title:'Happy Birthday Simran',text:t,url:u}).catch(function(){})}
  else window.open('https://wa.me/?text='+encodeURIComponent(t+'\n'+u),'_blank')};
/* music: autoplay + first-touch fallback */
var armEv=['pointerdown','touchstart','keydown','click'];
function arm(e){if(e.target&&e.target.closest&&e.target.closest('#mus'))return;setTimeout(startMusic,0)}
armEv.forEach(function(n){document.addEventListener(n,arm,{passive:true})});

/* cake cutting */
var ckS=0;
$('ckbtn').onclick=function(){
  var sv=$('ck'),t=$('cktxt'),b=this;
  if(ckS===0){ckS=1;sv.classList.add('out');t.textContent='Wish pakki! Ab cake kaato 🎉';b.textContent='Cake kaato 🔪';party2()}
  else if(ckS===1){ckS=2;sv.classList.add('cut');b.disabled=true;
    setTimeout(function(){t.textContent='Pehla slice meri pyaari behen Simran ke liye 💗';party();$('ck-next').disabled=false},1500)}
};
/* video + music */
var wasP=0,vd=$('vid');
vd.addEventListener('play',function(){if(playing){wasP=1;$('mus').click()}});
['pause','ended'].forEach(function(e){vd.addEventListener(e,function(){if(wasP){wasP=0;$('mus').click()}})});
/* music: uploaded birthday song */
var aud=$('aud'),playing=false;
aud.volume=.8;
function startMusic(){
  if(playing)return;playing=true;$('mus').classList.add('on');$('mus').textContent='🎶';
  var r=aud.play();if(r&&r.catch)r.catch(function(){playing=false;$('mus').classList.remove('on');$('mus').textContent='🔇'});
}
$('mus').onclick=function(){
  if(playing){playing=false;aud.pause();this.classList.remove('on');this.textContent='🔇'}
  else startMusic();
};
aud.addEventListener('playing',function(){armEv.forEach(function(n){document.removeEventListener(n,arm)})});
startMusic();
})();

/* video load: video.js file se, baad mein */
(function(){var t=document.createElement('script');t.src='video.js?v=2';document.body.appendChild(t)})();
