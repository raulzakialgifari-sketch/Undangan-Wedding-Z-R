const DEFAULT_DATA = {
  bride: "Zaskia",
  groom: "Raul",
  date: "2027-06-19",
  time: "08.00 WIB",
  akad: "08.00 WIB",
  reception: "11.00–14.00 WIB",
  venue: "WISMA SINAR KASIH",
  address: "Jl. Raya Pacet No. 12–14, Cipendawa, Kec. Pacet, Kabupaten Cianjur, Jawa Barat 43253",
  maps: "https://www.google.com/maps/search/?api=1&query=Wisma+Sinar+Kasih+Cianjur",
  dress: "Burgundy, olive, atau earth tone",
  photo: "",
  music: "",
  bankOwner: "",
  bankAccount: ""
};
const $ = id => document.getElementById(id);
let data = {...DEFAULT_DATA};
try { data = {...data, ...JSON.parse(localStorage.getItem("weddingSettings") || "{}")}; } catch(e) {}
function render(){
  const d = data;
  $("brideName").textContent = d.bride || "Nama Mempelai Wanita";
  $("groomName").textContent = d.groom || "Nama Mempelai Pria";
  $("footerNames").textContent = `${d.groom || "Mempelai"} & ${d.bride || "Mempelai"}`;
  $("eventDay").textContent = d.date ? String(new Date(d.date+"T00:00:00").getDate()).padStart(2,"0") : "00";
  $("eventMonth").textContent = d.date ? new Date(d.date+"T00:00:00").toLocaleDateString("id-ID",{month:"long"}) : "—";
  $("eventYear").textContent = d.date ? new Date(d.date+"T00:00:00").getFullYear() : "—";
  $("mainTime").textContent = "Pukul " + (d.time || "—");
  $("venueName").textContent = d.venue || "Nama Tempat";
  $("venueAddress").textContent = d.address || "";
  $("akadTime").textContent = "Pukul " + (d.akad || "—");
  $("receptionTime").textContent = "Pukul " + (d.reception || "—");
  $("akadPlace").textContent = d.venue || "";
  $("receptionPlace").textContent = d.venue || "";
  $("dressCode").textContent = d.dress || "—";
  $("mapVenue").textContent = d.venue || "LOKASI ACARA";
  $("locationName").textContent = d.venue || "";
  $("locationAddress").textContent = d.address || "";
  $("mapsLink").href = d.maps || "https://maps.google.com";
  $("bankAccountDisplay").textContent = d.bankAccount || "Isi nomor rekening melalui Atur Undangan";
  $("bankOwnerDisplay").textContent = d.bankOwner || "Nama pemilik rekening";
}
function fillForm(){
  const f = $("settingsForm");
  Object.entries(data).forEach(([key,value])=>{if(f.elements[key]) f.elements[key].value=value;});
}
$("adminToggle").addEventListener("click",()=>{$("adminDialog").showModal();fillForm();});
$("closeAdmin").addEventListener("click",()=>$("adminDialog").close());
$("settingsForm").addEventListener("submit",e=>{
  e.preventDefault();
  const f=e.currentTarget;
  ["bride","groom","date","time","akad","reception","venue","address","maps","dress","photo","music","bankOwner","bankAccount"].forEach(k=>{data[k]=f.elements[k].value.trim();});
  localStorage.setItem("weddingSettings",JSON.stringify(data));
  render(); $("adminDialog").close(); alert("Data undangan berhasil disimpan di browser ini.");
});
$("resetSettings").addEventListener("click",()=>{
  data={...DEFAULT_DATA};localStorage.removeItem("weddingSettings");fillForm();render();
});
$("rsvpForm").addEventListener("submit",e=>{
  e.preventDefault();
  const name=$("guestName").value.trim(), attendance=$("attendance").value;
  const count=$("guestCount").value, msg=$("guestMessage").value.trim();
  $("rsvpNote").textContent=`Terima kasih, ${name}. Konfirmasi "${attendance}" (${count} orang) sudah tercatat pada tampilan ini. Untuk mengirim ke WhatsApp, sambungkan nomor tujuan di script.js. ${msg}`;
});
render();
$("copyAccount").addEventListener("click", async ()=>{
  const account=(data.bankAccount||"").replace(/\s+/g,"");
  if(!account){$("copyFeedback").textContent="Isi nomor rekening melalui Atur Undangan terlebih dahulu.";return;}
  try{await navigator.clipboard.writeText(account);$("copyFeedback").textContent="Nomor rekening berhasil disalin.";}
  catch(e){$("copyFeedback").textContent="Tidak dapat menyalin otomatis. Tekan dan tahan nomor rekening untuk menyalin.";}
});
