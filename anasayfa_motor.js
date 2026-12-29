const d=new Date(),g=["Pazar","Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi"],a=["Ocak","Şubat","Mart","Nisan","Mayıs","Haziran","Temmuz","Ağustos","Eylül","Ekim","Kasım","Aralık"];
document.getElementById("tarih-alani").innerHTML='<span style="color:#c00">'+g[d.getDay()]+'</span>, '+d.getDate()+' '+a[d.getMonth()]+' '+d.getFullYear();
const gn=Math.floor((d-new Date(d.getFullYear(),0,0))/86400000);
const HIKMET_HAVUZU={"derkenar": ["\"Çocuklarınızı, içerisinde yaşadığınız zamana göre değil, onların yaşayacakları zamana göre yetiştirin.\" [Hz. Ali (r.a.)]", "\"Güzel gören güzel düşünür, güzel düşünen hayatından lezzet alır.\" [Bediüzzaman]", "\"İlim ilim bilmektir, ilim kendin bilmektir; sen kendini bilmezsin, ya nice okumaktır.\" [Yunus Emre]", "\"Adalet mülkün temelidir.\" [Hz. Ömer (r.a.)]", "\"Bizi aldatan bizden değildir; doğruluktan ayrılmayan kurtuluşa erer.\" [İslam Ahlakı]", "\"İnsanların en hayırlısı, insanlara faydalı olandır.\" [Hikmetli Söz]", "\"Sabır, kurtuluşun anahtarıdır.\" [Mevlânâ Celâleddîn-i Rûmî]", "\"Ne olursan ol yine gel; burası ümitsizlik dergâhı değildir.\" [Mevlânâ]", "\"Dün geçti, yarın henüz gelmedi; senin olan tek vakit şu andır.\" [İmam Gazâlî]", "\"Kalp deniz, dil kıyıdır; denizde ne varsa kıyıya o vurur.\" [Mevlânâ]", "\"Haksızlık karşısında susan dilsiz şeytandır.\" [İslam Hikmeti]", "\"Edeb yâ Hû! İnsanı insan yapan edebidir.\" [Tasavvuf Sözü]", "\"Bir mum diğer bir mumu tutuşturmakla ışığından bir şey kaybetmez.\" [Mevlânâ]", "\"Kendi nefsini ıslah edemeyen, başkasını ıslah edemez.\" [İmam Şâfiî]", "\"Gül düşünürsün gülistan olursun, diken düşünürsün dikenlik olursun.\" [Mevlânâ]", "\"İlimsiz ibadet, ruhsuz ceset gibidir.\" [Hz. Ali (r.a.)]", "\"Az konuşmak hikmettir, az yemek sıhhattir, az uyumak ibadettir.\" [Lokman Hekim]", "\"İyilik yap denize at, balık bilmezse Hâlık bilir.\" [Türk İrfanı]", "\"Zulüm ile âbâd olanın âhiri berbat olur.\" [Osmanlı Hikmeti]", "\"Kişi sevdiği ile beraberdir.\" [Gönül Dünyası]", "\"Vakit nakittir; boşa geçirilen her an ömürden eksilir.\" [İmam Gazâlî]", "\"Gönül kırmak Kâbe yıkmak gibidir.\" [Yunus Emre]", "\"Tevazu insanı yüceltir, kibir ise alçaltır.\" [Hz. Ebû Bekir (r.a.)]", "\"Bir lisan bir insan, iki lisan iki insan.\" [Atalar Sözü]", "\"Hakiki zenginlik, gönül zenginliğidir.\" [Hikmetli Söz]", "\"Çalışmadan, yorulmadan, üretmeden rahat yaşamak isteyenler evvela haysiyetlerini kaybederler.\" [İbn Haldun]", "\"Kitapsız yaşamak; kör, sağır, dilsiz yaşamaktır.\" [Hikmetli Söz]", "\"Merhamet etmeyene merhamet olunmaz.\" [İslam Ahlakı]", "\"Hayat iman ve cihaddır.\" [Şehid Seyyid Kutub]", "\"Her gecenin bir sabahı, her kışın bir baharı vardır.\" [Hikmetli Söz]"], "atasozu": ["Bıçak yarası geçer, dil yarası geçmez.", "Ben neredeysem, dünyanın ortası orasıdır.", "Damlaya damlaya göl olur.", "Ağaç yaş iken eğilir.", "Sakla samanı, gelir zamanı.", "Bakarsan bağ, bakmazsan dağ olur.", "Bir elin nesi var, iki elin sesi var.", "Komşu komşunun külüne muhtaçtır.", "İyilik eden iyilik bulur.", "Tatlı dil yılanı deliğinden çıkarır.", "İşleyen demir pas tutmaz.", "Güneş girmeyen eve doktor girer.", "Emek olmadan yemek olmaz.", "Bugünün işini yarına bırakma.", "Üzüm üzüme baka baka kararır.", "Ne ekersen onu biçersin.", "Ayağını yorganına göre uzat.", "Ak akçe kara gün içindir.", "Söz gümüşse sükût altındır.", "Dost kara günde belli olur.", "Gülme komşuna, gelir başına.", "Acele işe şeytan karışır.", "Sabreden derviş muradına ermiş.", "Damla damla taş delinir.", "Keskin sirke küpüne zarar verir.", "Taşıma su ile değirmen dönmez.", "Bir fincan kahvenin kırk yıl hatırı vardır.", "Danışan dağı aşmış, danışmayan düz yolda şaşmış.", "İnsanın kıymeti ilmi ile ölçülür.", "Harman yel ile, düğün el ile olur."], "hadis": ["\"Kulun 'Allahım! Senden af ve âfiyet diliyorum' diye Allah'a yalvarmasından daha makbul bir dua yoktur.\" (İbn-i Mâce)", "\"Sizin en hayırlınız Kur'an'ı öğrenen ve öğretendir.\" (Buhârî)", "\"Kolaylaştırınız, zorlaştırmayınız; müjdeleyiniz, nefret ettirmeyiniz.\" (Buhârî, Müslim)", "\"Ameller niyetlere göredir. Herkese ancak niyet ettiği şey vardır.\" (Buhârî, Müslim)", "\"Müslüman, elinden ve dilinden diğer Müslümanların güvende olduğu kimsedir.\" (Buhârî, Müslim)", "\"Sizden biriniz kendisi için sevdiğini kardeşi için de sevmedikçe gerçek mümin olamaz.\" (Buhârî, Müslim)", "\"Temizlik imanın yarısıdır.\" (Müslim)", "\"İnsanlara merhamet etmeyene Allah da merhamet etmez.\" (Buhârî, Müslim)", "\"Güzel söz sadakadır.\" (Buhârî, Müslim)", "\"Kardeşinin yüzüne tebessüm etmen sadakadır.\" (Tirmizî)", "\"Komşusu açken tok yatan bizden değildir.\" (Hâkim)", "\"İlim talep etmek her Müslümana farzdır.\" (İbn-i Mâce)", "\"Hayâ imandandır.\" (Buhârî, Müslim)", "\"Veren el, alan elden üstündür.\" (Buhârî, Müslim)", "\"Allah'a ve ahiret gününe iman eden ya hayır söylesin ya da sussun.\" (Buhârî, Müslim)", "\"Cennet annelerin ayakları altındadır.\" (Nesâî)", "\"Bizi aldatan bizden değildir.\" (Müslim)", "\"İki nimet vardır ki insanların çoğu onların kıymetini bilmez: Sağlık ve boş vakit.\" (Buhârî)", "\"Mümin, müminin aynasıdır.\" (Ebû Dâvûd)", "\"Hiçbir baba, çocuğuna güzel terbiyeden daha üstün bir miras bırakamaz.\" (Tirmizî)", "\"Kuvvetli kimse güreşte rakibini yenen değil, öfkelendiği zaman nefsine hâkim olandır.\" (Buhârî, Müslim)", "\"Allah sizin dış görünüşünüze ve mallarınıza değil, kalplerinize ve amellerinize bakar.\" (Müslim)", "\"Kim bir hayra vesile olursa, o hayrı yapan gibi sevap kazanır.\" (Müslim)", "\"Dul ve yetimlere yardım eden kimse, Allah yolunda cihad eden kimse gibidir.\" (Buhârî, Müslim)", "\"Dua ibadetin özüdür.\" (Tirmizî)", "\"Hasedden sakının; çünkü ateşin odunu yediği gibi hased de iyilikleri yer bitirir.\" (Ebû Dâvûd)", "\"İnsanların en hayırlısı, insanlara en faydalı olanıdır.\" (Taberânî)", "\"Sadaka malı eksiltmez, bilakis artırır.\" (Müslim)", "\"Küçüklerimize merhamet etmeyen, büyüklerimize saygı göstermeyen bizden değildir.\" (Tirmizî)", "\"Sabır, musibetin ilk başa geldiği anda gösterilendir.\" (Buhârî, Müslim)"], "ayet": ["Yoksa siz, Allah içinizden cihad edenleri ve sabredenleri belli etmeden cennete gireceğinizi mi sandınız? (3-Âl-i İmrân / 142)", "Şüphesiz Allah adaleti, iyilik yapmayı ve yakınlara bakmayı emreder. (16-Nahl / 90)", "Ey iman edenler! Sabır ve namaz ile Allah'tan yardım isteyin. Şüphesiz Allah sabredenlerle beraberdir. (2-Bakara / 153)", "Şüphesiz güçlükle beraber bir kolaylık vardır. Gerçekten güçlükle beraber bir kolaylık vardır. (94-İnşirâh / 5-6)", "Allah'ın rahmetinden ümidinizi kesmeyin. Çünkü kâfirler topluluğundan başkası Allah'ın rahmetinden ümit kesmez. (12-Yûsuf / 87)", "Beni anın ki ben de sizi anayım. Bana şükredin, sakın nankörlük etmeyin. (2-Bakara / 152)", "De ki: Hiç bilenlerle bilmeyenler bir olur mu? Ancak akıl sahipleri öğüt alırlar. (39-Zümer / 9)", "Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi ateş azabından koru. (2-Bakara / 201)", "Her nefis ölümü tadacaktır. Sonunda bize döndürüleceksiniz. (29-Ankebût / 57)", "Allah hiçbir kimseye gücünün yeteceğinden başkasını yüklemez. (2-Bakara / 286)", "İyilikle kötülük bir olmaz. Sen kötülüğü en güzel olan şeyle sav. (41-Fussilet / 34)", "Müminler ancak kardeştirler. Öyleyse kardeşlerinizin arasını düzeltin. (49-Hucurât / 10)", "Kim zerre ağırlığınca bir hayır işlerse onun mükâfatını görecektir. (99-Zilzâl / 7)", "Gevşemeyin, hüzünlenmeyin; eğer gerçekten inanıyorsanız üstün olan sizsiniz. (3-Âl-i İmrân / 139)", "Rabbin, kendisinden başkasına kulluk etmemenizi ve anne-babaya iyi davranmanızı emretti. (17-İsrâ / 23)", "Namazı dosdoğru kılın, zekâtı verin ve rükû edenlerle birlikte rükû edin. (2-Bakara / 43)", "O, hanginizin daha güzel amel yapacağını sınamak için ölümü ve hayatı yaratandır. (67-Mülk / 2)", "Allah'a tevekkül et; vekil olarak Allah yeter. (33-Ahzâb / 3)", "De ki: Rabbim! İlmimi artır. (20-Tâhâ / 114)", "Kalpler ancak Allah'ı anmakla huzur bulur. (13-Ra'd / 28)", "Ey iman edenler! Allah'tan korkun ve doğrularla beraber olun. (9-Tevbe / 119)", "Yiyin, için fakat israf etmeyin; çünkü Allah israf edenleri sevmez. (7-A'râf / 31)", "Emanetleri mutlaka ehline verin ve insanlar arasında hükmettiğiniz zaman adaletle hükmedin. (4-Nisâ / 58)", "Bir toplum kendilerindeki iyi özellikleri değiştirmedikçe Allah onlarda bulunanı değiştirmez. (13-Ra'd / 11)", "Allah sabredenleri sever. (3-Âl-i İmrân / 146)", "Şüphesiz namaz, hayâsızlıktan ve kötülükten alıkoyar. (29-Ankebût / 45)", "Andolsun, biz Kur'an'ı öğüt almak için kolaylaştırdık. Öğüt alan yok mudur? (54-Kamer / 17)", "Göklerin ve yerin mülkü Allah'ındır; O her şeye kadirdir. (3-Âl-i İmrân / 189)", "Kullarım sana beni soracak olursa, muhakkak ki ben onlara çok yakınım; bana dua ettiğinde dua edenin duasına cevap veririm. (2-Bakara / 186)", "Biz seni ancak âlemlere rahmet olarak gönderdik. (21-Enbiyâ / 107)"]};let hIdx={derkenar:gn%30,atasozu:gn%30,hadis:gn%30,ayet:gn%30};function hGoster(t){const e=document.getElementById('txt-'+t);if(e)e.textContent=HIKMET_HAVUZU[t][hIdx[t]];}function hDegis(t){hIdx[t]=(hIdx[t]+1)%30;hGoster(t);}['derkenar','atasozu','hadis','ayet'].forEach(function(t){hGoster(t);const e=document.getElementById('txt-'+t);if(e&&e.parentElement){const b=e.parentElement.querySelector('b');if(b&&!b.querySelector('.degistir-btn')){const btn=document.createElement('button');btn.type='button';btn.className='degistir-btn';btn.textContent=' ↻';btn.title='Değiştir';btn.style.cssText='float:right;font-size:12px;padding:1px 6px;cursor:pointer;border:1px solid #bbb;border-radius:4px;background:#fff;color:#003366;';btn.onclick=function(){hDegis(t);};b.appendChild(btn);}}});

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


// === INTERAKTIF ANKET MOTORU ===
(function() {
  const VARSAYILAN_OYLAR = {
    a1: new Array(148, 22, 35, 195),
    a2: new Array(45, 180, 32, 68),
    a3: new Array(12, 19, 169)
  };
  const BILGI_NOTU = {
    a3: "Bilgi: Peygamber Efendimiz'in (s.a.v.) cenaze namazını Müslümanlar gruplar halinde, imamsız olarak münferiden kılmışlardır."
  };

  function oylariGetir(id) {
    try {
      const kayit = localStorage.getItem("ooe_anket_" + id);
      if (kayit) return JSON.parse(kayit);
    } catch (e) {}
    return VARSAYILAN_OYLAR[id].slice();
  }

  function sonucGoster(kart, id, secilenIdx) {
    const oylar = oylariGetir(id);
    if (secilenIdx !== null && secilenIdx >= 0) {
      oylar[secilenIdx] = (oylar[secilenIdx] || 0) + 1;
      try {
        localStorage.setItem("ooe_anket_" + id, JSON.stringify(oylar));
        localStorage.setItem("ooe_anket_secim_" + id, String(secilenIdx));
      } catch (e) {}
    }
    const toplam = oylar.reduce((a, b) => a + b, 0) || 1;
    const etiketler = Array.from(kart.querySelectorAll("label"));
    let html = "<h4>" + kart.querySelector("h4").textContent + "</h4>";

    etiketler.forEach((lbl, idx) => {
      const metin = lbl.textContent.trim();
      const oy = oylar[idx] || 0;
      const yuzde = Math.round((oy / toplam) * 100);
      const seciliMi = (String(idx) === localStorage.getItem("ooe_anket_secim_" + id));
      const renk = seciliMi ? "#2e7d32" : "#0056b3";
      html += '<div style="margin:6px 0;font-size:12px;text-align:left;">' +
        '<div style="display:flex;justify-content:space-between;">' +
        '<span>' + (seciliMi ? "✔ " : "") + metin + '</span>' +
        '<b>%' + yuzde + '</b></div>' +
        '<div style="background:#e9ecef;height:7px;border-radius:4px;overflow:hidden;margin-top:2px;">' +
        '<div style="width:' + yuzde + '%;height:100%;background:' + renk + ';"></div></div></div>';
    });

    html += '<div style="font-size:11px;color:#555;margin-top:6px;text-align:right;">Toplam: ' + toplam + ' oy</div>';
    if (BILGI_NOTU[id]) {
      html += '<div style="margin-top:6px;padding:6px;background:#e8f5e9;border-left:3px solid #2e7d32;font-size:11px;color:#1b5e20;text-align:left;">' + BILGI_NOTU[id] + '</div>';
    }
    kart.innerHTML = html;
  }

  document.querySelectorAll(".anket-kart").forEach(function(kart) {
    const ilkInput = kart.querySelector('input[type="radio"]');
    if (!ilkInput) return;
    const id = ilkInput.name;
    const btn = kart.querySelector("button");

    if (localStorage.getItem("ooe_anket_secim_" + id) !== null) {
      sonucGoster(kart, id, -1);
      return;
    }

    if (btn) {
      btn.removeAttribute("onclick");
      btn.onclick = function() {
        const secili = kart.querySelector('input[name="' + id + '"]:checked');
        if (!secili) {
          alert("Lütfen önce bir seçenek işaretleyiniz.");
          return;
        }
        const tumInputlar = Array.from(kart.querySelectorAll('input[name="' + id + '"]'));
        const idx = tumInputlar.indexOf(secili);
        sonucGoster(kart, id, idx);
      };
    }
  });
})();
