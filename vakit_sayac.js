setInterval(function(){
var el=document.getElementById("vakit-sayac");
var ks=document.querySelectorAll("#diyanet-vakit-kutusu .vakit-item");
if(!el || ks.length<6) return;
var now=new Date(), hedef=null, ad="", ilk=null;
for(var i=0; i<6; i++){
var p=ks[i].textContent.split(":");
var vad=p[0].trim(), sa=parseInt(p[1],10), dk=parseInt(p[2],10);
var dt=new Date(now.getFullYear(),now.getMonth(),now.getDate(),sa,dk,0);
if(i===0) ilk=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,sa,dk,0);
if(!hedef){ if(dt>now){ hedef=dt; ad=vad; } }
}
if(!hedef){ hedef=ilk; ad="İmsak"; }
var f=Math.floor((hedef-now)/1000);
var h=String(Math.floor(f/3600)).padStart(2,"0");
var m=String(Math.floor((f%3600)/60)).padStart(2,"0");
var s=String(f%60).padStart(2,"0");
el.innerHTML="⏳ "+ad+" vaktine: <b style=color:#b52b27;font-family:monospace;font-size:12.5px>"+h+":"+m+":"+s+"</b>";
}, 1000);