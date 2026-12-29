import type { TopicContent } from './topics.types';

const map='pagaruyung-travel-map', village='sumpu-lake-singkarak';
function content(en:boolean, lake:boolean):TopicContent {
  const t=(id:string,english:string)=>en?english:id;
  const faq=(q:string,a:string)=>({q,a});
  const h1=lake?t('Sumpu di tepi Danau Singkarak','Sumpu on Lake Singkarak'):t('Peta Pagaruyung dan lima rute di Tanah Datar','Pagaruyung travel map and five Tanah Datar routes');
  return {
    h1,metaTitle:h1,kicker:'Tanah Datar',updated:'2026-12-29',image:'',imageAlt:'',
    metaDescription:lake?t('Rencanakan kunjungan ke Sumpu. Pilih jalan di kebun sawo atau tepi Danau Singkarak dan sepakati akses dengan warga.','Plan your Sumpu visit. Choose a sapodilla walk or Lake Singkarak views and arrange access with village hosts.'):t('Pilih satu dari lima rute dari Batusangkar. Bandingkan waktu ke Istano Basa Pagaruyung, Pariangan dan Danau Singkarak.','Choose one of five routes from Batusangkar. Compare time at Istano Basa Pagaruyung, in Pariangan and on Lake Singkarak.'),
    lead:lake?t('Cari Kampuang Minang Nagari Sumpu di Batipuh Selatan, Tanah Datar. Di sisi utara danau ini, rumah gadang masih dihuni. Temui tuan rumah di titik yang disepakati.','Look for Kampuang Minang Nagari Sumpu in Batipuh Selatan, Tanah Datar. Families still live in the rumah gadang on this northern shore. Meet your host at an agreed landmark.'):t('Punya tiga jam? Pilih cerita istano atau permainan mencari ukiran bersama anak. Sisihkan hari tersendiri untuk kebun Sumpu atau panorama danau. Untuk suasana kampung tanpa perjalanan sejauh itu, belok ke Pariangan.','Three hours to spare? Trace the palace story or hunt for carvings with children. Give the Sumpu orchards or lake views a day of their own. For village lanes with less driving, turn towards Pariangan.'),
    sections:lake?[
      {heading:t('Dari Batusangkar','From Batusangkar'),paragraphs:[t('Cadangkan 60–90 menit per arah dengan mobil. Kirim lokasi penjemputan kepada pengemudi sebelum berangkat. Nama Sumpur juga dipakai di kawasan ini. Pin desa belum tentu pintu kebun.','Allow 60–90 minutes each way by car. Share your pickup location with the driver before leaving. The local name Sumpur also appears here. A village pin may be some way from the orchard gate.')]},
      {heading:t('Dua cara membaca bentang alam','Two ways to read the landscape'),paragraphs:[t('Pagi hari, tanyakan apakah petani bisa menunjukkan pohon sawo dan aliran air ke sawah. Sisihkan 90 menit. Tetap di jalur yang ditunjukkan dan mintalah izin sebelum memetik.','In the morning ask whether a grower can show you the sapodilla trees and how water reaches the rice plots. Set aside 90 minutes. Follow the path indicated and ask before picking fruit.'),t('Untuk kunjungan singkat, minta titik pandang darat yang aman selama 30–45 menit. Jaga jarak dari jala dan tempat pendaratan ikan bilih. Bila tepi licin, kembali ke kampung untuk makan.','For a shorter visit ask for a safe land viewpoint for 30–45 minutes. Keep clear of nets and places where fishers land their bilih catch. If the bank is slippery, return to the village for lunch.')]},
    ]:[{heading:t('Bekal sebelum berangkat','Before you leave'),paragraphs:[
      t('Datang pagi pada hari kerja bila jadwal memungkinkan. Pada musim hujan pilih ruang pamer bila dibuka. Simpan paspor, bukti izin masuk sesuai kewarganegaraan, asuransi dan rencana perjalanan secara luring.','Aim for a weekday morning if possible. In the rainy season use the exhibition rooms if open. Keep offline copies of your passport, entry documents for your nationality, insurance and itinerary.'),
      t('Bawa rupiah kecil dan tanyakan sebelum mengandalkan kartu. Unduh peta sebelum sinyal melemah, cek cakupan SIM dan bawa adaptor tipe C atau F. Sepakati biaya tunggu dan parkir. Tanyakan soal jasa sebelum memberi tip.','Carry small rupiah notes and ask before relying on cards. Download maps while connected, check SIM coverage and pack a type C or F adapter. Agree waiting and parking costs. Check service charges before tipping.'),
      t('Berpakaian sopan, ikuti arahan melepas alas kaki dan minta izin memotret orang. Jaga tas di pasar. Untuk bantuan polisi hubungi 110.','Dress modestly, follow requests to remove shoes and ask before photographing people. Keep bags close in markets. For police assistance call 110.')
    ]}],
    faqs:lake?[
      faq(t('Apakah perlu memesan?','Should I book?'),t('Hubungi pengelola lewat Jadesta sebelum berangkat untuk kebun atau pemandu. Minta konfirmasi biaya dan jalur hari itu.','Contact hosts via Jadesta before leaving for an orchard or guided walk. Confirm the price and route for the day.')),
      faq(t('Bisa masuk rumah gadang?','Can I enter a rumah gadang?'),t('Hanya atas undangan penghuni. Izin masuk tidak otomatis termasuk foto.','Only by invitation. Ask separately about photographs.')),
      faq(t('Harus naik perahu?','Do I need a boat?'),t('Tidak. Minta titik pandang di darat yang diizinkan.','No. Ask for an approved viewing spot on land.')),
      faq(t('Bagaimana jika hujan?','What if it rains?'),t('Hindari pematang basah. Tanyakan apakah ada kegiatan memasak yang bisa dipesan.','Avoid wet field edges. Ask whether a cooking session can be arranged.'))
    ]:[
      faq(t('Apakah ini istana asli kerajaan?','Is this the original royal palace?'),t('Bukan. Istano Basa yang dikunjungi sekarang adalah rekonstruksi modern dan museum. Pisahkan kisah kerajaan dari usia bangunan.','No. Today’s Istano Basa is a modern reconstruction and museum. The kingdom’s history goes back much further.')),
      faq(t('Cukup dua jam?','Are two hours enough?'),t('Jika sudah di istano, pilih halaman dan satu ruang pamer. Dari kota, tambahkan waktu pergi pulang.','If already at the palace, choose the forecourt and one gallery. From town add travel time both ways.')),
      faq(t('Bisa tanpa mobil sendiri?','Can I go without my own car?'),t('Bisa dengan pengemudi. Sepakati penjemputan pulang sebelum ke Sumpu. Jangan bergantung pada kendaraan spontan di danau.','Arrange a driver and return pickup before leaving for Sumpu. Avoid counting on finding a ride at the lake.')),
      faq(t('Mengapa danau, bukan pantai laut?','Why a lake instead of the coast?'),t('Pagaruyung berada di pedalaman. Sumpu memberi pemandangan perairan tanpa perlu menyeberang ke pesisir Sumatra.','Pagaruyung lies inland. Sumpu gives you open water views without a trip to the coast of Sumatra.'))
    ],
    sources:[
      {name:'Jadesta · Sumpu',url:'https://jadesta.kemenpar.go.id/desa/kampuang_minang_nagari_sumpu'},
      ...(lake?[{name:'Google Maps · Sumpu',url:'https://www.google.com/maps/search/?api=1&query=Kampuang+Minang+Nagari+Sumpu+Batipuh+Selatan+Tanah+Datar'}]:[
        {name:'Tanah Datar · Istano Basa',url:'https://qrcodepariwisata.tanahdatar.go.id/view/v_datawis/W-1'},
        {name:'Google Maps · Istano Basa',url:'https://maps.app.goo.gl/RqqYs1bsjPJaDFB66'},
        {name:'Jadesta · Mesjid Islah',url:'https://jadesta.kemenpar.go.id/atraksi/mesjid_islah'},
        {name:'Polri · 110',url:'https://jateng.polri.go.id/kontak.php?type=darurat'},
        {name:'Indonesia Travel · C/F',url:'https://www.indonesia.travel/id/en/general-information/plugs-electricity'}
      ])
    ],related:[lake?map:village,'dari-batusangkar','kebakaran-dan-rekonstruksi','tiket-dan-biaya']
  }
}
export const mapTopics={
  [map]:{id:content(false,false),en:content(true,false)},
  [village]:{id:content(false,true),en:content(true,true)}
};

