const d=new Date(),g=["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"],a=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
document.getElementById("tarih-alani").innerHTML='<span style="color:#c00">'+g[d.getDay()]+'</span>, '+d.getDate()+' '+a[d.getMonth()]+' '+d.getFullYear();
const gn=Math.floor((d-new Date(d.getFullYear(),0,0))/86400000);
document.getElementById("txt-derkenar").textContent=['"Çocuklarınızı, onların yaşayacakları zamana göre yetiştirin." [Hz. Ali]','"Güzel gören güzel düşünür." [Bediüzzaman]'][gn%2];
document.getElementById("txt-atasozu").textContent=['Bıçak yarası geçer, dil yarası geçmez.','Damlaya damlaya göl olur.'][gn%2];
document.getElementById("txt-hadis").textContent=['"Sizin en hayırlınız Kur\'an\'ı öğrenen ve öğretendir." (Buhari)','"Kolaylaştırınız, zorlaştırmayınız." (Buhari)'][gn%2];
document.getElementById("txt-ayet").textContent=['Şüphesiz Allah adaleti ve iyilik yapmayı emreder. (16-NAHL/90)','Sabır ve namaz ile Allah\'tan yardım isteyin. (2-BAKARA/153)'][gn%2];

let aktifSehir="Istanbul",aktifUlke="Turkey";
const kutu=document.getElementById("diyanet-vakit-kutusu");
const SUNUCU=["https://api","aladhan","com/v1/"].join(".");

function vakitGetir(s,u="Turkey"){
  aktifSehir=s;aktifUlke=u;
  kutu.innerHTML="<b>"+s+"</b> vakitleri alınıyor...";
  fetch(SUNUCU+"timingsByCity?city="+encodeURIComponent(s)+"&country="+encodeURIComponent(u)+"&method=13")
    .then(r=>r.json())
    .then(dt=>{
      if(dt&&dt.data&&dt.data.timings){
        const t=dt.data.timings;
        kutu.innerHTML="<b>"+s.toUpperCase()+" ("+dt.data.date.readable+") Diyanet Vakitleri:</b><br>"+
          "<span class='vakit-item'><b>İmsak:</b> "+t.Fajr+"</span>"+
          "<span class='vakit-item'><b>Güneş:</b> "+t.Sunrise+"</span>"+
          "<span class='vakit-item'><b>Öğle:</b> "+t.Dhuhr+"</span>"+
          "<span class='vakit-item'><b>İkindi:</b> "+t.Asr+"</span>"+
          "<span class='vakit-item'><b>Akşam:</b> "+t.Maghrib+"</span>"+
          "<span class='vakit-item'><b>Yatsı:</b> "+t.Isha+"</span>";
      }
    }).catch(()=>{kutu.innerHTML="Vakitler şu an güncellenemedi. Lütfen sayfayı yenileyin.";});
}

function cokluGunGetir(gs){
  const b=gs===7?"Haftalık":"Aylık",sm=new Date();
  kutu.innerHTML="<b>"+aktifSehir+"</b> "+b+" takvim hazırlanıyor...";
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
        kutu.innerHTML="<div style='display:flex;justify-content:space-between'><b>"+aktifSehir.toUpperCase()+" "+b+" İmsakiye</b><button onclick='vakitGetir(aktifSehir,aktifUlke)' style='background:#d9534f;color:#fff;border:none;padding:2px 8px;border-radius:4px;cursor:pointer'>Kapat</button></div><div style='max-height:240px;overflow-y:auto'><table id='aylik-tablo'><tr><th>Tarih</th><th>İmsak</th><th>Güneş</th><th>Öğle</th><th>İkindi</th><th>Akşam</th><th>Yatsı</th></tr>"+st+"</table></div>";
      }
    });
}

document.getElementById("sehirSec").onchange=function(){vakitGetir(this.value)};
document.getElementById("hesaplaBtn").onclick=function(){
  const s=document.getElementById("sehirSec").value,p=document.querySelector('input[name="periyot"]:checked').value;
  if(p==="hafta")cokluGunGetir(7);else if(p==="ay")cokluGunGetir(30);else vakitGetir(s);
};
vakitGetir("Istanbul");

const sergiler=[['ooe/o-ayasofya.jpg', 'Ayasofya Camii'], ['ooe/o-edirnesel2.jpg', 'Edirne Selimiye Camii'], ['ooe/o-bursaulucamii.jpg', 'Bursa Ulu Camii'], ['ooe/o-fatihcami.jpg', 'Fatih Camii'], ['ooe/o-topksaray.jpg', 'Topkapı Sarayı'], ['ooe/o-kizkuleuzerinden.jpg', 'Kız Kulesi'], ['ooe/o-beysehircami.jpg', 'Beyşehir Eşrefoğlu Camii'], ['ooe/o-cifteminare.jpg', 'Erzurum Çifte Minareli Medrese'], ['ooe/panorama.jpg', 'Panoramik Manzara']];
let sIdx=0;
function sergiDegis(y){
  sIdx=(sIdx+y+sergiler.length)%sergiler.length;
  const img=document.getElementById("sergi-img"),bsl=document.getElementById("sergi-baslik");
  if(img&&bsl){img.src=sergiler[sIdx][0];bsl.textContent=sergiler[sIdx][1];}
}
window.sergiDegis=sergiDegis;
setInterval(()=>sergiDegis(1),5000);
