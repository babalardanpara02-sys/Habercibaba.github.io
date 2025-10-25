function saatGuncelle() {
  const saat = new Date().toLocaleTimeString('tr-TR');
  document.getElementById('saat').textContent = saat;
}
setInterval(saatGuncelle, 1000);
saatGuncelle();