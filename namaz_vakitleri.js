let aktifSehir="Istanbul",aktifUlke="Turkey";
const kutu=document.getElementById("diyanet-vakit-kutusu");
const SUNUCU=["https://api","aladhan","com/v1/"].join(".");
function vakitGetir(s,u="Turkey"){
  aktifSehir=s;aktifUlke=u;
  baslatSayac(t);kutu.innerHTML="<b>"+s+"</b> vakitleri alınıyor...";
  fetch(SUNUCU+"timingsByCity?city="+encodeURIComponent(s)+"&country="+encodeURIComponent(u)+"&method=13").then(function(r){return r.json();}).then(function(dt){
    if(dt&&dt.data&&dt.data.timings){
      var t=dt.data.timings,hj=dt.data.date.hijri,H_AY={"1": "Muharrem", "2": "Safer", "3": "Rebiülevvel", "4": "Rebiülahir", "5": "Cemaziyelevvel", "6": "Cemaziyelahir", "7": "Receb", "8": "Şaban", "9": "Ramazan", "10": "Şevval", "11": "Zilkade", "12": "Zilhicce"},M_AY=["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"],GUN=["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"],H_GUN=["Yevmü'l-Ehad", "Yevmü'l-İsneyn", "Yevmü's-Sülâsâ", "Yevmü'l-Erbiâ", "Yevmü'l-Hamîs", "Yevmü'l-Cum'a", "Yevmü's-Sebt"],sd=new Date(),gIdx=sd.getDay();
      var mil=sd.getDate()+" "+M_AY[sd.getMonth()]+" "+sd.getFullYear()+" <b style='color:#b52b27;'>"+GUN[gIdx]+"</b>";
      var hic=parseInt(hj.day,10)+" "+(H_AY[hj.month.number]||hj.month.en)+" "+hj.year+" "+H_GUN[gIdx];
      var sad=s==="Jerusalem"?"KUDÜS":(s==="Madinah"||s==="Medina")?"MEDİNE":(s==="Makkah"||s==="Mecca")?"MEKKE":s.toLocaleUpperCase("tr-TR");
      baslatSayac(t);kutu.innerHTML='<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:4px;"><span><b>'+sad+'</b> <span style="font-size:11px;color:#444;">(<b style="color:#006633;">'+hic+'</b> / '+mil+')</span></span><span><span class="vakit-item"><b>İmsak:</b> '+t.Fajr+'</span><span class="vakit-item"><b>Güneş:</b> '+t.Sunrise+'</span><span class="vakit-item"><b>Öğle:</b> '+t.Dhuhr+'</span><span class="vakit-item"><b>İkindi:</b> '+t.Asr+'</span><span class="vakit-item"><b>Akşam:</b> '+t.Maghrib+'</span><span class="vakit-item"><b>Yatsı:</b> '+t.Isha+'</span></span></div>';
    }
  }).catch(function(){baslatSayac(t);kutu.innerHTML="Vakitler şu an güncellenemedi. Lütfen sayfayı yenileyin.";});
}
function cokluGunGetir(gs){
  const b=gs===7?"Haftalık":"Aylık",sm=new Date();
  baslatSayac(t);kutu.innerHTML="<b>"+aktifSehir+"</b> "+b+" takvim hazırlanıyor...";
  fetch(SUNUCU+"calendarByCity/"+sm.getFullYear()+"/"+(sm.getMonth()+1)+"?city="+encodeURIComponent(aktifSehir)+"&country="+encodeURIComponent(aktifUlke)+"&method=13")
    .then(r=>r.json())
    .then(dt=>{
      if(dt&&dt.data&&Array.isArray(dt.data)){
        let l=dt.data;
        if(gs===7){
          const bg=sm.getDate(),ix=l.findIndex(x=>parseInt(x.date.gregorian.day,10)>=bg);
          l=ix!==-1?l.slice(ix,ix+7):l.slice(0,7);
        }
        let st=l.map(x=>{
          const t=x.timings,z=v=>v.split(" ")[0];
          return"<tr><td><b>"+x.date.readable+"</b></td><td>"+z(t.Fajr)+"</td><td>"+z(t.Sunrise)+"</td><td>"+z(t.Dhuhr)+"</td><td>"+z(t.Asr)+"</td><td>"+z(t.Maghrib)+"</td><td>"+z(t.Isha)+"</td></tr>";
        }).join("");
        baslatSayac(t);kutu.innerHTML="<div style='display:flex;justify-content:space-between'><b>"+aktifSehir.toUpperCase()+" "+b+" İmsakiye</b><button onclick='vakitGetir(aktifSehir,aktifUlke)' style='background:#d9534f;color:#fff;border:none;padding:2px 8px;border-radius:4px;cursor:pointer'>Kapat</button></div><div style='max-height:240px;overflow-y:auto'><table id='aylik-tablo'><tr><th>Tarih</th><th>İmsak</th><th>Güneş</th><th>Öğle</th><th>İkindi</th><th>Akşam</th><th>Yatsı</th></tr>"+st+"</table></div>";
      }
    });
}

document.getElementById("sehirSec").onchange=function(){vakitGetir(this.value)};
document.getElementById("hesaplaBtn").onclick=function(){
  const s=document.getElementById("sehirSec").value,p=document.querySelector('input[name="periyot"]:checked').value;
  if(p==="hafta")cokluGunGetir(7);else if(p==="ay")cokluGunGetir(30);else vakitGetir(s);
};
vakitGetir("Istanbul");

const sergiler=[["indir/ebru.png", "Geleneksel Türk Ebru Sanatı"], ["degisik/sobalidolmus.jpg", "Nostaljik Sobalı Dolmuş"], ["indir/arkaplan-bim-belediye/bbparkdrsahmet.jpg", "Dr. Sadık Ahmet Parkı"], ["indir/arkaplan-bim-belediye/cimen.jpg", "Doğa ve Yeşil Manzara"], ["kutuphane/salihevlat.jpg", "Kütüphane ve İlim Hazinesi"], ["indir/Oyna Öğren Eğitimi.png", "Oyna Öğren Eğitimi Özel"]];
let sIdx=0;
function sergiDegis(y){
  sIdx=(sIdx+y+sergiler.length)%sergiler.length;
  const img=document.getElementById("sergi-img"),bsl=document.getElementById("sergi-baslik");
  if(img&&bsl){img.src=sergiler[sIdx][0];bsl.textContent=sergiler[sIdx][1];}
}
window.sergiDegis=sergiDegis;
setInterval(()=>sergiDegis(1),5000);

let sayacTimer=null;
function baslatSayac(t){
  if(sayacTimer)clearInterval(sayacTimer);
  var liste=[["İmsak",t.Fajr],["Güneş",t.Sunrise],["Öğle",t.Dhuhr],["İkindi",t.Asr],["Akşam",t.Maghrib],["Yatsı",t.Isha]];
  function guncelle(){
    var el=document.getElementById("vakit-sayac");if(!el)return;
    var simdi=new Date(),hedef=null,ad="";
    for(var i=0;i<liste.length;i++){
      var p=liste[i][1].split(":"),dt=new Date(simdi.getFullYear(),simdi.getMonth(),simdi.getDate(),parseInt(p[0],10),parseInt(p[1],10),0);
      if(dt>simdi){hedef=dt;ad=liste[i][0];break;}
    }
    if(!hedef){var p=liste[0][1].split(":");hedef=new Date(simdi.getFullYear(),simdi.getMonth(),simdi.getDate()+1,parseInt(p[0],10),parseInt(p[1],10),0);ad="İmsak";}
    var fark=Math.floor((hedef-simdi)/1000),sa=String(Math.floor(fark/3600)).padStart(2,"0"),dk=String(Math.floor((fark%3600)/60)).padStart(2,"0"),sn=String(fark%60).padStart(2,"0");
    el.innerHTML="⏳ "+ad+" vaktine: <span style='color:#b52b27;font-family:monospace;font-size:12.5px;'>"+sa+":"+dk+":"+sn+"</span>";
  }
  guncelle();sayacTimer=setInterval(guncelle,1000);
}
