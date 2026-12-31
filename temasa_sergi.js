var sergiler=[["indir/ebru.png", "Geleneksel Türk Ebru Sanatı"], ["degisik/sobalidolmus.jpg", "Nostaljik Sobalı Dolmuş"], ["indir/arkaplan-bim-belediye/bbparkdrsahmet.jpg", "Dr. Sadık Ahmet Parkı"], ["indir/arkaplan-bim-belediye/cimen.jpg", "Doğa ve Yeşil Manzara"], ["kutuphane/salihevlat.jpg", "Kütüphane ve İlim Hazinesi"], ["indir/Oyna Öğren Eğitimi.png", "Oyna Öğren Eğitimi Özel"], ["degisik/kaybolanmeslekler.jpg", "Kaybolan Tarihi Mesleklerimiz"], ["kurankerim/hutbeberatkurtulus.jpg", "Berat ve Kurtuluş Gecesi"]];
for(var i=sergiler.length-1; i>0; i--){
var r=Math.floor(Math.random()*(i+1));
var tmp=sergiler[i]; sergiler[i]=sergiler[r]; sergiler[r]=tmp;
}
var sIdx=0;
function sergiDegis(y){
sIdx=(sIdx+y+sergiler.length)%sergiler.length;
var img=document.getElementById("sergi-img");
var bsl=document.getElementById("sergi-baslik");
if(img){ img.src=sergiler[sIdx][0]; }
if(bsl){ bsl.textContent=sergiler[sIdx][1]; }
}
window.sergiDegis=sergiDegis;
sergiDegis(0);
setInterval(function(){ sergiDegis(1); }, 5000);