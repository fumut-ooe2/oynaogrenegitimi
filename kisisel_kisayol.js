function ooeKisayolBaslat(){
var KEY="ooe_kisisel_3_kisayol";
function oku(){ try{ return JSON.parse(localStorage.getItem(KEY)||"[]"); }catch(e){ return []; } }
function yaz(l){ localStorage.setItem(KEY, JSON.stringify(l.slice(0,3))); }
var ic=document.querySelector(".ooe-kayan-ic");
if(ic){
  var ana=ic.innerHTML, ks=oku();
  if(ks.length){
    var ek=ks.map(function(x){ return "<a href="+JSON.stringify(x.u)+" style="+JSON.stringify("display:inline-block;margin:0 8px;padding:1px 9px;background:#fff8e1;border:1px solid #f59e0b;border-radius:4px;color:#78350f;font-weight:bold;text-decoration:none;font-size:11.5px;")+>★ "+x.t+"</a>"; }).join(" ");
    ic.innerHTML=ek+" &nbsp;&nbsp;&bull;&nbsp;&nbsp; "+ana;
  }
  return;
}
if(document.getElementById("ooe-hizli-kisayol-btn")) return;
var yol=window.location.href;
var parcalar=window.location.pathname.split("/").filter(Boolean);
var dosya=(parcalar.pop()||"").replace(/\.swf\.html$/i,"").replace(/\.(swf|html|htm)$/i,"").replace(/[-_]+/g," ").trim();
var klasor=(parcalar.pop()||"").replace(/[-_]+/g," ").trim();
var tHam=(document.title||"").replace(/Oyna Öğren Eğitimi\s*[-:|]?\s*/i,"").replace(/\.swf\.html$/i,"").replace(/\.(swf|html|htm)$/i,"").trim();
var ham=tHam || (dosya&&dosya.toLowerCase()!=="index" ? dosya : klasor) || "Favori Sayfa";
var baslik=ham.charAt(0).toUpperCase()+ham.slice(1);
var btn=document.createElement("button");
btn.id="ooe-hizli-kisayol-btn";
btn.type="button";
function durumGuncelle(){
  var varMi=oku().some(function(x){ return x.u===yol; });
  btn.textContent=varMi?"★ Kısayollarda Kayıtlı (Çıkar)":"★ Hızlı Kısayola Ekle ("+baslik+")";
  btn.style.background=varMi?"#2e7d32":"#003366";
}
btn.style.cssText="position:fixed;right:15px;bottom:15px;z-index:2147483647;color:#ffffff;border:2px solid #ffc107;border-radius:20px;padding:7px 15px;font-size:12px;font-family:Tahoma,sans-serif;font-weight:bold;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.4);";
btn.onclick=function(){
  var l=oku(), idx=l.findIndex(function(x){ return x.u===yol; });
  if(idx!==-1){ l.splice(idx,1); } else { l.unshift({t:baslik,u:yol}); }
  yaz(l); durumGuncelle();
};
durumGuncelle();
(document.body||document.documentElement).appendChild(btn);
}
if(document.readyState==="loading"){ document.addEventListener("DOMContentLoaded", ooeKisayolBaslat); } else { ooeKisayolBaslat(); }