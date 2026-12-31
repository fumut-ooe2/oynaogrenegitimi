function ooeKisayolBaslat(){
var KEY="ooe_kisisel_3_kisayol";
function oku(){try{return JSON.parse(localStorage.getItem(KEY)||"[]");}catch(e){return [];}}
function yaz(l){localStorage.setItem(KEY,JSON.stringify(l.slice(0,3)));}
var bar=document.querySelector(".duyuru-bar");
if(bar){
  var ks=oku();
  if(ks.length && !document.getElementById("ooe-kisayol-serit")){
    var kap=document.createElement("div");
    kap.id="ooe-kisayol-serit";
    kap.style.cssText="display:flex;flex-wrap:wrap;align-items:center;gap:6px;";
    ks.forEach(function(x){
      var elA=document.createElement("a");
      elA.href=x.u;
      elA.textContent="\u2605 "+x.t;
      elA.style.cssText="display:inline-block;padding:2px 9px;background:#ffffff;border:1px solid #f59e0b;border-radius:4px;color:#78350f;font-weight:bold;text-decoration:none;font-size:11.5px;box-shadow:0 1px 2px rgba(0,0,0,0.08);";
      var kutu=document.createElement("span");kutu.style.cssText="display:inline-flex;align-items:center;background:#ffffff;border:1px solid #f59e0b;border-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,0.08);";elA.style.cssText="padding:2px 7px;color:#78350f;font-weight:bold;text-decoration:none;font-size:11.5px;";var sil=document.createElement("span");sil.textContent="×";sil.title="Kısayolu kaldır";sil.style.cssText="padding:1px 6px;color:#b52b27;font-weight:bold;cursor:pointer;border-left:1px solid #fde68a;font-size:12px;";sil.onclick=function(){var nl=oku().filter(function(item){return item.u!==x.u;});yaz(nl);kutu.remove();if(!nl.length)kap.remove();};kutu.appendChild(elA);kutu.appendChild(sil);kap.appendChild(kutu);
    });
    bar.insertBefore(kap,bar.firstChild);
  }
  return;
}
if(document.getElementById("ooe-hizli-kisayol-btn"))return;
var yol=window.location.href;
var parcalar=window.location.pathname.split("/").filter(Boolean);
var dosya=(parcalar.pop()||"").replace(/\.swf\.html$/i,"").replace(/\.(swf|html|htm)$/i,"").replace(/[-_]+/g," ").trim();
var klasor=(parcalar.pop()||"").replace(/[-_]+/g," ").trim();
var tHam=(document.title||"").replace(/Oyna Öğren Eğitimi\s*[-:|]?\s*/i,"").replace(/\.swf\.html$/i,"").replace(/\.(swf|html|htm)$/i,"").trim();
var ham=tHam||(dosya&&dosya.toLowerCase()!=="index"?dosya:klasor)||"Favori Sayfa";
var baslik=ham.charAt(0).toUpperCase()+ham.slice(1);
var btn=document.createElement("button");
btn.id="ooe-hizli-kisayol-btn";
btn.type="button";
function durumGuncelle(){
  var varMi=oku().some(function(x){return x.u===yol;});
  btn.textContent=varMi?"\u2605 Kısayollarda Kayıtlı (Çıkar)":"\u2605 Hızlı Kısayola Ekle ("+baslik+")";
  btn.style.background=varMi?"#2e7d32":"#003366";
}
btn.style.cssText="position:fixed;right:15px;bottom:15px;z-index:2147483647;color:#ffffff;border:2px solid #ffc107;border-radius:20px;padding:7px 15px;font-size:12px;font-family:Tahoma,sans-serif;font-weight:bold;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.4);";
btn.onclick=function(){
  var l=oku(),idx=l.findIndex(function(x){return x.u===yol;});
  if(idx!==-1){l.splice(idx,1);}else{l.unshift({t:baslik,u:yol});}
  yaz(l);durumGuncelle();
};
durumGuncelle();
(document.body||document.documentElement).appendChild(btn);
}
if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",ooeKisayolBaslat);}else{ooeKisayolBaslat();}