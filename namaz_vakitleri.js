const API_BASE = "https://ezanvakti.emushaf.net";
const TURKIYE_ULKE_ID = "2"; // Türkiye'nin API'deki ülke kodu

const sehirSelect = document.getElementById("sehirSelect");
const ilceSelect = document.getElementById("ilceSelect");
const vakitlerTablosu = document.getElementById("vakitlerTablosu");
const vakitlerBody = document.getElementById("vakitlerBody");
const durumMesaji = document.getElementById("durumMesaji");

// Sayfa yüklendiğinde şehirleri getir
document.addEventListener("DOMContentLoaded", () => {
    sehirleriGetir();
});

// 1. Türkiye'deki Şehirleri Getir
async function sehirleriGetir() {
    durumMesaji.textContent = "Şehirler yükleniyor...";
    try {
        const response = await fetch(`${API_BASE}/sehirler/${TURKIYE_ULKE_ID}`);
        if (!response.ok) throw new Error("Şehir verisi alınamadı.");
        
        const sehirler = await response.json();
        
        sehirSelect.innerHTML = '<option value="">-- İl Seçiniz --</option>';
        sehirler.forEach(sehir => {
            const option = document.createElement("option");
            option.value = sehir.SehirID;
            option.textContent = sehir.SehirAdi;
            sehirSelect.appendChild(option);
        });

        durumMesaji.textContent = "";

        // Varsayılan olarak İstanbul'u (ID: 539) seç ve ilçelerini getir
        sehirSelect.value = "539";
        if (sehirSelect.value === "539") {
            ilceleriGetir("539");
        }
    } catch (error) {
        durumMesaji.textContent = "Hata: Şehir listesi yüklenirken bir sorun oluştu.";
        console.error(error);
    }
}

// Şehir değiştiğinde ilçeleri getir
sehirSelect.addEventListener("change", (e) => {
    const sehirId = e.target.value;
    vakitlerTablosu.style.display = "none";
    
    if (sehirId) {
        ilceleriGetir(sehirId);
    } else {
        ilceSelect.innerHTML = '<option value="">Önce il seçiniz</option>';
        ilceSelect.disabled = true;
    }
});

// 2. Seçilen Şehrin İlçelerini Getir
async function ilceleriGetir(sehirId) {
    ilceSelect.innerHTML = '<option value="">Yükleniyor...</option>';
    ilceSelect.disabled = true;
    durumMesaji.textContent = "İlçeler yükleniyor...";

    try {
        const response = await fetch(`${API_BASE}/ilceler/${sehirId}`);
        if (!response.ok) throw new Error("İlçe verisi alınamadı.");
        
        const ilceler = await response.json();
        
        ilceSelect.innerHTML = '<option value="">-- İlçe Seçiniz --</option>';
        ilceler.forEach(ilce => {
            const option = document.createElement("option");
            option.value = ilce.IlceID;
            option.textContent = ilce.IlceAdi;
            ilceSelect.appendChild(option);
        });
        
        ilceSelect.disabled = false;
        durumMesaji.textContent = "";

        // Eğer İstanbul seçiliyse varsayılan olarak İstanbul merkez ilçesini (9541) yükle
        if (sehirId === "539") {
            ilceSelect.value = "9541";
            if (ilceSelect.value === "9541") {
                vakitleriGetir("9541");
            }
        }
    } catch (error) {
        durumMesaji.textContent = "Hata: İlçeler yüklenirken bir sorun oluştu.";
        console.error(error);
    }
}

// İlçe değiştiğinde namaz vakitlerini getir
ilceSelect.addEventListener("change", (e) => {
    const ilceId = e.target.value;
    if (ilceId) {
        vakitleriGetir(ilceId);
    } else {
        vakitlerTablosu.style.display = "none";
    }
});

// 3. Seçilen İlçenin Namaz Vakitlerini Getir ve Tabloya Yazdır
async function vakitleriGetir(ilceId) {
    durumMesaji.textContent = "Namaz vakitleri yükleniyor...";
    vakitlerTablosu.style.display = "none";

    try {
        const response = await fetch(`${API_BASE}/vakitler/${ilceId}`);
        if (!response.ok) throw new Error("Vakit verisi alınamadı.");
        
        const vakitler = await response.json();
        vakitlerBody.innerHTML = "";

        // Bugünün tarihini GG.AA.YYYY formatında al (Satırı vurgulamak için)
        const bugun = new Date();
        const gun = String(bugun.getDate()).padStart(2, '0');
        const ay = String(bugun.getMonth() + 1).padStart(2, '0');
        const yil = bugun.getFullYear();
        const bugunStr = `${gun}.${ay}.${yil}`;

        vakitler.forEach(vakit => {
            const tr = document.createElement("tr");
            
            // Bugünün satırını belirginleştir
            if (vakit.MiladiTarihKisa === bugunStr) {
                tr.classList.add("today");
            }

            tr.innerHTML = `
                <td>${vakit.MiladiTarihKisa}</td>
                <td>${vakit.Imsak}</td>
                <td>${vakit.Gunes}</td>
                <td>${vakit.Ogle}</td>
                <td>${vakit.Ikindi}</td>
                <td>${vakit.Aksam}</td>
                <td>${vakit.Yatsi}</td>
            `;
            vakitlerBody.appendChild(tr);
        });

        durumMesaji.textContent = "";
        vakitlerTablosu.style.display = "table";
    } catch (error) {
        durumMesaji.textContent = "Hata: Namaz vakitleri alınırken bir sorun oluştu.";
        console.error(error);
    }
}
