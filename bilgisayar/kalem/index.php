<?php
//include ("kontrol.php");

$refme=$HTTP_SERVER_VARS["REQUEST_METHOD"];

if ($refme=="POST") {


$detay=$_POST["detay"];
//die($detay);
/*
$kategori=$_POST["kategori"];
$baslik=addslashes($_POST["baslik"]);
$detayresim=$_POST["detayresim"];
//$detay=addslashes($_POST["detay"]);
$kaynak=$_POST["kaynak"];
$kaynaksite=$_POST["kaynaksite"];
$forumbaslik=$_POST["forumbaslik"];
$iptal=$_POST["iptal"];
$anasayfa=$_POST["anasayfa"];
$sabit=$_POST["sabit"];
$konu=$_POST["konu"];
$bolum=$_POST["bolum"];
$dosya=$_POST["dosya"];
*/

/*
if (strlen($baslik)==0 || $baslik==" ") {
$mesaj="Lütfen başlık kısmını boş bırakmayınız";
die("<script>alert('" . $mesaj . "');history.back();</script>");
}

if (strlen($kategori)==0 || $kategori==" ") {
$mesaj="Lütfen kategori kısmını boş bırakmayınız";
die("<script>alert('" . $mesaj . "');history.back();</script>");
}*/
$tarih=date("Y-m-d H:s:i",time());



/*
if (strlen(trim($detayresim) < 3)) {
$detayresim=$kategori . ".jpg";
}
*/
/*
$dilno=$HTTP_POST_VARS["dilno"];
$dili=split("-",$dilno,2);
$dilno=$dili[0];
$dilkod=$dili[1];
*/
//$detay=str_replace("'","",$detay);
//$baslik=str_replace("'","",$baslik);

//$detay=str_replace("<a href=","<a target=_blank href=",$detay);

/*$sql="insert into haberler (haberkategori, baslik, detay, tarih, detayresim, kaynak, kaynaksite, forumbaslik, iptal, ekleyen, ";
$sql.=" anasayfa, sabit, dilno, dilkod, konu, dosya, bolum) values( $kategori, '$baslik', '$detay', '$tarih', '$detayresim', '$kaynak', ";
$sql.=" '$kaynaksite', '$forumbaslik', 0, " . $rstemp["ID"] . ", $anasayfa, $sabit, $dilno, '$dilkod', '$konu', '$dosya', $bolum) ";
$conn= mysql_query($sql);

if (!$conn){
echo $sql . "<br><br>";
die(mysql_error());
}


die("<script>alert('Girdiğiniz bilgilerle yeni kayıt yapılmıştır. Lütfen kontrol ediniz');location.href='haber_listesi.php?ktg=$kategori';</script>");
*/

}

?>

<html>
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><script src="/ruffle/ruffle.js"></script>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 6px; overflow-x: hidden; }
  img { max-width: 100%; height: auto; }
  table { max-width: 100% !important; }
  @media (max-width: 768px) {
    table, tbody, tr, td { display: block !important; width: 100% !important; text-align: center !important; }
    td { padding: 4px 0 !important; }
  }
</style>


<title>Oyna Öğren Eğitimi</title>
<meta http-equiv="Content-Type" content="text/html; charset="utf-8">
<script>
<!--
function goon(frm){

//updateRTE('rte1'); //use this when syncing only 1 rich text editor ("rtel" is name of editor)
updateRTEs(); //uncomment and call this line instead if there are multiple rich text editors inside the form
document.formum.detay.value=document.formum.rte1.value;
//alert("Submitted value: "+document.formum.rte1.value) //alert submitted value

return true;
}
//-->
</script>
<script language="JavaScript" type="text/javascript" src="richtext.js"></script>
</head>
<body bgcolor="#CCCC99">
<table width="100%"  border="0" cellspacing="2" cellpadding="2">
  <tr>
    <td><div align="center">
      <object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000" codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=6,0,29,0" width="400" height="70">
        <param name="movie" value="../../ooe/ooe2.swf">
        <param name="quality" value="high">
        <embed src="../../ooe/ooe2.swf" quality="high" pluginspage="http://www.macromedia.com/go/getflashplayer" type="application/x-shockwave-flash" width="400" height="70"></embed>
      </object>
    </div></td>
  </tr>
</table>
<?php
  
if ($refme=="POST") {
?>
<table width="80%" height="550" align="center">
<tr><td bgcolor="#FFFFFF">  <div align="center"><? echo stripslashes($detay); ?></div></td></tr>
<tr>
  <td height="30" bgcolor="#FFFFFF"><div align="center">
    <input type="button" value="Yazdır"  Onclick="print()" ;>
  </div></td>
</tr>
</table>

<?
}else{
?>
<form name="formum" method="POST" action="index.php" onsubmit="return goon(this)">
<input name="detay" type="hidden" value="">
<input type="hidden" name="ktg" value="<?php echo $ktg; ?>">
 
<script>
//Usage: initRTE(imagesPath, includesPath, cssFile)
initRTE("images/", "", "");
</script>
  <table width="80%" border="0" cellspacing="2" cellpadding="2" align="center" bgcolor="#FFFFFF">
    <tr> 
      <td colspan="3">
        <div align="center"><font color="#003300" size="6" face="tahoma"><b>K A L E M</b></font></div>
      </td></tr>
    <!--//
    <tr> 
      <td> 
        <div align="right"><b><font face="Tahoma" size="2">RESİM</font></b></div>
      </td>
      <td width="10"><b><font face="Tahoma" size="2">&nbsp;:&nbsp;</font></b></td>
      <td><b> 
        <input type="file" name="resim">
        </b></td>
    </tr>
	//-->
    <tr> 
      <td colspan="3"> 
        <div align="center"><b><font face="Tahoma" size="1"><a href="">Oyna Öğren Eğitimi </a></font></b></div>
      </td>
    </tr>
    <tr> 
      <td colspan="3"> 
        <div align="center"><b><img src="../../ooe/o-kalemim.jpg" width="50" height="40"></b><b>
          <script language="JavaScript" type="text/javascript">
<!--
//Usage: writeRichText(fieldname, html, width, height, buttons, readOnly)
writeRichText('rte1', '', 700, 350, true, false);
//-->
    </script>          
          </b></div>
      </td>
    </tr>
    <tr> 
      <td colspan="3">        <div align="center"> 
          <input type="submit" name="Submit" value="Kaydet/Göster">
&nbsp;</div>
      </td>
    </tr>
  </table>


</form>
<?php } ?>
</body>
</html>