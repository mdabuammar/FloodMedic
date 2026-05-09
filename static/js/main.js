'use strict';

// ── Translations ──────────────────────────────────────────
const i18n = {
  en: {
    'nav.home':'Home','nav.citizen':'Citizen Portal','nav.report':'Report Incident',
    'nav.dashboard':'Dashboard','nav.offline':'Offline Reports','nav.lang.switch':'বাংলা','nav.theme.on':'Dark Mode','nav.theme.off':'Light Mode',
    'hero.badge':'Bangladesh Flood Emergency Response — MVP',
    'hero.h1.1':'Flood','hero.h1.2':'Medic',
    'hero.tagline':'Safe routes to healthcare during floods',
    'hero.desc':'FloodMedic helps citizens find reachable clinics and hospitals when floods block normal roads.',
    'hero.btn.route':'Find Safe Route','hero.btn.report':'Report Road Condition',
    'why.title':'Why FloodMedic Matters',
    'why.1':'Flooded roads delay emergency care',
    'why.2':'People do not know which route is safe',
    'why.3':'Officers need faster field reports',
    'mission.title':'Mission Integration',
    'mission.earthcare':'EarthCare','mission.earthcare.desc':'Flood risk, waterlogging, and hazard awareness',
    'mission.healthnet':'HealthNet','mission.healthnet.desc':'Emergency triage and safe healthcare referral',
    'mission.smartcity':'SmartCity','mission.smartcity.desc':'Hazard-aware routing and response dashboard',
    'how.title':'How It Works',
    'how.1':'Citizen enters location and health need',
    'how.2':'System checks flood and road reports',
    'how.3':'App recommends safest reachable care point',
    'users.title':'Built for Three Users',
    'users.citizen':'Citizens','users.responder':'Responders','users.officer':'City Officers',
    'citizen.title':'Find Safe Route to Care',
    'citizen.subtitle':'Enter your details. FloodMedic will find the safest accessible path to medical care.',
    'citizen.form.location':'Starting Location','citizen.form.health':'Health Problem',
    'citizen.form.patient':'Patient Type','citizen.form.destination':'Destination Preference',
    'citizen.form.submit':'Calculate Safe Route',
    'citizen.map.title':'Route Preview','citizen.map.desc':'Map and route will appear here after submitting',
    'report.title':'Report Flooded or Blocked Road',
    'report.subtitle':'Submitted reports help update safe-route calculations in real time.',
    'report.form.road':'Road or Area Name','report.form.division':'Division',
    'report.form.district':'District','report.form.upazila':'Upazila','report.form.thana':'Thana',
    'report.form.water':'Water Level','report.form.status':'Road Status',
    'report.form.location':'Location (text)','report.form.loc_btn':'Use Current Location',
    'report.form.lat':'Latitude','report.form.lng':'Longitude',
    'report.form.note':'Short Note (optional)','report.form.submit':'Submit Report',
    'report.why.title':'Why This Report Matters',
    'report.why.1':'Helps citizens avoid dangerous roads',
    'report.why.2':'Helps responders verify flooded areas',
    'report.why.3':'Helps officers update safe healthcare routes',
    'report.priority.title':'Report Priority Preview',
    'priority.high':'High Priority','priority.medium':'Medium Priority','priority.low':'Low Priority',
    'dash.title':'City Response Dashboard',
    'dash.subtitle':'Live summary of flood conditions, health incidents, and emergency routes.',
    'dash.stat.reports':'Total Reports','dash.stat.blocked':'Blocked Roads',
    'dash.stat.patients':'High Priority Reports','dash.stat.routes':'Risky Roads',
    'dash.incident':'Recent Road Reports','dash.priority':'Priority Actions','dash.map':'Command Map',
    'dash.system':'System Status',
    'opt.low':'Low','opt.medium':'Medium','opt.high':'High',
    'opt.passable':'Passable','opt.risky':'Risky','opt.blocked':'Blocked',
    'sel.division':'Select Division','sel.district':'Select District',
    'sel.upazila':'Select Upazila','sel.thana':'Select Thana',
    'sel.health':'Select health problem','sel.patient':'Select patient type',
    'sel.destination':'Select destination','sel.water':'Select water level','sel.status':'Select road status',
    'health.diarrhoea':'Diarrhoea','health.injury':'Injury','health.pregnancy':'Pregnancy Emergency',
    'health.snakebite':'Snakebite','health.fever':'Fever','health.breathing':'Breathing Problem',
    'health.medicine':'Medicine Needed',
    'patient.adult':'Adult','patient.child':'Child','patient.pregnant':'Pregnant Woman','patient.elderly':'Elderly Person',
    'dest.hospital':'Nearest Hospital','dest.clinic':'Nearest Clinic',
    'dest.shelter':'Nearest Shelter','dest.emergency':'Emergency Care Only',
    'geo.success':'Current location added successfully.',
    'geo.denied':'Location permission denied. Please enter location manually.',
    'geo.error':'Could not get location. Please enter manually.',
    'footer.text':'Bangladesh Flood Emergency Response — Day 1 MVP — Built for public safety.',
    'status.operational':'System Operational',
    'offline.title':'Offline Reports',
    'offline.subtitle':'Reports saved locally while internet is unavailable.',
    'offline.sync':'Sync Now',
    'offline.list':'Pending Sync Queue',
    'offline.location':'Location Details',
    'offline.action':'Action',
    'offline.empty':'No offline reports. Everything is synced!',
    'offline.relay.title':'Offline Relay Network',
    'offline.relay.desc':'If you have no internet but another responder does, you can pass reports to their device using QR codes.',
    'offline.qr.title':'Scan to Relay',
    'offline.qr.desc':'Scan this code with another device to transfer the report.',
    'offline.btn.relay':'QR Relay',
    'route.hazard':'Hazard-Aware Route',
    'route.recommended':'Recommended Safe Route',
    'route.comparison':'Route Comparison',
    'route.score':'Safety Score',
    'route.dest':'Destination Hospital',
    'route.time':'Estimated Time',
    'route.flooded_seg':'Flooded Segments',
    'route.blocked_seg':'Blocked Segments',
    'route.blocked_avoided':'Blocked Roads Avoided',
    'route.status.rec':'Recommended',
    'route.status.alt':'Alternative',
    'route.status.avoid':'Avoid',
    'dash.route.intel':'Safe Route Intelligence',
    'report.warning.routing':'This report may affect safe healthcare routing.',
    'route.explanation':'FloodMedic selected this route because it avoids blocked roads and provides safer access to the nearest available healthcare facility.'
  },
  bn: {
    'nav.home':'হোম','nav.citizen':'নাগরিক পোর্টাল','nav.report':'ঘটনা রিপোর্ট করুন',
    'nav.dashboard':'ড্যাশবোর্ড','nav.offline':'অফলাইন রিপোর্ট','nav.lang.switch':'English','nav.theme.on':'ডার্ক মোড','nav.theme.off':'লাইট মোড',
    'hero.badge':'বাংলাদেশ বন্যা জরুরি সাড়া — এমভিপি',
    'hero.h1.1':'ফ্লাড','hero.h1.2':'মেডিক',
    'hero.tagline':'বন্যার সময় স্বাস্থ্যসেবায় পৌঁছানোর নিরাপদ পথ',
    'hero.desc':'বন্যায় সাধারণ রাস্তা বন্ধ হয়ে গেলে ফ্লাডমেডিক নাগরিকদের কাছের পৌঁছানো যায় এমন ক্লিনিক ও হাসপাতাল খুঁজে পেতে সাহায্য করে।',
    'hero.btn.route':'নিরাপদ পথ খুঁজুন','hero.btn.report':'রাস্তার অবস্থা জানান',
    'why.title':'ফ্লাডমেডিক কেন গুরুত্বপূর্ণ',
    'why.1':'প্লাবিত রাস্তা জরুরি চিকিৎসা পেতে দেরি করায়',
    'why.2':'মানুষ কোন পথ নিরাপদ তা জানে না',
    'why.3':'কর্মকর্তাদের দ্রুত মাঠপর্যায়ের তথ্য প্রয়োজন',
    'mission.title':'মিশন সমন্বয়',
    'mission.earthcare':'আর্থকেয়ার','mission.earthcare.desc':'বন্যা ঝুঁকি, জলাবদ্ধতা এবং বিপদ সম্পর্কে সচেতনতা',
    'mission.healthnet':'হেলথনেট','mission.healthnet.desc':'জরুরি স্বাস্থ্য মূল্যায়ন এবং নিরাপদ স্বাস্থ্যসেবা রেফারাল',
    'mission.smartcity':'স্মার্টসিটি','mission.smartcity.desc':'ঝুঁকিভিত্তিক রুটিং এবং সাড়া প্রদান ড্যাশবোর্ড',
    'how.title':'এটি কীভাবে কাজ করে',
    'how.1':'নাগরিক অবস্থান ও স্বাস্থ্য প্রয়োজন লিখে',
    'how.2':'সিস্টেম বন্যা ও রাস্তার রিপোর্ট যাচাই করে',
    'how.3':'অ্যাপ সবচেয়ে নিরাপদ পৌঁছানো যায় এমন স্বাস্থ্যকেন্দ্র দেখায়',
    'users.title':'তিন ধরনের ব্যবহারকারীর জন্য তৈরি',
    'users.citizen':'নাগরিক','users.responder':'মাঠকর্মী','users.officer':'সিটি কর্মকর্তা',
    'citizen.title':'নিরাপদ স্বাস্থ্যসেবা পথ খুঁজুন',
    'citizen.subtitle':'আপনার তথ্য দিন। ফ্লাডমেডিক আপনার এলাকায় সবচেয়ে নিরাপদ স্বাস্থ্যসেবা পথ খুঁজে দেবে।',
    'citizen.form.location':'শুরুর অবস্থান','citizen.form.health':'স্বাস্থ্য সমস্যা',
    'citizen.form.patient':'রোগীর ধরন','citizen.form.destination':'গন্তব্যের পছন্দ',
    'citizen.form.submit':'নিরাপদ পথ খুঁজুন',
    'citizen.map.title':'রুট প্রিভিউ','citizen.map.desc':'তথ্য জমা দেওয়ার পরে মানচিত্র ও রুট এখানে দেখাবে',
    'report.title':'প্লাবিত বা বন্ধ রাস্তার রিপোর্ট করুন',
    'report.subtitle':'জমা দেওয়া রিপোর্ট নিরাপদ রুট হিসাব আপডেট করতে ব্যবহৃত হয়।',
    'report.form.road':'রাস্তা বা এলাকার নাম','report.form.division':'বিভাগ',
    'report.form.district':'জেলা','report.form.upazila':'উপজেলা','report.form.thana':'থানা',
    'report.form.water':'পানির স্তর','report.form.status':'রাস্তার অবস্থা',
    'report.form.location':'অবস্থান (টেক্সট)','report.form.loc_btn':'বর্তমান অবস্থান ব্যবহার করুন',
    'report.form.lat':'অক্ষাংশ','report.form.lng':'দ্রাঘিমাংশ',
    'report.form.note':'সংক্ষিপ্ত নোট (ঐচ্ছিক)','report.form.submit':'রিপোর্ট জমা দিন',
    'report.why.title':'এই রিপোর্ট কেন গুরুত্বপূর্ণ',
    'report.why.1':'নাগরিকদের বিপজ্জনক রাস্তা এড়াতে সাহায্য করে',
    'report.why.2':'মাঠকর্মীদের প্লাবিত এলাকা যাচাই করতে সাহায্য করে',
    'report.why.3':'কর্মকর্তাদের নিরাপদ স্বাস্থ্যসেবা রুট আপডেট করতে সাহায্য করে',
    'report.priority.title':'রিপোর্ট অগ্রাধিকার প্রিভিউ',
    'priority.high':'উচ্চ অগ্রাধিকার','priority.medium':'মাঝারি অগ্রাধিকার','priority.low':'স্বাভাবিক অগ্রাধিকার',
    'dash.title':'সিটি রেসপন্স ড্যাশবোর্ড',
    'dash.subtitle':'বন্যার পরিস্থিতি, স্বাস্থ্য ঘটনা এবং জরুরি রুটের সারসংক্ষেপ।',
    'dash.stat.reports':'মোট রিপোর্ট','dash.stat.blocked':'বন্ধ রাস্তা',
    'dash.stat.patients':'উচ্চ অগ্রাধিকার রিপোর্ট','dash.stat.routes':'ঝুঁকিপূর্ণ রাস্তা',
    'dash.incident':'সাম্প্রতিক রাস্তার রিপোর্ট','dash.priority':'অগ্রাধিকার কার্যক্রম',
    'dash.map':'কমান্ড ম্যাপ','dash.system':'সিস্টেম স্ট্যাটাস',
    'opt.low':'কম','opt.medium':'মাঝারি','opt.high':'বেশি',
    'opt.passable':'চলাচলযোগ্য','opt.risky':'ঝুঁকিপূর্ণ','opt.blocked':'বন্ধ',
    'sel.division':'বিভাগ নির্বাচন করুন','sel.district':'জেলা নির্বাচন করুন',
    'sel.upazila':'উপজেলা নির্বাচন করুন','sel.thana':'থানা নির্বাচন করুন',
    'sel.health':'স্বাস্থ্য সমস্যা নির্বাচন করুন','sel.patient':'রোগীর ধরন নির্বাচন করুন',
    'sel.destination':'গন্তব্য নির্বাচন করুন','sel.water':'পানির স্তর নির্বাচন করুন',
    'sel.status':'রাস্তার অবস্থা নির্বাচন করুন',
    'health.diarrhoea':'ডায়রিয়া','health.injury':'আঘাত','health.pregnancy':'গর্ভকালীন জরুরি অবস্থা',
    'health.snakebite':'সাপের কামড়','health.fever':'জ্বর','health.breathing':'শ্বাসকষ্ট',
    'health.medicine':'ওষুধ প্রয়োজন',
    'patient.adult':'প্রাপ্তবয়স্ক','patient.child':'শিশু','patient.pregnant':'গর্ভবতী মহিলা',
    'patient.elderly':'বয়স্ক ব্যক্তি',
    'dest.hospital':'নিকটতম হাসপাতাল','dest.clinic':'নিকটতম ক্লিনিক',
    'dest.shelter':'নিকটতম আশ্রয়কেন্দ্র','dest.emergency':'শুধুমাত্র জরুরি সেবা',
    'geo.success':'বর্তমান অবস্থান সফলভাবে যুক্ত হয়েছে।',
    'geo.denied':'লোকেশন অনুমতি দেওয়া হয়নি। অনুগ্রহ করে ম্যানুয়ালি লোকেশন দিন।',
    'geo.error':'অবস্থান পাওয়া যায়নি। অনুগ্রহ করে ম্যানুয়ালি দিন।',
    'footer.text':'বাংলাদেশ বন্যা জরুরি সাড়া — ডে ১ এমভিপি — জনসুরক্ষার জন্য তৈরি।',
    'status.operational':'সিস্টেম চালু আছে',
    'offline.title':'অফলাইন রিপোর্ট',
    'offline.subtitle':'ইন্টারনেট সংযোগ না থাকলে স্থানীয়ভাবে সংরক্ষিত রিপোর্ট।',
    'offline.sync':'এখন সিঙ্ক করুন',
    'offline.list':'পেন্ডিং সিঙ্ক তালিকা',
    'offline.location':'অবস্থানের বিবরণ',
    'offline.action':'অ্যাকশন',
    'offline.empty':'কোনো অফলাইন রিপোর্ট নেই। সবকিছু সিঙ্ক করা হয়েছে!',
    'offline.relay.title':'অফলাইন রিলে নেটওয়ার্ক',
    'offline.relay.desc':'আপনার ইন্টারনেট না থাকলে অন্য উদ্ধারকর্মীর ডিভাইসে কিউআর কোড স্ক্যান করে রিপোর্ট পাঠাতে পারবেন।',
    'offline.qr.title':'রিলে করার জন্য স্ক্যান করুন',
    'offline.qr.desc':'রিপোর্ট স্থানান্তর করতে অন্য ডিভাইসের সাথে এই কোডটি স্ক্যান করুন।',
    'offline.btn.relay':'কিউআর রিলে',
    'route.hazard':'ঝুঁকিভিত্তিক পথ',
    'route.recommended':'প্রস্তাবিত নিরাপদ পথ',
    'route.comparison':'পথ তুলনা',
    'route.score':'নিরাপত্তা স্কোর',
    'route.dest':'গন্তব্য হাসপাতাল',
    'route.time':'সম্ভাব্য সময়',
    'route.flooded_seg':'প্লাবিত অংশ',
    'route.blocked_seg':'বন্ধ অংশ',
    'route.blocked_avoided':'বন্ধ রাস্তা এড়ানো হয়েছে',
    'route.status.rec':'প্রস্তাবিত',
    'route.status.alt':'বিকল্প',
    'route.status.avoid':'এড়িয়ে চলুন',
    'dash.route.intel':'নিরাপদ পথ বিশ্লেষণ',
    'report.warning.routing':'এই রিপোর্ট নিরাপদ স্বাস্থ্যসেবা রুটিংকে প্রভাবিত করতে পারে।',
    'route.explanation':'ফ্লাডমেডিক এই পথটি নির্বাচন করেছে কারণ এটি বন্ধ রাস্তা এড়িয়ে কাছের স্বাস্থ্যসেবায় নিরাপদভাবে পৌঁছাতে সাহায্য করে।'
  }
};

const API_BASE = 'http://127.0.0.1:5001/api';

// ── State ─────────────────────────────────────────────────
let currentLang  = localStorage.getItem('fm_lang')  || 'en';
let currentTheme = localStorage.getItem('fm_theme') || 'light';

// ── Theme ─────────────────────────────────────────────────
function applyTheme(theme) {
  currentTheme = theme;
  localStorage.setItem('fm_theme', theme);
  document.documentElement.classList.toggle('dark', theme === 'dark');
  const btn = document.getElementById('themeToggle');
  const ico = document.getElementById('themeIcon');
  if (!btn) return;
  if (theme === 'dark') {
    ico.className = 'fa-solid fa-sun';
    btn.setAttribute('title', t('nav.theme.off'));
  } else {
    ico.className = 'fa-solid fa-moon';
    btn.setAttribute('title', t('nav.theme.on'));
  }
}

// ── Language helpers ──────────────────────────────────────
function t(key) { return (i18n[currentLang] && i18n[currentLang][key]) || (i18n.en[key]) || key; }

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = t(key);
    } else {
      el.textContent = t(key);
    }
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = t(el.getAttribute('data-i18n-ph'));
  });
  document.querySelectorAll('option[data-i18n]').forEach(opt => {
    opt.textContent = t(opt.getAttribute('data-i18n'));
  });
  updateDashboardTableLanguage();
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('fm_lang', lang);
  applyTranslations();
  const divSel = document.getElementById('divisionSelect');
  if (divSel && divSel.options.length > 1) {
    const cur = divSel.value;
    loadDivisions().then(() => { if (cur) divSel.value = cur; divSel.dispatchEvent(new Event('change')); });
  }
  const btn = document.getElementById('langToggle');
  if (btn) btn.textContent = t('nav.lang.switch');
}

// ── Mobile menu ───────────────────────────────────────────
function initMobileMenu() {
  const btn  = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  const ico  = document.getElementById('menuIcon');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    const open = menu.classList.toggle('hidden');
    ico.className = open ? 'fa-solid fa-bars' : 'fa-solid fa-xmark';
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    menu.classList.add('hidden');
    ico.className = 'fa-solid fa-bars';
  }));
}

// ── Dropdowns ─────────────────────────────────────────────
function nameKey() { return currentLang === 'bn' ? 'name_bn' : 'name_en'; }

function buildOption(item, placeholder) {
  if (placeholder) {
    const o = document.createElement('option');
    o.value = ''; o.disabled = true; o.selected = true;
    o.setAttribute('data-i18n', placeholder);
    o.textContent = t(placeholder);
    return o;
  }
  const o = document.createElement('option');
  o.value = item.id;
  o.textContent = item[nameKey()];
  o.dataset.en = item.name_en;
  o.dataset.bn = item.name_bn;
  return o;
}

function resetSelect(sel, placeholder) {
  sel.innerHTML = '';
  sel.appendChild(buildOption(null, placeholder));
  sel.disabled = true;
}

async function loadDivisions() {
  const sel = document.getElementById('divisionSelect');
  if (!sel) return;
  const res  = await fetch('/api/divisions');
  const data = await res.json();
  sel.innerHTML = '';
  sel.appendChild(buildOption(null, 'sel.division'));
  data.forEach(d => sel.appendChild(buildOption(d)));
  sel.disabled = false;
}

async function loadDistricts(divisionId) {
  const sel = document.getElementById('districtSelect');
  if (!sel) return;
  resetSelect(sel, 'sel.district');
  resetSelect(document.getElementById('upazilaSelect'), 'sel.upazila');
  resetSelect(document.getElementById('thanaSelect'),   'sel.thana');
  if (!divisionId) return;
  const res  = await fetch(`/api/districts?division_id=${divisionId}`);
  const data = await res.json();
  data.forEach(d => sel.appendChild(buildOption(d)));
  sel.disabled = false;
}

async function loadUpazilas(districtId) {
  const sel = document.getElementById('upazilaSelect');
  if (!sel) return;
  resetSelect(sel, 'sel.upazila');
  resetSelect(document.getElementById('thanaSelect'), 'sel.thana');
  if (!districtId) return;
  const res  = await fetch(`/api/upazilas?district_id=${districtId}`);
  const data = await res.json();
  data.forEach(d => sel.appendChild(buildOption(d)));
  sel.disabled = false;
}

async function loadThanas(upazilaId) {
  const sel = document.getElementById('thanaSelect');
  if (!sel) return;
  resetSelect(sel, 'sel.thana');
  if (!upazilaId) return;
  const res  = await fetch(`/api/thanas?upazila_id=${upazilaId}`);
  const data = await res.json();
  data.forEach(d => sel.appendChild(buildOption(d)));
  sel.disabled = false;
}

function initLocationDropdowns() {
  const div = document.getElementById('divisionSelect');
  const dis = document.getElementById('districtSelect');
  const upa = document.getElementById('upazilaSelect');
  if (!div) return;
  loadDivisions();
  div.addEventListener('change', () => loadDistricts(div.value));
  if (dis) dis.addEventListener('change', () => loadUpazilas(dis.value));
  if (upa) upa.addEventListener('change', () => loadThanas(upa.value));
}

// ── Geolocation ───────────────────────────────────────────
function initGeolocation() {
  const btn = document.getElementById('locBtn');
  const msg = document.getElementById('locationMsg');
  const lat = document.getElementById('latField');
  const lng = document.getElementById('lngField');
  if (!btn) return;

  btn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      showMsg(msg, t('geo.error'), 'error'); return;
    }
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    navigator.geolocation.getCurrentPosition(
      pos => {
        if (lat) lat.value = pos.coords.latitude.toFixed(6);
        if (lng) lng.value = pos.coords.longitude.toFixed(6);
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> <span data-i18n="report.form.loc_btn">' + t('report.form.loc_btn') + '</span>';
        showMsg(msg, t('geo.success'), 'success');
      },
      () => {
        btn.disabled = false;
        btn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> <span data-i18n="report.form.loc_btn">' + t('report.form.loc_btn') + '</span>';
        showMsg(msg, t('geo.denied'), 'error');
      }
    );
  });
}

function showMsg(el, text, type) {
  if (!el) return;
  el.textContent = text;
  el.className = type;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 5000);
}

// ── Priority preview ──────────────────────────────────────
function initPriorityPreview() {
  const water  = document.getElementById('waterLevel');
  const status = document.getElementById('roadStatus');
  const box    = document.getElementById('priorityPreview');
  if (!water || !status || !box) return;

  function update() {
    const w = water.value;
    const s = status.value;
    let level, cls, icon;
    if (w === 'high' || s === 'blocked') {
      level = t('priority.high'); cls = 'bg-red-50 border border-red-200 text-red-800'; icon = 'fa-circle-exclamation text-red-600';
    } else if (w === 'medium' || s === 'risky') {
      level = t('priority.medium'); cls = 'bg-amber-50 border border-amber-200 text-amber-800'; icon = 'fa-triangle-exclamation text-amber-600';
    } else {
      level = t('priority.low'); cls = 'bg-green-50 border border-green-200 text-green-800'; icon = 'fa-circle-check text-green-600';
    }
    box.className = cls + ' rounded-xl p-4 flex items-center gap-3 transition-all duration-300';
    box.innerHTML = `<i class="fa-solid ${icon} text-lg flex-shrink-0"></i><div><div class="font-semibold text-sm">${level}</div></div>`;
  }
  water.addEventListener('change', update);
  status.addEventListener('change', update);
  update();
}

// ── Report API Integration ────────────────────────────────
function generateUUID() {
  return crypto.randomUUID ? crypto.randomUUID() : 'xxxx-xxxx-xxxx'.replace(/[x]/g, () => (Math.random()*16|0).toString(16));
}

function getSelectedText(id) {
  const sel = document.getElementById(id);
  if (!sel || !sel.options[sel.selectedIndex]) return "";
  const opt = sel.options[sel.selectedIndex];
  return opt.dataset.en || opt.value || "";
}

function initReportForm() {
  const form = document.getElementById('reportForm');
  if (!form) return;
  
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitReportBtn');
    const msg = document.getElementById('formMsg');
    
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    
    const payload = {
      report_id: generateUUID(),
      road_area_name: document.getElementById('roadName').value,
      division: getSelectedText('divisionSelect'),
      district: getSelectedText('districtSelect'),
      upazila: getSelectedText('upazilaSelect'),
      thana: getSelectedText('thanaSelect'),
      water_level: document.getElementById('waterLevel').value,
      road_status: document.getElementById('roadStatus').value,
      latitude: parseFloat(document.getElementById('latField').value) || null,
      longitude: parseFloat(document.getElementById('lngField').value) || null,
      note: document.getElementById('reportNote').value,
      created_by_role: 'responder',
      created_at: new Date().toISOString()
    };

    try {
      if (!navigator.onLine) throw new Error("Offline");
      const res = await fetch(`${API_BASE}/reports`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("API Error");
      
      if (resData.success) {
        let msgTxt = currentLang === 'bn' ? 'রিপোর্ট সফলভাবে জমা হয়েছে।' : 'Report submitted successfully.';
        if (payload.road_status === 'blocked' || payload.water_level === 'high') {
          msgTxt += ' ' + t('report.warning.routing');
        }
        showMsg(msg, msgTxt, 'success');
      } else {
        showMsg(msg, resData.message || 'Error', 'error');
      }
      form.reset();
      initPriorityPreview();
    } catch (err) {
      // Save offline
      let offlineReports = JSON.parse(localStorage.getItem('fm_offline_reports') || '[]');
      offlineReports.push(payload);
      localStorage.setItem('fm_offline_reports', JSON.stringify(offlineReports));
      
      let msgTxt = currentLang === 'bn' ? 'রিপোর্টটি অফলাইনে সংরক্ষণ করা হয়েছে। ইন্টারনেট ফিরে এলে এটি সিঙ্ক হবে।' : 'Report saved offline. It will sync when internet returns.';
      if (payload.road_status === 'blocked' || payload.water_level === 'high') {
        msgTxt += ' ' + t('report.warning.routing');
      }
      showMsg(msg, msgTxt, 'error');
      form.reset();
      initPriorityPreview();
    }
    
    btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> <span data-i18n="report.form.submit">' + t('report.form.submit') + '</span>';
    btn.disabled = false;
  });
}

// ── Route / Triage API Integration ────────────────────────
function initRouteForm() {
  const form = document.getElementById('routeForm');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('findRouteBtn');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';
    
    const payload = {
      health_problem: document.getElementById('healthProblem').value,
      patient_type: document.getElementById('patientType').value
    };

    let result = null;
    try {
      const res = await fetch(`${API_BASE}/triage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      result = await res.json();
    } catch (err) {
      // Fallback frontend triage
      result = {
        risk_level: "High",
        recommendation: "Seek medical care immediately.",
        facility_type: "Hospital",
        priority: "High"
      };
    }
    
    // Display result on map panel placeholder
    const mapPanel = document.querySelector('.fm-map-panel');
    if (mapPanel && result) {
      let colorClass = "text-green-500", bgClass = "bg-green-100";
      if (result.risk_level === 'Critical') { colorClass = "text-red-600"; bgClass = "bg-red-100"; }
      else if (result.risk_level === 'High') { colorClass = "text-amber-600"; bgClass = "bg-amber-100"; }
      
      mapPanel.innerHTML = `
        <div class="fm-card w-full max-w-sm p-6 text-left">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center ${bgClass}">
              <i class="fa-solid fa-heart-pulse text-xl ${colorClass}"></i>
            </div>
            <div>
              <div class="text-xs text-gray-500 uppercase font-bold tracking-wider">Assessed Risk Level</div>
              <div class="text-lg font-black ${colorClass}">${result.risk_level}</div>
            </div>
          </div>
          <div class="text-sm text-gray-700 mb-3 border-l-2 border-gray-200 pl-3">${result.recommendation}</div>
          <div class="bg-gray-50 rounded-lg p-3 text-xs font-semibold text-gray-600 flex justify-between">
            <span>Recommended:</span>
            <span class="text-gray-900">${result.facility_type}</span>
          </div>
        </div>
      `;
    }
    
    btn.innerHTML = '<i class="fa-solid fa-route"></i> <span data-i18n="citizen.form.submit">' + t('citizen.form.submit') + '</span>';
    btn.disabled = false;
  });
}

// ── Dashboard Data Fetch ──────────────────────────────────
let dashboardReports = [];

async function initDashboard() {
  if (!document.getElementById('dashTotalReports')) return;
  
  try {
    const res = await fetch(`${API_BASE}/reports`);
    if (res.ok) {
      dashboardReports = await res.json();
    }
  } catch (err) {
    // Show offline badge
    const badge = document.getElementById('systemStatusBadge');
    if (badge) {
      badge.innerHTML = '<i class="fa-solid fa-wifi" style="text-decoration:line-through"></i> API Offline (Demo Data)';
      badge.className = 'flex items-center gap-2 text-xs px-4 py-2 rounded-full border text-amber-500 border-amber-500 bg-transparent';
    }
    // Fallback dummy data
    dashboardReports = [
      {road_area_name: "Green Road", water_level: "high", road_status: "blocked", priority: "High"},
      {road_area_name: "Mirpur 10", water_level: "medium", road_status: "risky", priority: "High"},
      {road_area_name: "Jigatola", water_level: "low", road_status: "passable", priority: "Low"}
    ];
  }
  
  renderDashboardData();
}

function renderDashboardData() {
  if (!document.getElementById('dashTotalReports')) return;
  
  const total = dashboardReports.length;
  const blocked = dashboardReports.filter(r => (r.road_status||'').toLowerCase() === 'blocked').length;
  const highPriority = dashboardReports.filter(r => (r.priority||'').toLowerCase() === 'high').length;
  const risky = dashboardReports.filter(r => (r.road_status||'').toLowerCase() === 'risky').length;
  
  document.getElementById('dashTotalReports').textContent = total;
  document.getElementById('dashBlockedRoads').textContent = blocked;
  document.getElementById('dashHighPriority').textContent = highPriority;
  document.getElementById('dashRiskyRoads').textContent = risky;
  
  const tbody = document.getElementById('dashTableBody');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  dashboardReports.slice().reverse().slice(0, 10).forEach(r => {
    const tr = document.createElement('tr');
    
    // Status badges logic
    let wCls = 'fm-badge-gray', sCls = 'fm-badge-gray', pCls = 'fm-badge-gray';
    const wl = (r.water_level||'').toLowerCase();
    const rs = (r.road_status||'').toLowerCase();
    const pr = (r.priority||'').toLowerCase();
    
    if(wl==='high') wCls='fm-badge-red'; else if(wl==='medium') wCls='fm-badge-amber'; else if(wl==='low') wCls='fm-badge-green';
    if(rs==='blocked') sCls='fm-badge-red'; else if(rs==='risky') sCls='fm-badge-amber'; else if(rs==='passable') sCls='fm-badge-green';
    if(pr==='high') pCls='fm-badge-red'; else if(pr==='medium') pCls='fm-badge-amber';
    
    tr.innerHTML = `
      <td class="font-medium">${r.road_area_name || 'Unknown'}</td>
      <td><span class="fm-badge ${wCls}" data-raw="${wl}">${capitalize(wl)}</span></td>
      <td><span class="fm-badge ${sCls}" data-raw="${rs}">${capitalize(rs)}</span></td>
      <td><span class="fm-badge ${pCls}">${capitalize(pr)}</span></td>
      <td><button class="text-xs font-medium text-cyan-600">View</button></td>
    `;
    tbody.appendChild(tr);
  });
  updateDashboardTableLanguage();
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

function updateDashboardTableLanguage() {
  document.querySelectorAll('#dashTableBody span[data-raw]').forEach(span => {
    const raw = span.getAttribute('data-raw');
    span.textContent = t('opt.' + raw) !== 'opt.' + raw ? t('opt.' + raw) : capitalize(raw);
  });
}

// ── Offline Reports Page ──────────────────────────────────
function initOfflineReports() {
  const tbody = document.getElementById('offlineTableBody');
  if (!tbody) return;
  
  function renderOfflineTable() {
    let reports = JSON.parse(localStorage.getItem('fm_offline_reports') || '[]');
    const countBadge = document.getElementById('offlineCountBadge');
    const noData = document.getElementById('noOfflineData');
    
    countBadge.textContent = `${reports.length} Pending`;
    tbody.innerHTML = '';
    
    if (reports.length === 0) {
      noData.classList.remove('hidden');
      document.getElementById('offlineTable').classList.add('hidden');
      document.getElementById('syncAllBtn').disabled = true;
      return;
    }
    
    noData.classList.add('hidden');
    document.getElementById('offlineTable').classList.remove('hidden');
    document.getElementById('syncAllBtn').disabled = false;
    
    reports.forEach((r, idx) => {
      const tr = document.createElement('tr');
      const loc = [r.thana, r.upazila, r.district].filter(x=>x).join(', ');
      
      tr.innerHTML = `
        <td class="font-medium">${r.road_area_name || 'Unnamed'}</td>
        <td class="text-xs text-gray-500">${loc}</td>
        <td><span class="fm-badge fm-badge-gray" data-i18n="opt.${(r.water_level||'').toLowerCase()}">${capitalize(r.water_level||'')}</span></td>
        <td><span class="fm-badge fm-badge-gray" data-i18n="opt.${(r.road_status||'').toLowerCase()}">${capitalize(r.road_status||'')}</span></td>
        <td><span class="text-xs font-bold">${r.priority||'Low'}</span></td>
        <td>
          <button class="fm-btn fm-btn-outline fm-btn-sm text-[0.7rem] px-2 py-1 qr-btn" data-idx="${idx}">
            <i class="fa-solid fa-qrcode"></i> <span data-i18n="offline.btn.relay">${t('offline.btn.relay')}</span>
          </button>
        </td>
      `;
      tbody.appendChild(tr);
    });
    applyTranslations();
  }
  
  renderOfflineTable();
  
  // Sync logic
  document.getElementById('syncAllBtn').addEventListener('click', async () => {
    let reports = JSON.parse(localStorage.getItem('fm_offline_reports') || '[]');
    if(reports.length === 0) return;
    
    const btn = document.getElementById('syncAllBtn');
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Syncing...';
    btn.disabled = true;
    
    try {
      if(!navigator.onLine) throw new Error("Offline");
      const res = await fetch(`${API_BASE}/sync/offline-reports`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ device_id: 'web-client', reports: reports })
      });
      if (!res.ok) throw new Error("API Error");
      
      const data = await res.json();
      localStorage.setItem('fm_offline_reports', '[]');
      showMsg(document.getElementById('syncMsg'), currentLang === 'bn' ? `সাফল্য! ${data.synced} টি রিপোর্ট সিঙ্ক হয়েছে।` : `Success! ${data.synced} reports synced.`, 'success');
      renderOfflineTable();
    } catch (err) {
      showMsg(document.getElementById('syncMsg'), currentLang === 'bn' ? 'সিঙ্ক ব্যর্থ হয়েছে। আপনার ইন্টারনেট সংযোগ পরীক্ষা করুন।' : 'Sync failed. Check internet connection.', 'error');
    }
    
    btn.innerHTML = '<i class="fa-solid fa-rotate"></i> <span data-i18n="offline.sync">' + t('offline.sync') + '</span>';
    btn.disabled = false;
  });

  // QR Modal logic
  document.addEventListener('click', e => {
    const qrBtn = e.target.closest('.qr-btn');
    if (qrBtn) {
      const idx = qrBtn.getAttribute('data-idx');
      let reports = JSON.parse(localStorage.getItem('fm_offline_reports') || '[]');
      const r = reports[idx];
      if (r) {
        document.getElementById('qrCodeContainer').innerHTML = '';
        const payload = JSON.stringify(r);
        new QRCode(document.getElementById('qrCodeContainer'), {
          text: payload,
          width: 200,
          height: 200
        });
        document.getElementById('qrDataPreview').textContent = payload.substring(0, 100) + '...';
        document.getElementById('qrModal').classList.remove('hidden');
      }
    }
    if (e.target.closest('#closeQrModal') || (e.target.id === 'qrModal')) {
      document.getElementById('qrModal').classList.add('hidden');
    }
  });
}

// ── Init ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(currentTheme);
  
  initMobileMenu();
  initLocationDropdowns();
  initGeolocation();
  initPriorityPreview();
  initReportForm();
  initRouteForm();
  initDashboard();
  initOfflineReports();
  
  applyTranslations(); // apply late to ensure dynamic elements get it

  // Theme toggle
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  // Language toggle
  document.getElementById('langToggle')?.addEventListener('click', () => {
    setLang(currentLang === 'en' ? 'bn' : 'en');
  });
});
