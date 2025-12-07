// pesanan dan lain lain di menu

let jumlahBakso = 0;
let tampilanBakso = document.getElementById("mangan1");

let jumlahWareg = 0;
let tampilanWareg = document.getElementById("mangan2");

let jumlahNasgor = 0;
let tampilanNasgor = document.getElementById("mangan3");

let jumlahSate = 0;
let tampilanSate = document.getElementById("mangan4");

let jumlahTermendil = 0;
let tampilanTermendil = document.getElementById("ngumbe1")

let jumlahTehsu = 0;
let tampilanTehsu = document.getElementById("ngumbe2");

let jumlahLemon = 0;
let tampilanLemon = document.getElementById("ngumbe3");

let jumlahGalon = 0;
let tampilanGalon = document.getElementById("ngumbe4");

function tambahBakso (){
    jumlahBakso = jumlahBakso + 1;
    tampilanBakso.innerText = jumlahBakso;
}

function kurangBakso (){
    if (jumlahBakso >= 1) {
        jumlahBakso = jumlahBakso - 1;
        tampilanBakso.innerText = jumlahBakso;
    }
}

function tambahWareg (){
    jumlahWareg = jumlahWareg + 1;
    tampilanWareg.innerText = jumlahWareg;
}

function kurangWareg  (){
    if (jumlahWareg >= 1) {
        jumlahWareg = jumlahWareg - 1;
        tampilanWareg.innerText = jumlahWareg;
    }
}

function tambahNasgor (){
    jumlahNasgor = jumlahNasgor + 1;
    tampilanNasgor.innerText = jumlahNasgor;
}

function kurangNasgor (){
    if (jumlahNasgor >= 1) {
        jumlahNasgor = jumlahNasgor - 1;
        tampilanNasgor.innerText = jumlahNasgor;
    }
}

function tambahSate (){
    jumlahSate = jumlahSate + 1;
    tampilanSate.innerText = jumlahSate;
}

function kurangSate (){
    if (jumlahSate >= 1) {
        jumlahSate = jumlahSate -1;
        tampilanSate.innerText = jumlahSate;
    }
}

function tambahTermendil (){
    jumlahTermendil = jumlahTermendil + 1;
    tampilanTermendil.innerText = jumlahTermendil;
}

function kurangTermendil (){
    if (jumlahTermendil >= 1) {
        jumlahTermendil = jumlahTermendil - 1;
        tampilanTermendil.innerText = jumlahTermendil;
    }
}

function tambahTehsu (){
    jumlahTehsu = jumlahTehsu + 1;
    tampilanTehsu.innerText = jumlahTehsu;
}

function kurangTehsu (){
    if (jumlahTehsu >= 1) {
        jumlahTehsu = jumlahTehsu - 1;
        tampilanTehsu.innerText = jumlahTehsu;
    }
}

function tambahLemon (){
    jumlahLemon = jumlahLemon + 1;
    tampilanLemon.innerText = jumlahLemon;
}

function kurangLemon (){
    if (jumlahLemon >= 1) {
        jumlahLemon = jumlahLemon - 1;
        tampilanLemon.innerText = jumlahLemon;
    }
}

function tambahGalon (){
    jumlahGalon = jumlahGalon + 1;
    tampilanGalon.innerText = jumlahGalon;
}

function kurangGalon (){
    if (jumlahGalon >= 1) {
        jumlahGalon= jumlahGalon - 1;
        tampilanGalon.innerText = jumlahGalon;
    }
}

// jumlah pesan per item

const HARGA_BAKSO = 15000;
const HARGA_WAREG = 45000;
const HARGA_NASGOR = 12500;
const HARGA_SATE = 15000;
const HARGA_TERMENDIL = 7000;
const HARGA_TEHSU = 5000;
const HARGA_LEMON = 5000;
const HARGA_GALON = 3500;

let totalanBakso = 0;
let tampilanTotalanBakso = document.getElementById("jumlahrincianbakso");
let tampilanEqyBakso = document.getElementById("kalipesanBakso");

let totalanWareg = 0;
let tampilanTotalanWareg = document.getElementById("jumlahrincianwareg");
let tampilanEqyWareg = document.getElementById("kalipesanWareg");

let totalanNasgor = 0;
let tampilanTotalanNasgor = document.getElementById("jumlahrinciannasgor");
let tampilanEqyNasgor = document.getElementById("kalipesanNasgor");

let totalanSate = 0;
let tampilanTotalanSate =document.getElementById("jumlahrinciansate");
let tampilanEqySate = document.getElementById("kalipesanSate");

let totalanTermendil = 0;
let tampilanTotalanTermendil = document.getElementById("jumlahrinciantermendil");
let tampilanEqyTermendil = document.getElementById("kalipesanTermendil");

let totalanTehsu = 0;
let tampilanTotalanTehsu = document.getElementById("jumlahrinciantehsu");
let tampilanEqyTehsu = document.getElementById("kalipesanTehsu")

let totalanLemon = 0;
let tampilanTotalanLemon = document.getElementById("jumlahrincianlemon");
let tampilanEqyLemon = document.getElementById("kalipesanLemon");

let totalanGalon = 0;
let tampilanTotalanGalon = document.getElementById("jumlahrinciangalon");
let tampilanEqyGalon = document.getElementById("kalipesanGalon");

let jumlahBayaran = 0;
let tampilanJumlahBayar = document.getElementById("total")


const menuBakso = document.getElementById('menu-bakso');
const menuWareg = document.getElementById('menu-wareg');
const menuNasgor = document.getElementById('menu-nasgor');
const menuSate = document.getElementById('menu-sate');
const menuTermendil = document.getElementById('menu-termendil');
const menuTehsu = document.getElementById('menu-tehsu');
const menuLemon = document.getElementById('menu-lemon');
const menuGalon = document.getElementById('menu-galon');

function bakso (){
    totalanBakso = jumlahBakso * HARGA_BAKSO;
    tampilanTotalanBakso.innerText = totalanBakso;
    tampilanEqyBakso.innerText = jumlahBakso;
    jumlahBayaran = totalanBakso + totalanWareg +totalanNasgor + totalanSate + totalanTermendil + totalanTehsu + totalanLemon + totalanGalon;
    tampilanJumlahBayar.innerText = jumlahBayaran;
    menuBakso.style.display = 'table-row-group';
}

function mbg (){
    totalanWareg = jumlahWareg * HARGA_WAREG;
    tampilanTotalanWareg.innerText = totalanWareg;
    tampilanEqyWareg.innerText = jumlahWareg;
    jumlahBayaran = totalanBakso + totalanWareg +totalanNasgor + totalanSate + totalanTermendil + totalanTehsu + totalanLemon + totalanGalon;
    tampilanJumlahBayar.innerText = jumlahBayaran;
    menuWareg.style.display = 'table-row-group';
}

function nasgor (){
    totalanNasgor = jumlahNasgor * HARGA_NASGOR;
    tampilanTotalanNasgor.innerText = totalanNasgor;
    tampilanEqyNasgor.innerText = jumlahNasgor;
    jumlahBayaran = totalanBakso + totalanWareg +totalanNasgor + totalanSate + totalanTermendil + totalanTehsu + totalanLemon + totalanGalon;
    tampilanJumlahBayar.innerText = jumlahBayaran;
    menuNasgor.style.display = 'table-row-group';
}

function sate (){
    totalanSate = jumlahSate * HARGA_SATE;
    tampilanTotalanSate.innerText = totalanSate;
    tampilanEqySate.innerText = jumlahSate;
    jumlahBayaran = totalanBakso + totalanWareg +totalanNasgor + totalanSate + totalanTermendil + totalanTehsu + totalanLemon + totalanGalon;
    tampilanJumlahBayar.innerText = jumlahBayaran;
    menuSate.style.display = 'table-row-group';
}

function termendil (){
    totalanTermendil = jumlahTermendil * HARGA_TERMENDIL;
    tampilanTotalanTermendil.innerText = totalanTermendil;
    tampilanEqyTermendil.innerText = jumlahTermendil;
    jumlahBayaran = totalanBakso + totalanWareg +totalanNasgor + totalanSate + totalanTermendil + totalanTehsu + totalanLemon + totalanGalon;
    tampilanJumlahBayar.innerText = jumlahBayaran;
    menuTermendil.style.display = 'table-row-group';
}

function tehsu (){
    totalanTehsu = jumlahTehsu * HARGA_TEHSU;
    tampilanTotalanTehsu.innerText = totalanTehsu;
    tampilanEqyTehsu.innerText = jumlahTehsu;
    jumlahBayaran = totalanBakso + totalanWareg +totalanNasgor + totalanSate + totalanTermendil + totalanTehsu + totalanLemon + totalanGalon;
    tampilanJumlahBayar.innerText = jumlahBayaran;
    menuTehsu.style.display = 'table-row-group';
}

function lemon (){
    totalanLemon = jumlahLemon * HARGA_LEMON;
    tampilanTotalanLemon.innerText = totalanLemon;
    tampilanEqyLemon.innerText = jumlahLemon;
    jumlahBayaran = totalanBakso + totalanWareg +totalanNasgor + totalanSate + totalanTermendil + totalanTehsu + totalanLemon + totalanGalon;
    tampilanJumlahBayar.innerText = jumlahBayaran;
    menuLemon.style.display = 'table-row-group';
}

function galon (){
    totalanGalon = jumlahGalon * HARGA_GALON;
    tampilanTotalanGalon.innerText = totalanGalon;
    tampilanEqyGalon.innerText = jumlahGalon;
    jumlahBayaran = totalanBakso + totalanWareg +totalanNasgor + totalanSate + totalanTermendil + totalanTehsu + totalanLemon + totalanGalon;
    tampilanJumlahBayar.innerText = jumlahBayaran;
    menuGalon.style.display = 'table-row-group';
}

const inputUangDibayar = document.getElementById("uang");

function bayar (){
    const nilaiDibayar = parseInt(inputUangDibayar.value);
    if (nilaiDibayar >= jumlahBayaran) {
        alert("Pembayaran Berhasil, silahkan menuju resepsionis untuk tunjukan bukti pembayarnan dan dapat nomor meja");
    } else {
    const kurang = jumlahBayaran - nilaiDibayar;
        alert(`Pembayaran Gagal. Uang kurang: Rp ${kurang.toLocaleString('id-ID')}.`);
    }
}
