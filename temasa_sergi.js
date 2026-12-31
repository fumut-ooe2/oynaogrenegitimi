var sergiler=[["ooe/sergi_hizli/s1.jpg", "Geleneksel Türk Ebru Sanatı"], ["ooe/sergi_hizli/s2.jpg", "Nostaljik Sobalı Dolmuş"], ["ooe/sergi_hizli/s3.jpg", "Dr. Sadık Ahmet Parkı"], ["ooe/sergi_hizli/s4.jpg", "Doğa ve Yeşil Manzara"], ["ooe/sergi_hizli/s5.jpg", "Kütüphane ve İlim Hazinesi"], ["ooe/sergi_hizli/s6.jpg", "Oyna Öğren Eğitimi Özel"], ["ooe/sergi_hizli/s7.jpg", "Kaybolan Tarihi Mesleklerimiz"], ["ooe/sergi_hizli/s8.jpg", "Berat ve Kurtuluş Gecesi"]];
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