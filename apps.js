const siswa = {
    nama : 'fathan',
    umur : '16',
    alamat : 'desa munjul kab.tangerang kec,solear prov,banten',
    hobi : 'main mobile legend',
    cita : 'pemain timnas',
    sekolah : 'SMK TI BAZMA',
    jurusan : 'SIJA(sistem informasi jaringan aplikasi)',
    contak : '085894024980',

}
console.log(siswa)
document.write("<h3>Introduce</h3>")
document.write(`halo, nama saya ${siswa.nama}umur ${siswa.umur}alamat ${siswa.alamat}hobi ${siswa.hobi}cita
     ${siswa.citacita}sekolah ${siswa.sekolah}jurusan ${siswa.jurusan}contak ${siswa.contak}`);



    siswa.instagram = "king.abdtan"
        document.write("<h3>add new propwrty</h3>") 
        document.write(`nama instagram ${siswa.instagram}`)
        
    siswa.sekolah ="alhuasaini"
        document.write("<h3>gua ubah</h3>" );
        document.write(`kalo baru ${siswa.sekolah}`)

        delete siswa.kontak;
document.write("<h3>kontak sesudah di hapus</h3>")
document.write(`gua ganti kontak ${siswa.kontak}`)
