(function(){
var bar=document.querySelector(".duyuru-bar");
var ic=document.querySelector(".ooe-kayan-ic");
if(!bar || !ic) return;
var anaMetin=ic.innerHTML;
var KEY="ooe_kisisel_3_kisayol";
function oku(){ try{ return JSON.parse(localStorage.getItem(KEY)||"[]"); }catch(e){ return []; } }
function temizUrl(u){ u=(u||"").trim(); if(!u) return ""; if(u.indexOf("javascript:")===0 || u.indexOf("data:")===0) return ""; return u; }
function ciz(){
  var ks=oku();
  if(!ks.length){ ic.innerHTML=anaMetin; return; }
  var ek=ks.map(function(x){ return "<a href="+JSON.stringify(x.u)+" style=margin:0 8px;padding:1px 7px;background:#fff8e1;border:1px solid #f59e0b;border-radius:4px;color:#78350f;font-weight:bold;text-decoration:none;font-size:11.5px>★ "+x.t.replace(/</g,"&lt;")+"</a>"; }).join("");
  ic.innerHTML=ek+" &nbsp;&bull;&nbsp; "+anaMetin;
}
bar.style.display="flex"; bar.style.alignItems="center"; bar.style.gap="6px";
var btn=document.createElement("button");
btn.type="button";
btn.textContent="★ 3 Kısayol";
btn.title="İstediğiniz herhangi bir sayfa veya dosya linkini ekleyin";
btn.style.cssText="flex-shrink:0;background:#003366;color:#fff;border:none;border-radius:4px;padding:2px 8px;font-size:11px;font-weight:bold;cursor:pointer;";
var panel=document.createElement("div");
panel.style.cssText="display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#fff;border:2px solid #003366;border-radius:8px;padding:14px;z-index:99999;box-shadow:0 8px 25px rgba(0,0,0,0.35);width:330px;max-width:92vw;font-family:Tahoma,sans-serif;font-size:12px;";
function panelAc(){
  var mevcut=oku();
  var h="<div style=font-weight:bold;color:#003366;margin-bottom:4px;font-size:13px>★ Kişisel 3 Sayfa / Dosya Kısayolu</div><div style=font-size:11px;color:#555;margin-bottom:8px>İstediğiniz sayfanın adını ve adresini (linkini) yazın veya yapıştırın:</div>";
  for(var i=0;i<3;i++){
    h+="<div style=background:#f4f7fb;padding:6px;border-radius:5px;margin-bottom:6px;border:1px solid #d5e0ec><div style=font-weight:bold;margin-bottom:3px>'+(i+1)+'. Kısayol</div><input id=ooe_ks_t'+i+' placeholder=Başlık_örnek:_Abdest_Oyunu style=width:100%;box-sizing:border-box;padding:3px 5px;margin-bottom:3px;font-size:11.5px><input id=ooe_ks_u'+i+' placeholder=Sayfa_veya_Dosya_Linki_yapıştırın style=width:100%;box-sizing:border-box;padding:3px 5px;font-size:11.5px></div>";
  }
  h+="<div style=display:flex;justify-content:space-between;margin-top:10px><button type=button id=ooe_ks_temizle style=padding:4px 8px;background:#d9534f;color:#fff;border:none;border-radius:4px;cursor:pointer;font-size:11px>Temizle</button><div><button type=button id=ooe_ks_iptal style=padding:4px 10px;margin-right:5px;cursor:pointer>Kapat</button><button type=button id=ooe_ks_kaydet style=padding:4px 12px;background:#2e7d32;color:#fff;border:none;border-radius:4px;font-weight:bold;cursor:pointer>Kaydet</button></div></div>";
  panel.innerHTML=h; panel.style.display="block";
  for(var i=0;i<3;i++){ if(mevcut[i]){ document.getElementById("ooe_ks_t"+i).value=mevcut[i].t; document.getElementById("ooe_ks_u"+i).value=mevcut[i].u; } }
  document.getElementById("ooe_ks_iptal").onclick=function(){ panel.style.display="none"; };
  document.getElementById("ooe_ks_temizle").onclick=function(){ localStorage.removeItem(KEY); panel.style.display="none"; ciz(); };
  document.getElementById("ooe_ks_kaydet").onclick=function(){
    var yeni=[];
    for(var i=0;i<3;i++){
      var t=(document.getElementById("ooe_ks_t"+i).value||"").trim();
      var u=temizUrl(document.getElementById("ooe_ks_u"+i).value);
      if(u){ yeni.push({t:t||("Kısayol "+(i+1)), u:u}); }
    }
    localStorage.setItem(KEY, JSON.stringify(yeni));
    panel.style.display="none"; ciz();
  };
}
btn.onclick=panelAc;
bar.appendChild(btn);
document.body.appendChild(panel);
ciz();
})();