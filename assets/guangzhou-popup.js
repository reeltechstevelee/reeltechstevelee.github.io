/* REEL TECH — Guangzhou International Lighting Exhibition 2027 popup
   Simple, core-info only. 20 languages, close + "don't show for a day". */
(function () {
  'use strict';
  var KEY = 'rt-gz2027-popup-hide-until';
  try {
    var until = parseInt(localStorage.getItem(KEY) || '0', 10);
    if (until && Date.now() < until) return;
  } catch (e) { /* storage unavailable: still show */ }

  var T = {
    en: { badge:'Exhibition', title:'Meet REEL TECH in Guangzhou', sub:'Guangzhou International Lighting Exhibition', date:'9–12 June 2027', place:'Hall 2.1 · Booth A56 · Guangzhou, China', line:'Remote Lighting Lifter — bring high lights down and maintain them safely from the floor.', meet:'Book a meeting', hide:"Don't show for a day", close:'Close', booth:'Hall 2.1 · Booth A56', scan:'Scan to chat', copied:'WeChat ID copied' },
    ar: { badge:'معرض', title:'قابلوا REEL TECH في قوانغتشو', sub:'معرض قوانغتشو الدولي للإضاءة', date:'9–12 يونيو 2027', place:'القاعة 2.1 · الجناح A56 · قوانغتشو، الصين', line:'رافع إضاءة عن بُعد — أنزلوا الإضاءة العالية وصيّنوها بأمان من الأرض.', meet:'احجزوا اجتماعًا', hide:'لا تُظهر لمدة يوم', close:'إغلاق', booth:'Hall 2.1 · Booth A56', scan:'امسح للمحادثة', copied:'تم نسخ معرف WeChat' },
    cs: { badge:'Veletrh', title:'Setkejte se s REEL TECH v Kantonu', sub:'Guangzhou International Lighting Exhibition', date:'9.–12. června 2027', place:'Hala 2.1 · Stánek A56 · Kanton, Čína', line:'Dálkový zvedák osvětlení — spusťte vysoká světla dolů a udržujte je bezpečně ze země.', meet:'Domluvit schůzku', hide:'Nezobrazovat jeden den', close:'Zavřít', booth:'Hall 2.1 · Booth A56', scan:'Naskenujte pro chat', copied:'WeChat ID zkopírováno' },
    da: { badge:'Messe', title:'Mød REEL TECH i Guangzhou', sub:'Guangzhou International Lighting Exhibition', date:'9.–12. juni 2027', place:'Hal 2.1 · Stand A56 · Guangzhou, Kina', line:'Fjernstyret lysløfter — sænk høje lamper og vedligehold dem sikkert fra gulvet.', meet:'Book et møde', hide:'Vis ikke i en dag', close:'Luk', booth:'Hall 2.1 · Booth A56', scan:'Scan for at chatte', copied:'WeChat-ID kopieret' },
    de: { badge:'Messe', title:'Treffen Sie REEL TECH in Guangzhou', sub:'Guangzhou International Lighting Exhibition', date:'9.–12. Juni 2027', place:'Halle 2.1 · Stand A56 · Guangzhou, China', line:'Ferngesteuerter Leuchtenlift — hohe Leuchten absenken und sicher vom Boden warten.', meet:'Termin vereinbaren', hide:'Einen Tag nicht anzeigen', close:'Schließen', booth:'Hall 2.1 · Booth A56', scan:'Scannen zum Chatten', copied:'WeChat-ID kopiert' },
    es: { badge:'Feria', title:'Conozca a REEL TECH en Guangzhou', sub:'Guangzhou International Lighting Exhibition', date:'9–12 de junio de 2027', place:'Pabellón 2.1 · Stand A56 · Guangzhou, China', line:'Elevador de iluminación remoto: baje las luminarias altas y manténgalas con seguridad desde el suelo.', meet:'Reservar una reunión', hide:'No mostrar durante un día', close:'Cerrar', booth:'Hall 2.1 · Booth A56', scan:'Escanee para chatear', copied:'ID de WeChat copiado' },
    fr: { badge:'Salon', title:'Rencontrez REEL TECH à Guangzhou', sub:'Guangzhou International Lighting Exhibition', date:'9–12 juin 2027', place:'Hall 2.1 · Stand A56 · Guangzhou, Chine', line:'Lève-luminaire télécommandé : descendez les luminaires en hauteur et entretenez-les en sécurité depuis le sol.', meet:'Prendre rendez-vous', hide:'Ne pas afficher pendant un jour', close:'Fermer', booth:'Hall 2.1 · Booth A56', scan:'Scannez pour discuter', copied:'ID WeChat copié' },
    hi: { badge:'प्रदर्शनी', title:'ग्वांगझोउ में REEL TECH से मिलें', sub:'Guangzhou International Lighting Exhibition', date:'9–12 जून 2027', place:'हॉल 2.1 · बूथ A56 · ग्वांगझोउ, चीन', line:'रिमोट लाइटिंग लिफ्टर — ऊँची लाइटें नीचे लाएँ और ज़मीन से सुरक्षित रखरखाव करें।', meet:'मीटिंग बुक करें', hide:'एक दिन के लिए न दिखाएँ', close:'बंद करें', booth:'Hall 2.1 · Booth A56', scan:'चैट के लिए स्कैन करें', copied:'WeChat ID कॉपी हो गया' },
    hr: { badge:'Sajam', title:'Upoznajte REEL TECH u Guangzhouu', sub:'Guangzhou International Lighting Exhibition', date:'9.–12. lipnja 2027.', place:'Dvorana 2.1 · Štand A56 · Guangzhou, Kina', line:'Daljinski podizač rasvjete — spustite visoka svjetla i održavajte ih sigurno s poda.', meet:'Dogovorite sastanak', hide:'Ne prikazuj jedan dan', close:'Zatvori', booth:'Hall 2.1 · Booth A56', scan:'Skenirajte za razgovor', copied:'WeChat ID kopiran' },
    hu: { badge:'Kiállítás', title:'Találkozzon a REEL TECH-kel Kantonban', sub:'Guangzhou International Lighting Exhibition', date:'2027. június 9–12.', place:'2.1 csarnok · A56 stand · Kanton, Kína', line:'Távirányítós világításemelő — engedje le a magas lámpákat, és tartsa karban biztonságosan a padlóról.', meet:'Időpont egyeztetése', hide:'Ne jelenjen meg egy napig', close:'Bezárás', booth:'Hall 2.1 · Booth A56', scan:'Szkenneljen a csevegéshez', copied:'WeChat-azonosító másolva' },
    it: { badge:'Fiera', title:'Incontra REEL TECH a Guangzhou', sub:'Guangzhou International Lighting Exhibition', date:'9–12 giugno 2027', place:'Padiglione 2.1 · Stand A56 · Guangzhou, Cina', line:'Sollevatore per illuminazione telecomandato: abbassa le luci alte e fai manutenzione in sicurezza da terra.', meet:'Prenota un incontro', hide:'Non mostrare per un giorno', close:'Chiudi', booth:'Hall 2.1 · Booth A56', scan:'Scansiona per chattare', copied:'ID WeChat copiato' },
    ja: { badge:'展示会', title:'広州でREEL TECHにお会いしましょう', sub:'Guangzhou International Lighting Exhibition（広州国際照明展）', date:'2027年6月9日〜12日', place:'ホール2.1 · ブースA56 · 中国・広州', line:'リモート照明リフター — 高い照明を下ろして、床から安全にメンテナンス。', meet:'商談を予約', hide:'1日間表示しない', close:'閉じる', booth:'ホール2.1 · ブースA56', scan:'スキャンして相談', copied:'WeChat IDをコピーしました' },
    ms: { badge:'Pameran', title:'Temui REEL TECH di Guangzhou', sub:'Guangzhou International Lighting Exhibition', date:'9–12 Jun 2027', place:'Dewan 2.1 · Gerai A56 · Guangzhou, China', line:'Pengangkat pencahayaan kawalan jauh — turunkan lampu tinggi dan selenggara dengan selamat dari lantai.', meet:'Tempah mesyuarat', hide:'Jangan tunjuk selama sehari', close:'Tutup', booth:'Hall 2.1 · Booth A56', scan:'Imbas untuk berbual', copied:'ID WeChat disalin' },
    nl: { badge:'Beurs', title:'Ontmoet REEL TECH in Guangzhou', sub:'Guangzhou International Lighting Exhibition', date:'9–12 juni 2027', place:'Hal 2.1 · Stand A56 · Guangzhou, China', line:'Op afstand bediende verlichtingslift — laat hoge lampen zakken en onderhoud ze veilig vanaf de vloer.', meet:'Plan een afspraak', hide:'Een dag niet tonen', close:'Sluiten', booth:'Hall 2.1 · Booth A56', scan:'Scan om te chatten', copied:'WeChat-ID gekopieerd' },
    pl: { badge:'Targi', title:'Spotkaj REEL TECH w Guangzhou', sub:'Guangzhou International Lighting Exhibition', date:'9–12 czerwca 2027', place:'Hala 2.1 · Stoisko A56 · Guangzhou, Chiny', line:'Zdalny podnośnik oświetlenia — opuść wysokie lampy i serwisuj je bezpiecznie z podłogi.', meet:'Umów spotkanie', hide:'Nie pokazuj przez jeden dzień', close:'Zamknij', booth:'Hall 2.1 · Booth A56', scan:'Zeskanuj, aby porozmawiać', copied:'Skopiowano ID WeChat' },
    pt: { badge:'Feira', title:'Encontre a REEL TECH em Guangzhou', sub:'Guangzhou International Lighting Exhibition', date:'9–12 de junho de 2027', place:'Pavilhão 2.1 · Estande A56 · Guangzhou, China', line:'Elevador de iluminação remoto — desça as luminárias altas e faça a manutenção com segurança a partir do chão.', meet:'Agendar reunião', hide:'Não mostrar por um dia', close:'Fechar', booth:'Hall 2.1 · Booth A56', scan:'Digitalize para conversar', copied:'ID do WeChat copiado' },
    sk: { badge:'Veľtrh', title:'Stretnite REEL TECH v Kantone', sub:'Guangzhou International Lighting Exhibition', date:'9.–12. júna 2027', place:'Hala 2.1 · Stánok A56 · Kanton, Čína', line:'Diaľkový zdvihák osvetlenia — spustite vysoké svetlá a udržujte ich bezpečne zo zeme.', meet:'Dohodnúť stretnutie', hide:'Nezobrazovať jeden deň', close:'Zavrieť', booth:'Hall 2.1 · Booth A56', scan:'Naskenujte pre chat', copied:'WeChat ID skopírované' },
    tr: { badge:'Fuar', title:'Guangzhou’da REEL TECH ile tanışın', sub:'Guangzhou International Lighting Exhibition', date:'9–12 Haziran 2027', place:'Salon 2.1 · Stant A56 · Guangzhou, Çin', line:'Uzaktan kumandalı aydınlatma asansörü — yüksek lambaları indirin, zeminden güvenle bakım yapın.', meet:'Toplantı ayarla', hide:'Bir gün gösterme', close:'Kapat', booth:'Hall 2.1 · Booth A56', scan:'Sohbet için tarayın', copied:'WeChat kimliği kopyalandı' },
    vi: { badge:'Triển lãm', title:'Gặp REEL TECH tại Quảng Châu', sub:'Guangzhou International Lighting Exhibition', date:'9–12 tháng 6 năm 2027', place:'Sảnh 2.1 · Gian A56 · Quảng Châu, Trung Quốc', line:'Thang nâng đèn điều khiển từ xa — hạ đèn trên cao xuống và bảo trì an toàn từ mặt đất.', meet:'Đặt lịch gặp', hide:'Không hiện trong một ngày', close:'Đóng', booth:'Hall 2.1 · Booth A56', scan:'Quét để trò chuyện', copied:'Đã sao chép ID WeChat' },
    zh: { badge:'展会', title:'在广州与 REEL TECH 见面', sub:'广州国际照明展览会 Guangzhou International Lighting Exhibition', date:'2027年6月9–12日', place:'2.1号馆 · A56展位 · 中国广州', line:'遥控照明升降器——将高处灯具降下，在地面安全维护。', meet:'预约洽谈', hide:'一天内不再显示', close:'关闭', booth:'2.1号馆 · A56展位', scan:'扫码咨询', copied:'微信号已复制' }
  };

  var base = 'assets/';
  try {
    var cs = document.currentScript && document.currentScript.getAttribute('src');
    if (cs) base = cs.replace(/[^/]*$/, '');
  } catch (e) {}
  var lang = (document.documentElement.lang || 'en').toLowerCase().split('-')[0];
  var t = T[lang] || T.en;
  var rtl = lang === 'ar';

  var css = ''
    + '.rt-gz-back{position:fixed;inset:0;background:rgba(43,20,8,.55);backdrop-filter:blur(3px);z-index:99990;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}'
    + '.rt-gz-card{position:relative;background:#fff8ee;color:#26221e;max-width:580px;width:100%;max-height:94vh;overflow-y:auto;border:1px solid #e6d7c3;border-radius:18px;box-shadow:0 28px 70px rgba(59,29,10,.45);font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Noto Sans",sans-serif;box-sizing:border-box;padding:26px 28px 20px;animation:rtgz .35s ease-out}'
    + '@keyframes rtgz{from{opacity:0;transform:translateY(14px) scale(.98)}to{opacity:1;transform:none}}'
    + '.rt-gz-save{font-size:12px;font-weight:800;letter-spacing:.18em;color:#c4622d;text-transform:uppercase}'
    + '.rt-gz-main{display:flex;gap:18px;align-items:flex-start}'
    + '.rt-gz-left{flex:1;min-width:0}'
    + '.rt-gz-card h2{margin:8px 0 0!important;font-size:30px;line-height:1.15;font-weight:800;letter-spacing:-.01em;color:#26221e!important}'
    + '.rt-gz-sub{margin:10px 0 0!important;font-size:15px;line-height:1.45;color:#6e645a!important}'
    + '.rt-gz-when{margin-top:10px;font-size:15px;font-weight:700;color:#26221e}'
    + '.rt-gz-art{flex:0 0 170px;background:#fff;border-radius:14px;padding:8px;box-sizing:border-box}'
    + '.rt-gz-art img{width:100%;height:170px;object-fit:contain;display:block}'
    + '.rt-gz-art small{display:block;text-align:center;font-size:10px;font-weight:800;letter-spacing:.12em;color:#c4622d;margin-top:4px}'
    + '.rt-gz-cta{display:inline-block;margin-top:16px;background:#c4622d;color:#fff!important;text-decoration:none;font-weight:800;font-size:15px;border-radius:12px;padding:13px 22px;cursor:pointer}'
    + '.rt-gz-qrs{display:flex;gap:26px;margin-top:20px}'
    + '.rt-gz-qr{text-align:left}'
    + '.rt-gz-qr img{width:92px;height:92px;object-fit:contain;display:block;background:#fff}'
    + '.rt-gz-qr b{display:block;margin-top:6px;font-size:13.5px;color:#26221e}'
    + '.rt-gz-qr small{display:block;font-size:11.5px;color:#6e645a}'
    + '.rt-gz-btns{display:flex;gap:9px;margin-top:16px;flex-wrap:wrap}'
    + '.rt-gz-btn{text-decoration:none;font-weight:700;font-size:13px;border-radius:10px;padding:10px 14px;cursor:pointer;border:0;font-family:inherit}'
    + '.rt-gz-wa{background:#1faa55;color:#fff}.rt-gz-wc{background:#07c160;color:#fff}.rt-gz-mail{background:#26221e;color:#fff}'
    + '.rt-gz-copied{font-size:13px;color:#0a7a42;font-weight:700;min-height:17px;margin-top:8px}'
    + '.rt-gz-foot{display:flex;justify-content:space-between;align-items:center;gap:10px;border-top:1px solid #ead9c2;padding-top:10px;margin-top:6px}'
    + '.rt-gz-hide{background:none;border:0;color:#9a7a5c;font-size:13px;cursor:pointer;font-family:inherit;padding:4px}'
    + '.rt-gz-x{position:absolute;top:12px;' + (rtl ? 'left:14px' : 'right:14px') + ';z-index:2;background:none;border:0;width:38px;height:38px;font-size:26px;line-height:1;color:#6e645a;cursor:pointer}'
    + '@media(max-width:560px){.rt-gz-card{padding:22px 20px 16px}.rt-gz-main{flex-direction:column}.rt-gz-art{flex-basis:auto;width:180px}.rt-gz-card h2{font-size:26px}}';


  function show() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var back = document.createElement('div');
    back.className = 'rt-gz-back';
    if (rtl) back.setAttribute('dir', 'rtl');
    back.innerHTML =
      '<div class="rt-gz-card" role="dialog" aria-modal="true" aria-label="' + t.title + '">' +
        '<button type="button" class="rt-gz-x" aria-label="' + t.close + '">&times;</button>' +
        '<div class="rt-gz-save">Save the date</div>' +
        '<div class="rt-gz-main"><div class="rt-gz-left">' +
          '<h2>' + t.sub + '</h2>' +
          '<div class="rt-gz-when">' + t.date + ' · ' + (t.booth || t.place) + '</div>' +
          '<p class="rt-gz-sub">' + t.line + '</p>' +
          '<a class="rt-gz-cta" href="' + base + '../guangzhou-2027' + (lang === 'en' ? '' : '-' + lang) + '.html">' + t.meet + ' &gt;</a>' +
        '</div>' +
        '<div class="rt-gz-art"><img src="' + base + '../models/pfi-300-v2.jpg" alt="REEL TECH PFI-300 lighting lifter"><small>PFI-300</small></div></div>' +
        '<div class="rt-gz-qrs">' +
          '<div class="rt-gz-qr"><img width="92" height="92" loading="eager" decoding="async" src="' + base + 'WhatsApp_QR_Steve_Lee.png" alt="WhatsApp QR — Steve Lee"><b>WhatsApp · Steve</b><small>+82 10-4017-1117</small></div>' +
          '<div class="rt-gz-qr"><img width="92" height="92" loading="eager" decoding="async" src="' + base + 'monica-wechat-qr.jpg" alt="WeChat QR — Monica"><b>WeChat · Monica</b><small>REELTECH-Monica</small></div>' +
        '</div>' +
        '<div class="rt-gz-btns">' +
          '<a class="rt-gz-btn rt-gz-wa" href="https://wa.me/821040171117?text=' + encodeURIComponent('Hello Steve, I will visit REEL TECH at Guangzhou Lighting Exhibition 2027 (Hall 2.1, Booth A56).') + '" target="_blank" rel="noopener">WhatsApp</a>' +
          '<button type="button" class="rt-gz-btn rt-gz-wc" id="rt-gz-wechat">WeChat</button>' +
          '<a class="rt-gz-btn rt-gz-mail" href="mailto:steve@reeltech.co.kr?subject=' + encodeURIComponent('Guangzhou Lighting Exhibition 2027 — Booth A56 meeting') + '">Email · Steve Lee</a>' +
        '</div>' +
        '<div class="rt-gz-copied" id="rt-gz-copied" aria-live="polite"></div>' +
        '<div class="rt-gz-foot"><button type="button" class="rt-gz-hide" id="rt-gz-hide">' + t.hide + '</button>' +
        '<button type="button" class="rt-gz-hide" id="rt-gz-close">' + t.close + '</button></div>' +
      '</div>';

    function close() { back.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
    back.querySelector('.rt-gz-x').addEventListener('click', close);
    back.querySelector('#rt-gz-close').addEventListener('click', close);
    back.querySelector('#rt-gz-hide').addEventListener('click', function () {
      try { localStorage.setItem(KEY, String(Date.now() + 24 * 60 * 60 * 1000)); } catch (e) {}
      close();
    });
    back.querySelector('#rt-gz-wechat').addEventListener('click', function () {
      var done = function () { back.querySelector('#rt-gz-copied').textContent = t.copied + ': REELTECH-Monica'; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('REELTECH-Monica').then(done, done);
      } else { done(); }
    });
    var x = back.querySelector('.rt-gz-x');
    if (x) x.focus();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(show, 1200); });
  } else {
    setTimeout(show, 1200);
  }
})();
