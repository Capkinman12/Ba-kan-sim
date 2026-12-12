const KARAKTER={
 maliye:'Maliye Bakanı Orhan Sayar',
 guvenlik:'General Bora Demirkan',
 danisman:'Başdanışman Selin Aras',
 basin:'Gazeteci Cem Yalın',
 cevre:'Dr. Meltem Koray',
 rakipler:['Tarık Önal (Ulusal Birlik)','Aylin Kırca (Yeni Yol)','Mahir Taşkın (Halk Cephesi)']
};
const OLAY=[
 {k:'maliye',t:'Enflasyon yükseliyor. Faizleri ne yapalım?',c:[['Faizi artır',{eko:5,halk:-4}],['Faizi sabit tut',{eko:-3}],['Para bas',{halk:4,eko:-8,hzn:15}]]},
 {k:'guvenlik',t:'Sınırda gerilim arttı.',c:[['Orduyu sevk et',{gvn:8,hzn:-10}],['Diplomasi dene',{gvn:-3,halk:3}],['Yok say',{gvn:-8}]]},
 {k:'cevre',t:'Büyük bir fabrika nehri kirletti.',c:[['Ağır ceza kes',{cev:8,eko:-4,hzn:8}],['Uyarı ver',{cev:-2}],['Görmezden gel',{cev:-8,eko:3}]]},
 {k:'basin',t:'Aleyhinde bir haber çıktı.',c:[['Cevap ver',{halk:2}],['Gazeteciyi dava et',{halk:-8}],['Sessiz kal',{halk:-3}]]},
 {k:'danisman',t:'Üniversite öğrencileri eylem yapıyor.',c:[['Görüş',{halk:5,hzn:-5}],['Polis müdahalesi',{halk:-9,gvn:4}],['Burs müjdesi',{halk:6,hzn:-12}]]},
 {k:'maliye',t:'Yabancı bir şirket fabrika kurmak istiyor.',c:[['Teşvik ver',{eko:8,hzn:-10,cev:-3}],['Şartlı kabul',{eko:4}],['Reddet',{halk:2,eko:-3}]]},
 {k:'cevre',t:'Kuraklık çiftçileri vurdu.',c:[['Destek ödemesi',{halk:6,hzn:-15}],['Baraj yap',{eko:4,cev:-6,hzn:-12}],['Bekle',{halk:-7}]]},
 {k:'guvenlik',t:'Siber saldırı kamu sistemlerini durdurdu.',c:[['Siber birim kur',{gvn:7,hzn:-10}],['Geçici çözüm',{gvn:2}],['Hükümet özür dilesin',{halk:3,gvn:-3}]]},
 {k:'danisman',t:'Parti içinde isyan çıktı.',c:[['Bakanlık teklif et',{halk:-2,hzn:-5,gvn:2}],['İhraç et',{halk:-5,gvn:3}],['Uzlaş',{halk:3}]]},
 {k:'maliye',t:'Maaşlara zam talebi var.',c:[['Zam yap',{halk:7,hzn:-18}],['Yarım zam',{halk:2,hzn:-8}],['Zam yok',{halk:-8,hzn:8}]]},
 {k:'basin',t:'Büyük bir spor zaferi yaşandı.',c:[['Tebrik et, kutla',{halk:5,hzn:-3}],['Prim dağıt',{halk:7,hzn:-10}],['İlgilenme',{}]]},
 {k:'cevre',t:'Depremde şehirler hasar gördü.',c:[['Acil yardım',{halk:7,hzn:-20}],['Yeniden inşa fonu',{eko:4,hzn:-25,halk:4}],['Yerel yönetime bırak',{halk:-9}]]}
];
const POL=[
 ['Vergi indir',{halk:6,eko:3,hzn:-15}],['Altyapı',{eko:6,halk:2,hzn:-20}],['Ordu',{gvn:8,hzn:-15}],
 ['Yeşil enerji',{cev:8,eko:-1,hzn:-12}],['Miting turu',{halk:7,hzn:-8}],['Eğitim',{halk:3,eko:3,hzn:-10}],['Vergi artır',{hzn:25,halk:-6}]
];
