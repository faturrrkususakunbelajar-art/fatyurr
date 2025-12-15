function tambahProduk() {
const nama = document.getElementById('nama').value;
const harga = document.getElementById('harga').value;
const deskripsi = document.getElementById('deskripsi').value;
const gambar = document.getElementById('gambar').files[0];


if (!nama || !harga || !deskripsi || !gambar) {
alert('Data produk belum lengkap');
return;
}


const reader = new FileReader();
reader.onload = function(e) {
const list = document.getElementById('listProduk');
const card = document.createElement('div');
card.className = 'card-produk';
card.innerHTML = `
<h3>${nama}</h3>
<strong>Rp ${harga}</strong>
<p>${deskripsi}</p>
<img src="${e.target.result}">
`;
list.appendChild(card);
};
reader.readAsDataURL(gambar);
}
