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

<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>http://www.diyanet.gov.tr/turkish/namazvakti/vakithes_namazsonuc.asp</p>
<?
$y = date('z')+1;
$tarih=date("d / m / Y", time()); 
echo "Bugün : $tarih ve yilin $y. günü beyaa" ;
$modgun=$y % 3;
if ($modgun==0) $modgun=3;
echo "<br><br> Bugün $modgun. grup kaza namazi kilinacak" ;
?>