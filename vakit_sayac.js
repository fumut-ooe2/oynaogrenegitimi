setInterval(function(){
  var el=document.getElementById("vakit-sayac"),k=document.getElementById("diyanet-vakit-kutusu");
  if(!el)return;
  if(!k)return;
  var m=k.innerText.match(/(İmsak|Güneş|Öğle|İkindi|Akşam|Yatsı):\s*(\d{1,2}:\d{2})/g);
  if(!m)return;
  if(m.length<6)return;
  var simdi=new Date(),hedef=null,ad="",ilk=null;
  for(var i=0;i<m.length;i++){
    var p=m[i].split(":"),vAd=p[0].trim(),sa=parseInt(p[1],10),dk=parseInt(p[2],10);
    var dt=new Date(simdi.getFullYear(),simdi.getMonth(),simdi.getDate(),sa,dk,0);
    if(i===0)ilk=new Date(simdi.getFullYear(),simdi.getMonth(),simdi.getDate()+1,sa,dk,0);
    if(!hedef){if(dt>simdi){hedef=dt;ad=vAd;}}
  }
  if(!hedef){hedef=ilk;ad="İmsak";}
  var fark=Math.floor((hedef-simdi)/1000);
  var h=String(Math.floor(fark/3600)).padStart(2,"0"),mn=String(Math.floor((fark%3600)/60)).padStart(2,"0"),sn=String(fark%60).padStart(2,"0");
  el.innerHTML="⏳ "+ad+" vaktine: <b style="color:#b52b27;font-family:monospace;font-size:12.5px;">"+h+":"+mn+":"+sn+"</b>";
},1000);
