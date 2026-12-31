(function(){
var KEY="ooe_kisisel_3_kisayol";
function oku(){ try{ return JSON.parse(localStorage.getItem(KEY)||"[]"); }catch(e){ return []; } }
function yaz(l){ localStorage.setItem(KEY, JSON.stringify(l.slice(0,3))); }
var ic=document.querySelector(".ooe-kayan-ic");
if(ic){
  var ana=ic.innerHTML, ks=oku();
  if(ks.length){
    var ek=ks.map(function(x){ return "<a href="+JSON.stringify(x.u)+" style=margin:0 8px;padding:1px 7px;background:#fff8e1;border:1px solid #f59e0b;border-radius:4px;color:#78350f;font-weight:bold;text-decoration:none;font-size:11.5px>★ "+x.t+"</a>"; }).join("");
    ic.innerHTML=ek+" &nbsp;&bull;&nbsp; "+ana;
  }
  return;
}
var yol=window.location.href;
var ham=(document.title||"Favori Sayfa").replace(/Oyna Öğren Eğitimi\s*[-:|]?\s*/i,"").replace(/\.swf\.html$/i,"").replace(/\.(swf|html|htm)$/i,"").replace(/[-_]+/g," ").trim()||"Kayıtlı Sayfa"; var baslik=ham.charAt(0).toUpperCase()+ham.slice(1);
var btn=document.createElement("button");
btn.type="button";
function durumGuncelle(){
  var varMi=oku().some(function(x){ return x.u===yol; });
  btn.textContent=varMi?"★ Kısayollarda Kayıtlı (Çıkar)":"★ Hızlı Kısayola Ekle";
  btn.style.background=varMi?"#2e7d32":"rgba(0,51,102,0.88)";
}
btn.style.cssText="position:fixed;right:12px;bottom:12px;z-index:99999;color:#fff;border:1px solid #fff;border-radius:20px;padding:5px 12px;font-size:11.5px;font-family:Tahoma,sans-serif;font-weight:bold;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,0.25);";
btn.onclick=function(){
  var l=oku(), idx=l.findIndex(function(x){ return x.u===yol; });
  if(idx!==-1){ l.splice(idx,1); } else { l.unshift({t:baslik,u:yol}); }
  yaz(l); durumGuncelle();
};
durumGuncelle();
document.body.appendChild(btn);
})();