const sergiler=[["indir/ebru.png", "Geleneksel Türk Ebru Sanatı"], ["degisik/sobalidolmus.jpg", "Nostaljik Sobalı Dolmuş"], ["indir/arkaplan-bim-belediye/bbparkdrsahmet.jpg", "Dr. Sadık Ahmet Parkı"], ["indir/arkaplan-bim-belediye/cimen.jpg", "Doğa ve Yeşil Manzara"], ["kutuphane/salihevlat.jpg", "Kütüphane ve İlim Hazinesi"], ["indir/Oyna Öğren Eğitimi.png", "Oyna Öğren Eğitimi Özel"]];
let sIdx=0;
function sergiDegis(y){
  sIdx=(sIdx+y+sergiler.length)%sergiler.length;
  const img=document.getElementById("sergi-img"),bsl=document.getElementById("sergi-baslik");
  if(img&&bsl){img.src=sergiler[sIdx][0];bsl.textContent=sergiler[sIdx][1];}
}
window.sergiDegis=sergiDegis;
setInterval(()=>sergiDegis(1),5000);

