/* Перекраска формы персонажей Kenney (CC0) в цвет команды */
(function(){
  const TINT={boy:(h,s)=>h>=120&&h<=180&&s>.3,girl:(h,s)=>h>=120&&h<=180&&s>.3,boy2:(h,s,v)=>h>=22&&h<=36&&s>.48&&v>.8,girl2:(h,s)=>h>=190&&h<=215&&s>.3};
  const IMG={},TC={};
  const hsv=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;if(h<0)h+=360}return[h,mx?d/mx:0,mx]};
  const rgb=(h,s,v)=>{const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return[f(5)*255,f(3)*255,f(1)*255]};
  const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  window.loadKids=()=>{const ps=[];for(const c in SPR.ch){IMG[c]={};for(const p in SPR.ch[c]){const im=new Image();im.src=SPR.ch[c][p];IMG[c][p]=im;ps.push(im.decode?im.decode().catch(()=>{}):new Promise(r=>{im.onload=im.onerror=r}))}}return Promise.all(ps)};
  window.kidSrc=(c,p,col)=>{c=SPR.ch[c]?c:'boy';p=SPR.ch[c][p]?p:'idle';const k=c+p+col;if(TC[k])return TC[k];let url=SPR.ch[c][p];
    try{const im=IMG[c]&&IMG[c][p];if(im&&im.naturalWidth&&col){const cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;const x=cv.getContext('2d');x.drawImage(im,0,0);
      const d=x.getImageData(0,0,cv.width,cv.height),a=d.data,[th,ts,tv]=hsv(...hex(col)),test=TINT[c];
      for(let i=0;i<a.length;i+=4){if(a[i+3]<8)continue;const[h,s,v]=hsv(a[i],a[i+1],a[i+2]);if(test(h,s,v)){const[r,g,b]=rgb(th,Math.min(1,ts<.2?ts:Math.max(.5,s*ts/.6)),Math.min(1,v*Math.max(.35,tv)/.85));a[i]=r;a[i+1]=g;a[i+2]=b}}
      x.putImageData(d,0,0);url=cv.toDataURL()}}catch(e){}
    return TC[k]=url};
  window.kidImg=(c,p,col,w,cls)=>`<img class="kid ${cls||''}" src="${kidSrc(c,p,col)}" width="${w}" height="${Math.round(w*4/3)}" alt="" draggable="false">`;
  window.animalImg=(a,s)=>SPR.an[a]?`<img src="${SPR.an[a]}" width="${s}" height="${s}" alt="" draggable="false">`:'';
})();
