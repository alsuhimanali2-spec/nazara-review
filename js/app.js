(function(){
"use strict";
/* ================= helpers ================= */
function $(id){return document.getElementById(id)}
function esc(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function now(){return new Date().toISOString()}
function fmt(t){try{return new Date(t).toLocaleString("ar-SA-u-ca-gregory",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}catch(e){return t}}
function money(n){return Number(n||0).toLocaleString("ar-SA")+" ر.س"}
function clone(o){return JSON.parse(JSON.stringify(o))}
function norm(s){return String(s||"").replace(/[\u064B-\u065F\u0640]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/\s+/g," ").trim()}
function nm(s){return norm(s).replace(/^((ال)?(دكتور|مهندس|استاذ|شيخ)|[دمأا](\.|\/)\s*|[دم]\s)\s*/,"").trim()}
function digits(s){return String(s||"").replace(/[٠-٩]/g,function(d){return"٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/\D/g,"")}
function rid(p){var a=new Uint8Array(6);crypto.getRandomValues(a);return p+Date.now().toString(36)+Array.prototype.map.call(a,function(x){return x.toString(16)}).join("")}
/* خانات الأرقام: تقبل الأرقام العربية والفواصل كما يكتبها الناس */
document.addEventListener("input",function(e){var t=e.target;if(!t||!t.hasAttribute||!t.hasAttribute("data-num"))return;var v=t.value.replace(/[٠-٩]/g,function(d){return"٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[۰-۹]/g,function(d){return"۰۱۲۳۴۵۶۷۸۹".indexOf(d)}).replace(/٫/g,".").replace(/[٬,،\s]/g,"").replace(/[^\d.\-]/g,"");if(v!==t.value)t.value=v},true);
function fxName(inp){var f=inp.files;return f&&f.length?(f.length>1?f.length+" ملفات":f[0].name):""}
function fxEnh(root){Array.prototype.forEach.call((root||document).querySelectorAll('input[type=file]:not([data-fx])'),function(inp){inp.setAttribute("data-fx","1");var w=document.createElement("div");w.className="fx";var b=document.createElement("div");b.className="fb";b.innerHTML='<i>'+ic("clip")+ic("check")+'</i><span>أرفق</span>';inp.parentNode.insertBefore(w,inp);w.appendChild(b);w.appendChild(inp);
 var up=function(){var n=fxName(inp);w.classList.toggle("has",!!n);b.querySelector("span").textContent=n||"أرفق"};inp.addEventListener("change",up);up();
 ["dragenter","dragover"].forEach(function(t){w.addEventListener(t,function(){w.classList.add("ov")})});["dragleave","drop"].forEach(function(t){w.addEventListener(t,function(){w.classList.remove("ov")})})})}
/* كلمات واضحة بلا تشكيل: عند العرض فقط */
var UM=[[/مخوّل/g,"مخول"],[/قرّر/g,"قرر"],[/محصّل/g,"محصل"],[/معلّق/g,"معلق"],[/حدّد/g,"حدد"],[/مقدّر/g,"مقدر"],[/تعذّر/g,"تعذر"],[/صحّح/g,"صحح"],[/ثبّت/g,"ثبت"],[/مفوّض/g,"مفوض"],[/يسجّل/g,"يسجل"],[/رشّح/g,"رشح"],[/مفعّل/g,"مفعل"],[/حيّها/g,"حيها"]];
function um(t){return/[\u064E-\u0652]/.test(t)?UM.reduce(function(a,p){return a.replace(p[0],p[1])},t):t}
function umR(root){var w=document.createTreeWalker(root,4),n,L=[];while(n=w.nextNode())if(/[\u064E-\u0652]/.test(n.data)&&!n.parentNode.closest("textarea,script"))L.push(n);L.forEach(function(n){var t=um(n.data);if(t!==n.data)n.data=t})}
function arN(root){umR(root);var w=document.createTreeWalker(root,4),n,L=[];while(n=w.nextNode())if(/[0-9]/.test(n.data)&&!n.parentNode.closest("option:not([value]),textarea,script,.ref"))L.push(n);
 L.forEach(function(n){n.data=n.data.split(/(\s+)/).map(function(t){return/[A-Za-z]/.test(t)?t:t.replace(/[0-9]/g,function(d){return"٠١٢٣٤٥٦٧٨٩"[d]})}).join("")})}
new MutationObserver(function(){fxEnh($("app"));arN($("app"))}).observe(document.getElementById("app"),{childList:true,subtree:true});
function toast(m){var t=$("toast");t.textContent=um(m);t.style.display="block";t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove("on")},2600)}
var I={compass:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',right:'<path d="M9 6l6 6-6 6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',plus:'<path d="M12 5v14M5 12h14"/>',file:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
 study:'<path d="M4 19V5M4 19h16M8 15l3-4 3 2 4-6"/>',check:'<path d="M5 12l5 5L20 7"/>',gavel:'<path d="M14 4l6 6M11 7l6 6M8 10l6 6M3 21l7-7"/>',
 search:'<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
 coin:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',sign:'<path d="M3 17c3-3 5 2 8-1s3-7 6-6 2 4 4 3"/><path d="M3 21h18"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',left:'<path d="M15 6l-6 6 6 6"/>',done:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
 land:'<path d="M3 20l5-8 4 5 3-4 6 7z"/><circle cx="16" cy="6" r="2"/>',gift:'<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1s6 1 6 1zM12 9c2-4 6-4 6-1s-6 1-6 1z"/>',
 out:'<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>',send:'<path d="M4 12l16-8-6 16-3-7z"/>',hard:'<path d="M4 18h16M6 18v-3a6 6 0 0 1 12 0v3M12 6v3"/>',pause:'<path d="M9 5v14M15 5v14"/>',
 swap:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.9 3.1-7 7-7s7 3.1 7 7M16 4.5a3.5 3.5 0 0 1 0 7M18 13.5c2.4 1 4 3.5 4 6.5"/>',clip:'<path d="M20 11l-8 8a5 5 0 0 1-7-7l8-8a3.5 3.5 0 0 1 5 5l-8 8a2 2 0 0 1-3-3l7-7"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'};
I.clock='<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
function ic(n){return'<svg class="ic" viewBox="0 0 24 24">'+(I[n]||I.file)+'</svg>'}
function hasFile(id){var el=$(id);return !!(el&&el.files&&el.files[0])}
function att(d){if(!d)return"—";var u=String(d.url||"");if(!/^(https:\/\/|\/_blob\/|data:)/.test(u))return esc(d.name||"");return'<a class="att" href="'+esc(u)+'" target="_blank" rel="noopener" download="'+esc(d.name||"")+'">'+ic("clip")+' '+esc(d.name||"مرفق")+'</a>'}

/* ================= regions ================= */
var REG={"الرياض":["الرياض","الدرعية","الخرج","الدوادمي","المجمعة","القويعية","وادي الدواسر","الأفلاج","الزلفي","شقراء","حوطة بني تميم","عفيف","السليل","ضرما","المزاحمية","رماح","ثادق","حريملاء","الحريق","الغاط","مرات","الدلم"],
"مكة المكرمة":["مكة المكرمة","جدة","الطائف","القنفذة","الليث","رابغ","خليص","الخرمة","رنية","تربة","الجموم","الكامل","المويه","ميسان","أضم","العرضيات","بحرة"],
"المدينة المنورة":["المدينة المنورة","ينبع","العلا","المهد","الحناكية","بدر","خيبر","العيص","وادي الفرع"],
"القصيم":["بريدة","عنيزة","الرس","المذنب","البكيرية","البدائع","الأسياح","النبهانية","الشماسية","عيون الجواء","رياض الخبراء","عقلة الصقور","ضرية"],
"الشرقية":["الدمام","الأحساء","حفر الباطن","الجبيل","القطيف","الخبر","الخفجي","رأس تنورة","بقيق","النعيرية","قرية العليا","العديد"],
"عسير":["أبها","خميس مشيط","بيشة","النماص","محايل عسير","ظهران الجنوب","تثليث","سراة عبيدة","رجال ألمع","بلقرن","أحد رفيدة","المجاردة","البرك","بارق","تنومة","طريب","الحرجة"],
"تبوك":["تبوك","الوجه","ضباء","تيماء","أملج","حقل","البدع"],
"حائل":["حائل","بقعاء","الغزالة","الشنان","الحائط","السليمي","الشملي","موقق","سميراء"],
"الحدود الشمالية":["عرعر","رفحاء","طريف","العويقيلة"],
"جازان":["جازان","صبيا","أبو عريش","صامطة","بيش","الدرب","الحرث","ضمد","الريث","فرسان","الدائر","العارضة","أحد المسارحة","العيدابي","فيفاء","الطوال","هروب"],
"نجران":["نجران","شرورة","حبونا","بدر الجنوب","يدمة","ثار","خباش","الخرخير"],
"الباحة":["الباحة","بلجرشي","المندق","المخواة","قلوة","العقيق","القرى","غامد الزناد","الحجرة","بني حسن"],
"الجوف":["سكاكا","القريات","دومة الجندل","طبرجل"]};
function regionSel(){return'<label>المنطقة<select id="rg">'+Object.keys(REG).map(function(r){return'<option>'+r+'</option>'}).join("")+'</select></label><label>المحافظة<select id="gv"></select></label>'}
function bindRegion(){if(!$("rg"))return;function f(){$("gv").innerHTML=REG[$("rg").value].map(function(g){return'<option>'+g+'</option>'}).join("")}$("rg").onchange=f;f()}

/* ================= model ================= */
var KIND={entity:"جهة (جمعية أو وقف)",donor:"مانح",nazara:"موظف نظارة",contractor:"مقاول",inspector:"مكتب فحص فني",operator:"مشغّل أصل"};
var FUNC={coord:"موظف",auth:"المخوّل بالقرار",fo:"مسؤول الملف",team:"الدراسة والطرح",rev:"المراجعة المستقلة",sign:"المخوّل بالتوقيع عن نظارة",vendor:"مقاول",tech:"فحص فني",operator:"مشغّل",exp:"خبير كفاءة التشغيل"};
var CONFLICT=[["fo","sign"],["team","rev"],["exp","rev"]];
var APPROVAL={nazara:1,contractor:1,inspector:1,operator:1}; /* تحتاج اعتماد المالك */
var SVC={land:{name:"تطوير أرض",party:"entity",icon:"land"},grant:{name:"منحة أصل",party:"donor",icon:"gift"},oper:{name:"الإشراف على مشغّل",party:"entity",icon:"hard"},consult:{name:"استشارة",party:"entity",icon:"study"},review:{name:"مراجعة مشروع مقاولة",party:"entity",icon:"search"},buy:{name:"شراء أصل",party:"entity",icon:"coin"},gov:{name:"حوكمة أصل",party:"entity",icon:"key"},eff:{name:"كفاءة التشغيل",party:"entity",icon:"study"},hbu:{name:"أعلى وأفضل استخدام",party:"entity",icon:"compass"}};
/* [who, func, title, station] */
var FLOW={
 land:{reg:["owner","coord","أعد رفع التفويض",0],verify:["nazara","fo","تحقق من التفويض والنطاق",0],activate:["nazara","sign","فعّل المخوّل واقبل التكليف",0],
  mandate:["owner","auth","وافق على التكليف",0],study:["nazara","team","ادرس خيارات الأرض",1],review1:["nazara","rev","راجع الدراسة",1],
  decision:["owner","auth","اتخذ القرار",2],decVerify:["nazara","fo","تحقق من الرد الموقّع",2],scope:["nazara","team","أعد نطاق الطرح",3],scopeOk:["owner","auth","اعتمد نطاق الطرح",3],
  invite:["nazara","team","أعد قائمة المدعوين",3],tender:["nazara","team","قارن العروض",3],tenderFail:["owner","auth","قرّر بعد الجولة",3],review2:["nazara","rev","راجع المقارنة",3],
  award:["owner","auth","اختر المقاول",3],signVerify:["nazara","fo","تحقق من تفويض التوقيع",3],sign:["signer","signer","ارفع العقد الموقّع",3],
  exec:["vendor","vendor","حدّث الإنجاز",3],progReview:["nazara","fo","راجع الإنجاز",3],inspect:["tech","tech","افحص المبنى",4],accept:["owner","auth","استلم المبنى",4],complete:["nazara","fo","أكمل السجل",4]},
 oper:{reg:["owner","coord","أعد رفع التفويض",0],verify:["nazara","fo","تحقق من التفويض والنطاق",0],activate:["nazara","sign","فعّل المخوّل واقبل التكليف",0],mandate:["owner","auth","وافق على التكليف",0],
  opCheck:["nazara","rev","افحص تعارض المشغّل",1],kpi:["nazara","team","حدّد مؤشرات العقد",2],kpiOk:["owner","auth","اعتمد مؤشرات الإشراف",2],
  opReport:["operator","operator","ارفع تقرير الفترة",3],opReview:["nazara","team","قارن الأداء بالعقد",3],opFix:["operator","operator","صحّح أو استكمل",3],opEsc:["owner","auth","قرّر في الانحراف الجوهري",3],
  opRev:["nazara","rev","راجع التقرير الدوري",4],opRecv:["owner","auth","استلم التقرير الدوري",4]},
 buy:{reg:["owner","coord","أعد رفع التفويض",0],verify:["nazara","fo","تحقق من التفويض والنطاق",0],activate:["nazara","sign","فعّل المخوّل واقبل التكليف",0],mandate:["owner","auth","وافق على التكليف",0],
  bSearch:["nazara","team","رشّح العقار",1],bParties:["nazara","rev","افحص البائع والوسيط والمقيّم",1],bStudy:["nazara","team","ادرس العقار",2],bRev1:["nazara","rev","راجع الدراسة",2],bPermit:["owner","auth","قرّر إذن التفاوض",2],
  bNego:["nazara","team","فاوض ووثّق النتيجة",3],bRev2:["nazara","rev","راجع نتيجة التفاوض",3],bBuy:["owner","auth","اعتمد الشراء",4],bSV:["nazara","fo","تحقق من الاعتماد وتفويض التوقيع",4],bSign:["signer","signer","ارفع عقد الشراء الموقّع",4]},
 review:{reg:["owner","coord","أعد رفع التفويض",0],verify:["nazara","fo","تحقق من التفويض والنطاق",0],activate:["nazara","sign","فعّل المخوّل واقبل التكليف",0],mandate:["owner","auth","وافق على التكليف",0],
  rLink:["nazara","fo","افحص الربط والتعارض",1],rStudy:["nazara","team","أعد المراجعة",2],rRev:["nazara","rev","راجع التوصية",3],rDec:["owner","auth","قرّر في التوصية",4],rFollow:["nazara","team","أعد تقرير المتابعة الفنية",4]},
 gov:{reg:["owner","coord","أعد رفع التفويض",0],verify:["nazara","fo","تحقق من التفويض والنطاق",0],activate:["nazara","sign","فعّل المخوّل واقبل التكليف",0],mandate:["owner","auth","وافق على التكليف",0],gCmp:["nazara","team","قارن القائم بالمقترح",1],gRev:["nazara","rev","راجع المصفوفة",2],gApp:["owner","auth","اعتمد السياسة والمصفوفة",3],gIssue:["nazara","fo","أصدر النسخة المؤرخة",4]},
 eff:{reg:["owner","coord","أعد رفع التفويض",0],verify:["nazara","fo","تحقق من التفويض والنطاق",0],activate:["nazara","sign","فعّل المخوّل واقبل التكليف",0],mandate:["owner","auth","وافق على التكليف",0],eData:["nazara","team","ثبّت البيانات الأساسية",1],eOpts:["nazara","exp","أعد الخيارات وأثرها",2],eRev:["nazara","rev","راجع التقرير",3],eDec:["owner","auth","قرّر في الخيارات",4],eMeas:["nazara","team","قِس الأثر",4]},
 hbu:{quote:["nazara","sign","حدّد الأتعاب والمدة",0],offer:["owner","coord","وافق على عرض الأتعاب",0],reg:["owner","coord","أعد رفع التفويض",0],verify:["nazara","fo","تحقق من التفويض والنطاق",0],activate:["nazara","sign","فعّل المخوّل واقبل التكليف",0],mandate:["owner","auth","وافق على التكليف",0],hEvid:["nazara","team","اجمع أدلة الأصل",1],hStudy:["nazara","team","ادرس الاستخدامات",2],hRev:["nazara","rev","راجع الدراسة",3],hDec:["owner","auth","استلم الدراسة",4]},
 consult:{quote:["nazara","sign","حدّد الأتعاب والمدة",0],offer:["owner","coord","وافق على عرض الأتعاب",1],reg:["owner","coord","أعد رفع التفويض",0],verify:["nazara","fo","تحقق من التفويض والنطاق",0],activate:["nazara","sign","فعّل المخوّل واقبل التكليف",0],mandate:["owner","auth","وافق على التكليف",0],
  triage:["nazara","fo","افرز الاستشارة",1],answer:["nazara","team","أعد الرأي",2],cRev:["nazara","rev","راجع الرأي",3],cRecv:["owner","auth","استلم الرأي",4]},
 grant:{reg:["owner","coord","أعد رفع سند التفويض",0],verify:["nazara","fo","تحقق من تمثيل المانح",0],activate:["nazara","sign","فعّل المخوّل واقبل التكليف",0],mandate:["owner","auth","وافق على التكليف",0],
  study:["nazara","team","ادرس المنحة",1],review1:["nazara","rev","راجع الدراسة",1],decision:["owner","auth","قرّر المنحة",2],decVerify:["nazara","fo","تحقق من الرد الموقّع",2],
  evidence:["benef","benef","ارفع دليل الإنجاز",3],evReview:["nazara","fo","راجع دليل الإنجاز",3],evDecide:["owner","auth","اعتمد الاستيفاء",4]}
};
var STN={land:["الطلب","الدراسة","القرار","الطرح والتنفيذ","التسليم"],grant:["الطلب","الدراسة","القرار","المتابعة","الإقفال"],oper:["الطلب","فحص المشغّل","المؤشرات","المتابعة","التقرير"],consult:["الطلب","العرض","الرأي","المراجعة","التسليم"],review:["الطلب","الربط","المراجعة","الإجازة","القرار"],buy:["الطلب","العقار والأطراف","الدراسة والإذن","التفاوض","الشراء"],gov:["الطلب","المقارنة","المراجعة","الاعتماد","الإصدار"],eff:["الطلب","البيانات","الخيارات","المراجعة","القرار"],hbu:["الطلب","الأدلة","الدراسة","المراجعة","التسليم"]};
var OPTS={develop:"تطوير",lease:"تأجير",partner:"شراكة",wait:"انتظار"};
var GREC={grant:"منح بشروط",more:"استكمال",no:"عدم منح"};
var LV=["منخفض","متوسط","مرتفع"];
var SICO={quote:"coin",offer:"sign",papers:"file",verify:"file",reg:"file",activate:"key",mandate:"sign",study:"study",review1:"check",review2:"check",decision:"gavel",decVerify:"check",scope:"file",scopeOk:"gavel",invite:"users",tender:"coin",tenderFail:"gavel",award:"gavel",signVerify:"check",sign:"sign",exec:"hard",progReview:"check",inspect:"search",accept:"done",complete:"file",evidence:"file",evReview:"check",evDecide:"gavel",opCheck:"users",kpi:"study",kpiOk:"gavel",opReport:"file",opReview:"check",opFix:"file",opEsc:"gavel",opRev:"check",opRecv:"done",triage:"users",answer:"study",cRev:"check",cRecv:"done",rLink:"users",rStudy:"study",rRev:"check",rDec:"gavel",rFollow:"search",bSearch:"search",bParties:"users",bStudy:"study",bRev1:"check",bPermit:"gavel",bNego:"coin",bRev2:"check",bBuy:"gavel",bSV:"check",bSign:"sign",gCmp:"study",gRev:"check",gApp:"gavel",gIssue:"done",eData:"file",eOpts:"study",eRev:"check",eDec:"gavel",eMeas:"search",hEvid:"file",hStudy:"study",hRev:"check",hDec:"done"};

/* المسار السريع: طلب خفيف، ثم عرض أتعاب، ثم العمل */
var FAST={consult:1,hbu:1};
["land","oper","buy","review","gov","eff","grant","hbu"].forEach(function(k){FLOW[k].quote=["nazara","sign","حدّد الأتعاب والمدة",0];FLOW[k].offer=["owner","coord","وافق على عرض الأتعاب",0];FLOW[k].papers=["owner","coord","أكمل الوثائق",0]});
var QOUT={land:"دراسة خيارات الأرض والتوصية، ومتابعة الطرح والتنفيذ حتى التسليم",buy:"دراسة العقار والتوصية، والتفاوض في حدود الإذن",gov:"سياسة الأصل ومصفوفة الصلاحيات",oper:"مؤشرات الإشراف وتقرير دوري",consult:"رأي مكتوب",review:"تقرير مراجعة وتوصية",eff:"تقرير كفاءة التشغيل",hbu:"دراسة أعلى وأفضل استخدام",grant:"دراسة المنحة والتوصية، ومتابعة شروطها حتى الإقفال"};
var QPAY=["قبل البدء","نصفها قبل البدء ونصفها عند التسليم","عند التسليم"],QVAT=["غير شاملة الضريبة","شاملة الضريبة","بلا ضريبة"];
var users={},cases={},ME=null,view={k:"home"},store=null,assets=null,isOwner=false,ready={u:false,c:false},reader=null;
var NCNP="https://es.ncnp.gov.sa/v5/nonprofits";
function me(){var u=ME&&users[ME];return u&&u.status==="active"?u:null}
function has(u,f){return !!u&&(u.funcs||[]).indexOf(f)>=0}
function partyOf(c){return SVC[c.svc].party}
function isOrgUser(u,c){return !!u&&u.kind===partyOf(c)&&norm(u.org)===norm(c.org)&&(!u.solo||c.createdBy===u.id)} /* solo: سجّل باسم جهة قائمة ولم يُعتمد انضمامه */
function isAuth(u,c){return isOrgUser(u,c)&&!!c.auth.uid&&c.auth.uid===u.id}
function orgUsers(c){return allUsers().filter(function(u){return u.kind===partyOf(c)&&norm(u.org)===norm(c.org)&&u.status==="active"})}
function isActiveAuthOfOrg(u){return Object.keys(cases).some(function(k){var c=cases[k];return !c.fast&&isOrgUser(u,c)&&isAuth(u,c)&&authActive(c)})}
function authActive(c){return c.auth&&c.auth.status==="active"}
function stage(c){return FLOW[c.svc][c.stage]}
function allUsers(){return Object.keys(users).map(function(k){return users[k]})}
function canDo(u,c){
 if(!u||c.status!=="open")return false;var s=stage(c);if(!s)return false;var w=s[0],f=s[1];
 if(w==="nazara"){if(u.kind!=="nazara"||!has(u,f)||!c.asg||(c.asg[f]!==u.id&&!canClaim(u,c,f)))return false;
  if(c.stage==="activate"&&c.auth.verifiedBy===u.id)return false;
  if(c.stage==="review1"&&c.study&&c.study.by===u.id)return false;
  if(c.stage==="review2"&&c.cmp&&c.cmp.by===u.id)return false;
  if(c.stage==="cRev"&&c.ans&&c.ans.by===u.id)return false;
  if(c.stage==="rRev"&&c.rv&&c.rv.by===u.id)return false;
  if(c.stage==="bRev1"&&c.bst&&c.bst.by===u.id)return false;
  if(c.stage==="bRev2"&&c.nego&&c.nego.by===u.id)return false;
  if(c.stage==="gRev"&&c.gv&&c.gv.by===u.id)return false;
  if(c.stage==="eRev"&&c.eo&&c.eo.by===u.id)return false;
  if(c.stage==="hRev"&&c.hs&&c.hs.by===u.id)return false;
  return true}
 if(w==="owner"){if(f==="auth")return isAuth(u,c)&&authActive(c)&&!c.authPend;return isOrgUser(u,c)&&has(u,"coord")}
 if(w==="signer")return!!c.signer&&!c.authPend&&!!c.signer.uid&&c.signer.uid===u.id&&u.kind===partyOf(c);
 if(w==="vendor")return u.kind==="contractor"&&c.award&&c.award.uid===u.id;
 if(w==="tech")return u.kind==="inspector"&&c.asg&&(c.asg.tech===u.id||canClaim(u,c,"tech"));
 if(w==="benef")return u.kind==="entity"&&!u.solo&&norm(u.org)===norm(c.benef)&&has(u,"coord")||u.kind==="nazara"&&!!c.asg&&c.asg.team===u.id&&!benefIn(c); /* إن لم يسجّل المستفيد رفعته نظارة عنه */
 if(w==="operator")return u.kind==="operator"&&c.op&&c.op.uid===u.id||u.kind==="nazara"&&!!c.asg&&c.asg.team===u.id;
 return false;
}
function conflictsIn(u,c,f){for(var k in (c.asg||{})){if(k!==f&&c.asg[k]===u.id&&CONFLICT.some(function(p){return(p[0]===k&&p[1]===f)||(p[1]===k&&p[0]===f)}))return true}return false}
function canClaim(u,c,f){if(!u||c.status!=="open"||!c.asg||c.asg[f])return false;var s=stage(c);if(!s||s[1]!==f)return false;if(f==="tech"?u.kind!=="inspector":u.kind!=="nazara")return false;return u.status==="active"&&has(u,f)&&!conflictsIn(u,c,f)}
function holders(c,f){return allUsers().filter(function(u){return(f==="tech"?u.kind==="inspector":u.kind==="nazara")&&u.status==="active"&&has(u,f)&&!conflictsIn(u,c,f)})}
function assigned(u,c){if(!c.asg)return false;for(var k in c.asg)if(c.asg[k]===u.id)return true;return false}
function visible(u,c){ /* full file view */
 if(!u)return false;
 if(u.kind==="nazara"){var s=stage(c);return!!c.asg&&(c.asg.fo===u.id||c.asg.sign===u.id||!!s&&c.asg[s[1]]===u.id&&s[0]==="nazara")||isLate(u,c)||tasks(u).some(function(t){return t.c.id===c.id})}
 if(isOrgUser(u,c))return true;
 if(u.kind==="contractor")return (c.invited||[]).indexOf(u.id)>=0;
 if(u.kind==="inspector")return !!(c.asg&&(c.asg.tech===u.id||canClaim(u,c,"tech")));
 if(u.kind==="operator")return !!(c.op&&c.op.uid===u.id);
 return false; /* المستفيد في المنحة يرى مهمته فقط */
}
function load(f,uid){var n=0;Object.keys(cases).forEach(function(k){var c=cases[k];if(c.status!=="closed"&&c.asg&&c.asg[f]===uid)n++});return n}
/* الإسناد آلي: الأقل حملًا ممن يحمل الدور ولا يتعارض مع الملف، ثم الأقدم */
function didWork(c,id){return["hs","study","cmp","ans","rv","bst","nego","gv","eo"].some(function(k){return c[k]&&c[k].by===id})}
function pick(c,f){return holders(c,f).filter(function(u){return!(f==="rev"&&didWork(c,u.id))&&!(f==="sign"&&c.auth&&c.auth.verifiedBy===u.id)}).sort(function(a,b){return load(f,a.id)-load(f,b.id)||(a.created<b.created?-1:1)})[0]}
function keeps(c,f){var u=c.asg&&c.asg[f]&&users[c.asg[f]];return!!u&&u.status==="active"&&has(u,f)}
function assign(c,f){if(!c.asg)c.asg={};if(keeps(c,f))return c.asg[f];var u=pick(c,f);c.asg[f]=u?u.id:null;if(u)sys(c,"أُسند «"+FUNC[f]+"» آليًا إلى "+(f==="tech"?u.org:u.name));return c.asg[f]}
/* يُسند ما بقي بلا موظف عند اعتماد حساب أو إيقافه فقط؛ لا يعمل عند فتح الصفحة لأن أول قراءة قد تكون من نسخة قديمة محفوظة */
function sweep(){if(!store||!ready.u||!ready.c)return;Object.keys(cases).forEach(function(id){var c0=cases[id];if(!needsHand(c0))return;
 (store.live?store.live(id):Promise.resolve(clone(c0))).then(function(g){if(!g||!needsHand(g))return;assign(g,stage(g)[1]);cases[id]=g;return putC(g)}).then(function(){render()},function(){})})}
function needsHand(c){var s=stage(c);return c.status==="open"&&!!s&&(s[0]==="nazara"||s[0]==="tech")&&!keeps(c,s[1])&&!!(pick(c,s[1])||c.asg&&c.asg[s[1]])}
function assignAll(c){if(!c.asg)c.asg={};["fo","team","rev","sign","exp"].forEach(function(f){if(!(f in c.asg))c.asg[f]=null})}
function whoWaits(c){
 if(c.status==="closed")return"مقفل";if(c.status==="susp")return"معلّق بقرار التأجيل";
 var s=stage(c),w=s[0],f=s[1];
 if(c.stage==="activate"&&!orgUsers(c).some(function(x){return nm(x.name)===nm(c.auth.name)}))return"بانتظار تسجيل "+c.auth.name+" حسابه هنا";
 if(c.authPend)return"تغيير المخوّل قيد التحقق";
 if(/^(signVerify|bSV)$/.test(c.stage)&&c.signer&&!orgUsers(c).some(function(x){return nm(x.name)===nm(c.signer.name)}))return"بانتظار تسجيل "+c.signer.name+" حسابه هنا";
 if(w==="nazara"){var a=c.asg&&c.asg[f]&&users[c.asg[f]];return s[2]+" · "+(a?a.name:"بانتظار موظف «"+FUNC[f]+"»")}
 if(w==="owner"&&f==="auth"){return s[2]+" · "+c.auth.name}
 if(w==="signer")return s[2]+" · "+c.signer.name;
 if(w==="vendor")return s[2]+" · "+(c.award?c.award.to:"");
 if(w==="operator")return s[2]+" · "+(c.op?c.op.name:"");
 if(w==="tech"){var t=c.asg&&c.asg.tech&&users[c.asg.tech];return s[2]+" · "+(t?t.org:"بانتظار مكتب «"+FUNC.tech+"»")}
 if(c.stage==="tender")return"الطرح مفتوح · "+(c.bids||[]).length+" من "+(c.invited||[]).length;
 return s[2]+" · "+({owner:c.org,benef:c.benef}[w]||"");
}
function ilog(c,text){var u=me();c.log.push({at:now(),who:u?u.name:"",org:u?(u.kind==="nazara"?"نظارة":u.org):"",text:text})}
/* سطر داخلي يراه موظفو نظارة وحدهم */
function inlog(c,text){ilog(c,text);var x=c.log[c.log.length-1];x.pv=1;if(!(me()&&me().kind==="nazara")){x.sys=1;x.who="";x.org=""}}
function logOf(c,u){return u&&u.kind==="nazara"?c.log:c.log.filter(function(x){return!x.pv&&!/^(يُراجع رقم الصك قبل المتابعة|راجع تكرار الصك|رفع الدراسة، التوصية|أعاد الدراسة|أعد الدراسة|أعد الرأي|أعاد الرأي|أعد المراجعة|أعاد التوصية|وثّق نتيجة التفاوض|أعاد نتيجة التفاوض|أعد مسودة المصفوفة|أعاد المسودة|أعد الخبير|أعاد التقرير|رفع مقارنة العروض|أعاد المقارنة|أصدر التقرير الدوري|فتح العروض)/.test(x.text)})}
function sys(c,text){c.log.push({at:now(),sys:1,text:text})}
function go(c,next){c.stage=next;var s=stage(c);if(!s)return;
 if(/^(evidence|opReport|opFix)$/.test(next))assign(c,"team");
 if(s[0]==="nazara"||s[0]==="tech"){if(!assign(c,s[1]))sys(c,"بانتظار موظف «"+FUNC[s[1]]+"»")}
 var to={nazara:"نظارة: "+FUNC[s[1]],owner:s[1]==="auth"?"المخوّل: "+c.auth.name:c.org,signer:"موقّع العقد: "+(c.signer?c.signer.name:""),vendor:"المقاول",tech:"مكتب الفحص",benef:c.benef||"",operator:"المشغّل: "+(c.op?c.op.name:"")}[s[0]];
 sys(c,"انتقل الملف إلى "+to+" · "+s[2])}
function newNo(c,p){c.seq=(c.seq||0)+1;return c.id+"/"+p+"-"+c.seq}
function newCaseId(){var y=new Date().getFullYear()%100,n;do{n="NZ-"+y+"-"+String(Math.floor(1000+Math.random()*9000))}while(cases[n]);return n}
function post(c,n){var cd=$("pcond")?$("pcond").value.trim():"";if(!n){toast("اكتب سبب التأجيل");return}if(!cd){toast("اكتب شرط الاستئناف");return}var g=cur(c);g.hold={no:g.decReq,note:n,cond:cd,at:now(),stage:g.stage,by:g.auth.name};ilog(g,"علّق القرار ("+g.decReq+"): "+n+" · يُستأنف عند: "+cd);saveCase(g,"تم التعليق")}
function onHold(c){return !!(c&&c.hold&&c.hold.stage===c.stage&&c.status==="open")}
function holdView(c){var h=c.hold;return'<table><tr><th>الحالة</th><td><b>معلّق</b></td></tr><tr><th>الطلب</th><td>'+esc(h.no||"")+'</td></tr><tr><th>السبب</th><td>'+esc(h.note)+'</td></tr><tr><th>شرط الاستئناف</th><td>'+esc(h.cond)+'</td></tr><tr><th>منذ</th><td>'+fmt(h.at)+'</td></tr></table><div class="grid"><label>ما تحقق من الشرط<input id="rsm"></label></div><div class="row"><button id="rsb">استئناف</button></div>'}
function pnote(c){var l=(c.holdHist||[]).slice(-1)[0];return l&&l.stage===c.stage?'<div class="note">استُؤنف: '+esc(l.done)+'</div>':""}
document.addEventListener("change",function(e){var t=e.target;if(t&&t.tagName==="SELECT"&&t.closest&&t.closest("#app")){var L=$("pcondL");if(L&&t.querySelector('option[value="later"]'))L.style.display=t.value==="later"?"":"none"}});
function needWhy(id){var b=$(id),w=$("why");if(w&&w.value.trim())return w.value.trim();if(!w&&b){var row=b.closest(".row")||b,L=document.createElement("label");L.style.cssText="display:block;margin-top:12px";L.innerHTML=(/^ملاحظات/.test(b.textContent.trim())?esc(b.textContent.trim()):"سبب «"+esc(b.textContent.trim())+"»")+"<input id=\"why\">";row.parentNode.insertBefore(L,row);$("why").focus()}toast("اكتب السبب");return null}
function close(g,reason){g.status="closed";g.closeReason=reason;g.closedAt=now();sys(g,"أُقفل الملف: "+reason)}

/* ================= crypto ================= */
function hex(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")}
function pbk(pw,salt){var enc=new TextEncoder();return crypto.subtle.importKey("raw",enc.encode(pw),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:enc.encode(salt),iterations:150000},k,256)}).then(hex)}

/* ================= storage ================= */
function init(){
 var c=window.claude;
 if(!c||typeof c.use!=="function"){location.protocol==="https:"?visitor():useLocal();return}
 function off(){toast("تعذّر الاتصال، أعد فتح الصفحة")}
 c.use("db").then(function(db){if(!db){visitor();return}
  store={put:function(col,doc){return db.doc(col+"/"+doc.id).set(doc)},live:function(id){return db.doc("nzcases/"+id).get().then(function(d){return d.exists&&!(d.metadata&&d.metadata.fromCache)?clone(d.data()):null})}};
  db.collection("nzaccess").onSnapshot(function(s){var m={};s.docs.forEach(function(d){var x=d.data();if(x&&x.id)m[x.id]=x});acc=m},function(){});
  db.collection("nzusers").onSnapshot(function(s){var m={};s.docs.forEach(function(d){var x=d.data();if(x&&x.id)m[x.id]=clone(x)});users=m;ready.u=true;render()},off);
  db.collection("nzcases").onSnapshot(function(s){var m={};s.docs.forEach(function(d){var x=d.data();if(x&&x.id)m[x.id]=clone(x)});cases=m;ready.c=true;render()},off);
 },visitor);
 c.use("assets").then(function(a){if(a)assets={upload:function(f){return a.upload(f).then(function(r){return{id:r.id,url:r.url||("/_blob/"+r.id),name:f.name,size:f.size,type:f.type,at:now()}})}}},function(){});
 c.use("sample").then(function(sp){if(!sp)return;(sp.limits?sp.limits():Promise.resolve({images:true})).then(function(l){if(l&&l.images)reader=sp;render()},function(){})},function(){});
 c.use("downloads").then(function(d){dl=d||null},function(){});
 c.use("user").then(function(u){if(u&&u.isOwner)return u.isOwner().then(function(v){isOwner=!!v;render()})},function(){});
}
function useLocal(){
 if(window.__NZ_IDB&&window.indexedDB){var K={nzusers:"nzs_users",nzaccess:"nzs_acc",nzcases:"nzs_cases"},bc=window.BroadcastChannel?new BroadcastChannel("nzs"):null,dbp=new Promise(function(res,rej){var q=indexedDB.open("nazara-test",1);q.onupgradeneeded=function(){q.result.createObjectStore("kv")};q.onsuccess=function(){res(q.result)};q.onerror=rej});
  function get(k){return dbp.then(function(d){return new Promise(function(res){var t=d.transaction("kv").objectStore("kv").get(k);t.onsuccess=function(){res(t.result||{})};t.onerror=function(){res({})}})})}
  function loadI(){return Promise.all([get("nzs_users"),get("nzs_cases"),get("nzs_acc")]).then(function(r){users=r[0];cases=r[1];acc=r[2]})}
  store={put:function(col,doc){var m=col==="nzusers"?users:col==="nzaccess"?acc:cases;m[doc.id]=clone(doc);return dbp.then(function(d){return new Promise(function(res,rej){var t=d.transaction("kv","readwrite");t.objectStore("kv").put(m,K[col]||"nzs_cases");t.oncomplete=function(){if(bc)bc.postMessage(1);res()};t.onerror=function(){rej(t.error)}})})}};
  assets={upload:function(f){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res({id:rid("a"),url:r.result,name:f.name,size:f.size,type:f.type,at:now()})};r.onerror=rej;r.readAsDataURL(f)})}};
  isOwner=true;if(bc)bc.onmessage=function(){loadI().then(function(){render()})};
  loadI().then(function(){ready.u=ready.c=true;render()},function(){ready.u=ready.c=true;render()});return}
 function load(){try{users=JSON.parse(localStorage.getItem("nzs_users")||"{}");cases=JSON.parse(localStorage.getItem("nzs_cases")||"{}");acc=JSON.parse(localStorage.getItem("nzs_acc")||"{}")}catch(e){users={};cases={}}}
 load();ready.u=ready.c=true;isOwner=true;if(window.__nzMockReader)reader=window.__nzMockReader;
 store={put:function(col,doc){var k=col==="nzusers"?"nzs_users":col==="nzaccess"?"nzs_acc":"nzs_cases",m=col==="nzusers"?users:col==="nzaccess"?acc:cases;m[doc.id]=clone(doc);localStorage.setItem(k,JSON.stringify(m));return Promise.resolve()}};
 assets={upload:function(f){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res({id:rid("a"),url:r.result,name:f.name,size:f.size,type:f.type,at:now()})};r.onerror=rej;r.readAsDataURL(f)})}};
 window.addEventListener("storage",function(){load();render()});
 render();
}
function upload(id){var el=$(id);if(!el||!el.files||!el.files[0])return Promise.resolve(null);if(!assets)return Promise.reject(new Error("noassets"));return assets.upload(el.files[0])}
function uploads(ids){return Promise.all(ids.map(upload))}
var busy=false;
var pendConf=null;
function saveCase(c,msg,stay){if(pendConf){pendConf.forEach(function(y){ilog(c,"تبرير مقدم الطلب: "+y.k+" "+y.want+(y.got?" والمرفق "+y.got:" ولم يُقرأ من المرفق")+" · "+y.why)});pendConf=null}var base=c.rev||0,mine=me();
 function put(g){var o=cases[g.id];g.rev=(g.rev||0)+1;cases[g.id]=clone(g);return store.put("nzcases",g).catch(function(e){cases[g.id]=o;throw e})}
 function done(){busy=false;toast(msg||"تم");view=stay||{k:"home"};mark(view,true);render(true)}
 busy=true;[].forEach.call(document.querySelectorAll("#app button"),function(x){x.disabled=true});
 (store.live?store.live(c.id):Promise.resolve(null)).then(function(g){
  if(!g||(g.rev||0)===base)return put(c).then(done);
  var b=mine&&(c.bids||[]).filter(function(x){return x.uid===mine.id})[0]; /* عرضان في وقت واحد: يُضم الثاني ولا يمحو الأول */
  if(g.stage==="tender"&&!g.opened&&mine&&mine.kind==="contractor"&&b){g.bids=(g.bids||[]).filter(function(x){return x.uid!==mine.id}).concat([b]);if(b.linked)g.exc=(g.exc||[]).filter(function(y){return y!==mine.id}).concat([mine.id]);var l=c.log[c.log.length-1];if(l)g.log.push(l);return put(g).then(done)}
  busy=false;cases[g.id]=clone(g);render(true);toast("سبقك تعديل على الملف، راجعه ثم أعد")}).catch(function(){busy=false;[].forEach.call(document.querySelectorAll("#app button"),function(x){x.disabled=false});toast("لم يُحفظ، أعد المحاولة")})}
/* كل حفظ يرفع رقم النسخة، حتى يُعرف أن الملف تغيّر */
function putC(g){g.rev=(g.rev||0)+1;return store.put("nzcases",g)}
function saveUser(u){users[u.id]=clone(u);return store.put("nzusers",u)}
/* run an action that uploads files first */
function act(btn,ids,fn){if(busy)return;busy=true;var b=$(btn);if(b)b.disabled=true;toast("يُحفظ…");
 var waitAi=Promise.race([Promise.all(ids.map(function(i){return aiProm[i]||null})),new Promise(function(r){setTimeout(r,60000)})]);
 var exp={},conf=[];ids.forEach(function(i){exp[i]=expected(i)});
 waitAi.then(function(){return autoFocus(ids)}).then(function(){var L=mismatches(ids),sig=JSON.stringify(L.map(function(y){return[y.id,y.k,y.want,y.got]}));
  var inc=ids.filter(function(i){return aiRes[i]&&aiRes[i].missing&&aiRes[i].missing.length&&!aiRes[i].sent});
  if(inc.length){busy=false;if(b)b.disabled=false;incBox(btn,inc,function(){act(btn,ids,fn)});throw{mm:1}}
  if(L.length&&mmOk[btn]!==sig){busy=false;if(b)b.disabled=false;toast("راجع الاختلاف");mmBox(btn,L,function(){act(btn,ids,fn)});throw{mm:1}}
  conf=L.map(function(y){y.why=mmWhy[btn]||"";return y});pendConf=conf.length?conf:null;delete mmOk[btn];delete mmWhy[btn];return uploads(ids)}).then(function(docs){busy=false;if(b)b.disabled=false;docs.forEach(function(d,k){var q=qrRes[ids[k]];if(d&&q){d.qr=q;var r0=aiRes[ids[k]];if(r0){var nums=Object.keys(r0.fields).map(function(x){return digits(r0.fields[x])}).filter(function(x){return x.length>=6});q.hasNo=nums.some(function(n){return digits(q.text).indexOf(n)>=0})}}var r=aiRes[ids[k]];if(d&&r){var e=exp[ids[k]],ch=[];Object.keys(e).forEach(function(key){if(!e[key])return;var f=r.fields&&r.fields[key];ch.push({k:key,want:e[key],got:f||"",ok:!!f&&same(f,e[key])})});d.ai={type:r.type,summary:r.summary,fields:r.fields,pages:r.pages,unclear:r.unclear,exp:r.exp,checks:ch,at:r.at,pagesRead:r.pagesRead,pagesTotal:r.pagesTotal,missing:r.missing||[],confirmed:conf.filter(function(y){return y.id===ids[k]}).map(function(y){return{k:y.k,want:y.want,got:y.got,why:y.why}}),by:(me()||{}).name||""}}});ids.forEach(function(i){delete aiRes[i];delete aiProm[i];delete qrRes[i]});fn.apply(null,docs)},function(e){if(e&&e.mm)return;busy=false;if(b)b.disabled=false;toast("تعذّر رفع المرفق، أعد المحاولة")})}
function login(id){ME=id;try{sessionStorage.setItem("nzs_me",id)}catch(e){}view={k:"home"};mark(view,true);render(true)}
function logout(){ME=null;try{sessionStorage.removeItem("nzs_me")}catch(e){}view={k:"home"};mark(view,true);render(true)}
try{ME=sessionStorage.getItem("nzs_me")}catch(e){}


/* ================= AI reading of attachments ================= */
var AUK=["اسم المخوّل","هوية المخوّل","رقم القرار","تاريخ القرار","الجهة","حدود التفويض","مدة التفويض","تاريخ الانتهاء"];
var AIK={adf:AUK,af:AUK,nf:AUK,
 dfile:["المالك","رقم الصك","تاريخ الصك","المساحة","الحدود","الموقع","نوع الصك"],
 lf:["الاسم الرسمي","رقم الترخيص","تاريخ الإصدار","تاريخ الانتهاء","النشاط","النطاق الجغرافي"],
 wf:["الناظر","الواقف","شروط الواقف","استخدامات يمنعها الواقف","رقم الصك"],
 pf:["رقم الرخصة","تاريخ الرخصة","تاريخ الانتهاء","المالك","رقم الصك","رقم القطعة","رقم المخطط","الاستخدام المسموح","عدد الأدوار","مساحات البناء","الارتدادات","المكتب الهندسي"],
 kf:["رقم القطعة","رقم المخطط","المساحة","الأطوال","الجهة المعتمِدة"],
 sf:["الجهة المعدّة","التاريخ","نوع التربة","التوصيات"],
 ph:["ما تُظهره الصور","تاريخ التصوير"],
 hf:["نوع المستند","رقمه","المحكمة","التاريخ","الخلاصة"],
 vf:["القيمة","تاريخ التقييم","المقيّم","رقم ترخيص المقيّم","أساس القيمة"],
 cc:["رقم الشهادة","التاريخ","المالك","رقم الرخصة"],
 oc:["اسم المشغّل","المالك","رقم العقد","تاريخ البداية","تاريخ الانتهاء","المقابل","مؤشرات الأداء المتفق عليها","التزامات الصيانة","شروط الإنهاء"],
 lc:["عدد العقود","المستأجرون","إجمالي الإيجار السنوي المتفق عليه","مدد العقود","أقرب انتهاء"],
 cs:["الفترة","إجمالي المحصّل","المتأخرات"],qf:["الموضوع","المطلوب","الأطراف","الأصل المرتبط"],rc:["أطراف العقد","المقاول","قيمة العقد","مدة التنفيذ","تاريخ العقد","الضمانات","الغرامات","شروط الدفع"],rd:["اسم المشروع","المكتب الهندسي","عدد اللوحات","التخصصات","تاريخ الاعتماد"],rb:["المتقدمون","الأسعار","المدد"],qx:["نوع المستند","خلاصته","الأطراف","التاريخ"],pcs:["الفترة","إجمالي المحصّل","المتأخرات"],df:["رقم الطلب","القرار","اسم الموقّع"],sd:["اسم المفوّض بالتوقيع","الجهة","تاريخ التفويض"],
 cf:["اسم المقاول","قيمة العقد","رقم العقد","الموقّعون"],bfile:["اسم المنشأة","السعر","المدة بالأشهر"],gc:["نوع المستند","تاريخ الإصدار","الأدوار والصلاحيات","السقوف"],ex:["الفترة","إجمالي المصروف","بنود المصروف"],zf:["الاستخدام المسموح","عدد الأدوار","نسبة البناء","الارتدادات"]};
var EXPN={oc:"عقد التشغيل",adf:"التفويض",af:"التفويض",nf:"التفويض",lf:"ترخيص الجهة",pf:"رخصة البناء"};
/* مستندات كل خدمة؛ ما لا يُطلب في الخدمة لا يظهر فيها */
var DOCS={land:[{id:"lf",n:"ترخيص الجهة"},{id:"wf",n:"صك النظارة أو الوقفية",w:"إذا كانت الأرض وقفًا"},{id:"pf",n:"رخصة البناء",w:"إن وُجدت"},{id:"kf",n:"الكروكي أو المخطط المعتمد"},{id:"ph",n:"صور حديثة للموقع"},{id:"sf",n:"تقرير فحص التربة",w:"إن وُجد"},{id:"vf",n:"تقرير التقييم",w:"إن وُجد"},{id:"hf",n:"حكم أو صك حصر ورثة",w:"عند النزاع"}],
 oper:[{id:"oc",n:"عقد التشغيل",r:1},{id:"lc",n:"عقود الإيجار",r:1},{id:"cs",n:"كشف التحصيل",r:1},{id:"lf",n:"ترخيص الجهة"},{id:"wf",n:"صك النظارة أو الوقفية",w:"إذا كان الأصل وقفًا"},{id:"ph",n:"صور حديثة للأصل"},{id:"vf",n:"تقرير التقييم",w:"إن وُجد"}],
 buy:[{id:"bag",n:"وكالة البائع",w:"إن لم يكن مالك الصك"},{id:"lc",n:"عقود الإيجار",w:"للأصل المدرّ"},{id:"cs",n:"كشف التحصيل",w:"للأصل المدرّ"},{id:"vf",n:"تقرير التقييم",w:"إن وُجد"},{id:"ph",n:"صور حديثة للأصل"}],
 review:[{id:"rc",n:"العقد"},{id:"rd",n:"المخططات",r:1},{id:"rb",n:"العروض",w:"للمقارنة"}],
 consult:[{id:"qf",n:"وصف الموضوع"},{id:"qx",n:"مستندات مرتبطة"}],
 gov:[{id:"gc",n:"السياسة أو المصفوفة القائمة",w:"إن وُجدت"},{id:"lf",n:"ترخيص الجهة"},{id:"wf",n:"صك النظارة أو الوقفية",w:"إذا كان الأصل وقفًا"},{id:"lc",n:"عقود الإيجار",w:"للأصل المدرّ"},{id:"cs",n:"كشف التحصيل",w:"للأصل المدرّ"}],
 eff:[{id:"ex",n:"بيانات المصروف الإجمالية",r:1},{id:"oc",n:"عقد التشغيل",w:"إن وُجد"},{id:"lc",n:"عقود الإيجار",w:"للأصل المدرّ"},{id:"cs",n:"كشف التحصيل",w:"للأصل المدرّ"}],
 hbu:[{id:"kf",n:"الكروكي أو المخطط المعتمد"},{id:"zf",n:"اشتراطات البناء",w:"إن وُجدت"},{id:"wf",n:"صك النظارة أو الوقفية",w:"إذا كان الأصل وقفًا"},{id:"ph",n:"صور حديثة للموقع"},{id:"vf",n:"تقرير التقييم",w:"إن وُجد"}],
 grant:[{id:"vf",n:"تقرير التقييم"},{id:"ph",n:"صور حديثة للأصل"},{id:"wf",n:"صك النظارة أو الوقفية",w:"إذا كان الأصل وقفًا"},{id:"pf",n:"رخصة البناء",w:"للمبنى"},{id:"cc",n:"شهادة إتمام البناء",w:"للمبنى"},{id:"hf",n:"حكم أو صك حصر ورثة",w:"عند النزاع"}]};
/* خريطة الخدمات التسع (المساران المبنيان: تطوير أرض ومنحة أصل) */
var SVC_DOCS={land:"الصك وترخيص الجهة وقرار المجلس",buy:"الصك بعد تحديد العقار وقبل توصية الشراء، وعقود الإيجار وكشف التحصيل للأصل المدرّ",gov:"وثائق الأصل والصك وعقود الإيجار وكشف التحصيل",oper:"عقد التشغيل وعقود الإيجار وكشف التحصيل",consult:"وصف الموضوع",review:"العقد والمخططات",grant:"وثائق الأصل الممنوح",eff:"بيانات التشغيل وعقود الإيجار وكشف التحصيل",hbu:"الصك"};
var LEASE_SVC=["buy","gov","oper","eff"];
var RETAIN_Y=5,acc={};
var aiRes={},aiProm={},qrRes={},mmOk={},mmWhy={},aiImgs={},aiPr={};
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
/* قراءة الصفحات المطلوبة (كلها إن لم تُحدَّد) على دفعات صغيرة مع إعادة المحاولة، ثم صفحة صفحة لما تعذّر */
function readPages(imgs,idxs,keys,prompt,onp){var N=imgs.length;idxs=idxs||imgs.map(function(x,i){return i});var got=[],okSet={};
 function one(ch,tries){var pr=prompt+(N>1?" هذه الصور هي الصفحات "+ch.map(function(i){return i+1}).join("، ")+" من "+N+" بالترتيب؛ اجعل p رقم الصفحة في المستند كاملًا.":"");
  return reader.json(pr,{images:ch.map(function(i){return imgs[i]}),modelTier:"default"}).then(function(r){var a=aiNorm(r);Object.keys(a.pages).forEach(function(k){var p=a.pages[k];if(p&&ch.indexOf(p-1)<0&&p<=ch.length)a.pages[k]=ch[p-1]+1});got.push(a);ch.forEach(function(i){okSet[i]=1});return true},
   function(){if(tries>1)return wait(tries===3?1200:3000).then(function(){return one(ch,tries-1)});return false})}
 var chunks=[];for(var b=0;b<idxs.length;b+=3)chunks.push(idxs.slice(b,b+3));
 return chunks.reduce(function(p,ch){return p.then(function(){if(onp&&N>1)onp("يقرأ الصفحات "+ch.map(function(i){return i+1}).join("، ")+" من "+N+"…");return one(ch,3).then(function(ok){if(ok||ch.length===1)return;return ch.reduce(function(q,i){return q.then(function(){return one([i],2)})},Promise.resolve())})})},Promise.resolve())
  .then(function(){var r=got.length?mergeAI(got):{type:"",summary:"",fields:{},pages:{},unclear:[],exp:"",at:now()};r.pagesTotal=N;r.missing=[];for(var i=0;i<N;i++)if(!okSet[i]&&idxs.indexOf(i)>=0)r.missing.push(i+1);r.pagesRead=N-r.missing.length;if(!got.length&&!r.missing.length)r.missing=idxs.map(function(i){return i+1});return r})}
function mergeAI(L,base){var r=base||L[0];L.forEach(function(x,n){if(!base&&n===0)return;Object.keys(x.fields).forEach(function(k){if(x.fields[k]&&!r.fields[k]){r.fields[k]=x.fields[k];if(x.pages[k])r.pages[k]=x.pages[k]}});r.unclear=(r.unclear||[]).concat(x.unclear);if(!r.exp&&x.exp)r.exp=x.exp;if(!r.summary)r.summary=x.summary;if(!r.type)r.type=x.type});
 r.unclear=(r.unclear||[]).filter(function(k,ix,arr){return!r.fields[k]&&arr.indexOf(k)===ix});return r}
function unresolvedDocs(c){var out=[];(function walk(o,d){if(!o||typeof o!=="object"||d>6)return;if(o.ai&&o.url&&(o.ai.checks||[]).some(function(x){return!x.ok})&&!o.ai.staffOk)out.push(o);Object.keys(o).forEach(function(k){if(k!=="ai"&&k!=="qr")walk(o[k],d+1)})})(c,0);return out}
function incompleteDocs(c){var out=[];(function walk(o,d){if(!o||typeof o!=="object"||d>6)return;if(o.ai&&o.ai.missing&&o.ai.missing.length&&!o.ai.seen&&o.url)out.push(o);Object.keys(o).forEach(function(k){if(k!=="ai"&&k!=="qr")walk(o[k],d+1)})})(c,0);return out}
function rereadDoc(d){var t=d.type||"";return fetch(d.url).then(function(r){return r.blob()}).then(function(bl){var f=new Blob([bl],{type:t||bl.type});return toImages(f)}).then(function(imgs){var keys=Object.keys(d.ai.fields||{});if(!keys.length)keys=["نوع المستند","خلاصته"];
 var pr="اقرأ المستند المرفق قراءة كاملة. أعد JSON فقط بهذا الشكل: {\"type\":\"\",\"summary\":\"\",\"fields\":{"+keys.map(function(k){return'"'+k+'":{"v":"","p":0}'}).join(",")+"},\"unclear\":[],\"exp\":\"\"}. v كما ورد نصًا، وp رقم الصفحة. ما لم يتضح ضعه في unclear ولا تخمّن.";
 return readPages(imgs,d.ai.missing.map(function(p){return p-1}),keys,pr,null).then(function(r){var a=d.ai;var add=r.missing.slice();var got=[r];mergeAI(got,a);a.missing=add;a.pagesRead=a.pagesTotal-add.length;
  (a.checks||[]).forEach(function(ch){if(!ch.got&&a.fields[ch.k]){ch.got=a.fields[ch.k];ch.ok=same(ch.got,ch.want)}});return a})})}
var EXPF={dfile:{"رقم الصك":"ad","المساحة":"aa","المالك":"dow"},adf:{"اسم المخوّل":"aun","رقم القرار":"adn","الجهة":"og"},af:{"اسم المخوّل":"an","رقم القرار":"ad"},nf:{"اسم المخوّل":"nn","رقم القرار":"nd"},lf:{"الاسم الرسمي":"og","رقم الترخيص":"lic"},pf:{"رقم الصك":"ad","المالك":"dow"},kf:{"المساحة":"aa"},oc:{"اسم المشغّل":"opn"},pcs:{"إجمالي المحصّل":"cl"},rc:{"المقاول":"ctn","قيمة العقد":"cv"},sd:{"اسم المفوّض بالتوقيع":"sn"},cf:{"رقم العقد":"cn"},bfile:{"السعر":"bp","المدة بالأشهر":"bm"},ex:{"إجمالي المصروف":"eT"}};
function mismatches(ids){var out=[];ids.forEach(function(i){var r=aiRes[i];if(!r)return;var e=expected(i);Object.keys(e).forEach(function(k){var w=e[k],g=r.fields&&r.fields[k];if(w&&g&&!same(g,w))out.push({id:i,k:k,want:w,got:g,inp:EXPF[i]&&EXPF[i][k],page:r.pages&&r.pages[k]});else if(w&&!g)out.push({id:i,k:k,want:w,got:"",unread:true})})});return out}
/* بحث مركّز في كل الصفحات عن حقول لها قيمة مدخلة ولم تُستخرج */
function focusPass(i,keys){var r=aiRes[i];if(!r||!aiImgs[i]||!reader||!keys.length)return Promise.resolve();r.focusTried=r.focusTried||{};keys.forEach(function(k){r.focusTried[k]=1});
 var pr="ابحث في كل صفحة من صفحات المستند عن هذه المعلومات فقط: "+keys.join("، ")+". أعد JSON فقط بهذا الشكل: {\"fields\":{"+keys.map(function(k){return'"'+k+'":{"v":"","p":0}'}).join(",")+"},\"unclear\":[]}. v القيمة كما وردت نصًا، وp رقم الصفحة. إن لم تجدها اتركها فارغة، وإن وجدتها ولم تتضح ضعها في unclear. لا تخمّن.";
 var el=$(i);if(el)aiMark(el,"يبحث عن "+keys.join("، ")+" في كل الصفحات…");
 return readPages(aiImgs[i],null,keys,pr,null).then(function(x){mergeAI([x],r);if(el){var miss=keys.filter(function(k){return!r.fields[k]});aiMark(el,miss.length?"لم يُقرأ: "+miss.join("، "):"✓ قُرئت "+r.pagesTotal+" "+(r.pagesTotal>1?"صفحات":"صفحة"),miss.length?"bad":"ok")}})}
function autoFocus(ids){return ids.reduce(function(p,i){return p.then(function(){var r=aiRes[i];if(!r)return;var e=expected(i),ks=Object.keys(e).filter(function(k){return e[k]&&!(r.fields&&r.fields[k])&&!(r.focusTried&&r.focusTried[k])});return focusPass(i,ks)})},Promise.resolve())}
function incBox(btn,inc,again){var old=$("mm");if(old)old.parentNode.removeChild(old);var b=$(btn);if(!b)return;var box=document.createElement("div");box.id="mm";box.className="ai bad";
 box.innerHTML=ic("search")+' <b>صفحات لم تتضح في المرفق</b><table>'+inc.map(function(i){var el=$(i),n=el&&el.closest("label")?el.closest("label").firstChild.textContent:i;return'<tr><th>'+esc(n)+'</th><td>الصفحات: '+esc(aiRes[i].missing.join("، "))+' من '+aiRes[i].pagesTotal+'</td></tr>'}).join("")+'</table><div class="row"><button id="mmr">أعد قراءة الناقص</button><button class="q" id="mms">أرسله كما هو</button></div>';
 var row=b.closest(".row")||b;row.parentNode.insertBefore(box,row);box.scrollIntoView({block:"center"});toast("صفحات لم تتضح");
 $("mms").onclick=function(){inc.forEach(function(i){aiRes[i].sent=1});box.parentNode.removeChild(box);again()};
 $("mmr").onclick=function(){$("mmr").disabled=true;inc.reduce(function(p,i){return p.then(function(){var r=aiRes[i],el=$(i);if(el)aiMark(el,"يعيد قراءة الصفحات "+r.missing.join("، ")+"…");
   return readPages(aiImgs[i],r.missing.map(function(p){return p-1}),AIK[i]||Object.keys(r.fields),aiPr[i],null).then(function(x){var m=x.missing.slice();mergeAI([x],r);r.missing=m;r.pagesRead=r.pagesTotal-m.length;var E=EXPF[i]||{};Object.keys(E).forEach(function(k){var inp=$(E[k]);if(inp&&!inp.value&&r.fields[k])inp.value=inp.hasAttribute("data-num")?(numAmb(r.fields[k])||isNaN(toN(r.fields[k]))?"":toN(r.fields[k])):r.fields[k]});if(el)aiMark(el,m.length?"لم تُقرأ الصفحات "+m.join("، ")+" من "+r.pagesTotal:"✓ قُرئت "+r.pagesTotal+" صفحات",m.length?"bad":"ok")})})},Promise.resolve()).then(function(){box.parentNode&&box.parentNode.removeChild(box);
   if(inc.some(function(i){return aiRes[i].missing.length}))incBox(btn,inc.filter(function(i){return aiRes[i].missing.length}),again);else again()})}}
function mmBox(btn,L,again){var old=$("mm");if(old)old.parentNode.removeChild(old);var b=$(btn);if(!b)return;var box=document.createElement("div");box.id="mm";box.className="ai bad";
 box.innerHTML=ic("search")+' <b>'+(L.every(function(x){return x.unread})?"معلومة مدخلة لم تُقرأ من المرفق":"اختلاف بين المدخل والمرفق")+'</b><table>'+L.map(function(x,n){return'<tr><th>'+esc(x.k)+'</th><td>المدخل: <b>'+esc(x.want)+'</b><br>في المرفق: <b>'+(x.unread?"لم يُقرأ":esc(x.got))+'</b>'+(x.page?' <span class="pg">ص '+x.page+'</span>':'')+(x.unread?' <button class="q" data-mmf="'+n+'">أعد البحث في المرفق</button>':(x.inp&&$(x.inp)?' <button class="q" data-mmu="'+n+'">اعتماد ما في المرفق</button>':''))+'</td></tr>'}).join("")+'</table><div class="grid"><label>سبب تأكيد ما أدخلته<input id="mmw"></label></div><div class="row"><button class="q" id="mmok">تأكيد ما أدخلته</button></div>';
 var row=b.closest(".row")||b;row.parentNode.insertBefore(box,row);box.scrollIntoView({block:"center"});
 Array.prototype.forEach.call(box.querySelectorAll("[data-mmu]"),function(u){u.onclick=function(){var x=L[+u.getAttribute("data-mmu")],el=$(x.inp);el.value=$(x.inp).hasAttribute("data-num")?toN(x.got):x.got;el.dispatchEvent(new Event("input",{bubbles:true}));var tr=u.closest("tr");tr.parentNode.removeChild(tr);if(!box.querySelector("[data-mmu]")&&!mismatches(L.map(function(y){return y.id}).filter(function(v,i,a){return a.indexOf(v)===i})).length){box.parentNode.removeChild(box);again()}}});
 Array.prototype.forEach.call(box.querySelectorAll("[data-mmf]"),function(u){u.onclick=function(){u.disabled=true;var x=L[+u.getAttribute("data-mmf")];focusPass(x.id,[x.k]).then(function(){box.parentNode&&box.parentNode.removeChild(box);again()})}});
 $("mmok").onclick=function(){var w=$("mmw").value.trim();if(!w){toast("اكتب سبب التأكيد");$("mmw").focus();return}mmWhy[btn]=w;mmOk[btn]=JSON.stringify(mismatches(L.map(function(y){return y.id}).filter(function(v,i,a){return a.indexOf(v)===i})).map(function(y){return[y.id,y.k,y.want,y.got]}));box.parentNode.removeChild(box);again()}}
function expected(id){var c=view.id&&cases[view.id],u=me(),v=function(x){return $(x)?$(x).value.trim():""};
 switch(id){case"adf":return{"اسم المخوّل":v("aun"),"رقم القرار":v("adn"),"الجهة":v("og")||(u&&u.org)||""};
 case"af":return c&&c.auth.self?{}:{"اسم المخوّل":v("an"),"رقم القرار":v("ad"),"الجهة":c?c.org:""};
 case"nf":return{"اسم المخوّل":v("nn"),"رقم القرار":v("nd"),"الجهة":c?c.org:""};
 case"dfile":return{"رقم الصك":v("ad"),"المساحة":v("aa"),"المالك":v("dow")};
 case"lf":return{"الاسم الرسمي":v("og")||(u&&u.org)||"","رقم الترخيص":v("lic")||(u&&u.license)||""};
 case"pf":return{"رقم الصك":v("ad"),"المالك":v("dow")};
 case"kf":return{"المساحة":v("aa")};
 case"ex":return{"إجمالي المصروف":v("eT")};
 case"rc":return{"المقاول":v("ctn"),"قيمة العقد":v("cv")};
 case"oc":return{"اسم المشغّل":v("opn")};
 case"pcs":return{"إجمالي المحصّل":v("cl")};
 case"df":return c?{"رقم الطلب":c.decReq,"القرار":$("dc")?$("dc").selectedOptions[0].textContent:"","اسم الموقّع":c.auth.name}:{};
 case"sd":return{"اسم المفوّض بالتوقيع":v("sn"),"الجهة":c?c.org:""};
 case"cf":return c&&c.award?{"اسم المقاول":c.award.to,"قيمة العقد":String(c.award.price),"رقم العقد":v("cn")}:{};
 case"bfile":return{"اسم المنشأة":u?u.org:"","السعر":v("bp"),"المدة بالأشهر":v("bm")}}
 return{}}
function isNum(x){return/^[\s\d٠-٩.,٬٫]+\s*(م²|م2|متر مربع|م|ر\.?س|ريال)?\s*$/.test(String(x||""))&&/[\d٠-٩]/.test(String(x))}
function toN(x){var t=String(x==null?"":x).replace(/[٠-٩]/g,function(d){return"٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[۰-۹]/g,function(d){return"۰۱۲۳۴۵۶۷۸۹".indexOf(d)}).replace(/٬/g,"").replace(/٫/g,".").replace(/[\s\u00a0\u066c']/g,"");var m=t.match(/[\d.,]+/);if(!m)return NaN;t=m[0];
 if(t.indexOf(".")>=0&&t.indexOf(",")>=0){if(t.lastIndexOf(",")>t.lastIndexOf("."))t=t.replace(/\./g,"").replace(",",".");else t=t.replace(/,/g,"")}
 else if(t.indexOf(",")>=0)t=/^\d{1,3}(,\d{3})+$/.test(t)?t.replace(/,/g,""):t.replace(/,/g,".");
 else if((t.match(/\./g)||[]).length>1)t=t.replace(/\./g,"");
 return parseFloat(t)}
function numAmb(x){var t=String(x==null?"":x).replace(/[٠-٩]/g,function(d){return"٠١٢٣٤٥٦٧٨٩".indexOf(d)}).replace(/[\s\u00a0]/g,"");var m=t.match(/[\d.,٫٬]+/);return!!m&&/^\d{1,3}[.,]\d{3}$/.test(m[0])}
function same(a,b){if(isNum(a)&&isNum(b)){if(numAmb(a)||numAmb(b))return false;return Math.abs(toN(a)-toN(b))<1e-6}var da=digits(a),db=digits(b);if(da.length>2&&db.length>2)return da===db;var na=norm(a).replace(/^(ال|د\.?|أ\.?|م\.?|الشيخ)\s*/,""),nb=norm(b).replace(/^(ال|د\.?|أ\.?|م\.?|الشيخ)\s*/,"");return !!na&&!!nb&&(na===nb||na.indexOf(nb)>=0||nb.indexOf(na)>=0)}
function checks(id,fields){var e=expected(id),out=[];Object.keys(e).forEach(function(k){if(!e[k])return;var f=fields&&fields[k];out.push({k:k,want:e[k],got:f||"",ok:!!f&&same(f,e[k])})});return out}
var pdfjs=null;
function loadPdf(){if(pdfjs)return pdfjs;pdfjs=window.pdfjsLib?Promise.resolve(window.pdfjsLib):Promise.reject(new Error("nopdf"));return pdfjs}
var libP=null;
function lib(){if(!libP)libP=window.pdfjsLib&&window.jsQR?Promise.resolve():new Promise(function(r){var s=document.createElement("script");s.src="js/lib.js";s.onload=s.onerror=function(){r()};document.head.appendChild(s)});return libP}
function toImages(f){return lib().then(function(){return toImages0(f)})}
function toImages0(f){if(/^image\//.test(f.type))return Promise.resolve([f]);
 if(f.type!=="application/pdf")return Promise.reject(new Error("type"));
 return loadPdf().then(function(lib){return f.arrayBuffer().then(function(buf){return lib.getDocument({data:buf,disableFontFace:true,isEvalSupported:false}).promise}).then(function(pdf){var out=[],k=0;function nxt(){k++;if(k>pdf.numPages)return Promise.resolve(out);return pdf.getPage(k).then(function(pg){var vp=pg.getViewport({scale:1.5}),cv=document.createElement("canvas");cv.width=vp.width;cv.height=vp.height;return pg.render({canvasContext:cv.getContext("2d"),viewport:vp}).promise.then(function(){return new Promise(function(r){cv.toBlob(r,"image/jpeg",.8)})})}).then(function(b){out.push(b);cv=null;return nxt()})}var cv;return nxt()})})}
var OFFICIAL=/(^|\.)(gov\.sa|najiz\.sa|ejar\.sa|balady\.gov\.sa)$/i;
function qrScan(imgs){if(!window.jsQR||!window.createImageBitmap)return Promise.resolve(null);
 return imgs.reduce(function(p,b,k){return p.then(function(found){if(found)return found;return createImageBitmap(b).then(function(bm){var sc=Math.min(1,1800/Math.max(bm.width,bm.height)),cv=document.createElement("canvas");cv.width=Math.round(bm.width*sc);cv.height=Math.round(bm.height*sc);var x=cv.getContext("2d");x.drawImage(bm,0,0,cv.width,cv.height);var d=x.getImageData(0,0,cv.width,cv.height),q=window.jsQR(d.data,d.width,d.height);
  if(!q||!q.data)return null;var t=String(q.data).slice(0,500),host="",url="";try{var U=new URL(t);if(U.protocol==="https:"){url=U.href;host=U.hostname}}catch(e){}
  return{text:t,url:url,host:host,official:!!host&&OFFICIAL.test(host),page:k+1}},function(){return null})})},Promise.resolve(null))}
function aiMark(el,txt,cls){var id="ai_"+el.id,m=$(id);if(!m){m=document.createElement("span");m.id=id;m.className="aim";var fx=el.closest&&el.closest(".fx");(fx?fx.parentNode:el.parentNode).appendChild(m)}m.className="aim "+(cls||"");m.textContent=txt}
function maskId(v){var d=digits(v);return d?"••••"+d.slice(-4):""}
function aiNorm(r){r=r||{};var F={},P={},raw=r.fields||{};Object.keys(raw).forEach(function(k){var x=raw[k];if(x&&typeof x==="object"){F[k]=String(x.v==null?"":x.v).trim();if(x.p)P[k]=+x.p||0}else F[k]=String(x==null?"":x).trim()});
 if(F["هوية المخوّل"])F["هوية المخوّل"]=maskId(F["هوية المخوّل"]);
 var un=(r.unclear||[]).filter(function(k){return typeof k==="string"});un.forEach(function(k){if(F[k]==null)F[k]=""});
 var exp=/^\d{4}-\d{2}-\d{2}$/.test(String(r.exp||""))?r.exp:"";
 return{type:String(r.type||""),summary:String(r.summary||""),fields:F,pages:P,unclear:un,exp:exp,at:now()}}
function aiRead(el){if(!el.files||!el.files[0])return;var f=el.files[0],id=el.id,keys=AIK[id]||["نوع المستند","خلاصته"];
 delete qrRes[id];aiMark(el,"يقرأ الملف…");
 aiProm[id]=toImages(f).then(function(imgs){
  return qrScan(imgs).then(function(q){qrRes[id]=q;
   if(!reader){aiMark(el,q?"✓ قُرئ رمز QR":"","ok");return null}
   var prompt="اقرأ المستند المرفق قراءة كاملة؛ صفحاته صور مرقّمة بالترتيب من ١. أعد JSON فقط بهذا الشكل: {\"type\":\"نوع المستند باختصار\",\"summary\":\"خلاصته في سطر\",\"fields\":{"+keys.map(function(k){return'"'+k+'":{"v":"","p":0}'}).join(",")+"},\"unclear\":[],\"exp\":\"\"}. "+
    "v: القيمة كما وردت نصًا في المستند، وp: رقم الصفحة التي وردت فيها. ما لم يظهر اتركه فارغًا. ما ظهر ولم تتضح قراءته ضع اسمه في unclear واترك قيمته فارغة، ولا تخمّن أبدًا. exp: تاريخ انتهاء صلاحية المستند بالميلادي YYYY-MM-DD إن ورد (حوّل الهجري بتقويم أم القرى)، وإلا فاتركه فارغًا. هوية المخوّل: اكتب آخر أربعة أرقام فقط.";
   return readPages(imgs,null,keys,prompt,function(t){aiMark(el,t)}).then(function(r){aiRes[id]=r;aiImgs[id]=imgs;aiPr[id]=prompt;var a=r;
    if(id==="dfile"){var F=a.fields;if(F["رقم الصك"]&&$("ad")&&!$("ad").value)$("ad").value=digits(F["رقم الصك"]);if(F["تاريخ الصك"]&&$("ddt")&&!$("ddt").value)$("ddt").value=F["تاريخ الصك"];if(F["المالك"]&&$("dow")&&!$("dow").value)$("dow").value=F["المالك"];if(F["الحدود"]&&$("dbd")&&!$("dbd").value)$("dbd").value=F["الحدود"];if(F["المساحة"]&&$("aa")&&!$("aa").value){if(numAmb(F["المساحة"])){if(a.unclear.indexOf("المساحة")<0)a.unclear.push("المساحة")}else{var an0=toN(F["المساحة"]);if(!isNaN(an0))$("aa").value=an0}}if(F["نوع الصك"]&&$("dk"))$("dk").value=/ورق/.test(F["نوع الصك"])?"ورقي":"إلكتروني"}
    if(id==="lf"&&$("lic")&&!$("lic").value&&a.fields["رقم الترخيص"])$("lic").value=digits(a.fields["رقم الترخيص"]);
    var part=a.missing.length>0;aiMark(el,(part?"لم تُقرأ الصفحات "+a.missing.join("، ")+" من "+a.pagesTotal:"✓ قُرئت "+a.pagesTotal+" "+(a.pagesTotal>1?"صفحات":"صفحة"))+(a.unclear.length?" · يُراجع: "+a.unclear.join("، "):""),a.unclear.length||part?"bad":"ok");return a})})
 },function(e){aiRes[id]=null;aiMark(el,e&&e.message==="type"?"":"تعذّرت القراءة · يُراجع","bad");return null}).catch(function(){aiRes[id]=null;aiMark(el,"تعذّرت القراءة · يُراجع","bad");return null})}
document.addEventListener("change",function(e){var t=e.target;if(t&&t.type==="file"&&t.closest&&t.closest("#app"))aiRead(t)});
function daysTo(iso){if(!iso)return null;var t=Date.parse(iso+"T00:00:00");if(isNaN(t))return null;return Math.ceil((t-Date.now())/864e5)}
function expTxt(n){return n<0?"انتهى منذ "+(-n)+" يومًا":n===0?"ينتهي اليوم":"ينتهي خلال "+n+" يومًا"}
function aiBox(d){if(!d||(!d.ai&&!d.qr))return"";var a=d.ai||{checks:[],fields:{},pages:{},unclear:[]},bad=(a.checks||[]).filter(function(x){return!x.ok}),un=a.unclear||[],h="";
 if(d.ai){var warn=bad.length||un.length||(a.missing&&a.missing.length);h+='<div class="ai '+(warn?"bad":"ok")+'">'+ic(warn?"search":"check")+' <b>'+(bad.length?"اختلاف بين الطلب والمستند":un.length?"قراءة تحتاج مراجعة":"الطلب يطابق المستند")+'</b>'+(a.summary?'<div class="sub">'+esc(a.summary)+'</div>':'');
  if(bad.length)h+='<table>'+bad.map(function(x){return'<tr><th>'+esc(x.k)+'</th><td>في الطلب: '+esc(x.want)+'<br>في المستند: <b>'+esc(x.got||(un.indexOf(x.k)>=0?"غير واضح":"لم يُقرأ"))+'</b></td></tr>'}).join("")+'</table>';
  if(un.length)h+='<div class="sub">غير واضح، يُراجع: '+esc(un.join("، "))+'</div>';
  (a.confirmed||[]).forEach(function(x){if(x&&x.k)h+='<div class="sub"><b>أكّد '+esc(a.by||"المُدخِل")+' '+esc(x.k)+': '+esc(x.want)+'</b> '+(x.got?'رغم أن المرفق '+esc(x.got):'ولم يُقرأ من المرفق')+' · السبب: '+esc(x.why||"")+'</div>'});
  if(a.staffOk)h+='<div class="sub">قرار '+esc(a.staffOk.role||"")+' '+esc(a.staffOk.by)+': '+(a.staffOk.decisions||[]).map(function(x){return esc(x.k)+' ← '+esc(x.decision)}).join(" · ")+' · '+esc(a.staffOk.note)+'</div>';
  if(a.missing&&a.missing.length)h+='<div class="sub" data-incomplete="1"><b>للمراجعة:</b> الصفحات '+esc(a.missing.join("، "))+' من '+a.pagesTotal+' لم تتضح، وتحتاج قراءتك</div>';else if(a.pagesTotal>1)h+='<div class="sub">قُرئت الصفحات كلها ('+a.pagesTotal+')</div>';
  if(a.exp){var n=daysTo(a.exp);h+='<div class="sub">الصلاحية: '+esc(a.exp)+(n!=null&&n<=60?' · '+expTxt(n):'')+'</div>'}
  var ks=Object.keys(a.fields||{}).filter(function(k){return a.fields[k]});if(ks.length)h+='<details><summary>ما قُرئ</summary><table>'+ks.map(function(k){return'<tr><th>'+esc(k)+'</th><td>'+esc(a.fields[k])+(a.pages&&a.pages[k]?' <span class="pg">ص '+a.pages[k]+'</span>':'')+'</td></tr>'}).join("")+'</table></details>';
  h+='</div>'}
 if(d.qr){var q=d.qr;h+='<div class="ai '+(q.official?"ok":"bad")+'">'+ic("search")+' <b>رمز QR</b> <span class="pg">ص '+q.page+'</span><div class="sub">'+(q.url?(q.official?"يحيل إلى جهة حكومية: ":"يحيل إلى جهة غير حكومية: ")+esc(q.host)+' · <a class="att" href="'+esc(q.url)+'" target="_blank" rel="noopener noreferrer">افتح وطابق</a>':"نص: "+esc(q.text.slice(0,120)))+(q.hasNo?' · يحمل الرقم نفسه':'')+'<br>للمطابقة، لا يثبت الأصالة وحده</div></div>'}
 return h}
var DN={lf:"ترخيص الجهة",wf:"صك النظارة أو الوقفية",cr:"شهادة تسجيل الوقف",ph:"صور حديثة",vf:"تقرير التقييم",lc:"عقود الإيجار",cs:"كشف التحصيل"};
function docsRow(c){var L=(c.docs?Object.keys(c.docs):[]).filter(function(k){return c.docs[k]});if(!L.length)return"";var names={};(DOCS[c.svc]||[]).forEach(function(x){names[x.id]=x.n});
 return L.map(function(k){return'<table><tr><th>'+esc(names[k]||DN[k]||k)+'</th><td>'+att(c.docs[k])+'</td></tr></table>'+aiBox(c.docs[k])}).join("")}
function expAlerts(c){var out=[];function chk(d,n){if(d&&d.ai&&d.ai.exp){var k=daysTo(d.ai.exp);if(k!=null&&k<=60)out.push({n:n,d:k})}}
 chk(c.auth&&c.auth.doc,"التفويض");if(c.docs){chk(c.docs.lf,"ترخيص الجهة");chk(c.docs.pf,"رخصة البناء");chk(c.docs.oc,"عقد التشغيل")}
 if(c.quote&&c.quote.due&&c.status==="open"&&!onHold(c)&&["consult","hbu","review","gov","eff"].indexOf(c.svc)>=0&&stage(c)&&stage(c)[0]==="nazara"){var dq=daysTo(c.quote.due);if(dq!=null&&dq<=3)out.push({n:"موعد التسليم",d:dq})}
 return out}
function lastCo(u,x){return has(x,"coord")&&!allUsers().some(function(y){return y.id!==x.id&&y.kind===u.kind&&norm(y.org)===norm(u.org)&&y.status==="active"&&!y.solo&&has(y,"coord")})}
function soloBy(c){var x=users[c.createdBy];return!!(x&&x.solo)}
function mix(c,o){return!(soloBy(c)||soloBy(o))||c.createdBy===o.createdBy}
function deedKey(c){var d=c.asset&&c.asset.deed,n=digits(d&&d.no||"");if(!n&&c.asset&&c.asset.doc&&c.asset.doc.ai)n=digits(c.asset.doc.ai.fields["رقم الصك"]||"");return n.length>=6?n:""}
function logAccess(c,what){var u=me();if(!u||!store)return;var e={id:rid("x"),cid:c.id,uid:u.id,who:u.name,org:u.kind==="nazara"?"نظارة":u.org,what:what,at:now()};acc[e.id]=e;store.put("nzaccess",e)}
var dl=null;
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("#app a.att[download]");if(!a)return;var nm=a.getAttribute("download")||"مرفق";
 if(view.id&&cases[view.id])logAccess(cases[view.id],"فتح مرفق: "+nm);
 if(!dl)return;e.preventDefault();fetch(a.getAttribute("href")).then(function(r){return r.blob()}).then(function(b){return dl.save({filename:nm,data:b})}).then(function(){},function(er){if(er&&er.code==="declined")return;toast(er&&er.code==="rejected_extension"?"صيغة الملف لا تُحفظ هنا":"تعذّر فتح المرفق")})});

/* ================= tasks ================= */
function isLate(u,c){return u.kind==="nazara"&&/^(opReport|opFix)$/.test(c.stage)&&canDo(u,c)}
function ttl(u,c){var s=stage(c);return isLate(u,c)?"المشغّل لم يرفع المطلوب":u.kind==="nazara"&&c.stage==="evidence"?"ارفع دليل الإنجاز عن المستفيد":s[2]}
function tasks(u){
 var out=[];
 Object.keys(cases).sort().forEach(function(id){var c=cases[id];
  if(c.status==="susp"&&isAuth(u,c)&&authActive(c))out.push({c:c,k:"resume",t:"استأنف ملف "+c.asset.name,i:"pause"});
  if(c.status!=="open")return;
  var p=c.authPend;
  if(p&&p.status==="uploaded"&&u.kind==="nazara"&&c.asg&&(c.asg.fo===u.id||!keeps(c,"fo")&&has(u,"fo")&&!conflictsIn(u,c,"fo")))out.push({c:c,k:"pv",t:"تحقق من تغيير المخوّل",i:"swap"});
  if(p&&p.status==="verified"&&u.kind==="nazara"&&c.asg&&(c.asg.sign===u.id||!keeps(c,"sign")&&has(u,"sign")&&!conflictsIn(u,c,"sign"))&&p.verifiedBy!==u.id)out.push({c:c,k:"pa",t:"فعّل المخوّل الجديد",i:"key"});
  if(c.stage==="tender"&&!c.opened&&u.kind==="contractor"&&(c.invited||[]).indexOf(u.id)>=0&&!(c.bids||[]).some(function(b){return b.uid===u.id}))
   out.push({c:c,k:"bid",t:"قدّم عرضك",i:"coin"});
  if(canDo(u,c)&&!isLate(u,c)){var st=stage(c); out.push({c:c,k:"step",t:(c.stage==="papers"?papTitle(c):ttl(u,c))+(onHold(c)?" · معلّق":""),i:SICO[c.stage]})}
 });
 var K=function(t){return(t.c.quote&&t.c.quote.due?"0"+t.c.quote.due:"1")+t.c.created};var W=function(t){return onHold(t.c)||t.k==="step"&&/^بانتظار تسجيل/.test(whoWaits(t.c))?1:0};return out.sort(function(a,b){return W(a)-W(b)||(K(a)<K(b)?-1:K(a)>K(b)?1:0)});
}

/* ================= أيقونات نظارة: مأخوذة من برج الشعار ونوافذه ================= */
function wn(x,y,c,r,dx,dy,s){var h="";for(var j=0;j<r;j++)for(var i=0;i<c;i++)h+='<rect class="w" x="'+(x+i*dx)+'" y="'+(y+j*dy)+'" width="'+(s||2)+'" height="'+(s||2)+'"/>';return h}
var PI={
 tower:'<path class="t" d="M16.5 6.5h15v31h-15z"/>'+wn(19.5,10,3,6,3.5,4.4)+'<path d="M10.5 37.5h27v4h-27z"/>',
 land:'<path class="t" d="M24 19.5L43.5 30 24 40.5 4.5 30z"/><path d="M4.5 30v3.5L24 44l19.5-10.5V30M24 40.5V44M14.2 24.7L33.8 35.3M33.8 24.7L14.2 35.3M24 30V6.5M24 6.5l10 3.8-10 3.8"/>',
 rise:'<path d="M14.5 25.5L4.5 31 24 41.5 43.5 31l-10-5.5M4.5 31v3L24 44.5 43.5 34v-3"/><path class="t" d="M14.5 12.5L24 7.4l9.5 5.1v18.2L24 35.8l-9.5-5.1z"/><path d="M14.5 12.5L24 17.6l9.5-5.1M24 17.6v18.2"/><path class="v" d="M18 18.4v2.4M20.8 19.9v2.4M18 23.2v2.4M20.8 24.7v2.4M27.2 19.9v2.4M30 18.4v2.4M27.2 24.7v2.4M30 23.2v2.4"/>',
 best:'<path d="M6.5 27.5h9v11h-9zM19.5 19.5h9v19h-9z"/><path class="t" d="M32.5 8.5h9v30h-9z"/>'+wn(34.4,11.6,2,6,3.2,4.3)+'<path d="M3.5 38.5h41v3h-41zM11 23V14.5M7.8 17.5l3.2-3.2 3.2 3.2"/>',
 key:'<path class="t" d="M17.5 3.5h13v15h-13z"/>'+wn(19.9,6,3,3,3.1,3.9)+'<path d="M14.5 18.5h19v3.5h-19zM22 22v21.5h4V22M26 33.5h6.5V37H29v2h3.5v3H26"/>',
 scale:'<path d="M24 5.5v33M14.5 42.5h19M18 38.5h12v4H18zM8 11.5h32M8 11.5L3.5 28M8 11.5L12.5 28M40 11.5L35.5 28M40 11.5L44.5 28M2.5 28h11c0 3.4-2.4 5.5-5.5 5.5S2.5 31.4 2.5 28z"/><path class="t" d="M5.8 17.5h4.4V28H5.8z"/><path d="M34.5 28h11c0 3.4-2.4 5.5-5.5 5.5s-5.5-2.1-5.5-5.5z"/>',
 lens:'<path d="M8.5 12.5h14M8.5 12.5v25M22.5 33v4.5M4.5 37.5h22v4h-22z"/>'+wn(11,16,1,5,3,4.3)+'<circle class="t" cx="28.5" cy="19.5" r="12"/>'+wn(23.2,14.2,2,2,6.6,6.6,4)+'<path d="M37 28l7 7"/>',
 gauge:'<path class="t" d="M6.5 32.5a17.5 17.5 0 0 1 35 0z"/><path d="M3.5 32.5h41v4h-41zM24 32.5l8.5-10.5M24 15v3.5M11.6 20.1l2.5 2.5M36.4 20.1l-1.2 1.2M6.5 32.5H10M38 32.5h3.5"/><rect class="w" x="22.2" y="30.5" width="3.6" height="3.6"/>',
 crane:'<path class="t" d="M7.5 24.5h15v14h-15z"/>'+wn(10.4,27.4,3,2,3.6,4.6)+'<path d="M3.5 38.5h41v3h-41zM32 38.5v-34M36 38.5v-34M32 4.5h4M7.5 11.5h35M32 11.5L22 6 7.5 11.5M36 4.5l6.5 7M32 16l4 4.5M36 20.5L32 25M32 25l4 4.5M36 29.5L32 34M12.5 11.5v7M10.5 18.5h4"/>',
 review:'<path class="t" d="M8.5 4.5h20l8 8v31h-28z"/><path d="M28.5 4.5v8h8"/><path d="M15.5 14.5h9v17h-9zM13 31.5h14v3H13z"/>'+wn(17.3,17,2,4,3.2,3.5,1.8)+'<circle class="b" cx="36.5" cy="35.5" r="7"/><path d="M33.3 35.6l2.4 2.4 4.2-4.6"/>',
 ask:'<path class="t" d="M5.5 6.5h37v27H24l-8 8v-8H5.5z"/><path d="M28.5 16.2a4.5 4.5 0 1 0-6.3 4.1c1.2.5 1.8 1.3 1.8 2.9"/><rect class="w" x="22.9" y="26" width="2.3" height="2.3"/>',
 gift:'<path d="M8.5 20.5h31v22h-31z"/><path class="t" d="M5.5 13.5h37v7h-37z"/><path d="M21.5 13.5v29M26.5 13.5v29M24 13.5C21.5 5.8 12 3.2 12 8.9c0 3 4.5 4.6 12 4.6zM24 13.5c2.5-7.7 12-10.3 12-4.6 0 3-4.5 4.6-12 4.6z"/>',
 deed:'<path class="t" d="M8.5 4.5h27v35h-27z"/><path d="M14 11.5h16M14 17h16M14 22.5h9"/><path class="b" d="M26.5 32v12l5-3.2 5 3.2V32z"/><circle class="b" cx="31.5" cy="30" r="6.5"/>'+wn(29.7,28.2,1,1,1,1,3.6),
 decision:'<path class="t" d="M7.5 4.5h27v39h-27z"/><path d="M13 11.5h16M13 17h16M12.5 35.5h17M13 31c2.5-6 5-6 4.5-2-.4 3 2 2.5 3.5-.5 1-2 2.6-1.5 2.6.2 0 1.6 1.6 1.8 3 .6"/><path class="b" d="M43 14.5l-9.5 14.3-.6 4.2 3.6-2.2L46 16.5z"/>',
 license:'<path class="t" d="M4.5 8.5h39v27h-39z"/><path d="M10 15h13M10 20.5h13M10 26h8"/><path class="b" d="M29.5 27v14l4.5-3 4.5 3V27z"/><circle class="b" cx="34" cy="22.5" r="6"/>'+wn(32.3,20.8,1,1,1,1,3.4),
 sheets:'<path d="M14.5 9.5v-5h27v33h-5"/><path class="t" d="M6.5 10.5h30v33h-30z"/><path d="M12.5 18h18M12.5 24h18M12.5 30h10"/>',
 contract:'<path class="t" d="M7.5 4.5h33v39h-33z"/><path d="M13.5 11.5h21M13.5 17h21M13.5 22.5h21M13 36.5h9M26 36.5h9M14 33c1.5-3.5 3-3.5 3-1s2 1.5 4-1M27 33c1.5-3.5 3-3.5 3-1s2 1.5 4-1"/>',
 plan:'<path class="t" d="M5.5 7.5h37v33h-37z"/><path d="M20.5 15.5h9v16h-9zM17 31.5h16v3H17zM13 15.5v19M11.2 15.5h3.6M11.2 34.5h3.6M20.5 11.5h9M20.5 10v3M29.5 10v3"/>'+wn(22.3,18,2,3,3.2,4.3,1.8),
 coin:'<circle class="t" cx="24" cy="24" r="18.5"/><circle cx="24" cy="24" r="14.5"/><path class="b" d="M19 19h10v10H19z"/><path d="M24 19v10M19 24h10"/>',
 people:'<circle class="t" cx="18" cy="15" r="7"/><path class="t" d="M5.5 41.5V38c0-6.5 5-11 12.5-11s12.5 4.5 12.5 11v3.5z"/><path d="M29.5 8.7a7 7 0 0 1 0 12.6M34.5 28.5c5 1.5 8 5.2 8 10v3h-6"/>',
 stamp:'<path class="t" d="M9.5 28.5h29v8h-29z"/><path d="M6.5 41.5h35M19.5 28.5c0-6 1.5-7-.5-11.5a7 7 0 1 1 10 0c-2 4.5-.5 5.5-.5 11.5"/>'+wn(22,9.5,1,1,1,1,4),
 receive:'<path class="t" d="M10.5 5.5h27v37h-27z"/><path d="M24 5.5v37M10.5 24h27M10.5 14.7h27M10.5 33.3h27"/><circle class="b" cx="37" cy="37" r="7.5"/><path d="M33.6 37.1l2.6 2.6 4.4-5"/>',
 one:'<path class="t" d="M16.5 6.5h15v31h-15z"/>'+wn(19.5,10,3,6,3.5,4.4)+'<path d="M10.5 37.5h27v4h-27z"/><path d="M4 6.5v35M44 6.5v35" stroke-dasharray="2.5 3"/>',
 apart:'<path class="t" d="M6.5 12.5h11v25h-11z"/><path d="M30.5 12.5h11v25h-11zM3.5 37.5h17v4h-17zM27.5 37.5h17v4h-17zM24 5.5v36" />'+wn(9,16,2,5,4,4)+wn(33,16,2,5,4,4)
};
function pi(n){return'<svg class="pi" viewBox="0 0 48 48" aria-hidden="true">'+(PI[n]||PI.sheets)+'</svg>'}
var SPI={land:"rise",hbu:"best",buy:"key",gov:"scale",oper:"lens",eff:"gauge",review:"crane",consult:"ask",grant:"gift"};
/* أيقونة كل خطوة */
var KPI={quote:"coin",offer:"coin",verify:"decision",reg:"decision",activate:"stamp",mandate:"stamp",study:"best",review1:"review",review2:"review",decision:"stamp",decVerify:"decision",scope:"contract",scopeOk:"stamp",invite:"people",tender:"coin",tenderFail:"stamp",award:"stamp",signVerify:"decision",sign:"contract",exec:"crane",progReview:"crane",inspect:"lens",accept:"receive",complete:"sheets",evidence:"sheets",evReview:"review",evDecide:"stamp",opCheck:"people",kpi:"gauge",kpiOk:"stamp",opReport:"gauge",opReview:"lens",opFix:"gauge",opEsc:"stamp",opRev:"review",opRecv:"receive",triage:"ask",answer:"ask",cRev:"review",cRecv:"receive",rLink:"people",rStudy:"review",rRev:"review",rDec:"stamp",rFollow:"lens",bSearch:"tower",bParties:"people",bStudy:"best",bRev1:"review",bPermit:"stamp",bNego:"coin",bRev2:"review",bBuy:"key",bSV:"decision",bSign:"contract",gCmp:"scale",gRev:"review",gApp:"stamp",gIssue:"sheets",eData:"gauge",eOpts:"gauge",eRev:"review",eDec:"stamp",eMeas:"gauge",hEvid:"deed",hStudy:"best",hRev:"review",hDec:"receive"};
var DPI={deed:"deed",wf:"license",lic:"license",dec:"decision",more:"sheets",bud:"coin",need:"scale",opr:"contract",lease:"contract",rev:"contract",plans:"plan",cost:"gauge",ben:"people"};
function stepPi(c,k){if(k==="bid")return"coin";if(k==="pv")return"decision";if(k==="pa")return"stamp";if(k==="resume")return SPI[c.svc];if(c.stage==="papers")return DPI[papNext(c)]||"sheets";return KPI[c.stage]||"sheets"}
/* نوافذ التقدّم: المضاءة هي الحالية */
function wins(n,t,l){var h="";for(var i=0;i<t;i++)h+='<i class="'+(i<n?"d":i===n?"c":"")+'"></i>';return'<span class="wins" role="img" aria-label="'+esc(l||(ar(Math.min(n+1,t))+" من "+ar(t)))+'">'+h+'</span>'}
/* أيقونات صغيرة بالنسق نفسه */
I={compass:'<path d="M4 4h16v16H4z"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',right:'<path d="M9.5 5l7 7-7 7"/>',clock:'<path d="M3.5 3.5h17v17h-17z"/><path d="M12 7.5V12l3.5 2.5"/>',plus:'<path d="M12 4v16M4 12h16"/>',
 file:'<path d="M5.5 3.5h8.5l4.5 4.5v12.5h-13z"/><path d="M14 3.5V8h4.5"/>',user:'<circle cx="12" cy="7.5" r="4"/><path d="M4 20.5v-1c0-3.5 3-6 8-6s8 2.5 8 6v1z"/>',study:'<path d="M4.5 3.5v16h16M8.5 16v-4M12.5 16V8M16.5 16V5"/>',
 check:'<path d="M4.5 12.5l5 5L19.5 6.5"/>',gavel:'<path d="M5 15.5h14v3.5H5zM9.5 15.5c0-4-1-4-1-7a3.5 3.5 0 0 1 7 0c0 3-1 3-1 7"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/>',key:'<path d="M8.5 2.5h7v7h-7zM12 9.5v12M12 15.5h3.5v3.5H12"/>',
 coin:'<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5h5v5h-5z"/>',sign:'<path d="M3.5 16c3-6.5 5.5-6 5-2-.3 2.5 1.7 2 3-.5 1-2 2.5-1.5 2.5 0s1.5 2 6 0M3.5 20.5h17"/>',mail:'<path d="M3.5 5.5h17v13h-17z"/><path d="M3.5 6l8.5 7 8.5-7"/>',
 left:'<path d="M14.5 5l-7 7 7 7"/>',done:'<path d="M3.5 3.5h17v17h-17z"/><path d="M8 12.5l3 3 5.5-6.5"/>',out:'<path d="M14 3.5H4.5v17H14M9.5 12h11M16.5 8l4 4-4 4"/>',swap:'<path d="M3.5 8h16l-4-4M20.5 16h-16l4 4"/>',
 phone:'<path d="M7.5 2.5h9v19h-9zM10.8 18.5h2.4"/>',pin:'<path d="M12 21.5s-6.5-6.4-6.5-11.5a6.5 6.5 0 0 1 13 0c0 5.1-6.5 11.5-6.5 11.5z"/><path d="M10 8h4v4h-4z"/>',site:'<path d="M8 20.5V3.5h8v17M4.5 20.5h15M10.8 7.5h.01M13.2 7.5h.01M10.8 11h.01M13.2 11h.01M10.8 14.5h.01M13.2 14.5h.01"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 19.5v-1c0-3 2.5-5 6.5-5s6.5 2 6.5 5v1zM15.5 4.8a3.5 3.5 0 0 1 0 6.4M18 14c2.3.7 3.5 2.3 3.5 4.5v1h-3"/>',clip:'<path d="M12 15.5V4M7.5 8L12 3.5 16.5 8M3.5 14v6.5h17V14"/>',pause:'<path d="M8.5 5v14M15.5 5v14"/>',
 data:'<path d="M4 4h16v16H4zM12 4v16M4 12h16"/>',eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><path d="M10 10h4v4h-4z"/>'};

/* أيقونات التواصل: Bootstrap Icons (MIT) */
var SOC={"tel":"","mail":"","x":"","in":"","wa":""};

/* ================= render ================= */
var dirty=false;
/* صورة واحدة لكل شاشة */
var PIC={land:"land",hbu:"plan",buy:"key",gov:"scale",oper:"lens",eff:"glass",review:"site",consult:"seal",grant:"gift"},sideNow="";
function wide(){return matchMedia("(max-width:619px)").matches?"w-":""}
function side(k){var b=document.body,s=$("side");b.classList.toggle("withside",!!k);if(!k||wide()+k===sideNow)return;sideNow=wide()+k;var im=new Image();im.alt="";im.src="img/"+sideNow+".jpg";im.setAttribute("data-k",k);
 im.onload=function(){s.appendChild(im);requestAnimationFrame(function(){requestAnimationFrame(function(){im.className="on"})});setTimeout(function(){while(s.children.length>1)s.removeChild(s.firstChild)},900)}}
function mode(m){document.body.setAttribute("data-m",m)}
function top0(){window.scrollTo({top:0,behavior:"instant"})}
var lastView="",lastSig="",gate=false;
/* بوابة نظارة: زر في الأعلى يُظهر الاختيارين */
function gateBtn(moved){if(moved)gate=false;return'<div class="gt"><button id="gate" aria-expanded="'+gate+'" aria-controls="two">بوابة نظارة</button><nav class="gp" id="two" aria-label="بوابة نظارة"'+(gate?'':' hidden')+'><button id="own">'+pi("tower")+'<b>جمعية خيرية أو وقف</b>'+arrow()+'</button><button id="don">'+pi("gift")+'<b>مانح</b>'+arrow()+'</button></nav></div>'}
function gateSet(on){gate=on;if(!$("gate"))return;$("gate").setAttribute("aria-expanded",on);$("two").hidden=!on}
function gateBind(){if(!$("gate"))return;$("gate").onclick=function(){gateSet(!gate)};$("own").onclick=function(){gateSet(false);to({k:"pick"})};$("don").onclick=function(){gateSet(false);to({k:"ask",svc:"grant"})}}
document.addEventListener("click",function(e){if(gate&&!e.target.closest(".gt"))gateSet(false)});
document.addEventListener("keydown",function(e){if(gate&&e.key==="Escape"){gateSet(false);$("gate").focus()}});
function render(force){soon();
 var a=$("app");
 if(!force&&a.contains(document.activeElement)&&/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){dirty=true;return}
 dirty=false;
 var u=me(),v=view.k,vc=view.id&&cases[view.id],key=[v,view.id,view.svc,view.p,view.t,vc&&(v==="task"||v==="case")?vc.stage+(vc.pap||[]).length:""].join("|"),sig=vc?[vc.status,vc.stage,vc.log.length,JSON.stringify(vc.asg||{}),JSON.stringify(vc.hold||{})].join("|"):"";
 var pub=/^(land|lead|svcs)$/.test(v);
 $("who").innerHTML=(pub||!u&&v==="home"?gateBtn(key!==lastView):'')+(u?(pub?'<button class="q" id="mine">أعمالي</button>':'<span>'+esc(u.name)+'</span>'+hb("pubs","site","الموقع")+(isOwner&&v!=="admin"?hb("adm","users","الحسابات"):'')+hb("out","out","خروج")):v==="login"||v==="reg"?'':hb("lg","user","الدخول"));
 if($("out"))$("out").onclick=logout;if($("lg"))$("lg").onclick=function(){to({k:"login"})};gateBind();if($("mine"))$("mine").onclick=function(){to({k:"home"})};if($("pubs"))$("pubs").onclick=function(){to({k:"land"})};if($("adm"))$("adm").onclick=function(){to({k:"admin"})};
 var moved=key!==lastView,same0=!moved&&sig===lastSig;lastView=key;lastSig=sig;
 if(!ME&&(v==="home"||v==="pick")){if(!force&&!moved)return;if(v==="pick"){renderPick();if(moved)top0()}else landing();return}
 if(pub){if(!force&&!moved)return;landing({lead:"team",svcs:"services"}[v]);return}
 if((!ready.u||!ready.c)&&(ME||!/^(ask|login|reg)$/.test(v))){lastView="";side("");mode("work");a.innerHTML='<div class="wrap empty"><span class="wins load"><i></i><i></i><i></i><i></i><i></i></span></div>';return}
 if(ME&&!u)ME=null;
 if(!force&&!moved&&(/^(ask|done|reg|login)$/.test(v)||(/^(task|case)$/.test(v)&&same0)))return;
 if(v==="pick")renderPick();
 else if(v==="ask")renderAsk(view.svc);
 else if(v==="done")renderDone(view.id);
 else if(v==="reg")renderReg();
 else if(v==="login")renderLogin();
 else if(v==="admin")renderAdmin();
 else if(!u)renderLanding();
 else if(v==="case"&&cases[view.id])renderCase(cases[view.id]);
 else if(v==="task"&&cases[view.id])renderTask(cases[view.id]);
 else renderHome(u);
 if(moved)top0();
}
var HASH={lead:"#leadership",land:"#start",svcs:"#services"};
function hashed(){for(var k in HASH)if(location.hash===HASH[k])return k;return""}
/* كل شاشة تُسجَّل في المتصفح: زر الرجوع يعيد إلى التي قبلها، وإعادة التحميل تبقي في مكانك */
function mark(v,rep){try{var u=location.pathname+location.search+(HASH[v.k]||"");history[rep?"replaceState":"pushState"]({nz:v},"",u)}catch(e){try{history[rep?"replaceState":"pushState"]({nz:v},"")}catch(x){}}}
function to(v){if(v.k==="land"&&!ME)v={k:"home"};if(JSON.stringify(v)!==JSON.stringify(view))mark(v,v.k==="done"||view.k==="done");view=v;render(true)}
window.addEventListener("popstate",function(e){var v=e.state&&e.state.nz;if(!v)return;if(v.k==="task"&&!cases[v.id]||me()&&/^(login|reg)$/.test(v.k)){v={k:"home"};mark(v,true)}view=v;render(true)});
document.addEventListener("input",function(e){var t=e.target;if(t.classList&&t.classList.contains("grow")){t.style.height="auto";t.style.height=t.scrollHeight+"px"}});
document.addEventListener("focusout",function(){setTimeout(function(){if(dirty)render()},80)});
$("home").onclick=function(){to({k:"home"})};
function hb(id,i,t){return'<button class="hb" id="'+id+'" aria-label="'+t+'" title="'+t+'">'+ic(i)+'</button>'}
function back(){return'<button class="back" id="bk" aria-label="رجوع" title="رجوع">'+ic("right")+'</button>'}
function hd(i,h){return'<div class="hd">'+pi(i)+'<div>'+h+'</div></div>'}
function bindBack(v){$("bk").onclick=function(){to(v||{k:"home"})}}
function arrow(){return'<span class="ar" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M14.5 5L7.5 12l7 7"/></svg></span>'}
function lines(L){return'<div class="lines">'+L.map(function(x,i){return'<button class="ln" data-i="'+i+'">'+pi({"@land":"land","@asset":"tower"}[x[3]]||SPI[x[3]])+'<div><b>'+esc(x[1])+'</b>'+(x[2]?'<span>'+esc(x[2])+'</span>':'')+'</div>'+arrow()+'</button>'}).join("")+'</div>'}

/* ---------- landing ---------- */
/* من نحن */
function about(){return'<section class="ab" id="about"><img src="img/'+wide()+'about.jpg" alt="" decoding="async" fetchpriority="low"><div class="ah rv"><h2>ندرس لكل أصل ما هو أنفع له</h2><p class="ev">نظارة بيت خبرة عقاري للأوقاف والجمعيات والمانحين، نعمل مع صاحب الأصل قبل أن يقرر، سواء أراد تطوير أرض أو شراء عقار أو حوكمته أو متابعة تشغيله أو مراجعة عقد مقاولة أو منح أصل لجهة خيرية.</p><p class="mt">ندرس الأصل ونوصي، ولا نتدخل بالقرار.</p></div></section>'}
/* الخدمات */
var SV=[["land","ندرس خياراتها، وإن قررت البناء تابعنا التنفيذ حتى تستلمه."],["hbu","نبين أي استخدام أولى بالأصل، ولماذا."],["buy","نفحص العقار وأطرافه قبل أن تشتري."],
 ["gov","نكتب حدود من يوصي ومن يقرر، وتعتمدها أنت."],["oper","نقيس أداء المشغّل على ما في عقده."],["eff","نراجع المصروف وما يمكن توفيره منه."],
 ["review","نقارن العروض، ونراجع العقد وأسعاره، ونتابع التنفيذ فنيًا."],["consult","نعطيك رأينا مكتوبًا فيما تسأل عنه."],["grant","ندرس المنحة، ونتابع شروطها حتى تكتمل."]];
function services(){return'<section class="sv" id="services"><div class="sh rv"><h2>خدماتنا</h2><p>اختر ما يحتاجه أصلك.</p></div><div class="sg">'+SV.map(function(x){return'<button class="sc rv" data-sv="'+x[0]+'"><i><img src="img/s-'+PIC[x[0]]+'.jpg" alt="" width="800" height="1000" decoding="async" fetchpriority="low"></i><b>'+SVC[x[0]].name+arrow()+'</b><span>'+x[1]+'</span></button>'}).join("")+'</div></section>'}
function soon(){var e=document.querySelector("[data-sv=eff]");if(e){var off=!guest&&!expertReady();e.disabled=off;e.classList.toggle("soon",off)}}
var WAY=[["land","طرف واحد","نمثلك وحدك في الملف، ولا نمثل الطرف الآخر.","one"],["plan","ندرس ولا ننفّذ","لا نبني ولا نبيع، وعليه فلا مصلحة لنا في خيار دون آخر.","plan"],["seal","القرار لصاحبه","نوصي بما يظهر لنا، والقرار لك.","stamp"],["glass","بلا تعارض","لا تدخل شركاتنا ولا من يرتبط بنا في أي طرح نديره، وهذا شرط في عرضنا لك.","apart"]],wayT=0;
/* الموقع كله صفحة واحدة: لا يُعاد بناؤها عند التنقل بين أقسامها */
function landing(team){var SM=matchMedia("(prefers-reduced-motion:reduce)").matches?"instant":"smooth";var d=document.querySelector(".duo"),here=d&&d.getAttribute("data-me")===String(!!ME);if(!here)renderLanding();
 if(!team){here?window.scrollTo({top:0,behavior:SM}):top0();return}
 var go=function(b){var t=$(team);if(t)t.scrollIntoView({block:"start",behavior:b})};go(here?SM:"instant");
 if(!here&&document.fonts&&document.fonts.ready){var y=window.scrollY;document.fonts.ready.then(function(){if(Math.abs(window.scrollY-y)<4)go("instant")})}}
function renderLanding(){side("");mode("land");clearInterval(wayT);
 $("app").innerHTML='<section class="hero"><video src="film10.mp4" preload="auto" onerror="this.remove()" poster="img/hero.jpg" autoplay muted playsinline aria-hidden="true"></video><div class="ht"><h1>أصول تبقى،<br>وأثر يمتد</h1><p>خبرة تحفظ الأصل وتنمّي العائد</p><button id="hgo">ابدأ طلبك</button></div></section>'+about()+services()+
 '<section class="way"><div class="wi">'+'<img src="img/path.jpg" alt="" class="on" decoding="async" fetchpriority="low">'+'</div><div class="wl">'+WAY.map(function(w,i){return'<div class="wr on">'+pi(w[3])+'<div><b>'+w[1]+'</b><span>'+w[2]+'</span></div></div>'}).join("")+'</div></section>'+
 duo()+foot();pubBind();$("hgo").onclick=function(){to({k:"pick"})};soon();film();even();
 
}

/* نص التعريف: أسطر متساوية الطرفين على كل شاشة */
function even(){var p=document.querySelector(".ah .ev");if(!p)return;p.style.cssText="";var W=p.clientWidth;if(!W)return;
 var T=p.getAttribute("data-t")||p.textContent;p.setAttribute("data-t",T);var c=document.createElement("canvas").getContext("2d"),g=getComputedStyle(p);c.font=g.fontWeight+" "+g.fontSize+" "+g.fontFamily;
 var w=T.split(" "),n=w.length,sp=c.measureText(" ").width,P=[0],best=null;w.forEach(function(x,i){P[i+1]=P[i]+c.measureText(x).width});
 var len=function(a,b){return P[b]-P[a]+sp*(b-a-1)},all=len(0,n);
 for(var k=Math.ceil(all/W);k<=Math.ceil(all/W)+1;k++){var goal=all/k,D=[[0]],B=[];
  for(var l=1;l<=k;l++){D[l]=[];B[l]=[];for(var e=l;e<=n;e++)for(var a=l-1;a<e;a++){var q=D[l-1][a],z=len(a,e);if(q===undefined||z>W-1)continue;var t=q+(z-goal)*(z-goal);if(D[l][e]===undefined||t<D[l][e]){D[l][e]=t;B[l][e]=a}}}
  if(D[k][n]===undefined)continue;var L=[],y=n;for(l=k;l;l--){L.unshift([B[l][y],y]);y=B[l][y]}
  var M=L.map(function(r){return len(r[0],r[1])}),mx=Math.max.apply(null,M),r=Math.min.apply(null,M)/mx;if(!best||r>best.r+.06)best={r:r,w:mx,L:L}}
 if(!best){p.textContent=T;return}
 p.innerHTML=best.L.map(function(r){return esc(w.slice(r[0],r[1]).join(" "))}).join("<br>");p.style.width=Math.min(W,Math.ceil(best.w)+1)+"px";p.style.textAlign=p.style.textAlignLast="justify"}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(even);
var evT;window.addEventListener("resize",function(){clearTimeout(evT);evT=setTimeout(even,120)});

/* فيلم البداية: يعيد نفسه بتلاشٍ هادئ، ويقف إذا خرج من الشاشة */
var seen=true;
function roll(){var v=document.querySelector(".hero video");if(v&&seen&&v.paused&&!v.ended){var p=v.play();if(p&&p.catch)p.catch(function(){})}}
function film(){var v=document.querySelector(".hero video");if(!v)return;seen=true;
 if(!(v.currentTime>0)){v.style.opacity=0;v.addEventListener("playing",function(){v.style.opacity=""},{once:true})}
 v.addEventListener("ended",function(){
  setTimeout(function(){v.style.opacity=0;setTimeout(function(){v.addEventListener("seeked",function(){v.style.opacity="";roll()},{once:true});v.currentTime=0},1200)},2600)});
 if(window.IntersectionObserver)new IntersectionObserver(function(L){seen=L[L.length-1].isIntersecting;if(seen)roll();else if(!v.ended)v.pause()}).observe(v)}
document.addEventListener("visibilitychange",function(){if(!document.hidden)roll()});
["pointerdown","touchend","keydown"].forEach(function(e){document.addEventListener(e,roll,{passive:true})});

/* ---------- leadership ---------- */
var LEAD=[
 {i:"p-chair",t:"رئيس مجلس الإدارة",n:"رئيس المجلس",q:"نسخّر خبرتنا في العقار والمقاولات للقطاع الخيري."},
 {i:"p-ali",t:"الرئيس التنفيذي",n:"الرئيس التنفيذي",q:"نقف مع صاحب الأصل حتى يقرر وهو مطمئن."}];
/* بيانات التواصل */
var TEL0="966500000000";
function waLink(p,t){return"https://wa.me/"+p+"?text="+encodeURIComponent(t)}
var SOCIAL=[["tel","اتصال","tel:+966500000000"],["x","إكس","https://x.com/example"],["in","لينكدإن","https://www.linkedin.com/in/example"],["wa","واتساب","https://wa.me/966500000000"],["mail","البريد","mailto:owner@example.com"]];
function foot(){return'<footer><img src="img/logo-light.png" alt="نظارة لخدمات الأوقاف" width="290" height="360" loading="lazy"><div class="so">'+SOCIAL.map(function(x){return'<a class="sb" href="'+x[2]+'" target="_blank" rel="noopener" aria-label="'+x[1]+'" title="'+x[1]+'"><svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">'+SOC[x[0]]+'</svg></a>'}).join("")+'</div></footer>'}
function pubBind(){[].forEach.call(document.querySelectorAll("[data-sv]"),function(b){b.onclick=function(){try{history.replaceState({nz:{k:"svcs"}},"","#services")}catch(e){}to({k:"ask",svc:b.getAttribute("data-sv"),s:1})}});
 [].forEach.call(document.querySelectorAll("[data-go]"),function(b){b.onclick=function(){to({own:{k:"pick"},don:{k:"ask",svc:"grant"},lead:{k:"lead"},login:{k:"login"},mine:{k:"home"}}[b.getAttribute("data-go")])}});
 var S=[].slice.call(document.querySelectorAll(".rv"));if(!window.IntersectionObserver||matchMedia("(prefers-reduced-motion:reduce)").matches){S.forEach(function(x){x.classList.add("in")});return}
 var io=new IntersectionObserver(function(L){L.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});S.forEach(function(x){io.observe(x)})}
function duo(){return'<section class="duo" id="team" data-me="'+(!!ME)+'"><h2 class="vh">الإدارة</h2>'+LEAD.map(function(p){return'<figure class="dc rv"><div class="dp"><img src="img/'+p.i+'.jpg" alt="'+p.n+'" decoding="async" fetchpriority="low"></div><figcaption><span>'+p.t+'</span><q>'+p.q+'</q><b>'+p.n+'</b></figcaption></figure>'}).join("")+'</section>'}
window.addEventListener("scroll",function(){document.body.classList.toggle("scrolled",window.scrollY>90)},{passive:true});
window.addEventListener("hashchange",function(){var k=hashed();if(k){if(view.k!==k&&!(k==="land"&&!ME&&view.k==="home"))to({k:k})}else if(HASH[view.k])to({k:"home"})});
if(hashed())view={k:hashed()};else if(ME&&history.state&&history.state.nz&&/^(home|case|task|pick|admin)$/.test(history.state.nz.k))view=history.state.nz;mark(view,true);

/* ---------- owner: what do you have? ---------- */
var PICK={"":{t:"ماذا لديك؟",pic:"stone",o:[["land","أرض"],["lens","عقار قائم"],["key","رغبة شراء"],["site","مشروع مقاولة"],["gift","منح أصل"],["seal","سؤال"]],go:["@land","@asset","buy","review","grant","consult"]},
 land:{t:"ماذا تريد للأرض؟",pic:"land",o:[["plan","أعلى وأفضل استخدام","أي استخدام أولى بها"],["land","تطوير أرض","من الدراسة إلى التسليم"]],go:["hbu","land"]},
 asset:{t:"ماذا تريد للعقار؟",pic:"lens",o:[["lens","الإشراف على مشغّل","أداؤه على ما في عقده"],["scale","حوكمة أصل","من يوصي ومن يقرر"],["glass","كفاءة التشغيل","المصروف ومستوى الخدمة"],["plan","أعلى وأفضل استخدام","أي استخدام أولى به"]],go:["oper","gov","eff","hbu"]}};
function renderPick(){var p=PICK[view.p||""],O=p.o.map(function(x,i){return[x[0],x[1],x[2],p.go[i]]}).filter(function(x){return(x[3]!=="eff"||guest||expertReady())&&!(x[3]==="grant"&&me())});
 side(p.pic);mode("pick");
 $("app").innerHTML='<div class="wrap">'+back()+'<h1>'+p.t+'</h1>'+lines(O)+'</div>';bindBack(view.p?{k:"pick"}:{k:"home"});
 [].forEach.call(document.querySelectorAll(".ln"),function(b){var x=O[+b.getAttribute("data-i")];b.onmouseenter=b.onfocus=function(){side(x[0])};b.onclick=function(){to(x[3].charAt(0)==="@"?{k:"pick",p:x[3].slice(1)}:{k:"ask",svc:x[3],p:view.p||"",pk:1})}})}

/* زائر بالرابط: يتصفح الموقع، ولا تعمل له قاعدة البيانات */
var guest=false,SHOW="هذه نسخة للعرض فقط";
function visitor(){guest=true;ME=null;render()}
function denied(e){return/permission|denied|forbidden|unauth/i.test(String(e&&((e.code||"")+" "+(e.name||"")+" "+(e.message||""))))}
function conn(){if(store&&ready.u&&ready.c)return true;if(guest){toast(SHOW);return false}toast("جارٍ الاتصال، أعد المحاولة");return false}
/* ---------- the request: four fields ---------- */
var ASK={land:"الأرض",buy:"ماذا تريد أن تشتري؟",gov:"الأصل",oper:"الأصل",review:"المشروع",consult:"سؤالك",eff:"الأصل",hbu:"الأصل",grant:"ماذا تمنح؟"};
var HINT={land:"مثل: أرض ٦٠٠ م² في حي النرجس",hbu:"مثل: أرض أو دار، وحيّها ومساحتها",gov:"مثل: عمارة سكنية في بريدة",oper:"مثل: عمارة سكنية في بريدة",eff:"مثل: عمارة سكنية في بريدة"};
/* الاسم معروف إذا سبق له حساب بأي حال، أو ملف، أو ذُكر مستفيدًا في منحة، فلا يدخل باسمه أحد إلا باعتماد */
/* الاسم القريب كالمطابق: «النور» و«جمعية نور» و«جمعية النور الخيرية» */
function near(s){var n=norm(s).replace(/ؤ/g,"و").replace(/ئ/g,"ي"),k=n.split(" ").map(function(w){return w.replace(/^(وال|ال)(?=..)/,"")}).filter(function(w){return w&&!/^(جمعيه|وقف|اوقاف|موسسه|شركه|خيريه|خيري|اهليه)$/.test(w)}).join("");return k||n}
function orgKnown(kind,org){var o=near(org);return allUsers().some(function(x){return x.kind===kind&&near(x.org)===o})||Object.keys(cases).some(function(k){var c=cases[k];return partyOf(c)===kind&&near(c.org)===o||kind==="entity"&&!!c.benef&&near(c.benef)===o})}
function benefIn(c){return allUsers().some(function(x){return x.kind==="entity"&&x.status==="active"&&!x.solo&&norm(x.org)===norm(c.benef)})}
/* نوع الجهة يُسأل عنه ولا يُستنتج من اسمها، لأن صك النظارة يُطلب من الوقف وحده */
function otSel(){return'<label>نوعها<select id="ot"><option value="">—</option><option>وقف</option><option>جمعية</option></select></label>'}
function renderAsk(svc){
 var S=SVC[svc],u=me(),need=!u,don=S.party==="donor",pwNow="";
 if(svc==="eff"&&!guest&&!expertReady()){toast("الخدمة غير متاحة حاليًا");return to({k:"home"})}
 if(u&&(u.kind!==S.party||!has(u,"coord"))){toast("هذه الخدمة لموظف "+KIND[S.party]);return to({k:"home"})}
 side(PIC[svc]);mode("ask");
 $("app").innerHTML='<div class="wrap">'+back()+hd(SPI[svc],'<h1>'+S.name+'</h1>')+'<div class="four"><label>'+ASK[svc]+(svc==="consult"?'<textarea id="f1" class="grow" rows="1"></textarea>':'<input id="f1"'+(HINT[svc]?' placeholder="'+HINT[svc]+'"':'')+'>')+'</label>'+
  (need?'<label>'+(don?"المانح":"الجهة")+'<input id="og" autocomplete="organization"></label>'+(don?'':otSel())+'<label>اسمك<input id="un" autocomplete="name"></label><label>جوالك أو بريدك<input id="up" inputmode="email" autocomplete="email"></label>':'')+'</div>'+
  '<label class="chk"><input type="checkbox" id="cons">أوافق على حفظ بياناتي ومعالجتها لهذه الخدمة</label><details class="mini"><summary>كيف نحفظ بياناتك؟</summary><p class="sub">نستعمل بياناتك ومستنداتك لدراسة طلبك فقط، ويطلع عليها من يعمل على ملفك في نظارة ومن يحتاجه الطلب من مقاول أو مكتب فحص، ونحفظ المرفقات خمس سنوات بعد إقفال الملف، ولك أن تطلب نسخة منها أو تصحيحها أو حذفها.</p></details><div class="row"><button id="ok">إرسال</button></div></div>';
 bindBack(view.s?{k:"svcs"}:don&&!view.pk||u?{k:"home"}:{k:"pick",p:view.p||""});
 $("ok").onclick=function(){var f=$("f1").value.trim(),og,un,ph;if(!guest&&!conn())return;
  if(!f){toast("اكتب «"+ASK[svc].replace("؟","")+"»");$("f1").focus();return}
  if(need){og=$("og").value.trim();un=$("un").value.trim();ph=cont($("up").value);if(!og){toast(don?"اكتب اسم المانح":"اكتب اسم الجهة");return}if(!un){toast("اكتب اسمك");return}if(!ph){toast(BADC);return}if(!don&&!$("ot").value){toast("اختر وقف أو جمعية");$("ot").focus();return}if(byCont(ph)){toast("لديك حساب، ادخل به");return}}
  if(!$("cons").checked){toast("الموافقة على حفظ البيانات مطلوبة");return}
  if(guest){window.open(waLink(TEL0,"طلب "+S.name+"\n"+ASK[svc].replace("؟","")+": "+f+"\n"+(don?"المانح: ":"الجهة: ")+og+(don?"":" ("+$("ot").value+")")+"\nالاسم: "+un+"\nالتواصل: "+(ph.phone||ph.email)),"_blank","noopener");return}
  if(need&&!pwNow){askPw(function(p){pwNow=p;$("ok").click()});return}
  if(busy)return;busy=true;$("ok").disabled=true;
  var usr=u;if(need){usr={id:rid("u"),kind:S.party,name:un,phone:ph.phone||"",email:ph.email||"",org:og,orgType:don?"":$("ot").value,license:"",funcs:["coord"],status:"active",created:now()};if(orgKnown(S.party,og))usr.solo=1}
  var c={id:newCaseId(),svc:svc,ask:f,org:usr.org,orgType:usr.orgType||"",license:usr.license||"",status:"open",seq:0,created:now(),createdBy:usr.id,
   asset:{name:f.length>60?f.slice(0,58)+"…":f,region:"",gov:"",area:"",deed:{no:""},doc:null},auth:{name:usr.name,decisionNo:"",doc:null,status:"fast",at:now()},log:[],asg:{},docs:{},consent:{by:usr.id,at:now()}};
  if(FAST[svc])c.fast=1;
  if(svc==="consult")c.q={text:f};if(svc==="buy")c.bq={mode:"بحث",need:f,budget:0};if(svc==="gov")c.gq={need:""};if(svc==="eff")c.eq={total:0,service:""};if(svc==="hbu")c.hq={use:""};if(svc==="review")c.rq={type:"مراجعة عقد",contractor:"",value:0};if(svc==="oper")c.op={name:""};if(svc==="grant"){c.benef="";c.purpose="";c.cost=0;c.represents="المانح"}
  var keep=ME;assignAll(c);if(need){users[usr.id]=clone(usr);ME=usr.id}ilog(c,"أرسل الطلب");go(c,"quote");
  Promise.resolve(need?makeUser(usr,pwNow).then(function(y){users[y.id]=clone(y);return store.put("nzusers",y)}):null).then(function(){return store.put("nzcases",c)}).then(function(){busy=false;$("toast").classList.remove("on");cases[c.id]=clone(c);try{sessionStorage.setItem("nzs_me",usr.id)}catch(e){}to({k:"done",id:c.id})},
   function(e){busy=false;pwNow="";ME=keep;if(need)delete users[usr.id];if($("ok"))$("ok").disabled=false;toast(denied(e)?SHOW:"لم يصل الطلب، أعد الإرسال")})}}
function askPw(fn){var w=document.querySelector(".wrap"),old=[].slice.call(w.children),b=document.createElement("div");old.forEach(function(x){x.hidden=true});
 b.innerHTML='<h1>كلمة مرور لملفك</h1><div class="four"><label>٨ أحرف على الأقل<input id="pwa" type="password" autocomplete="new-password"></label></div><div class="row"><button id="pwk">إرسال الطلب</button><button class="q" id="pwb">رجوع</button></div>';w.appendChild(b);$("pwa").focus();
 function end(){w.removeChild(b);old.forEach(function(x){x.hidden=false})}
 $("pwb").onclick=end;$("pwk").onclick=function(){var p=$("pwa").value;if(p.length<8){toast("٨ أحرف على الأقل");return}end();fn(p)};$("pwa").onkeydown=function(e){if(e.key==="Enter")$("pwk").click()}}
function renderDone(id){var u=me(),np=u&&!u.pw;side("seal");mode("done");
 $("app").innerHTML='<div class="wrap"><p class="kick">'+esc(id)+'</p><h1>وصل طلبك</h1><p class="lead">نراجعه ونرسل لك عرض الأتعاب، ولا يبدأ العمل إلا بموافقتك عليه.</p>'+(np?'<div class="four"><label>كلمة مرور لملفك<input id="pw1" type="password" autocomplete="new-password"></label></div>':'')+'<div class="row"><button id="ok">'+(np?"حفظ وفتح الملف":"فتح الملف")+'</button></div></div>';
 $("ok").onclick=function(){if(!np)return to({k:"home"});var p=$("pw1").value;if(p.length<8){toast("٨ أحرف على الأقل");return}$("ok").disabled=true;makeUser(clone(u),p).then(function(x){return saveUser(x)}).then(function(){to({k:"home"})},function(){$("ok").disabled=false;toast("لم تُحفظ، أعد المحاولة")})}}

/* ---------- login / register: زر واحد، جوال أو بريد ---------- */
var BADC="اكتب جوالًا سعوديًا أو بريدًا صحيحًا";
function tel0(p){p=digits(p).replace(/^(00)?966/,"");return p&&p.charAt(0)!=="0"?"0"+p:p}
function cont(s){s=String(s||"").trim();if(s.indexOf("@")>=0)return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s)?{email:s.toLowerCase()}:null;var p=tel0(s);return/^05\d{8}$/.test(p)?{phone:p}:null}
function byCont(c){return c&&allUsers().filter(function(u){return u.pw&&(c.email?String(u.email||"").toLowerCase()===c.email:u.phone&&tel0(u.phone)===c.phone)})[0]}
function renderLogin(){side("stone");mode("ask");var u=null;
 $("app").innerHTML='<div class="wrap">'+back()+hd("key",'<h1>الدخول</h1>')+'<div class="four"><label>الجوال أو البريد<input id="lp" inputmode="email" autocomplete="username"></label><label id="lb" hidden>كلمة المرور<input id="lw" type="password" autocomplete="current-password"></label></div><div class="row"><button id="ok">متابعة</button><button class="q" id="fgt" hidden>نسيت كلمة المرور</button>'+(isOwner?'<button class="q" id="adm">الحسابات</button>':'')+'</div></div>';
 bindBack();if($("adm"))$("adm").onclick=function(){to({k:"admin"})};
 function step(x){u=x;$("lb").hidden=!x;$("ok").textContent=x?"دخول":"متابعة";$("fgt").hidden=!x;if(x)$("lw").focus();else $("lw").value=""}
 function go1(){if(!conn())return;
  if(!u){var c=cont($("lp").value);if(!c){toast(BADC);$("lp").focus();return}var x=byCont(c);return x?step(x):to({k:"reg",c:c.email||c.phone})}
  pbk($("lw").value,u.pw.salt).then(function(h){if(h!==u.pw.hash){toast("كلمة المرور غير صحيحة");return}if(u.status!=="active"){toast(u.status==="pending"?"حسابك بانتظار الاعتماد":"الحساب موقوف");return}if(u.pw.tmp)return renderNewPw(u);login(u.id)})}
 $("fgt").onclick=function(){window.open(waLink(TEL0,"السلام عليكم، نسيت كلمة المرور في موقع نظارة، وحسابي مسجّل بـ "+(u.phone||u.email)),"_blank","noopener")};
 $("lp").oninput=function(){if(u)step(null)};$("ok").onclick=go1;$("lp").onkeydown=$("lw").onkeydown=function(e){if(e.key==="Enter")go1()}}
/* كلمة مؤقتة من صاحب الموقع: لا تُفتح بها الملفات حتى يضع صاحبها كلمته */
function renderNewPw(u){side("key");mode("ask");$("app").innerHTML='<div class="wrap">'+hd("key",'<h1>ضع كلمة مرور جديدة</h1>')+'<div class="four"><label>٨ أحرف على الأقل<input id="np" type="password" autocomplete="new-password"></label></div><div class="row"><button id="ok">حفظ ودخول</button></div></div>';$("np").focus();
 $("ok").onclick=function(){var p=$("np").value;if(p.length<8){toast("٨ أحرف على الأقل");return}$("ok").disabled=true;pbk(p,u.pw.salt).then(function(h){if(h===u.pw.hash){$("ok").disabled=false;toast("اختر كلمة غير المؤقتة");return}return makeUser(clone(u),p).then(saveUser).then(function(){login(u.id)})}).catch(function(){if($("ok"))$("ok").disabled=false;toast("لم تُحفظ، أعد المحاولة")})}}
function makeUser(o,pw){var salt=rid("s");return pbk(pw,salt).then(function(h){o.pw={salt:salt,hash:h,alg:"PBKDF2-SHA256-150k"};return o})}
function renderReg(){side("stone");mode("ask");
 $("app").innerHTML='<div class="wrap">'+back()+hd("people",'<h1>تسجيل حساب</h1>')+'<div class="four"><label>جوالك أو بريدك<input id="rp" inputmode="email" autocomplete="username" value="'+esc(view.c||"")+'"></label><label>الصفة<select id="rk">'+Object.keys(KIND).map(function(k){return'<option value="'+k+'">'+KIND[k]+'</option>'}).join("")+'</select></label><label id="ow"><span id="owl">الجهة</span><input id="ro" autocomplete="organization"></label><div id="otw">'+otSel()+'</div><label>اسمك<input id="rn" autocomplete="name"></label><label>كلمة المرور<input id="pw1" type="password" autocomplete="new-password"></label></div><div class="row"><button id="ok">تسجيل</button></div></div>';
 bindBack({k:"login"});
 function upd(){var k=$("rk").value;$("ow").style.display=k==="nazara"?"none":"";$("otw").hidden=k!=="entity";$("owl").textContent=k==="donor"?"المانح":k==="entity"?"الجهة":"المنشأة"}
 $("rk").onchange=upd;upd();
 $("ok").onclick=function(){if(!conn())return;var k=$("rk").value,n=$("rn").value.trim(),o=$("ro").value.trim(),ph=cont($("rp").value),p=$("pw1").value,fs=k==="contractor"?["vendor"]:k==="inspector"?["tech"]:k==="operator"?["operator"]:k==="entity"||k==="donor"?["coord"]:[];
  if(!ph){toast(BADC);return}if(byCont(ph)){toast("لديك حساب، ادخل به");return}if(k!=="nazara"&&!o){toast("اكتب "+$("owl").textContent);return}if(k==="entity"&&!$("ot").value){toast("اختر وقف أو جمعية");return}if(!n){toast("اكتب اسمك");return}if(p.length<8){toast("كلمة المرور ٨ أحرف على الأقل");return}
  var x={id:rid("u"),kind:k,name:n,phone:ph.phone||"",email:ph.email||"",org:k==="nazara"?"نظارة":o,orgType:k==="entity"?$("ot").value:"",funcs:fs,status:APPROVAL[k]?"pending":"active",created:now()};if(!APPROVAL[k]&&orgKnown(k,o))x.solo=1;
  $("ok").disabled=true;makeUser(x,p).then(function(y){return saveUser(y)}).then(function(){if(x.status==="pending"){toast("تم التسجيل، بانتظار اعتماد نظارة");to({k:"home"})}else login(x.id)},function(e){delete users[x.id];if($("ok"))$("ok").disabled=false;toast(denied(e)?SHOW:"لم يُسجّل، أعد المحاولة")})}}

/* ---------- accounts admin (platform owner only) ---------- */
function renderAdmin(){
 if(!isOwner)return to({k:"home"});side("");mode("work");
 var L=allUsers().filter(function(u){return APPROVAL[u.kind]||u.solo}).sort(function(a,b){return(a.status==="pending"||a.solo?0:1)-(b.status==="pending"||b.solo?0:1)});
 var h='<div class="wrap">'+back()+'<h1>الحسابات</h1>';
 var OC=Object.keys(cases).map(function(k){return cases[k]}).filter(function(c){var s=stage(c);return c.status==="open"&&s&&(s[0]==="nazara"||s[0]==="tech")});
 var MISS={};OC.forEach(function(c){var f=stage(c)[1];if(!keeps(c,f))MISS[f]=(MISS[f]||0)+1});
 if(Object.keys(MISS).length)h+='<h2>أدوار بلا موظف</h2><div class="lines">'+Object.keys(MISS).map(function(f){return'<div class="li"><div><b>'+esc(FUNC[f])+'</b><span>ملفات تنتظره: '+ar(MISS[f])+'</span></div></div>'}).join("")+'</div>';
 h+='<h2>الأشخاص</h2>'+(L.length?'<div class="lines">':'<p class="lead">لا حسابات بعد</p>');
 L.forEach(function(u){h+='<div class="li"><div><b>'+esc(u.name)+'</b><span>'+esc(KIND[u.kind])+' · '+esc(u.org)+' · '+esc(u.phone||u.email)+'</span>'+
  (u.kind==="nazara"?'<div class="fn">'+["fo","team","rev","sign","exp"].map(function(f){return'<label class="chk"><input type="checkbox" class="gf" data-u="'+esc(u.id)+'" value="'+f+'"'+(has(u,f)?" checked":"")+'>'+FUNC[f]+'</label>'}).join("")+'</div>':'')+'</div>'+
  (u.status==="pending"?'<button class="q" data-ok="'+esc(u.id)+'">اعتماد</button><button class="q" data-no="'+esc(u.id)+'">رفض</button>':u.status==="active"?(u.solo?'<button class="q" data-jn="'+esc(u.id)+'">اعتماد انضمامه للجهة</button>':'')+(u.kind==="nazara"?'<button class="q" data-ok="'+esc(u.id)+'">حفظ</button>':'')+'<button class="q" data-no="'+esc(u.id)+'">إيقاف</button>':'<button class="q" data-ok="'+esc(u.id)+'">تفعيل</button>')+'</div>'});
 if(L.length)h+='</div>';
 var CU=allUsers().filter(function(u){return u.pw&&u.status==="active"}).sort(function(a,b){return a.org<b.org?-1:1});
 if(CU.length)h+='<h2>كلمات المرور</h2><div class="lines">'+CU.map(function(u){return'<div class="li"><div><b>'+esc(u.name)+'</b><span>'+esc(u.org)+' · '+esc(u.phone||u.email)+'</span></div><button class="q" data-pw="'+esc(u.id)+'">كلمة مؤقتة</button></div>'}).join("")+'</div>';
 $("app").innerHTML=h+'</div>';bindBack();
 function each(s,f){[].forEach.call(document.querySelectorAll(s),f)}
 each("[data-ok]",function(b){b.onclick=function(){var u=clone(users[b.getAttribute("data-ok")]);
  if(u.kind==="nazara"){var fs=[].map.call(document.querySelectorAll('.gf[data-u="'+u.id+'"]:checked'),function(x){return x.value});if(!fs.length){toast("امنح صلاحية واحدة على الأقل");return}
   for(var i=0;i<CONFLICT.length;i++)if(fs.indexOf(CONFLICT[i][0])>=0&&fs.indexOf(CONFLICT[i][1])>=0){toast("«"+FUNC[CONFLICT[i][0]]+"» و«"+FUNC[CONFLICT[i][1]]+"» لا يجتمعان في حساب");return}u.funcs=fs}
  u.status="active";u.approvedAt=u.approvedAt||now();saveUser(u);sweep();toast("تم الحفظ");render(true)}});
 each("[data-pw]",function(b){b.onclick=function(){if(!b.hasAttribute("data-c")){b.setAttribute("data-c","1");b.textContent="تأكيد: تُلغى كلمته الحالية";return}b.disabled=true;var u=clone(users[b.getAttribute("data-pw")]),a=new Uint32Array(1);crypto.getRandomValues(a);var t=String(10000000+a[0]%90000000);
  makeUser(u,t).then(function(x){x.pw.tmp=1;return saveUser(x)}).then(function(){var m="السلام عليكم "+u.name+"\nكلمة المرور المؤقتة لحسابك في موقع نظارة: "+t+"\nيطلب منك الموقع تغييرها عند الدخول.",f=u.phone?waLink("966"+tel0(u.phone).slice(1),m):"mailto:"+u.email+"?subject="+encodeURIComponent("نظارة")+"&body="+encodeURIComponent(m),d=document.createElement("div");d.className="row";d.innerHTML='<b class="ref">'+t+'</b><a class="att" href="'+esc(f)+'" target="_blank" rel="noopener">إرسالها</a>';b.parentNode.replaceChild(d,b)},function(){b.disabled=false;toast("لم تُحفظ، أعد المحاولة")})}});
 each("[data-jn]",function(b){b.onclick=function(){var u=clone(users[b.getAttribute("data-jn")]);delete u.solo;u.approvedAt=now();saveUser(u);toast("تم الاعتماد");render(true)}});
 each("[data-no]",function(b){b.onclick=function(){var u=clone(users[b.getAttribute("data-no")]);u.status=u.status==="pending"?"rejected":"stopped";saveUser(u);sweep();toast(u.status==="rejected"?"رُفض":"أُوقف");render(true)}});
}

/* ---------- home: what is needed from you now ---------- */
function stN(c){return c.status==="closed"?5:stage(c)?stage(c)[3]:4}
function stWord(c){return c.status==="closed"?"مقفل":c.status==="susp"?"معلّق":STN[c.svc][stN(c)]}
function renderHome(u){
 var T=tasks(u),staff=u.kind!=="entity"&&u.kind!=="donor",f=T[0],has1={};T.forEach(function(t){has1[t.c.id]=1});
 var ids=Object.keys(cases).filter(function(id){return visible(u,cases[id])}).sort(function(a,b){return cases[a].created<cases[b].created?1:-1}),rest=ids.filter(function(id){return!has1[id]}),open=rest.filter(function(id){return cases[id].status!=="closed"});
 var pc=f?f.c:open[0]?cases[open[0]]:null;side(staff?"":pc?picOf(pc):"stone");mode(staff?"work":"home");
 var h='<div class="wrap">';
 if(f)h+=hd(stepPi(f.c,f.k),'<p class="kick">المطلوب منك الآن</p><h1>'+esc(taskName(f))+'</h1><p class="lead">'+esc(f.c.asset.name)+(staff?' · '+esc(f.c.org):'')+'</p>')+'<div class="row"><button id="go1">ابدأ</button></div>';
 else h+=hd("receive",'<h1>'+(pc&&!staff?'ملفك لدى نظارة':'لا شيء مطلوب منك')+'</h1><p class="lead">'+(pc?esc(pc.asset.name)+' · '+esc(waitTxt(pc,u)):'')+'</p>');
 if(T.length>1)h+='<h2>بعده</h2>'+list(T.slice(1).map(function(t,i){return["t",i+1,taskName(t),t.c.asset.name+(staff?" · "+t.c.org:""),stepPi(t.c,t.k)]}));
 var EA=[];ids.forEach(function(id){var c=cases[id];if(c.status==="open")expAlerts(c).forEach(function(x){EA.push(["f",id,x.n+" · "+expTxt(x.d),c.asset.name,"license"])})});
 if(EA.length)h+='<h2>تنبيهات</h2>'+list(EA);
 if(rest.length)h+='<h2>'+(T.length?"بقية ملفاتك":"ملفاتك")+'</h2>'+list(rest.map(function(id){var c=cases[id];return["f",id,c.asset.name,SVC[c.svc].name+" · "+stWord(c),SPI[c.svc],wins(stN(c),5,stWord(c))]}));
 if((u.kind==="entity"||u.kind==="donor")&&isActiveAuthOfOrg(u)){var mem=allUsers().filter(function(x){return x.kind===u.kind&&norm(x.org)===norm(u.org)&&x.id!==u.id&&(x.status==="active"||x.status==="stopped"&&!!x.outBy)});
  if(mem.length)h+='<h2>فريق '+esc(u.org)+'</h2><div class="lines">'+mem.map(function(x){return'<div class="li"><div><b>'+esc(x.name)+'</b><span>'+esc(x.phone||x.email)+'</span></div>'+(x.status==="stopped"?'<button class="q" data-mb="'+esc(x.id)+'">إعادة</button>':x.solo?'<button class="q" data-jn="'+esc(x.id)+'">اعتماد انضمامه</button>':'<label class="chk"><input type="checkbox" data-gc="'+esc(x.id)+'"'+(has(x,"coord")?" checked":"")+'>يرسل الطلبات</label>'+(isActiveAuthOfOrg(x)?'':'<button class="q" data-mb="'+esc(x.id)+'">إيقاف</button>'))+'</div>'}).join("")+'</div>'}
 if(!staff&&has(u,"coord"))h+='<div class="row"><button class="q" id="nw">'+ic("plus")+'طلب جديد</button></div>';
 $("app").innerHTML=h+'</div>';
 function open1(t){to({k:"task",id:t.c.id,t:t.k})}
 if($("go1"))$("go1").onclick=function(){open1(f)};if($("nw"))$("nw").onclick=function(){to(u.kind==="donor"?{k:"ask",svc:"grant"}:{k:"pick"})};
 [].forEach.call(document.querySelectorAll("[data-t]"),function(b){b.onclick=function(){open1(T[+b.getAttribute("data-t")])}});
 [].forEach.call(document.querySelectorAll("[data-f]"),function(b){b.onclick=function(){to({k:"case",id:b.getAttribute("data-f")})}});
 [].forEach.call(document.querySelectorAll("[data-jn]"),function(b){b.onclick=function(){orgJoin(b.getAttribute("data-jn"));toast("تم الاعتماد");render(true)}});
 [].forEach.call(document.querySelectorAll("[data-mb]"),function(b){b.onclick=function(){var x=clone(users[b.getAttribute("data-mb")]),off=x.status==="active";if(off&&lastCo(u,x)){toast("لا بد من عضو واحد على الأقل يرسل الطلبات");return}if(off){x.status="stopped";x.outBy=u.id}else{x.status="active";delete x.outBy}saveUser(x);toast(off?"أُوقف":"أُعيد");render(true)}});
 [].forEach.call(document.querySelectorAll("[data-gc]"),function(el){el.onchange=function(){var x=clone(users[el.getAttribute("data-gc")]);if(!el.checked&&lastCo(u,x)){el.checked=true;toast("لا بد من عضو واحد على الأقل يرسل الطلبات");return}x.funcs=(x.funcs||[]).filter(function(z){return z!=="coord"});if(el.checked)x.funcs.push("coord");x.grantedBy=u.id;saveUser(x);toast(el.checked?"تم منح الصلاحية":"تم سحب الصلاحية")}});
}
function waitTxt(c,u){var w=whoWaits(c),s=stage(c);if(u.kind==="nazara"||c.status!=="open"||!s||s[0]!=="nazara"||/^بانتظار تسجيل/.test(w))return w;return"لدى نظارة الآن"+(c.quote&&c.quote.due&&["consult","hbu","review","gov","eff"].indexOf(c.svc)>=0?"، والتسليم "+dateTxt(c.quote.due):"")}
function list(L){return'<div class="lines">'+L.map(function(x){return'<button class="ln s" data-'+x[0]+'="'+esc(x[1])+'">'+pi(x[4])+'<div><b>'+esc(x[2])+'</b><span>'+esc(x[3])+'</span></div>'+(x[5]||"")+arrow()+'</button>'}).join("")+'</div>'}
function picOf(c){var s=stage(c);return c.status==="open"&&s&&s[0]==="owner"&&/^(offer|decision|award|bBuy|gApp|kpiOk|scopeOk|mandate)$/.test(c.stage)?"seal":PIC[c.svc]}
function taskName(t){return t.t.replace(" · معلّق","")}

/* ---------- case view ---------- */
/* ما لم يُجزه المراجع لا يراه غير موظفي نظارة، وأسعار المقاولين لا يراها أحد قبل إقفال الاستقبال */
var DRAFT={study:/^(study|review1)$/,ans:/^(answer|cRev)$/,hs:/^(hStudy|hRev)$/,rv:/^(rStudy|rRev)$/,bst:/^(bStudy|bRev1)$/,nego:/^(bNego|bRev2)$/,gv:/^(gCmp|gRev)$/,eo:/^(eOpts|eRev)$/};
function bidsOpen(c){return c.stage!=="tender"||!!c.opened||(c.bids||[]).length>=(c.invited||[]).length}
function pub(c,u){var v=clone(c),nz=!!u&&u.kind==="nazara";if(!bidsOpen(c)||!nz&&/^(tender|review2)$/.test(c.stage))delete v.bids;if(nz)return v;
 Object.keys(DRAFT).forEach(function(k){if(DRAFT[k].test(c.stage)&&v[k]&&!v[k].okBy)delete v[k]});
 if(/^(opReview|opRev)$/.test(c.stage)&&(v.periods||[]).length)delete v.periods[v.periods.length-1].report;
 if(c.stage==="kpi"||c.stage==="kpiOk"&&u&&u.kind==="operator")delete v.kpis;return v}
function docsOf(c){var d=[["قرار التفويض",c.auth.doc],[c.svc==="grant"?"وثائق الأصل":"الصك",c.asset.doc]];if(c.ans&&c.ans.doc)d.push(["الرأي",c.ans.doc]);if(c.prop&&c.prop.deed&&c.prop.deed!==c.asset.doc)d.push(["صك العقار المرشّح",c.prop.deed]);if(c.bst)d.push(["دراسة الشراء",c.bst.doc]);if(c.nego)d.push(["محضر التفاوض",c.nego.doc]);if(c.buyDec)d.push(["اعتماد الشراء",c.buyDec.doc]);if(c.contract&&c.contract.handover)d.push(["محضر التسليم",c.contract.handover]);if(c.rv)d.push(["تقرير المراجعة",c.rv.doc]);if(c.gv)d.push(["مسودة السياسة "+c.gv.v,c.gv.doc]);if(c.govDec)d.push(["اعتماد السياسة",c.govDec.doc]);if(c.ed)d.push(["البيانات الأساسية",c.ed.doc]);if(c.eo)d.push(["تقرير كفاءة التشغيل",c.eo.doc]);if(c.effMeas)d.push(["تقرير القياس",c.effMeas.doc]);if(c.he)d.push(["أدلة الأصل",c.he.doc]);if(c.hs)d.push(["دراسة أعلى وأفضل استخدام",c.hs.doc]);(c.follows||[]).forEach(function(f,i){d.push(["متابعة فنية "+(i+1),f.doc])});(c.periods||[]).forEach(function(p){d.push(["كشف تحصيل الفترة "+p.no,p.doc]);if(p.report)d.push(["التقرير الدوري "+p.no,p.report])});var nm={};(DOCS[c.svc]||[]).forEach(function(x){nm[x.id]=x.n});Object.keys(c.docs||{}).forEach(function(k){if(c.docs[k])d.push([nm[k]||DN[k]||k,c.docs[k]])});(c.authHist||[]).forEach(function(a){d.push(["تفويض سابق: "+a.name,a.doc])});
 if(c.study)d.push(["الدراسة",c.study.doc]);if(c.decision)d.push(["الرد الموقّع "+c.decision.no,c.decision.doc]);if(c.scope)d.push(["كراسة الطرح",c.scope.doc]);
 (c.bids||[]).forEach(function(b){d.push(["عرض "+b.name,b.doc])});if(c.signer)d.push(["تفويض التوقيع",c.signer.doc]);if(c.contract)d.push(["العقد الموقّع",c.contract.doc]);
 (c.progLog||[]).forEach(function(p){d.push(["تقرير إنجاز "+p.p+"٪",p.doc])});if(c.inspect)d.push(["محضر الفحص",c.inspect.doc]);if(c.ev)d.push(["دليل الإنجاز",c.ev.doc]);
 var seen={};return d.filter(function(x){if(!x[1])return false;var k=x[1].url||x[1].id||x[1].name;if(seen[k])return false;seen[k]=1;return true})}
function facts(c){var r=[["الخدمة",SVC[c.svc].name],["الجهة",c.org],["المخوّل",c.auth.name+" · "+({uploaded:"قيد التحقق",verified:"قيد التفعيل",active:"مفعّل",returned:"معاد",fast:FAST[c.svc]?"يُثبت عند قبول العرض":"يُثبت بقرار المجلس"}[c.auth.status]||"")]];
 if(c.quote){r.push(["الأتعاب",feeTxt(c.quote)]);r.push([durL(c.svc),dayTxt(c.quote.days)]);if(c.quote.due)r.push(["موعد التسليم",dateTxt(c.quote.due)])}
 if(c.asset.region)r.push(["الموقع",c.asset.region+" · "+c.asset.gov]);
 if(c.svc==="consult"){if(c.q&&c.q.text)r.push(["الوصف",c.q.text]);if(c.asset.deed&&c.asset.deed.no)r.push(["الصك",c.asset.deed.no]);if(c.ans)r.push(["الرأي",c.ans.text])}
 if(c.svc==="buy"){r.push(["المطلوب",c.bq.need]);if(c.bq.budget)r.push(["الميزانية",money(c.bq.budget)]);if(c.prop)r.push(["العقار",c.prop.name+" · "+money(c.prop.price)]);if(c.prop&&c.prop.deedInfo){var pi0=c.prop.deedInfo;r.push(["الصك",[pi0.no,pi0.date].filter(Boolean).join(" · ")]);if(pi0.owner)r.push(["المالك في الصك",pi0.owner]);if(c.prop.area)r.push(["المساحة",c.prop.area+" م²"]);if(pi0.bounds)r.push(["الحدود",pi0.bounds])}if(c.permit)r.push(["إذن التفاوض",money(c.permit.cap)+" حتى "+c.permit.until]);if(c.nego)r.push(["العرض النهائي",money(c.nego.price)]);if(c.buyDec)r.push(["اعتماد الشراء",c.buyDec.no])}
 else if(c.svc==="gov"){r.push(["المطلوب",c.gq.need]);if(c.asset.deed&&c.asset.deed.no)r.push(["الصك",c.asset.deed.no]);if(c.govIssued)r.push(["المصفوفة النافذة","إصدار "+c.govIssued.ver+" من "+c.govIssued.eff+": "+c.govIssued.rows.map(function(x){return x.t+" ← "+x.w+(x.s?" ("+x.s+")":"")}).join(" · ")]);else if(c.gv)r.push(["مسودة","إصدار "+c.gv.v+" · لا تغيّر دورًا"])}
 else if(c.svc==="eff"){r.push(["المصروف الإجمالي",(c.ed||c.eq.total)?money(c.ed?c.ed.total:c.eq.total):""]);r.push(["مستوى الخدمة",c.ed?c.ed.service:c.eq.service]);if(c.effDec)r.push(["القرار",c.effDec.label]);if(c.effMeas)r.push(["الوفر الفعلي",money(c.effMeas.save)])}
 else if(c.svc==="hbu"){r.push(["المساحة",c.asset.area?c.asset.area+" م²":""]);if(c.asset.deed&&c.asset.deed.no)r.push(["الصك",c.asset.deed.no]);if(c.hq.use)r.push(["الاستخدام الحالي",c.hq.use]);if(c.hs)r.push(["التوصية",c.hs.rec])}
 else if(c.svc==="review"){r.push(["المطلوب",c.rq.type]);if(c.rq.contractor)r.push(["المقاول",c.rq.contractor]);if(c.rq.value)r.push(["قيمة العقد",money(c.rq.value)]);if(c.rv)r.push(["التوصية",c.rv.rec])}
 else if(c.svc==="consult"){}else if(c.svc==="oper"){r.push(["النوع",c.asset.type]);r.push(["المشغّل",c.op.name?c.op.name+(c.op.uid?" · مؤهل":""):""]);if(c.asset.deed&&c.asset.deed.no)r.push(["الصك",c.asset.deed.no]);if(c.kpis)r.push(["المؤشرات",c.kpis.map(function(k){return k.n+": "+k.t}).join(" · ")]);if(c.period)r.push(["الفترة",String(c.period)])}
 else if(c.svc==="land"){r.push(["المساحة",c.asset.area?c.asset.area+" م²":""]);var dd=c.asset.deed||{};r.push(["الصك",(dd.kind||"")+(dd.no?" · "+dd.no:"")+(dd.date?" · "+dd.date:"")]);if(dd.owner)r.push(["المالك في الصك",dd.owner]);if(dd.bounds)r.push(["الحدود",dd.bounds]);if(c.license)r.push(["ترخيص الجهة",c.license])}else{r.push(["المستفيد",c.benef]);r.push(["نظارة تمثّل",c.represents||"المانح"]);if(c.cost)r.push(["التكلفة التقديرية",money(c.cost)])}
 if(c.decision)r.push(["القرار",c.decision.label]);if(c.award)r.push(["المقاول",c.award.to+" · "+money(c.award.price)]);if(c.contract)r.push(["العقد",c.contract.no]);if(c.progress!=null&&c.svc==="land")r.push(["الإنجاز",c.progress+"٪"]);
 if(c.conditions)r.push(["شروط المنحة",c.conditions]);
 if(onHold(c))r.push(["معلّق",c.hold.note+" · يُستأنف عند: "+c.hold.cond]);
 if(c.consent)r.push(["موافقة معالجة البيانات",fmt(c.consent.at)]);
 if(c.closedAt){var rt=new Date(c.closedAt);rt.setFullYear(rt.getFullYear()+RETAIN_Y);r.push(["حفظ المرفقات حتى",rt.toISOString().slice(0,10)])}
 if(c.linked)r.push(["مرتبط بـ",c.linked.join("، ")]);
 if(c.ask&&c.ask!==c.asset.name&&c.svc!=="consult"&&c.svc!=="buy")r.splice(1,0,["الطلب",c.ask]);
 r=r.filter(function(x){return String(x[1]==null?"":x[1]).replace(/[\s·—:]/g,"")});
 return'<table>'+r.map(function(x){return'<tr><th>'+esc(x[0])+'</th><td>'+esc(x[1])+'</td></tr>'}).join("")+'</table>'}
/* ---------- task screens ---------- */
var CHK=/^(v\d|ol|oo|er)$/;
function aiOk(d,keys){if(!d||!d.ai||!d.ai.checks)return null;var L=d.ai.checks.filter(function(x){return!keys||keys.indexOf(x.k)>=0});if(!L.length)return null;return L.every(function(x){return x.ok})}
function aiPre(c){return{};var p={},st=c.stage;
 if(st==="verify"){var a=aiOk(c.auth.doc,["اسم المخوّل"]);if(a===true)p.v1="نعم";var e=c.auth.doc&&c.auth.doc.ai&&c.auth.doc.ai.exp,n=daysTo(e);if(n!=null)p.v2=n>=0?"نعم":"لا";
  if(c.docs&&c.docs.lf&&c.docs.lf.ai){var l=aiOk(c.docs.lf,["رقم الترخيص"]);if(l===true)p.v7="نعم"}}
 if(st==="decVerify"&&c.pendingDec&&aiOk(c.pendingDec.doc)===true)p.v1="نعم";
 if(st==="signVerify"&&c.signer&&aiOk(c.signer.doc)===true)p.v1="نعم";
 return p}
function blankChecks(c){var p=aiPre(c);Array.prototype.forEach.call(document.querySelectorAll("#app select"),function(sel){if(!CHK.test(sel.id))return;var o=document.createElement("option");o.value="";o.textContent="—";sel.insertBefore(o,sel.firstChild);sel.value="";
  if(p[sel.id]){sel.value=p[sel.id];var t=document.createElement("span");t.className="aim ok";t.textContent="من القراءة الآلية";sel.parentNode.appendChild(t)}})}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("#app #ok,#app #go");if(!b||b.hasAttribute("data-n"))return;
 if(view.k==="task"&&view.id&&cases[view.id]){var U=unresolvedDocs(cases[view.id]);if(U.length&&(me()||{}).kind==="nazara"){e.preventDefault();e.stopPropagation();var o2=$("mm");if(o2)o2.parentNode.removeChild(o2);var bx=document.createElement("div");bx.id="mm";bx.className="ai bad";
  var SRI=0;bx.innerHTML=ic("search")+' <b>بنود لم تطابق أو لم تُقرأ</b><table>'+U.map(function(d){return d.ai.checks.filter(function(x){return!x.ok}).map(function(x){var cf=(d.ai.confirmed||[]).filter(function(y){return y&&y.k===x.k})[0],ix=SRI++;return'<tr><th>'+esc(d.name||"مرفق")+' · '+esc(x.k)+'</th><td>المدخل: <b>'+esc(x.want)+'</b><br>في المرفق: <b>'+esc(x.got||"لم يُقرأ")+'</b>'+(cf?'<br>تبرير '+esc(d.ai.by||"المُدخِل")+': '+esc(cf.why||""):'')+'</td><td><select class="srd" id="srd'+ix+'"><option value="">—</option><option>ما في المرفق</option><option>ما أدخله مقدم الطلب</option></select></td></tr>'}).join("")}).join("")+'</table><div class="grid"><label>نتيجة مراجعتك<input id="srn"></label></div><div class="row"><button id="srok">اعتمد، تابع</button></div>';
  var rw=b.closest(".row")||b;rw.parentNode.insertBefore(bx,rw);toast("راجع البنود قبل الاعتماد");
  $("srok").onclick=function(){var n=$("srn").value.trim(),sels=[].slice.call(document.querySelectorAll("#mm .srd"));if(sels.some(function(x){return!x.value})){toast("اختر المعتمد لكل بند");return}if(!n){toast("اكتب نتيجة مراجعتك");return}var g=cur(cases[view.id]),u=me(),st=FLOW[g.svc][g.stage],rl=st?(FUNC[st[1]]||st[1]):"",k=0;unresolvedDocs(g).forEach(function(d){var ds=d.ai.checks.filter(function(x){return!x.ok}).map(function(x){var v=sels[k++].value;ilog(g,"قرار "+rl+": "+x.k+": المعتمد "+v+" ("+(v==="ما في المرفق"?(x.got||"لم يُقرأ"):x.want)+")");return{k:x.k,want:x.want,got:x.got,decision:v}});d.ai.staffOk={by:u.name,role:rl,decisions:ds,note:n,at:now()}});ilog(g,"نتيجة مراجعة "+rl+": "+n);cases[g.id]=g;putC(g);bx.parentNode.removeChild(bx);b.click()};return}}
 if(view.k==="task"&&view.id&&cases[view.id]&&reader){var D=incompleteDocs(cases[view.id]);if(D.length){e.preventDefault();e.stopPropagation();var old=$("mm");if(old)old.parentNode.removeChild(old);var box=document.createElement("div");box.id="mm";box.className="ai bad";
  box.innerHTML=ic("search")+' <b>'+D.length+' من المرفقات فيها صفحات لم تتضح</b><div class="sub">'+D.map(function(d){return esc(d.name||"مرفق")+': الصفحات '+esc(d.ai.missing.join("، "))}).join("<br>")+'</div><div class="row"><button id="mmr">أعد قراءة الناقص</button><button class="q" id="mms">قرأتها بنفسي</button></div>';
  var row=b.closest(".row")||b;row.parentNode.insertBefore(box,row);toast("راجع الصفحات قبل الاعتماد");
  $("mms").onclick=function(){var g=cur(cases[view.id]),L=incompleteDocs(g);L.forEach(function(d){d.ai.seen={by:(me()||{}).name,at:now()}});ilog(g,"قرأ بنفسه الصفحات التي لم تتضح في "+L.map(function(d){return d.name||"مرفق"}).join("، "));cases[g.id]=g;putC(g);box.parentNode.removeChild(box);b.click()};
  $("mmr").onclick=function(){$("mmr").disabled=true;var g=cur(cases[view.id]),G=incompleteDocs(g);G.reduce(function(p,d){return p.then(function(){return rereadDoc(d).catch(function(){})})},Promise.resolve()).then(function(){var left=incompleteDocs(g).length;ilog(g,"أعاد قراءة الصفحات الناقصة"+(left?"، وبقي "+left+" مرفق غير مكتمل":"، واكتملت القراءة"));cases[g.id]=g;putC(g);render(true)})};return}}var empty=[].filter.call(document.querySelectorAll("#app select"),function(x){return CHK.test(x.id)&&!x.value});
 if(empty.length){e.preventDefault();e.stopPropagation();empty[0].focus();toast("اختر نتيجة كل خانة")}},true);
var F={},B={};
function lead(c){return esc(c.asset.name)+(norm(c.asset.name)===norm(c.org)?'':' · '+esc(c.org))}
function sheet(i,t,n,h){return'<details><summary>'+ic(i)+'<b>'+t+'</b>'+(n?'<span>'+n+'</span>':'')+ic("plus")+'</summary>'+h+'</details>'}
function renderCase(c){
 var u=me();if(!visible(u,c)){return to({k:"home"})}
 var lim=u.kind==="contractor"||u.kind==="inspector"||u.kind==="operator",staff=u.kind!=="entity"&&u.kind!=="donor";try{var sk="nzs_seen_"+c.id+"_"+u.id;if(!sessionStorage.getItem(sk)){sessionStorage.setItem(sk,"1");logAccess(c,"فتح الملف")}}catch(e){}
 side(staff?"":picOf(c));mode(staff?"work":"case");
 var n=stN(c),T=tasks(u).filter(function(t){return t.c.id===c.id}),t=T[0],V=pub(c,u),D=lim?[]:docsOf(V);
 var h='<div class="wrap">'+back()+hd(SPI[c.svc],'<h1>'+esc(c.asset.name)+'</h1><p class="lead">'+esc(SVC[c.svc].name)+' <span class="ref">'+esc(c.id)+'</span></p>')+
  '<ol class="way5">'+STN[c.svc].map(function(s,k){return'<li class="'+(k<n?"d":k===n?"c":"")+'"><i></i><span>'+s+'</span></li>'}).join("")+'</ol>'+
  (c.status==="closed"?'<p class="now">'+esc(c.closeReason||"مقفل")+'</p>':t?'<p class="now">'+esc(taskName(t))+'</p><div class="row"><button id="go1">ابدأ</button></div>':'<p class="now">'+esc(waitTxt(c,u))+'</p>'+(isLate(u,c)?'<div class="row"><button class="q" id="ltb">المشغّل لم يرفع المطلوب</button></div>':'')+(c.stage==="quote"&&!c.quote&&c.status==="open"&&c.createdBy===u.id?'<div class="row"><button class="q" id="wdr">سحب الطلب</button></div>':'')+tellBtn(c,u));
 if(!lim&&c.status==="open")h+=expAlerts(c).map(function(a){return'<div class="ai bad"><b>'+esc(a.n)+'</b> '+esc(expTxt(a.d))+'</div>'}).join("");
 h+='<div class="sheets">';
 if(lim)h+=sheet("data","البيانات","",'<table>'+(c.asset.region?'<tr><th>الموقع</th><td>'+esc(c.asset.region+" · "+c.asset.gov)+'</td></tr>':'')+(c.scope?'<tr><th>النطاق</th><td>'+esc(c.scope.type)+'</td></tr><tr><th>الكراسة</th><td>'+att(c.scope.doc)+'</td></tr>':'')+(V.kpis&&u.kind==="operator"?'<tr><th>المؤشرات</th><td>'+c.kpis.map(function(k){return esc(k.n)+": "+esc(k.t)}).join("<br>")+'</td></tr>':'')+'</table>');
 else{
  h+=sheet("data","البيانات","",facts(V));
  if(D.length)h+=sheet("file","المرفقات",D.length,'<table>'+D.map(function(x){return'<tr><th>'+esc(x[0])+'</th><td>'+att(x[1])+'</td></tr>'}).join("")+'</table>');
  h+=sheet("clock","ما حدث",logOf(c,u).length,'<ul class="tl">'+logOf(c,u).slice().reverse().map(function(x){return'<li class="'+(x.sys?"m":"")+'"><span class="d">'+esc(fmt(x.at))+'</span><span>'+(x.sys?'':'<b>'+esc(x.who)+'</b> ')+esc(x.text)+'</span></li>'}).join("")+'</ul>');
  if(u.kind==="nazara"||isAuth(u,c)){var AC=Object.keys(acc).map(function(k){return acc[k]}).filter(function(x){return x.cid===c.id}).sort(function(a,b){return a.at<b.at?1:-1}).slice(0,40);
   if(AC.length)h+=sheet("eye","سجل الاطلاع",AC.length,'<table>'+AC.map(function(x){return'<tr><th>'+esc(fmt(x.at))+'</th><td>'+esc(x.who)+' · '+esc(x.org)+' · '+esc(x.what)+'</td></tr>'}).join("")+'</table>')}}
 h+='</div>';
 if(!lim&&c.status==="open"&&isOrgUser(u,c)&&!u.solo&&(has(u,"coord")||isAuth(u,c))&&authActive(c)&&!c.authPend&&!c.fast)h+='<div class="row"><button class="q" id="chg">تغيير المخوّل</button>'+(isAuth(u,c)&&/^(sign|bSign)$/.test(c.stage)?'<button class="q" id="chs">تغيير موقّع العقد</button>':'')+'</div><div id="sub"></div>';
 $("app").innerHTML=h+'</div>';bindBack();
 if($("go1"))$("go1").onclick=function(){to({k:"task",id:c.id,t:t.k})};if($("ltb"))$("ltb").onclick=function(){to({k:"task",id:c.id,t:"step"})};
 if($("wdr"))$("wdr").onclick=function(){var w=needWhy("wdr");if(!w)return;var g=cur(c);ilog(g,"سحب الطلب: "+w);close(g,"سحبه مقدم الطلب");saveCase(g,"سُحب الطلب")};
 if($("chs"))$("chs").onclick=function(){$("sub").innerHTML='<div class="grid"><label>موقّع العقد<input id="sn"></label><label>تفويض التوقيع<input type="file" id="sd"></label></div><div class="row"><button id="sok">إرسال</button></div>';
  $("sok").onclick=function(){var n=$("sn").value.trim();if(!n||!hasFile("sd")){toast("الاسم والتفويض مطلوبان");return}
   act("sok",["sd"],function(doc){var g=clone(cases[c.id]);g.signerHist=(g.signerHist||[]).concat([g.signer]);g.signer={name:n,doc:doc,status:"uploaded",at:now(),award:g.award&&g.award.no};ilog(g,"غيّر موقّع العقد إلى "+n);go(g,g.svc==="buy"?"bSV":"signVerify");saveCase(g,"وصل الطلب")})}};
 if($("chg"))$("chg").onclick=function(){$("sub").innerHTML='<div class="grid"><label>المخوّل الجديد<input id="nn"></label><label>رقم القرار<input id="nd"></label><label>القرار الموقّع<input type="file" id="nf"></label></div><div class="row"><button id="nok">إرسال</button></div>';
  $("nok").onclick=function(){var n=$("nn").value.trim(),d=$("nd").value.trim();if(!n||!d||!hasFile("nf")){toast("الاسم والرقم والقرار مطلوبة");return}
   act("nok",["nf"],function(doc){var g=clone(cases[c.id]);g.authPend={name:n,decisionNo:d,doc:doc,status:"uploaded",at:now()};ilog(g,"طلب تغيير المخوّل إلى "+n+" (وصل: "+doc.name+")");sys(g,"جُمّدت قرارات المخوّل حتى التحقق والتفعيل");saveCase(g,"وصل الطلب")})}};
}
/* إبلاغ من عليه الدور: رسالة جاهزة يرسلها موظف نظارة */
function tellBtn(c,u){if(u.kind!=="nazara"||c.status!=="open")return"";var s=stage(c),w=s&&s[0],x=null;
 if(w==="owner")x=s[1]==="auth"&&users[c.auth.uid]||users[c.createdBy];else if(w==="signer")x=c.signer&&users[c.signer.uid];else if(w==="vendor")x=c.award&&users[c.award.uid];else if(w==="operator")x=c.op&&users[c.op.uid];else if(w==="benef")x=allUsers().filter(function(y){return y.kind==="entity"&&!y.solo&&norm(y.org)===norm(c.benef)})[0];
 if(!x)return"";var m="السلام عليكم "+x.name+"\nالمطلوب منكم في ملف «"+c.asset.name+"» ("+c.id+"): "+s[2],h=x.phone?waLink("966"+tel0(x.phone).slice(1),m):x.email?"mailto:"+x.email+"?subject="+encodeURIComponent("نظارة · "+c.id)+"&body="+encodeURIComponent(m):"";
 return h?'<div class="row"><a class="att" href="'+esc(h)+'" target="_blank" rel="noopener">إبلاغ '+esc(x.name)+'</a></div>':""}
function head(c,title,sub){var u=me(),staff=u.kind!=="entity"&&u.kind!=="donor";side(staff?"":picOf(c));mode(staff?"work":"task");
 return'<div class="wrap">'+back()+hd(stepPi(c,view.t),'<h1>'+esc(title)+'</h1><p class="lead">'+(sub?esc(sub):lead(c))+'</p>')+'<div class="body">'}

/* ---------- الوثائق واحدة واحدة بعد قبول العرض ---------- */
function fld(id,l,x){return'<label>'+l+'<input id="'+id+'" '+(x||"")+'></label>'}
function fil(id,l){return'<label>'+l+'<input type="file" id="'+id+'" accept="image/*,application/pdf"></label>'}
var PNUM='data-num="1" inputmode="decimal" step="any"';
var PAPS={land:["deed","wf","lic","more","dec"],hbu:["deed","wf","more"],buy:["bud","lic","more","dec"],gov:["need","deed","wf","lic","more","dec"],oper:["opr","lease","deed","wf","lic","more","dec"],review:["rev","plans","lic","dec"],eff:["cost","lic","more","dec"],grant:["ben","own","gdeed","more","dec"]};
var PMORE={land:["pf","kf","ph","sf","vf","hf"],hbu:["kf","zf","ph","vf"],buy:["dfile","bag","lc","cs","vf","ph"],gov:["gc","lc","cs"],oper:["ph","vf"],eff:["oc","lc","cs"],grant:["dfile","wf","vf","ph","pf","cc","hf"]};
function docName(c,k){if(k==="dfile")return c.svc==="grant"?"وثائق الأصل":"صك العقار";var x=(DOCS[c.svc]||[]).filter(function(d){return d.id===k})[0];return x?x.n:k}
var PAP={
 deed:{t:"أرفق صك الأصل",ids:["dfile"],h:function(c){var L=c.svc==="land"||c.svc==="hbu";return fil("dfile","الصك")+fld("ad","رقم الصك",'inputmode="numeric"')+(L?fld("aa","المساحة م²",PNUM)+regionSel():'')+(c.svc==="hbu"?fld("hu","الاستخدام الحالي"):'')+'<details class="mini"><summary>بقية بيانات الصك</summary><div class="grid">'+fld("dow","المالك")+fld("ddt","تاريخه")+'<label>نوعه<select id="dk"><option>إلكتروني</option><option>ورقي</option></select></label><label>الحدود<textarea id="dbd" rows="2"></textarea></label></div></details>'},
  ok:function(c){return!hasFile("dfile")?"أرفق الصك":!digits($("ad").value)&&($("dk").value!=="ورقي"||c.svc==="hbu")?"اكتب رقم الصك":$("aa")&&!(+$("aa").value>0)?"اكتب المساحة":""},
  put:function(g,d){g.asset.deed={kind:$("dk").value,no:$("ad").value.trim(),date:$("ddt").value.trim(),owner:$("dow").value.trim(),bounds:$("dbd").value.trim(),read:!!(d[0]&&d[0].ai)};g.asset.doc=d[0];if($("aa")){g.asset.area=$("aa").value;g.asset.region=$("rg").value;g.asset.gov=$("gv").value}if($("hu"))g.hq={use:$("hu").value.trim()}}},
 wf:{t:"أرفق صك النظارة",on:function(c){return c.orgType==="وقف"},ids:["wf"],h:function(){return fil("wf","صك النظارة أو الوقفية")},ok:function(){return hasFile("wf")?"":"أرفق صك النظارة"},put:function(g,d){g.docs.wf=d[0]}},
 lic:{t:"رقم ترخيص الجهة",on:function(c){return!c.license&&c.orgType!=="وقف"&&!orgLic(c)},ids:["lf"],h:function(){return fil("lf","الترخيص")+fld("lic","رقمه",'inputmode="numeric"')},ok:function(){return digits($("lic").value)?"":"اكتب رقم الترخيص"},put:function(g,d){g.license=digits($("lic").value);if(d[0])g.docs.lf=d[0]}},
 dec:{t:function(c){return c.svc==="grant"?"أرفق سند التفويض":"أرفق قرار المجلس"},ids:["adf"],h:function(c){return fil("adf",c.svc==="grant"?"سند التفويض":"القرار الموقّع")+fld("adn","رقمه")+fld("aun","المخوّل بالقرار",'value="'+esc(me().name)+'"')},on:function(c){return!(c.svc==="grant"&&c.owns)},ok:function(){return!hasFile("adf")?"أرفق القرار":!$("adn").value.trim()?"اكتب رقم القرار":!$("aun").value.trim()?"اكتب اسم المخوّل":""},put:function(g,d){g.auth={name:$("aun").value.trim(),decisionNo:$("adn").value.trim(),doc:d[0],status:"uploaded",at:now()}}},
 more:{t:"وثائق أخرى، إن وُجدت",on:function(c){return pmore(c).length},ids:function(c){return pmore(c)},h:function(c){return pmore(c).map(function(k){return fil(k,docName(c,k))}).join("")},ok:function(){return""},put:function(g,d,c){pmore(c).forEach(function(k,i){if(!d[i])return;if(k==="dfile")g.asset.doc=d[i];else g.docs[k]=d[i]})},go:"متابعة"},
 bud:{t:"ما ميزانيتك؟",ids:[],h:function(){return fld("bqb","الميزانية (ر.س)",PNUM)},ok:function(){return+$("bqb").value>0?"":"اكتب الميزانية"},put:function(g){g.bq.budget=+$("bqb").value}},
 need:{t:"ما الصلاحيات المطلوب ضبطها؟",ids:[],h:function(){return'<label>الصلاحيات<textarea id="gq" class="grow" rows="1"></textarea></label>'},ok:function(){return $("gq").value.trim()?"":"اكتب الصلاحيات"},put:function(g){g.gq={need:$("gq").value.trim()}}},
 opr:{t:"أرفق عقد التشغيل",ids:["oc"],h:function(){return fil("oc","عقد التشغيل")+fld("opn","المشغّل")+'<label>نوع الأصل<select id="at"><option>مجمع تجاري</option><option>عمارة سكنية</option><option>فندق</option><option>محلات</option><option>مستودعات</option></select></label>'},ok:function(){return!hasFile("oc")?"أرفق عقد التشغيل":!$("opn").value.trim()?"اكتب اسم المشغّل":""},put:function(g,d){g.docs.oc=d[0];g.op={name:$("opn").value.trim()};g.asset.type=$("at").value}},
 lease:{t:"أرفق عقود الإيجار وكشف التحصيل",ids:["lc","cs"],h:function(){return fil("lc","عقود الإيجار")+fil("cs","كشف التحصيل")},ok:function(){return hasFile("lc")&&hasFile("cs")?"":"أرفق العقود والكشف"},put:function(g,d){g.docs.lc=d[0];g.docs.cs=d[1]}},
 rev:{t:"أرفق العقد أو العروض",ids:["rc","rb"],h:function(){return'<label>المطلوب<select id="rt"><option>مراجعة عقد</option><option>مقارنة عروض</option><option>إشراف فني</option></select></label>'+fil("rc","العقد")+fil("rb","العروض")+fld("ctn","المقاول")+fld("cv","قيمة العقد (ر.س)",PNUM)},
  bind:function(){function s(){var b=$("rt").value==="مقارنة عروض";$("rc").closest("label").style.display=b?"none":"";$("rb").closest("label").style.display=b?"":"none";["ctn","cv"].forEach(function(i){$(i).closest("label").style.display=b?"none":""})}$("rt").onchange=s;s()},
  ok:function(){return hasFile($("rt").value==="مقارنة عروض"?"rb":"rc")?"":$("rt").value==="مقارنة عروض"?"أرفق العروض":"أرفق العقد"},put:function(g,d){if(d[0])g.docs.rc=d[0];if(d[1])g.docs.rb=d[1];g.rq={type:$("rt").value,contractor:$("ctn").value.trim(),value:+$("cv").value||0}}},
 plans:{t:"أرفق المخططات",ids:["rd"],h:function(){return fil("rd","المخططات")},ok:function(){return hasFile("rd")?"":"أرفق المخططات"},put:function(g,d){g.docs.rd=d[0]}},
 cost:{t:"كم مصروف التشغيل السنوي؟",ids:["ex"],h:function(){return fil("ex","بيانات المصروف")+fld("eT","الإجمالي (ر.س)",PNUM)+fld("eS","مستوى الخدمة الحالي")},ok:function(){return!hasFile("ex")?"أرفق بيانات المصروف":!(+$("eT").value>0)?"اكتب الإجمالي":!$("eS").value.trim()?"اكتب مستوى الخدمة":""},put:function(g,d){g.docs.ex=d[0];g.eq={total:+$("eT").value,service:$("eS").value.trim()}}},
 own:{t:"من يملك الأصل؟",ids:[],h:function(){return'<label>المالك<select id="ow1"><option value="">—</option><option value="1">أملكه شخصيًا</option><option value="0">تملكه جهة أمثلها</option></select></label>'},ok:function(){return $("ow1").value?"":"اختر المالك"},put:function(g){g.owns=$("ow1").value==="1";if(g.owns)g.auth={name:me().name,decisionNo:"",doc:null,status:"uploaded",self:1,at:now()}}},
 gdeed:{t:"أرفق صك الأصل أو ما يثبت ملكيته",ids:["dfile"],h:function(){return fil("dfile","وثيقة الأصل")},ok:function(){return hasFile("dfile")?"":"أرفق وثيقة الأصل"},put:function(g,d){g.asset.doc=d[0]}},
 ben:{t:"لمن المنحة؟",ids:[],h:function(){return fld("bf","الجهة المستفيدة")+fld("gp","الغرض")+fld("gc","التكلفة التقديرية (ر.س)",PNUM)},ok:function(){return!$("bf").value.trim()?"اكتب الجهة المستفيدة":!$("gp").value.trim()?"اكتب الغرض":""},put:function(g){g.benef=$("bf").value.trim();g.purpose=$("gp").value.trim();g.cost=+$("gc").value||0}}
};
function pmore(c){return(PMORE[c.svc]||[]).filter(function(k){return!(c.docs&&c.docs[k])&&!(k==="dfile"&&c.asset.doc)})}
function papAll(c){return(PAPS[c.svc]||[]).filter(function(k){return(c.pap||[]).indexOf(k)>=0||!PAP[k].on||PAP[k].on(c)})}
function papNext(c){return papAll(c).filter(function(k){return(c.pap||[]).indexOf(k)<0})[0]}
function papTitle(c){var k=papNext(c);return k?(typeof PAP[k].t==="function"?PAP[k].t(c):PAP[k].t):"أكمل الوثائق"}
/* ترخيص سبق أن رفعته الجهة ولم تنته صلاحيته لا يُطلب منها ثانية */
function orgLic(c){return Object.keys(cases).map(function(k){return cases[k]}).filter(function(o){var e=o.docs&&o.docs.lf&&o.docs.lf.ai&&o.docs.lf.ai.exp;return o.id!==c.id&&o.license&&partyOf(o)===partyOf(c)&&norm(o.org)===norm(c.org)&&mix(c,o)&&!(e&&daysTo(e)<0)}).sort(function(a,b){return a.created<b.created?1:-1})[0]}
function papEnd(g){var ol=!g.license&&g.orgType!=="وقف"&&(PAPS[g.svc]||[]).indexOf("lic")>=0&&orgLic(g);if(ol){g.license=ol.license;if(ol.docs&&ol.docs.lf)g.docs.lf=clone(ol.docs.lf);sys(g,"أُخذ ترخيص الجهة من ملفها السابق "+ol.id)}var dk=deedKey(g);if(dk){var same0=[],other=0;Object.keys(cases).forEach(function(id){var o=cases[id];if(o.id!==g.id&&deedKey(o)===dk){if(norm(o.org)===norm(g.org)&&mix(g,o))same0.push(o.id);else other++}});
  if(same0.length){g.linked=same0;sys(g,"رُبط بطلب سابق للجهة نفسها على الصك ذاته: "+same0.join("، "))}
  if(other){g.dupHold={at:now()};inlog(g,"يُراجع رقم الصك قبل المتابعة")}}
 if(FAST[g.svc])startWork(g,FIRST[g.svc]);else go(g,"verify")}
F.papers=function(c){var k=papNext(c),A=papAll(c);return'<div class="four">'+(k?PAP[k].h(c):"")+'</div><div class="row"><button id="ok">'+(k&&PAP[k].go||"إرسال")+'</button>'+wins(A.indexOf(k),A.length)+'</div>'};
B.papers=function(c){var k=papNext(c),P=PAP[k];if(!P)return;bindRegion();if(P.bind)P.bind();
 if(/^(deed|dec|opr|cost)$/.test(k)){var L=[].slice.call(document.querySelector(".four").children,1);L.forEach(function(x){x.hidden=true});$(P.ids[0]).addEventListener("change",function(){L.forEach(function(x){x.hidden=false})})}
 $("ok").onclick=function(){var e=P.ok(c);if(e){toast(e);return}var ids=typeof P.ids==="function"?P.ids(c):P.ids;
  act("ok",ids,function(){var d=[].slice.call(arguments),g=cur(c);g.docs=g.docs||{};P.put(g,d,c);g.pap=(g.pap||[]).concat([k]);var nm=d.filter(Boolean).map(function(x){return x.name}).join("، ");ilog(g,papTitle(c).replace(/^أرفق/,"رفع").replace("؟","")+(nm?" (وصل: "+nm+")":""));
   var nx=papNext(g);if(!nx)papEnd(g);saveCase(g,nx?"وصل":"اكتملت وثائقك",nx?{k:"task",id:g.id,t:"step"}:null)})}};
/* بدء العمل بعد القبول واكتمال الوثائق */
var FIRST={oper:"opCheck",consult:"triage",review:"rLink",buy:"bSearch",gov:"gCmp",eff:"eData",hbu:"hEvid",land:"study",grant:"study"};
function startWork(g,s){if(g.quote&&g.quote.acceptedAt)g.quote.due=workDue(g.quote.days);go(g,s)}
function renderTask(c){
 var u=me(),t=view.t;
 function bye(){view={k:"home"};mark(view,true);return render(true)}
 if(t==="resume"){if(!(c.status==="susp"&&isAuth(u,c)))return bye();
  $("app").innerHTML=head(c,"استئناف الملف")+'<div class="sub">'+esc(c.suspNote||"")+'</div><div class="row"><button id="ok">استئناف</button></div></div></div>';bindBack();
  $("ok").onclick=function(){var g=clone(c);g.status="open";g.decReq=newNo(g,"DEC");ilog(g,"استأنف الملف");sys(g,"صدر طلب قرار جديد "+g.decReq);go(g,"decision");saveCase(g)};return}
 if(t==="pv"||t==="pa"){var p=c.authPend;if(!p||!tasks(u).some(function(x){return x.c.id===c.id&&x.k===t}))return bye();
  $("app").innerHTML=head(c,t==="pv"?"تحقق من تغيير المخوّل":"فعّل المخوّل الجديد")+'<table><tr><th>الحالي</th><td>'+esc(c.auth.name)+'</td></tr><tr><th>الجديد</th><td>'+esc(p.name)+'</td></tr><tr><th>رقم القرار</th><td>'+esc(p.decisionNo)+'</td></tr><tr><th>القرار</th><td>'+att(p.doc)+'</td></tr></table>'+aiBox(p.doc)+
   (t==="pv"?'<div class="row"><button id="ok">مطابق</button><button class="q" id="no">إعادة للجهة</button></div>':acctSel(c,p.name)+'<div class="row"><button id="ok">تفعيل</button></div>')+'</div></div>';bindBack();
  if(t==="pv"){$("ok").onclick=function(){var g=clone(c);g.authPend.status="verified";g.authPend.verifiedBy=u.id;ilog(g,"تحقق من قرار تغيير المخوّل");saveCase(g)};
   $("no").onclick=function(){var w=needWhy("no");if(!w)return;var g=clone(c);ilog(g,"أعاد طلب تغيير المخوّل: "+w);delete g.authPend;sys(g,"رُفعت التجميدات");saveCase(g,"تمت الإعادة")}}
  else $("ok").onclick=function(){if(!acOk(c.authPend.name,"لم يسجّل المخوّل الجديد بعد"))return;orgJoin($("au").value);var g=clone(c),old=g.auth;g.authPend.uid=$("au").value;old.stoppedAt=now();old.status="stopped";g.authHist=g.authHist||[];g.authHist.push(old);var nw=g.authPend;nw.status="active";nw.activatedAt=now();g.auth=nw;delete g.authPend;
   ilog(g,"فعّل "+nw.name+acWho(nw.name)+" وأوقف "+old.name+"، وقراراته السابقة باقية باسمه");
   var s=stage(g);if(g.status==="open"&&s&&s[0]==="owner"&&s[1]==="auth"){var o=g.decReq||"";g.reqHist=g.reqHist||[];if(o)g.reqHist.push(o);g.decReq=newNo(g,"DEC");sys(g,"أُعيد إصدار الطلب المعلّق"+(o?" "+o:"")+" برقم "+g.decReq+" إلى "+nw.name)}
   saveCase(g,"فُعّل")};
  return}
 if(t==="bid"){if(!(c.stage==="tender"&&!c.opened&&u.kind==="contractor"&&(c.invited||[]).indexOf(u.id)>=0))return bye();
  $("app").innerHTML=head(c,"قدّم عرضك")+'<table><tr><th>النطاق</th><td>'+esc(c.scope.type)+'</td></tr><tr><th>الكراسة</th><td>'+att(c.scope.doc)+'</td></tr><tr><th>الموقع</th><td>'+esc(c.asset.region+" · "+c.asset.gov)+(c.asset.area?' · '+esc(c.asset.area)+' م²':'')+'</td></tr></table><div class="grid"><label>السعر (ر.س)<input id="bp" data-num="1" inputmode="decimal" step="any"></label><label>المدة (شهر)<input id="bm" data-num="1" inputmode="decimal" step="any"></label><label>العرض<input type="file" id="bfile"></label></div>'+
  '<label>هل منشأتك مرتبطة بملّاك نظارة أو مديريها؟<select id="bl"><option value="">—</option><option value="0">غير مرتبطة</option><option value="1">مرتبطة</option></select></label><div class="row"><button id="ok">إرسال</button></div></div></div>';bindBack();
  $("ok").onclick=function(){var p=+$("bp").value,m=+$("bm").value;if(!(p>0)||!(m>0)||!hasFile("bfile")){toast("السعر والمدة والعرض مطلوبة");return}if(!$("bl").value){toast("بيّن ارتباط منشأتك بنظارة");return}
   act("ok",["bfile"],function(doc){var g=clone(cases[c.id]);g.bids=g.bids||[];if(g.bids.some(function(b){return b.uid===u.id})){toast("عرضك واصل");return}
    var lk=$("bl").value==="1";if(!lk)sys(g,"أقرّ "+u.org+" بأن منشأته غير مرتبطة بملّاك نظارة ولا مديريها");g.bids.push({uid:u.id,name:u.org,price:p,months:m,linked:lk,doc:doc,at:now()});ilog(g,"قدّم عرضًا (وصل: "+doc.name+")");if(lk)g.exc=(g.exc||[]).filter(function(y){return y!==u.id}).concat([u.id]);if(lk)sys(g,"استُبعد عرض "+u.org+" لإفصاحه عن ارتباط");saveCase(g,"وصل عرضك")})};return}
 if(!canDo(u,c))return bye();
 var s=stage(c);
 if((s[0]==="nazara"||s[0]==="tech")&&!c.asg[s[1]]){var ga=cur(c);assign(ga,s[1]);if(ga.asg[s[1]]!==u.id)return bye();cases[ga.id]=c=ga;putC(ga)}
 if(onHold(c)){$("app").innerHTML=head(c,s[2])+holdView(c)+'</div></div>';bindBack();$("rsb").onclick=function(){var m=$("rsm").value.trim();if(!m){toast("اكتب ما تحقق من الشرط");return}var g=cur(c);if(!onHold(g)){toast("غير معلّق");return}g.holdHist=(g.holdHist||[]).concat([{no:g.hold.no,note:g.hold.note,cond:g.hold.cond,at:g.hold.at,stage:g.hold.stage,done:m,resumedAt:now(),by:u.name}]);ilog(g,"استأنف القرار ("+g.hold.no+"): "+m);delete g.hold;saveCase(g,"تم الاستئناف")};return}
 $("app").innerHTML=(GD[c.stage]&&c.hs?head(c,GT[gStep(c)],s[2]+" · "+c.asset.name):head(c,c.stage==="papers"?papTitle(c):ttl(u,c)))+(F[c.stage]?F[c.stage](c,u):"")+'</div></div>';bindBack();blankChecks(c);if(B[c.stage])B[c.stage](c,u);
}
function lv(id,v){return'<select id="'+id+'"><option value="">—</option>'+LV.map(function(x){return'<option'+(x===v?' selected':'')+'>'+x+'</option>'}).join("")+'</select>'}
function authRow(c){if(c.auth.self)return'<table><tr><th>المانح</th><td>'+esc(c.auth.name)+' · يملك الأصل</td></tr><tr><th>وثيقة الأصل</th><td>'+att(c.asset.doc)+'</td></tr></table>'+aiBox(c.asset.doc);return'<table><tr><th>المخوّل</th><td>'+esc(c.auth.name)+'</td></tr><tr><th>رقم القرار</th><td>'+esc(c.auth.decisionNo)+'</td></tr><tr><th>القرار</th><td>'+att(c.auth.doc)+'</td></tr></table>'+aiBox(c.auth.doc)}
function cur(c){return clone(cases[c.id])}

/* verify */
function deedRow(c){var d=c.asset.deed||{};return'<table><tr><th>الجهة</th><td>'+esc(c.org)+(c.license?' · ترخيص '+esc(c.license):'')+' <a class="att" href="'+NCNP+'" target="_blank" rel="noopener">'+ic("search")+' دليل الكيانات</a></td></tr><tr><th>الصك</th><td>'+esc(d.kind||"")+(d.no?' · '+esc(d.no):'')+(d.owner?' · '+esc(d.owner):'')+' '+att(c.asset.doc)+'</td></tr></table>'+aiBox(c.asset.doc)}
function dupBox(c){if(!c.dupHold)return"";var dk=deedKey(c),ids=Object.keys(cases).filter(function(id){return id!==c.id&&deedKey(cases[id])===dk&&norm(cases[id].org)!==norm(c.org)});
 return'<div class="ai bad">'+ic("search")+' <b>الصك نفسه في طلب لجهة أخرى</b><div class="sub">للمراجعة · '+esc(ids.join("، "))+'</div>'+(c.dupHold.ok?'<div class="sub">روجع: '+esc(c.dupHold.note||"")+'</div>':'<div class="grid"><label>نتيجة المراجعة<input id="dpn" placeholder="مثال: بيع بعد الطلب السابق"></label></div>')+'</div>'}
var SVCKW={land:/تطوير|بناء|إنشاء|تعمير/,buy:/شراء|تملّك|تملك|اقتناء/,oper:/تشغيل|إشراف/,consult:/استشار|رأي/,review:/مراجع|مقاول|عقد/,grant:/منح|منحة|تبرع|هبة/,gov:/حوكمة|صلاحي|سياسة|مصفوفة/,eff:/كفاءة|تشغيل/,hbu:/استخدام|دراسة/};
function scopeBox(c){if(c.auth.self)return"";var d=c.auth&&c.auth.doc,a=d&&d.ai,sc=a&&a.fields&&a.fields["حدود التفويض"],kw=SVCKW[c.svc];if(!a)return"";if(!sc)return'<div class="ai bad">'+ic("search")+' <b>نطاق التفويض لم يُقرأ</b></div>';if(kw&&!kw.test(sc))return'<div class="ai bad">'+ic("search")+' <b>نطاق التفويض لا يشمل «'+esc(SVC[c.svc].name)+'»</b><div class="sub">في القرار: '+esc(sc)+'</div></div>';return""}
F.verify=function(c){return dupBox(c)+scopeBox(c)+authRow(c)+(c.svc==="land"?deedRow(c):"")+(c.svc==="oper"?'<table><tr><th>الجهة</th><td>'+esc(c.org)+(c.license?' · ترخيص '+esc(c.license):'')+' <a class="att" href="'+NCNP+'" target="_blank" rel="noopener">'+ic("search")+' دليل الكيانات</a></td></tr><tr><th>المشغّل</th><td>'+esc(c.op.name)+'</td></tr><tr><th>الصك</th><td>'+esc(c.asset.deed.no||"—")+' '+att(c.asset.doc)+'</td></tr></table>'+aiBox(c.asset.doc):"")+docsRow(c)+(c.svc==="grant"?'<table><tr><th>المستفيد</th><td>'+esc(c.benef)+'</td></tr><tr><th>الغرض</th><td>'+esc(c.purpose)+'</td></tr></table>':'')+
 '<div class="grid"><label>'+(c.auth.self?'الاسم يطابق المالك في الوثيقة':'الاسم يطابق القرار')+'<select id="v1"><option>نعم</option><option>لا</option></select></label><label>'+(c.auth.self?'وثيقة الملكية سارية':'القرار ساري')+'<select id="v2"><option>نعم</option><option>لا</option></select></label><label>'+(c.auth.self?'هوية المانح ثابتة':'التفويض يشمل «'+esc(SVC[c.svc].name)+'»')+'<select id="v0"><option>نعم</option><option>لا</option></select></label><label>'+(c.auth.self?'الأصل بلا رهن ولا إيقاف':'صادر ممن يملكه')+'<select id="v3"><option>نعم</option><option>لا</option></select></label>'+
 '<label>ضمن نطاق نظارة<select id="v4"><option>نعم</option><option>لا</option></select></label>'+(c.svc!=="grant"?'<label>'+(c.orgType==="وقف"?'الوقف مسجّل لدى الهيئة العامة للأوقاف':'الجهة مرخّصة في الدليل')+'<select id="v7"><option>نعم</option><option>لا</option></select></label>':'')+(c.svc==="land"?'<label>الصك ساري في ناجز بلا رهن ولا إيقاف<select id="v8"><option>نعم</option><option>لا</option></select></label>':'')+(c.svc==="oper"?'<label>عقد التشغيل نافذ والأصل مؤجّر<select id="v9"><option>نعم</option><option>لا</option></select></label>':'')+
 (c.svc==="grant"?'<label>نظارة تمثّل<select id="v6"><option>المانح وحده</option><option>المستفيد أيضًا</option></select></label><label>المستفيد أو المنفّذ مرتبط بنظارة<select id="v5"><option>لا</option><option>نعم</option></select></label>':'<label>تعارض مصالح<select id="v5"><option>لا</option><option>نعم</option></select></label>')+
 '</div><div class="row"><button id="ok">مطابق</button><button class="q" id="ret">إعادة للجهة</button><button class="q" id="cl">اعتذار</button></div>'};
B.verify=function(c,u){
 $("ok").onclick=function(){if(["v0","v1","v2","v3","v4"].some(function(i){return $(i).value!=="نعم"})||$("v5").value!=="لا"||($("v6")&&$("v6").value!=="المانح وحده")||($("v7")&&$("v7").value!=="نعم")||($("v8")&&$("v8").value!=="نعم")||($("v9")&&$("v9").value!=="نعم")){toast("النتيجة غير مطابقة: أعد أو اعتذر");return}
  if(c.dupHold&&!c.dupHold.ok&&!($("dpn")&&$("dpn").value.trim())){toast("اكتب نتيجة مراجعة تكرار الصك");return}
  var g=cur(c);if(g.dupHold&&!g.dupHold.ok){g.dupHold.ok=true;g.dupHold.note=$("dpn").value.trim();g.dupHold.by=u.id;inlog(g,"راجع تكرار الصك: "+g.dupHold.note)}g.auth.status="verified";g.auth.verifiedBy=u.id;if(g.svc==="grant")g.represents="المانح وحده";ilog(g,"تحقق من التفويض والنطاق"+(g.svc==="grant"?" وصفة التمثيل":" وترخيص الجهة وسريان الصك")+": مطابق");if(g.svc==="land"&&g.asset.deed&&g.asset.deed.kind==="ورقي")sys(g,"التوصية: تحديث الصك الورقي إلى إلكتروني قبل أي تطوير");go(g,"activate");saveCase(g)};
 $("ret").onclick=function(){var w=needWhy("ret");if(!w)return;var g=cur(c);g.auth.status="returned";g.auth.retNote=w;ilog(g,"أعاد التفويض للجهة: "+w);go(g,"reg");saveCase(g,"تمت الإعادة")};
 $("cl").onclick=function(){var w=needWhy("cl");if(!w)return;var g=cur(c);ilog(g,"اعتذر عن الطلب: "+w);close(g,$("v4").value!=="نعم"?"خارج نطاق نظارة":"تعارض يمنع القبول");saveCase(g,"تم إقفال الملف")}};
F.reg=function(c){if(c.auth.self)return'<div class="note">أعادته نظارة'+(c.auth.retNote?': '+esc(c.auth.retNote):'')+'</div><div class="grid"><label>وثيقة ملكية الأصل<input type="file" id="af"></label></div><div class="row"><button id="ok">إرسال</button></div>';return'<div class="note">أعادته نظارة'+(c.auth.retNote?': '+esc(c.auth.retNote):' لعدم المطابقة')+'</div><div class="grid"><label>المخوّل<input id="an" value="'+esc(c.auth.name)+'"></label><label>رقم القرار<input id="ad" value="'+esc(c.auth.decisionNo)+'"></label><label>القرار الموقّع<input type="file" id="af"></label></div><div class="row"><button id="ok">إرسال</button></div>'};
B.reg=function(c){$("ok").onclick=function(){if(!hasFile("af")){toast(c.auth.self?"أرفق الوثيقة":"أرفق القرار");return}
 if(c.auth.self){act("ok",["af"],function(doc){var g=cur(c);g.docHist=(g.docHist||[]).concat([g.asset.doc]);g.asset.doc=doc;g.auth.status="uploaded";g.auth.at=now();delete g.auth.retNote;ilog(g,"أعاد رفع وثيقة الملكية (وصل: "+doc.name+")");go(g,"verify");saveCase(g)});return}
 var an=$("an").value.trim(),ad=$("ad").value.trim();
 act("ok",["af"],function(doc){var g=cur(c);g.authHist=g.authHist||[];g.authHist.push(g.auth);g.auth={name:an||c.auth.name,decisionNo:ad||c.auth.decisionNo,doc:doc,status:"uploaded",at:now()};ilog(g,"أعاد رفع التفويض (وصل: "+doc.name+")");go(g,"verify");saveCase(g)})}};
function acctSel(c,name){var L=orgUsers(c),m=L.filter(function(u){return!u.solo&&nm(u.name)===nm(name)});if(!L.length)return'<div class="note">لم يسجّل المخوّل حسابًا بعد</div>';
 return'<label>حساب المخوّل<select id="au">'+(m[0]?'':'<option value="">'+(L.some(function(u){return nm(u.name)===nm(name)})?'اختر بعد التحقق':'لم يسجّل '+esc(name)+' بعد')+'</option>')+L.map(function(u){return'<option value="'+esc(u.id)+'"'+(m[0]&&m[0].id===u.id?" selected":"")+'>'+esc(u.name)+' · '+esc(u.phone||u.email)+(u.solo?' · تحقق من انضمامه':'')+'</option>'}).join("")+'</select></label>'}
function orgJoin(id){var x=users[id];if(x&&x.solo){x=clone(x);delete x.solo;x.approvedAt=now();saveUser(x)}}
 /* عرض الأتعاب */
var COI="لا يدخل ملّاك نظارة ولا مديروها ولا أي منشأة مرتبطة بهم في أي طرح تديره نظارة";
function coiT(q){return q.coi?'<tr><th>تعارض المصالح</th><td>'+esc(q.coi)+'</td></tr>':""}
function monTxt(n){n=+n;return n===1?"شهر":n===2?"شهران":ar(n)+(n>=3&&n<=10?" أشهر":n%1?" شهر":" شهرًا")}
function durL(svc){return svc==="land"||svc==="buy"||svc==="grant"?"مدة الدراسة":svc==="oper"?"مدة التجهيز":"مدة التسليم"}
function ar(n){return Number(n).toLocaleString("ar-SA")}
function dayTxt(n){return n===1?"يوم عمل واحد":n===2?"يوما عمل":ar(n)+(n<=10?" أيام عمل":" يوم عمل")}
function dateTxt(d){try{return new Date(d+"T12:00:00").toLocaleDateString("ar-SA-u-ca-gregory",{day:"numeric",month:"long",year:"numeric"})}catch(e){return d}}
function feeTxt(q){return q.fee?money(q.fee)+" · "+q.vat:"بلا أتعاب"}
function today(){var d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
function workDue(n){var d=new Date();d.setHours(12,0,0,0);while(n>0){d.setDate(d.getDate()+1);if(d.getDay()!==5&&d.getDay()!==6)n--}return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
function opt(L,v){return L.map(function(x){return'<option'+(x===v?" selected":"")+'>'+x+'</option>'}).join("")}
function quoteForm(c){var q=c.quote||{};return(c.quoteNote?'<div class="note">'+esc(c.quoteNote)+'</div>':'')+'<h2>عرض الأتعاب</h2><div class="grid"><label>الأتعاب (ر.س)<input id="qfee" data-num="1" inputmode="decimal" min="0" step="any" value="'+esc(q.fee==null?"":q.fee)+'"></label><label>الضريبة<select id="qvat">'+opt(QVAT,q.vat)+'</select></label><label>'+durL(c.svc)+' (يوم عمل)<input id="qday" data-num="1" inputmode="decimal" min="1" step="1" value="'+esc(q.days||"")+'"></label><label>الدفع<select id="qpay">'+opt(QPAY,q.pay)+'</select></label><label>العرض سارٍ حتى<input id="quntil" type="date" min="'+today()+'" value="'+esc(q.until||workDue(10))+'"></label></div><label>المخرج<textarea id="qout" rows="2">'+esc(q.out||QOUT[c.svc]||"")+'</textarea></label>'}
function readQuote(g){var f=$("qfee").value,d=+$("qday").value,o=$("qout").value.trim(),t=$("quntil").value;if(f===""||!(+f>=0)){toast("اكتب الأتعاب");return false}if(!(d>=1)||d%1){toast("اكتب المدة بأيام العمل");return false}if(!t||t<today()){toast("حدّد تاريخ سريان العرض");return false}if(!o){toast("اكتب المخرج");return false}
 if(g.quote)g.quoteHist=(g.quoteHist||[]).concat([g.quote]);g.quote={no:newNo(g,"QT"),fee:+f,vat:$("qvat").value,days:d,pay:$("qpay").value,until:t,out:o,coi:COI,by:me().name,at:now()};delete g.quoteNote;return true}
function quoteT(c){var q=c.quote;if(!q)return"";return'<table><tr><th>العرض</th><td>'+esc(q.no)+'</td></tr><tr><th>المخرج</th><td>'+esc(q.out)+'</td></tr><tr><th>الأتعاب</th><td><b>'+esc(feeTxt(q))+'</b></td></tr>'+(q.fee?'<tr><th>الدفع</th><td>'+esc(q.pay)+'</td></tr>':'')+'<tr><th>'+durL(c.svc)+'</th><td>'+dayTxt(q.days)+(c.svc==="consult"?' من القبول':' من اكتمال الوثائق')+'</td></tr><tr><th>سارٍ حتى</th><td>'+esc(dateTxt(q.until))+'</td></tr>'+coiT(q)+'</table>'}
function quoteLive(c){if(c.quote&&!c.quote.acceptedAt&&c.quote.until<today()){toast("انتهى العرض، اطلب تعديله");return false}return true}
function quoteAccept(g){if(!g.quote||g.quote.acceptedAt)return;g.quote.acceptedAt=now();g.quote.acceptedBy=me().name;g.quote.acceptedUid=me().id;ilog(g,"قبل عرض الأتعاب "+g.quote.no+": "+feeTxt(g.quote))}
function quoteAmend(g,w,to){if(g.quote){delete g.quote.acceptedAt;delete g.quote.due}g.quoteNote="طلب العميل تعديل العرض: "+w;ilog(g,"طلب تعديل العرض"+(g.quote?" "+g.quote.no:"")+": "+w);go(g,to)}
F.quote=function(c){var L=c.svc==="consult"?orgOpen(c):[];var don=partyOf(c)==="donor";return(c.svc==="consult"?qBox(c):'<table><tr><th>الخدمة</th><td>'+esc(SVC[c.svc].name)+'</td></tr><tr><th>الطلب</th><td><b>'+esc(c.ask||c.asset.name)+'</b></td></tr></table>')+'<table><tr><th>'+(don?'المانح':'الجهة')+'</th><td>'+esc(c.org)+(don?'':c.orgType==="وقف"?' · وقف':' <a class="att" href="'+NCNP+'" target="_blank" rel="noopener">دليل الكيانات</a>')+'</td></tr></table><div class="grid"><label>'+(don?'تحققت من المانح':'تحققت من الجهة')+'<select id="v7"><option>نعم</option><option>لا</option></select></label><label>تعارض ظاهر من الطلب<select id="v5"><option>لا</option><option>نعم</option></select></label></div>'+quoteForm(c)+
 '<div class="row"><button id="ok">إرسال العرض</button><button class="q" id="no">اعتذار</button></div>'+(L.length?'<div class="grid"><label>ملف قائم للجهة<select id="tf">'+L.map(function(o){return'<option value="'+esc(o.id)+'">'+esc(o.id)+' · '+esc(o.asset.name)+'</option>'}).join("")+'</select></label></div><div class="row"><button class="q" id="rfb">إحالة إليه</button></div>':'')};
B.quote=function(c){$("ok").onclick=function(){if($("v7").value!=="نعم"||$("v5").value!=="لا"){toast("النتيجة لا تسمح بعرض: اعتذر");return}var g=cur(c);if(!readQuote(g))return;ilog(g,"أرسل عرض الأتعاب "+g.quote.no+": "+feeTxt(g.quote)+" · "+dayTxt(g.quote.days));go(g,"offer");saveCase(g,"تم إرسال العرض")};
 $("no").onclick=function(){var w=needWhy("no");if(!w)return;var g=cur(c);ilog(g,"اعتذر عن الطلب: "+w);close(g,"اعتذار نظارة: "+w);saveCase(g,"تم إقفال الملف")};
 if($("rfb"))$("rfb").onclick=function(){var t=cur(cases[$("tf").value]),g=cur(c);t.consults=(t.consults||[]).concat([{id:g.id,subject:g.asset.name,at:now()}]);ilog(t,"أُحيلت إليه الاستشارة "+g.id+": "+g.asset.name);cases[t.id]=t;putC(t);g.linked=[t.id];ilog(g,"أحال الاستشارة إلى الملف القائم "+t.id);close(g,"أُحيلت إلى الملف "+t.id);saveCase(g,"تمت الإحالة")}};
F.offer=function(c){return feeBig(c)+(c.svc==="consult"?fil("qx",'مستند مرتبط <span class="sub">(إن وُجد)</span>'):'')+'<label class="chk"><input type="checkbox" id="ofa">أنا مخوّل بقبول هذا العرض عن '+esc(c.org)+'</label><div class="row"><button id="ok">قبول العرض</button><button class="q" id="am">طلب تعديل</button><button class="q" id="no">رفض</button></div>'};
function feeBig(c){var q=c.quote;return'<div class="fee"><div><b>'+(q.fee?Number(q.fee).toLocaleString("ar-SA"):"بلا أتعاب")+'</b> <span>'+(q.fee?'ر.س · '+esc(q.vat):'')+'</span></div><div><b>'+ar(q.days)+'</b> <span>'+dayTxt(q.days).replace(/^[٠-٩٬]+\s*/,"")+'</span></div></div><table><tr><th>المخرج</th><td>'+esc(q.out)+'</td></tr>'+(q.fee?'<tr><th>الدفع</th><td>'+esc(q.pay)+'</td></tr>':'')+'<tr><th>سارٍ حتى</th><td>'+esc(dateTxt(q.until))+'</td></tr>'+coiT(q)+'</table>'}
B.offer=function(c,u){$("ok").onclick=function(){if(!quoteLive(c))return;if(!$("ofa").checked){toast("أكّد أنك مخوّل بالقبول");return}
 act("ok",c.svc==="consult"?["qx"]:[],function(qx){var g=cur(c);ilog(g,"أقرّ بأنه مخوّل بقبول العرض عن "+g.org);quoteAccept(g);if(qx){g.docs=g.docs||{};g.docs.qx=qx}
  if(FAST[g.svc])g.auth={name:u.name,decisionNo:"",doc:null,uid:u.id,status:"active",activatedAt:now(),at:now(),declared:1};
  if(g.svc==="consult")startWork(g,"answer");else go(g,"papers");saveCase(g,"تم قبول العرض",g.svc==="consult"?null:{k:"task",id:g.id,t:"step"})})};
 $("am").onclick=function(){var w=needWhy("am");if(!w)return;var g=cur(c);quoteAmend(g,w,"quote");saveCase(g,"تم الإرسال")};
 $("no").onclick=function(){var w=needWhy("no");if(!w)return;var g=cur(c);ilog(g,"رفض العرض: "+w);close(g,"لم يُقبل عرض الأتعاب");saveCase(g,"تم إقفال الملف")}};
F.activate=function(c){var q=c.quote&&c.quote.acceptedAt;return authRow(c)+acctSel(c,c.auth.name)+(q?quoteT(c):quoteForm(c))+'<div class="row"><button id="ok"'+(orgUsers(c).length?'':' disabled')+'>'+(q?'تفعيل':'تفعيل وإرسال العرض')+'</button></div>'};
B.activate=function(c){$("ok").onclick=function(){if(!acOk(c.auth.name,"لم يسجّل المخوّل بعد"))return;var g=cur(c),q=g.quote&&g.quote.acceptedAt;if(!q&&!readQuote(g))return;g.auth.uid=$("au").value;g.auth.status="active";g.auth.activatedAt=now();orgJoin(g.auth.uid);
 if(q){ilog(g,"فعّل المخوّل "+g.auth.name+acWho(g.auth.name)+" وقبل التكليف عن نظارة");if(g.quote.acceptedUid===g.auth.uid)startWork(g,firstOf(g));else go(g,"mandate");saveCase(g);return}ilog(g,"فعّل المخوّل "+g.auth.name+acWho(g.auth.name)+" وقبل التكليف عن نظارة، وأرسل عرض الأتعاب "+g.quote.no+": "+feeTxt(g.quote));go(g,"mandate");saveCase(g)}};
function firstOf(g){return g.svc==="buy"&&g.prop?"bParties":FIRST[g.svc]}
F.mandate=function(c){return'<table><tr><th>التكليف</th><td>'+(c.svc==="oper"?"الإشراف على المشغّل، وذلك بقياس ما تم الاتفاق عليه وتقرير دوري":c.svc==="consult"?"رأي في الموضوع المطلوب فقط، أو إحالته إلى ملف قائم":c.svc==="review"?(c.rq.type+" وتوصية، دون تنفيذ"):c.svc==="buy"?"دراسة وتفاوض في حدود إذنك فقط، دون شراء أو عربون قبل اعتمادك":c.svc==="gov"?"مقارنة الصلاحيات القائمة بالمقترحة، ومصفوفة لا تنفذ إلا بعد اعتمادك":c.svc==="eff"?"تقرير مراجعة لكفاءة التشغيل فقط، دون شهادة أو ضمان":c.svc==="hbu"?"دراسة أعلى وأفضل استخدام للأصل":c.svc==="grant"?"دراسة المنحة والتوصية، ومتابعة شروطها":"دراسة خيارات الأرض والتوصية، ومتابعة التنفيذ")+'</td></tr><tr><th>'+(c.svc==="oper"?"التشغيل اليومي":["consult","review","buy","gov","eff","hbu","grant"].indexOf(c.svc)>=0?"القرار":"المنفّذ")+'</th><td>'+(c.svc==="oper"?"المشغّل، ونظارة تتابع فقط":["consult","review","buy","gov","eff","hbu","grant"].indexOf(c.svc)>=0?"المخوّل بالقرار، ونظارة توصي فقط":"مقاول مستقل، ونظارة تتابع فقط")+'</td></tr></table>'+quoteT(c)+'<div class="row"><button id="ok">موافق</button><button class="q" id="am">طلب تعديل</button><button class="q" id="no">لا أوافق</button></div>'};
B.mandate=function(c){$("am").onclick=function(){var w=needWhy("am");if(!w)return;var g=cur(c);quoteAmend(g,w,"activate");saveCase(g,"تم الإرسال")};$("ok").onclick=function(){if(!quoteLive(c))return;var g=cur(c);ilog(g,"وافق على التكليف");quoteAccept(g);startWork(g,firstOf(g));saveCase(g)};$("no").onclick=function(){var w=needWhy("no");if(!w)return;var g=cur(c);ilog(g,"رفض التكليف: "+w);close(g,"رفض التكليف");saveCase(g,"تم إقفال الملف")}};

/* study */
F.study=function(c){var s=c.study||{},h='';
 if(c.reviewNote)h+='<div class="note">'+esc(c.reviewNote)+'</div>';
 if(c.svc==="land"){h+='<div class="scroll"><table><tr><th></th><th>العائد</th><th>المخاطر</th><th>'+(c.orgType==="جمعية"?"يناسب الجمعية":"يناسب الوقف")+'</th></tr>'+Object.keys(OPTS).map(function(k){var o=(s.opts||{})[k]||{};return'<tr><td>'+OPTS[k]+'</td><td>'+lv("r_"+k,o.r)+'</td><td>'+lv("k_"+k,o.k)+'</td><td>'+lv("m_"+k,o.m)+'</td></tr>'}).join("")+'</table></div>'+
  '<div class="grid"><label>التوصية<select id="rec"><option value="">—</option>'+Object.keys(OPTS).map(function(k){return'<option value="'+k+'"'+(s.rec===k?" selected":"")+'>'+OPTS[k]+'</option>'}).join("")+'</select></label><label>الدراسة<input type="file" id="sf"></label></div>'}
 else h+='<div class="grid"><label>الملاءمة للغرض'+lv("g1",s.g1)+'</label><label>الجدوى'+lv("g2",s.g2)+'</label><label>قابلية المتابعة'+lv("g3",s.g3)+'</label><label>التكلفة المقدّرة<input id="gc" data-num="1" inputmode="decimal" step="any" value="'+esc(s.cost||c.cost||"")+'"></label>'+
  '<label>التوصية<select id="rec"><option value="">—</option>'+Object.keys(GREC).map(function(k){return'<option value="'+k+'"'+(s.rec===k?" selected":"")+'>'+GREC[k]+'</option>'}).join("")+'</select></label><label>الدراسة<input type="file" id="sf"></label></div><label>الشروط المقترحة<textarea id="gcd" rows="3">'+esc(s.cond||"")+'</textarea></label>';
 return h+'<div class="row"><button id="ok">للمراجعة</button></div>'};
B.study=function(c,u){$("ok").onclick=function(){var st={by:u.id,at:now(),rec:$("rec").value};
 if([].some.call(document.querySelectorAll("#app .body select"),function(x){return!x.value})){toast("أكمل التقييم والتوصية");return}if(!hasFile("sf")){toast("أرفق الدراسة");return}
 if(c.svc==="land"){st.opts={};Object.keys(OPTS).forEach(function(k){st.opts[k]={r:$("r_"+k).value,k:$("k_"+k).value,m:$("m_"+k).value}})}
 else{st.g1=$("g1").value;st.g2=$("g2").value;st.g3=$("g3").value;st.cost=+$("gc").value||0;st.cond=$("gcd").value.trim();if(st.rec==="grant"&&!st.cond){toast("اكتب شروط المنحة");return}}
 act("ok",["sf"],function(doc){st.doc=doc;var g=cur(c);g.study=st;g.reviewNote="";ilog(g,"رفع الدراسة، التوصية: "+(c.svc==="land"?OPTS[st.rec]:GREC[st.rec]));go(g,"review1");saveCase(g)})}};
function studySummary(c){var s=c.study,h;if(c.svc==="land")h='<div class="scroll"><table><tr><th></th><th>العائد</th><th>المخاطر</th><th>'+(c.orgType==="جمعية"?"يناسب الجمعية":"يناسب الوقف")+'</th></tr>'+Object.keys(OPTS).map(function(k){var o=s.opts[k];return'<tr><td>'+(s.rec===k?'<b>★ '+OPTS[k]+'</b>':OPTS[k])+'</td><td>'+esc(o.r)+'</td><td>'+esc(o.k)+'</td><td>'+esc(o.m)+'</td></tr>'}).join("")+'</table></div>';
 else h='<table><tr><th>التوصية</th><td><b>'+GREC[s.rec]+'</b></td></tr><tr><th>الملاءمة · الجدوى · المتابعة</th><td>'+esc(s.g1)+' · '+esc(s.g2)+' · '+esc(s.g3)+'</td></tr><tr><th>التكلفة</th><td>'+money(s.cost)+'</td></tr>'+(s.cond?'<tr><th>الشروط</th><td>'+esc(s.cond)+'</td></tr>':'')+'</table>';
 return h+'<div class="sub">الدراسة: '+att(s.doc)+'</div>'}
function revForm(x){return x+'<label>ملاحظة الإعادة<input id="rn"></label><div class="row"><button id="ok">مجتاز</button><button class="q" id="no">إعادة</button></div>'}
F.review1=function(c){return revForm(studySummary(c))};
B.review1=function(c){$("ok").onclick=function(){var g=cur(c);g.decReq=newNo(g,"DEC");g.study.okBy=me().id;ilog(g,"اجتازت الدراسة المراجعة المستقلة");sys(g,"صدر طلب القرار "+g.decReq+" إلى "+g.auth.name);go(g,"decision");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب سبب الإعادة");return}var g=cur(c);g.reviewNote="ملاحظة المراجع: "+n;ilog(g,"أعاد الدراسة: "+n);go(g,"study");saveCase(g,"تمت الإعادة")}};

/* decision → signed reply → verification → effect */
F.decision=function(c){var opts=c.svc==="land"?[["develop","تطوير"],["lease","تأجير"],["partner","شراكة"],["more","طلب معلومات"],["postpone","تأجيل"],["reject","رفض"]]:[["grant","منح بالشروط"],["more","استكمال"],["postpone","تأجيل"],["reject","رفض"]];
 return'<div class="ref">'+esc(c.decReq)+'</div>'+(c.decNote?'<div class="note">'+esc(c.decNote)+'</div>':'')+studySummary(c)+'<div class="grid"><label>القرار<select id="dc"><option value="">—</option>'+opts.map(function(o){return'<option value="'+o[0]+'">'+o[1]+'</option>'}).join("")+'</select></label>'+
 (c.svc==="grant"?'<label>الشروط<textarea id="cd" rows="2">'+esc(c.study.cond||"")+'</textarea></label>':'')+'<label>ملاحظة<input id="dn"></label><label>الرد الموقّع<input type="file" id="df"></label></div><div class="row"><button id="ok">اعتماد</button></div>'};
B.decision=function(c){$("ok").onclick=function(){if(!$("dc").value){toast("اختر القرار");return}if(/^(more|postpone)$/.test($("dc").value)&&!$("dn").value.trim()){toast("اكتب الملاحظة");return}if(!hasFile("df")){toast("أرفق الرد الموقّع");return}var d=$("dc").value,n=$("dn").value.trim(),lab=$("dc").selectedOptions[0].textContent,cd=$("cd")?$("cd").value.trim():"";
 act("ok",["df"],function(doc){var g=cur(c);g.pendingDec={v:d,label:lab,note:n,cond:cd,by:g.auth.name,no:g.decReq,doc:doc,at:now()};g.decNote="";ilog(g,"أرسل قراره: "+lab+" (وصل: "+doc.name+")");go(g,"decVerify");saveCase(g)})}};
F.decVerify=function(c){var p=c.pendingDec;return'<table><tr><th>الطلب</th><td>'+esc(p.no)+'</td></tr><tr><th>القرار</th><td><b>'+esc(p.label)+'</b>'+(p.note?' · '+esc(p.note):'')+'</td></tr><tr><th>من</th><td>'+esc(p.by)+'</td></tr><tr><th>الرد الموقّع</th><td>'+att(p.doc)+'</td></tr></table>'+aiBox(p.doc)+
 '<div class="grid"><label>الرد موقّع من المخوّل ويطابق رقم الطلب<select id="v1"><option>نعم</option><option>لا</option></select></label><label>ملاحظة الإعادة<input id="rn"></label></div><div class="row"><button id="ok">مطابق</button><button class="q" id="no">إعادة للمخوّل</button></div>'};
B.decVerify=function(c){
 $("ok").onclick=function(){if($("v1").value!=="نعم"){toast("غير مطابق: أعده");return}var g=cur(c),p=g.pendingDec,d=p.v;delete g.pendingDec;g.decision=p;ilog(g,"تحقق من الرد الموقّع "+p.no+": مطابق");
  if(d==="develop")go(g,"scope");
  else if(d==="grant"){g.conditions=p.cond||g.study.cond;sys(g,"وُثّقت المنحة وشروطها");go(g,"evidence")}
  else if(d==="more"){g.reviewNote="طلب المخوّل: "+(p.note||"معلومات إضافية");go(g,"study")}
  else if(d==="postpone"){g.status="susp";g.suspNote=p.note;sys(g,"عُلّق الملف")}
  else close(g,p.label);
  saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب السبب");return}var g=cur(c);g.reqHist=g.reqHist||[];g.reqHist.push(g.decReq);delete g.pendingDec;g.decReq=newNo(g,"DEC");g.decNote="أعادت نظارة الرد: "+n;ilog(g,"أعاد الرد الموقّع: "+n);sys(g,"صدر طلب قرار جديد "+g.decReq);go(g,"decision");saveCase(g,"تمت الإعادة")}};

/* scope, invitation list, tender */
F.scope=function(c){return(c.scopeNote?'<div class="note">'+esc(c.scopeNote)+'</div>':'')+'<div class="grid"><label>نطاق الطرح<select id="sc"><option>تصميم وتنفيذ على مراحل</option><option>تنفيذ نطاق محدد</option></select></label><label>كراسة الطرح<input type="file" id="sf"></label></div><div class="row"><button id="ok">للاعتماد</button></div>'};
B.scope=function(c){$("ok").onclick=function(){if(!hasFile("sf")){toast("أرفق كراسة الطرح");return}var t=$("sc").value;act("ok",["sf"],function(doc){var g=cur(c);g.scope={type:t,doc:doc,at:now()};g.scopeNote="";ilog(g,"رفع نطاق الطرح");go(g,"scopeOk");saveCase(g)})}};
F.scopeOk=function(c){return'<table><tr><th>النطاق</th><td>'+esc(c.scope.type)+'</td></tr><tr><th>الكراسة</th><td>'+att(c.scope.doc)+'</td></tr></table><label>ملاحظة الإعادة<input id="rn"></label><div class="row"><button id="ok">اعتماد</button><button class="q" id="no">إعادة</button></div>'};
B.scopeOk=function(c){$("ok").onclick=function(){var g=cur(c);ilog(g,"اعتمد نطاق الطرح");go(g,"invite");saveCase(g)};
 $("no").onclick=function(){if(!$("rn").value.trim()){toast("اكتب السبب");return}var g=cur(c);g.scopeNote="ملاحظة المخوّل: "+$("rn").value.trim();ilog(g,"أعاد نطاق الطرح");go(g,"scope");saveCase(g,"تمت الإعادة")}};
function contractors(){return allUsers().filter(function(u){return u.kind==="contractor"&&u.status==="active"})}
F.invite=function(c){var L=contractors(),X=c.exc||[];if(!L.length)return'<div class="empty">لا مقاولين معتمدين بعد</div>';
 return'<div class="scroll"><table><tr><th>المقاول</th><th>مرتبط بملّاك نظارة</th><th>دعوة</th></tr>'+L.map(function(u){return'<tr><td>'+esc(u.org)+'</td><td><input type="checkbox" class="lk" data-u="'+esc(u.id)+'"'+(X.indexOf(u.id)>=0?' checked disabled':'')+'></td><td><input type="checkbox" class="iv" data-u="'+esc(u.id)+'"'+(X.indexOf(u.id)>=0?' disabled':' checked')+'></td></tr>'}).join("")+'</table></div>'+
 ((c.rounds||[]).length?'<div class="sub">الجولة '+((c.rounds||[]).length+1)+'</div>':'')+'<div class="row"><button id="ok">دعوة</button></div>'};
B.invite=function(c){if(!$("ok"))return;$("ok").onclick=function(){var g=cur(c),inv=[],ex=[];
 Array.prototype.forEach.call(document.querySelectorAll(".iv"),function(x){var id=x.getAttribute("data-u"),lk=document.querySelector('.lk[data-u="'+id+'"]').checked;if(lk){ex.push(users[id].org);g.exc=(g.exc||[]).filter(function(y){return y!==id}).concat([id])}else if(x.checked)inv.push(id)});
 if(!inv.length){toast("ادعُ مقاولًا مؤهلًا واحدًا على الأقل");return}
 g.invited=inv;g.bids=[];delete g.opened;g.round=(g.rounds||[]).length+1;if(ex.length)ilog(g,"استبعد قبل الدعوة لارتباطه: "+ex.join("، "));ilog(g,"دعا "+(inv.length===1?"مقاولًا مؤهلًا":inv.length===2?"مقاولين مؤهلين":inv.length+(inv.length<=10?" مقاولين مؤهلين":" مقاولًا مؤهلًا"))+" (الجولة "+g.round+")");go(g,"tender");saveCase(g)}};
function bidTable(c,edit){return'<div class="scroll bids"><table><tr><th>المقاول</th><th>السعر</th><th>المدة</th><th>الجودة</th><th>العرض</th><th></th></tr>'+(c.bids||[]).map(function(b,k){return'<tr><td>'+esc(b.name)+'</td><td>'+money(b.price)+'</td><td>'+monTxt(b.months)+'</td><td>'+(b.linked?'—':edit?lv("q"+k,b.tech):esc(b.tech||""))+'</td><td>'+att(b.doc)+'</td><td>'+(b.linked?'<span class="pill ex">مستبعد</span>':'<span class="pill ok">مؤهل</span>')+'</td></tr>'}).join("")+'</table></div>'}
F.tender=function(c){var n=(c.bids||[]).length;if(!bidsOpen(c))return'<div class="empty">وصل '+ar(n)+' من '+ar((c.invited||[]).length)+'، والأسعار مغلقة حتى يُقفل الاستقبال</div><div class="row">'+(n?'<button id="opn">إقفال الاستقبال وفتح العروض</button>':'<button class="q" id="up">إغلاق الجولة ورفعها للمالك</button>')+'</div>';return(c.cmpNote?'<div class="note">'+esc(c.cmpNote)+'</div>':'')+(n?bidTable(c,true):'<div class="empty">لا عروض بعد</div>')+'<div class="sub">'+n+' من '+(c.invited||[]).length+' عرض · الجولة '+(c.round||1)+'</div><div class="row">'+((c.bids||[]).some(function(b){return!b.linked})?'<button id="ok">للمراجعة</button>':'')+'<button class="q" id="up">إغلاق الجولة ورفعها للمالك</button></div>'};
B.tender=function(c,u){
 if($("opn"))$("opn").onclick=function(){var g=cur(c);g.opened={by:u.id,at:now()};ilog(g,"فتح العروض وأقفل استقبالها: "+(g.bids||[]).length+" من "+(g.invited||[]).length);saveCase(g,"فُتحت العروض",{k:"task",id:g.id,t:"step"})};
 if($("ok"))$("ok").onclick=function(){var g=cur(c);if(g.bids.some(function(b,k){return!b.linked&&!$("q"+k).value})){toast("اختر الجودة لكل عرض");return}g.bids.forEach(function(b,k){if(!b.linked)b.tech=$("q"+k).value});g.cmp={by:u.id,at:now()};g.cmpNote="";ilog(g,"رفع مقارنة العروض المؤهلة");go(g,"review2");saveCase(g)};
 if($("up"))$("up").onclick=function(){var g=cur(c);g.rounds=g.rounds||[];g.rounds.push({no:g.round||1,invited:g.invited,bids:g.bids,closedAt:now()});g.decReq=newNo(g,"RND");ilog(g,"أغلق الجولة "+(g.round||1)+" بلا عرض مؤهل وحفظ نتائجها");go(g,"tenderFail");saveCase(g)}};
F.tenderFail=function(c){var r=c.rounds[c.rounds.length-1];return'<div class="ref">'+esc(c.decReq)+'</div><table><tr><th>الجولة</th><td>'+r.no+'</td></tr><tr><th>المدعوون</th><td>'+r.invited.length+'</td></tr><tr><th>العروض</th><td>'+r.bids.length+' ('+r.bids.filter(function(b){return b.linked}).length+' مستبعد)</td></tr></table><div class="row"><button id="re">إعادة ضمن الشروط</button><button class="q" id="md">تعديل النطاق</button><button class="q" id="st">إيقاف</button></div>'};
B.tenderFail=function(c){$("re").onclick=function(){var g=cur(c);ilog(g,"قرّر إعادة الطرح ضمن الشروط");go(g,"invite");saveCase(g)};
 $("md").onclick=function(){var g=cur(c);g.scopeNote="قرار المالك: تعديل النطاق بعد الجولة";ilog(g,"قرّر تعديل النطاق");go(g,"scope");saveCase(g)};
 $("st").onclick=function(){var g=cur(c);ilog(g,"قرّر إيقاف الطرح");close(g,"أوقف المالك الطرح");saveCase(g,"تم إقفال الملف")}};
F.review2=function(c){return revForm(bidTable(c,false))};
B.review2=function(c){$("ok").onclick=function(){var g=cur(c);ilog(g,"اجتازت المقارنة المراجعة المستقلة");go(g,"award");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب سبب الإعادة");return}var g=cur(c);g.cmpNote="ملاحظة المراجع: "+n;ilog(g,"أعاد المقارنة: "+n);go(g,"tender");saveCase(g,"تمت الإعادة")}};
F.award=function(c){var el=c.bids.filter(function(b){return!b.linked});return bidTable(c,false)+'<div class="grid"><label>الترسية على<select id="aw">'+el.map(function(b){return'<option value="'+esc(b.uid)+'">'+esc(b.name)+' · '+money(b.price)+'</option>'}).join("")+'</select></label>'+
 '<label>موقّع العقد<input id="sn"></label><label>تفويض التوقيع<input type="file" id="sd"></label></div><div class="row"><button id="ok">ترسية</button></div>'};
B.award=function(c){$("ok").onclick=function(){var sn=$("sn").value.trim(),uid=$("aw").value;if(!sn||!hasFile("sd")){toast("اسم موقّع العقد وتفويضه مطلوبان");return}
 act("ok",["sd"],function(doc){var g=cur(c),b=g.bids.filter(function(x){return x.uid===uid&&!x.linked})[0];if(!b){toast("لا ترسية على مستبعد");return}
  g.award={uid:b.uid,to:b.name,price:b.price,by:g.auth.name,no:newNo(g,"AWD"),at:now()};g.signer={name:sn,doc:doc,status:"uploaded",award:g.award.no};ilog(g,"رسّى على "+b.name+" ("+g.award.no+")، وفوّض "+sn+" بالتوقيع");go(g,"signVerify");saveCase(g)})}};
F.signVerify=function(c){return'<table><tr><th>الترسية</th><td>'+esc(c.award.no)+' · '+esc(c.award.to)+'</td></tr><tr><th>موقّع العقد</th><td>'+esc(c.signer.name)+'</td></tr><tr><th>تفويض التوقيع</th><td>'+att(c.signer.doc)+'</td></tr></table>'+aiBox(c.signer.doc)+sgSel(c)+'<div class="row"><button id="ok">مطابق</button><button class="q" id="no">إعادة للمخوّل</button></div>'};
/* حساب موقّع العقد يُربط بعد التحقق، والاسم وحده لا يكفي */
function sgSel(c){return orgUsers(c).length?acctSel(c,c.signer.name).replace("حساب المخوّل","حساب الموقّع"):''}
function acOk(name,miss){var el=$("au"),x=el&&users[el.value];if(!x){toast(miss);return false}if(nm(x.name)!==nm(name)&&el.getAttribute("data-c")!==x.id){el.setAttribute("data-c",x.id);toast("في الوثيقة «"+name+"» والحساب باسم «"+x.name+"»، اضغط مرة أخرى للتأكيد");return false}return true}
function acWho(name){var x=users[$("au").value];return x&&nm(x.name)!==nm(name)?" (الحساب باسم "+x.name+")":""}
function sgBind(g){var x=$("au").value;g.signer.uid=x;orgJoin(x)}
B.signVerify=function(c,u){$("ok").onclick=function(){if(!acOk(c.signer.name,"اختر حساب الموقّع بعد التحقق منه"))return;var g=cur(c);g.signer.status="verified";g.signer.verifiedBy=u.id;sgBind(g);ilog(g,"تحقق من تفويض التوقيع لـ"+g.signer.name+acWho(g.signer.name));go(g,"sign");saveCase(g)};
 $("no").onclick=function(){var w=needWhy("no");if(!w)return;var g=cur(c);ilog(g,"أعاد تفويض التوقيع: "+w);delete g.signer;delete g.award;go(g,"award");saveCase(g,"تمت الإعادة")}};
F.sign=function(c){return'<table><tr><th>المقاول</th><td>'+esc(c.award.to)+'</td></tr><tr><th>القيمة</th><td>'+money(c.award.price)+'</td></tr><tr><th>الترسية</th><td>'+esc(c.award.no)+'</td></tr></table><div class="grid"><label>رقم العقد<input id="cn"></label><label>العقد الموقّع<input type="file" id="cf"></label></div><div class="row"><button id="ok">إرسال</button></div>'};
B.sign=function(c){$("ok").onclick=function(){var n=$("cn").value.trim();if(!n||!hasFile("cf")){toast("رقم العقد والنسخة الموقّعة مطلوبان");return}
 act("ok",["cf"],function(doc){var g=cur(c);g.contract={no:n,doc:doc,by:g.signer.name,at:now()};g.progress=0;ilog(g,"رفع العقد الموقّع "+n+" (وصل: "+doc.name+")");go(g,"exec");saveCase(g)})}};

/* execution & delivery */
F.exec=function(c){return(c.execNote?'<div class="note">'+esc(c.execNote)+'</div>':'')+'<div class="grid"><label>الإنجاز<select id="pg">'+[25,50,75,100].filter(function(x){return x>(c.progress||0)||(c.progress===100&&x===100)}).map(function(x){return'<option value="'+x+'">'+x+'٪</option>'}).join("")+'</select></label><label>التقرير والصور<input type="file" id="pf"></label></div><div class="row"><button id="ok">إرسال</button></div>'};
B.exec=function(c){$("ok").onclick=function(){if(!hasFile("pf")){toast("أرفق التقرير");return}var p=+$("pg").value;act("ok",["pf"],function(doc){var g=cur(c);g.pending={p:p,doc:doc,at:now()};ilog(g,"رفع الإنجاز "+p+"٪");go(g,"progReview");saveCase(g)})}};
F.progReview=function(c){return'<table><tr><th>الإنجاز المرفوع</th><td><b>'+c.pending.p+'٪</b></td></tr><tr><th>التقرير</th><td>'+att(c.pending.doc)+'</td></tr></table><label>ملاحظة الإعادة<input id="rn"></label><div class="row"><button id="ok">اعتماد</button><button class="q" id="no">إعادة</button></div>'};
B.progReview=function(c){$("ok").onclick=function(){var g=cur(c);g.progress=g.pending.p;g.progLog=g.progLog||[];g.progLog.push(g.pending);g.execNote="";ilog(g,"اعتمد الإنجاز "+g.progress+"٪");delete g.pending;
  if(g.progress>=100){sys(g,"طُلب الفحص الفني آليًا");go(g,"inspect")}else go(g,"exec");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب السبب");return}var g=cur(c);g.execNote="ملاحظة نظارة: "+n;delete g.pending;ilog(g,"أعاد الإنجاز: "+n);go(g,"exec");saveCase(g,"تمت الإعادة")}};
F.inspect=function(c){var last=(c.progLog||[]).slice(-1)[0];return'<table><tr><th>المبنى</th><td>'+esc(c.asset.name)+' · '+esc(c.asset.region+" · "+c.asset.gov)+'</td></tr><tr><th>المقاول</th><td>'+esc(c.award.to)+'</td></tr><tr><th>آخر تقرير</th><td>'+att(last&&last.doc)+'</td></tr></table><div class="grid"><label>الملاحظة<input id="in"></label><label>محضر الفحص<input type="file" id="if"></label></div><div class="row"><button id="ok">مطابق</button><button class="q" id="no">غير مطابق</button></div>'};
B.inspect=function(c,u){function r(pass){var n=$("in").value.trim();if(!hasFile("if")){toast("أرفق محضر الفحص");return}if(!pass&&!n){toast("اكتب الملاحظة");return}
  act(pass?"ok":"no",["if"],function(doc){var g=cur(c);g.inspect={by:u.id,pass:pass,note:n,doc:doc,at:now()};
   if(pass){ilog(g,"الفحص الفني مطابق");go(g,"accept")}else{g.execNote="ملاحظة الفحص: "+n;g.progress=75;ilog(g,"الفحص غير مطابق: "+n);go(g,"exec")}saveCase(g)})}
 $("ok").onclick=function(){r(true)};$("no").onclick=function(){r(false)}};
function missing(c){var m=[];if(!c.auth.doc)m.push("قرار التفويض");if(!c.study||!c.study.doc)m.push("الدراسة");if(!c.decision||!c.decision.doc)m.push("الرد الموقّع");if(!c.scope||!c.scope.doc)m.push("كراسة الطرح");if(!c.signer||!c.signer.doc)m.push("تفويض التوقيع");if(!c.contract||!c.contract.doc)m.push("العقد الموقّع");if(!c.inspect||!c.inspect.doc)m.push("محضر الفحص");return m}
F.accept=function(c){return'<table><tr><th>الفحص الفني</th><td><span class="pill ok">مطابق</span></td></tr><tr><th>المحضر</th><td>'+att(c.inspect.doc)+'</td></tr></table><div class="row"><button id="ok">استلام</button><button class="q" id="no">ملاحظات قبل الاستلام</button></div>'};
B.accept=function(c){$("no").onclick=function(){var w=needWhy("no");if(!w)return;var g=cur(c);g.execNote="ملاحظة المالك: "+w;g.progress=75;ilog(g,"لم يستلم المبنى: "+w);go(g,"exec");saveCase(g,"تمت الإعادة")};$("ok").onclick=function(){var g=cur(c);g.acceptance={by:g.auth.name,no:newNo(g,"ACC"),at:now()};ilog(g,"استلم المبنى ("+g.acceptance.no+")");var m=missing(g);
 if(m.length){sys(g,"السجل ناقص: "+m.join("، "));go(g,"complete")}else{sys(g,"اكتمل السجل وأُرشف آليًا");close(g,"اكتمل التطوير والتسليم")}saveCase(g,m.length?"تم":"اكتمل الملف")}};
F.complete=function(c){var m=missing(c);return'<div class="note">'+esc(m.join("، "))+'</div><label>المرفق الناقص<input type="file" id="mf"></label><div class="row"><button id="ok">إكمال</button></div>'};
B.complete=function(c){$("ok").onclick=function(){if(!hasFile("mf")){toast("أرفق الناقص");return}act("ok",["mf"],function(doc){var g=cur(c),m=missing(g);var k=m[0];
 if(k==="الدراسة")g.study.doc=doc;else if(k==="الرد الموقّع")g.decision.doc=doc;else if(k==="كراسة الطرح")g.scope.doc=doc;else if(k==="تفويض التوقيع")g.signer.doc=doc;else if(k==="العقد الموقّع")g.contract.doc=doc;else if(k==="محضر الفحص")g.inspect.doc=doc;else g.auth.doc=doc;
 ilog(g,"أكمل: "+k);if(!missing(g).length){sys(g,"اكتمل السجل وأُرشف آليًا");close(g,"اكتمل التطوير والتسليم")}saveCase(g)})}};


/* ================= الإشراف على مشغّل (S04) ================= */
function operators(){return allUsers().filter(function(u){return u.kind==="operator"&&u.status==="active"})}
function num(v){var d=String(v==null?"":v).replace(/[٠-٩]/g,function(x){return"٠١٢٣٤٥٦٧٨٩".indexOf(x)}).replace(/[^\d.]/g,"");return d?+d:NaN}
function leaseCmp(c,p){var a=c.docs&&c.docs.lc&&c.docs.lc.ai?num(c.docs.lc.ai.fields["إجمالي الإيجار السنوي المتفق عليه"]):NaN,m=c.cycle||3,exp=isNaN(a)?NaN:Math.round(a*m/12),got=p?num(p.collected):NaN,rd=p&&p.doc&&p.doc.ai?num(p.doc.ai.fields["إجمالي المحصّل"]):NaN;
 return'<table><tr><th>المتفق عليه للفترة ('+monTxt(m)+')</th><td>'+(isNaN(exp)?"غير متاح من عقود الإيجار":money(exp))+'</td></tr><tr><th>المحصّل حسب المشغّل</th><td>'+(isNaN(got)?"—":money(got))+'</td></tr><tr><th>المحصّل في الكشف</th><td>'+(isNaN(rd)?"لم يتضح":money(rd))+'</td></tr>'+(!isNaN(exp)&&!isNaN(got)?'<tr><th>الفرق</th><td>'+(got>=exp?'<span class="pill ok">لا نقص</span>':'<span class="pill ex">نقص '+money(exp-got)+'</span>')+'</td></tr>':'')+'</table>'}
F.opCheck=function(c){var L=operators().filter(function(x){return norm(x.org)===norm(c.op.name)});return'<table><tr><th>المشغّل في الطلب</th><td>'+esc(c.op.name)+'</td></tr><tr><th>عقد التشغيل</th><td>'+att(c.docs&&c.docs.oc)+'</td></tr></table>'+aiBox(c.docs&&c.docs.oc)+
 (L.length?'<div class="grid"><label>حساب المشغّل<select id="ou">'+L.sort(function(a,b){return(norm(b.org)===norm(c.op.name))-(norm(a.org)===norm(c.op.name))}).map(function(x){return'<option value="'+esc(x.id)+'">'+esc(x.org)+' · '+esc(x.name)+'</option>'}).join("")+'</select></label><label>المشغّل مرتبط بملّاك نظارة أو مديريها<select id="ol"><option>لا</option><option>نعم</option></select></label><label>تعارض آخر<select id="oo"><option>لا</option><option>نعم</option></select></label></div><div class="row"><button id="ok">مؤهل</button></div>':'<div class="empty">لم يُعتمد حساب «'+esc(c.op.name)+'» بعد</div>')+(operators().length&&!L.length?'<div class="grid"><label>اسم المشغّل كما في حسابه<input id="opx" value="'+esc(c.op.name)+'"></label></div><div class="row"><button class="q" id="opf">تصحيح الاسم</button></div>':'')};
B.opCheck=function(c){if($("opf"))$("opf").onclick=function(){var n=$("opx").value.trim();if(!n||norm(n)===norm(c.op.name)){toast("اكتب الاسم الصحيح");return}var g=cur(c);ilog(g,"صحّح اسم المشغّل من "+g.op.name+" إلى "+n);g.op.name=n;saveCase(g,"تم التصحيح",{k:"task",id:g.id,t:"step"})};if(!$("ok"))return;$("ok").onclick=function(){var g=cur(c),o=users[$("ou").value];
 if($("ol").value==="نعم"||$("oo").value==="نعم"){ilog(g,"فحص تعارض المشغّل "+o.org+": يوجد تعارض");close(g,"اعتذار نظارة لتعارض مع المشغّل");saveCase(g,"تم إقفال الملف");return}
 g.op.uid=o.id;g.op.org=o.org;g.op.checkedBy=g.asg.rev;ilog(g,"فحص تعارض المشغّل "+o.org+": لا تعارض");go(g,"kpi");saveCase(g)}};
F.kpi=function(c){var ai=c.docs&&c.docs.oc&&c.docs.oc.ai,hint=ai&&ai.fields["مؤشرات الأداء المتفق عليها"],K=c.kpis||[];
 var rows="";for(var i=0;i<5;i++){var k=K[i]||{};rows+='<label>المؤشر '+(i+1)+'<input id="kn'+i+'" value="'+esc(k.n||"")+'"></label><label>المستهدف في العقد<input id="kt'+i+'" value="'+esc(k.t||"")+'"></label>'}
 return(c.kpiNote?'<div class="note">'+esc(c.kpiNote)+'</div>':'')+(hint?'<div class="ai ok">'+ic("check")+' <b>من عقد التشغيل</b><div class="sub">'+esc(hint)+(ai.pages&&ai.pages["مؤشرات الأداء المتفق عليها"]?' · ص '+ai.pages["مؤشرات الأداء المتفق عليها"]:'')+'</div></div>':'')+
 '<div class="grid">'+rows+'<label>دورة التقرير<select id="cy"><option value="1">شهري</option><option value="3" selected>ربع سنوي</option><option value="6">نصف سنوي</option></select></label></div><div class="row"><button id="ok">للمخوّل</button></div>'};
B.kpi=function(c){$("ok").onclick=function(){var K=[];for(var i=0;i<5;i++){var n=$("kn"+i).value.trim(),t=$("kt"+i).value.trim();if(n&&t)K.push({n:n,t:t})}if(!K.length){toast("مؤشر واحد على الأقل بمستهدفه");return}
 var g=cur(c);g.kpis=K;g.cycle=+$("cy").value;g.kpiBy=me().id;delete g.kpiNote;g.decReq=newNo(g,"KPI");ilog(g,"حدّد "+K.length+" مؤشرات من عقد التشغيل ("+g.decReq+")");go(g,"kpiOk");saveCase(g)}};
F.kpiOk=function(c){return'<table>'+c.kpis.map(function(k){return'<tr><th>'+esc(k.n)+'</th><td>'+esc(k.t)+'</td></tr>'}).join("")+'<tr><th>الدورة</th><td>كل '+monTxt(c.cycle)+'</td></tr><tr><th>الطلب</th><td>'+esc(c.decReq)+'</td></tr></table><div class="row"><button id="ok">اعتماد</button><button class="q" id="no">إعادة</button></div><label>ملاحظة الإعادة<input id="kn"></label>'};
B.kpiOk=function(c){$("ok").onclick=function(){var g=cur(c);g.kpiOk={by:g.auth.name,no:g.decReq,at:now()};g.period=1;ilog(g,"اعتمد مؤشرات الإشراف ("+g.decReq+")");go(g,"opReport");saveCase(g)};
 $("no").onclick=function(){if(!$("kn").value.trim()){toast("اكتب السبب");return}var g=cur(c);g.kpiNote=$("kn").value.trim();ilog(g,"أعاد المؤشرات: "+g.kpiNote);go(g,"kpi");saveCase(g,"تمت الإعادة")}};
function opForm(c,p){return'<table><tr><th>الفترة</th><td>'+c.period+' · '+monTxt(c.cycle)+'</td></tr></table><div class="grid">'+c.kpis.map(function(k,i){return'<label>'+esc(k.n)+' <span class="sub">(المستهدف '+esc(k.t)+')</span><input id="kv'+i+'" value="'+esc(p&&p.vals?p.vals[i]:"")+'"></label>'}).join("")+
 '<label>المحصّل في الفترة (ر.س)<input id="cl" data-num="1" inputmode="decimal" step="any" value="'+esc(p?p.collected:"")+'"></label><label>كشف التحصيل<input type="file" id="pcs" accept="image/*,application/pdf"></label><label>ملاحظة<input id="pn"></label></div><div class="row"><button id="ok">إرسال</button></div>'}
function opSubmit(c,u,fix){$("ok").onclick=function(){var vals=c.kpis.map(function(k,i){return $("kv"+i).value.trim()}),cl=$("cl").value;if(cl===""||+cl<0||!hasFile("pcs")){toast("المحصّل وكشف التحصيل مطلوبان");return}
 act("ok",["pcs"],function(doc){var g=cur(c);g.periods=g.periods||[];var p={no:g.period,vals:vals,collected:+cl,doc:doc,note:$("pn").value.trim(),at:now(),by:u.id};
  if(fix&&g.periods.length&&g.periods[g.periods.length-1].no===g.period){p.prev=g.periods.pop()}g.periods.push(p);delete g.opNote;
  ilog(g,(fix?"صحّح تقرير الفترة ":"رفع تقرير الفترة ")+g.period+" (وصل: "+doc.name+")");go(g,"opReview");saveCase(g)})}}
/* إذا امتنع المشغّل رفعت نظارة الأمر للمخوّل، ولا يتوقف الملف عليه */
function opLate(c,u){return'<table><tr><th>المشغّل</th><td>'+esc(c.op.name)+'</td></tr><tr><th>الفترة</th><td>'+c.period+' · '+monTxt(c.cycle)+'</td></tr><tr><th>المنتظر</th><td>'+(c.stage==="opFix"?"تصحيح التقرير":"تقرير الفترة")+'</td></tr></table><label>ما حصل مع المشغّل<input id="oln"></label><div class="row"><button id="ok">تصعيد للمخوّل</button></div>'}
function opLateB(c,u){$("ok").onclick=function(){var n=$("oln").value.trim();if(!n){toast("اكتب ما حصل");return}var g=cur(c);g.periods=g.periods||[];if(!g.periods.length||g.periods[g.periods.length-1].no!==g.period)g.periods.push({no:g.period,vals:g.kpis.map(function(){return""}),collected:"",doc:null,late:1,at:now(),by:u.id});g.escNote="لم يرفع المشغّل المطلوب: "+n;g.decReq=newNo(g,"ESC");ilog(g,"صعّد امتناع المشغّل للمخوّل ("+g.decReq+"): "+n);go(g,"opEsc");saveCase(g,"تم التصعيد")}}
F.opReport=function(c,u){return u.kind==="nazara"?opLate(c,u):opForm(c,null)};B.opReport=function(c,u){u.kind==="nazara"?opLateB(c,u):opSubmit(c,u,false)};
F.opFix=function(c,u){if(u.kind==="nazara")return opLate(c,u);var p=(c.periods||[])[c.periods.length-1];return'<div class="note">'+esc(c.opNote||"")+'</div>'+opForm(c,p)};B.opFix=function(c,u){u.kind==="nazara"?opLateB(c,u):opSubmit(c,u,true)};
function kStat(t,v){if(!String(v).trim())return"na";var a=num(t),b=num(v);if(isNaN(a)||isNaN(b))return"";return b>=a?"ok":"dev"}
F.opReview=function(c){var p=c.periods[c.periods.length-1],SL={ok:"مطابق",dev:"انحراف",na:"غير متاح"};
 return'<table><tr><th>المؤشر</th><td>المستهدف · الفعلي · الحالة</td></tr>'+c.kpis.map(function(k,i){var st=kStat(k.t,p.vals[i]);return'<tr><th>'+esc(k.n)+'</th><td>'+esc(k.t)+' · '+esc(p.vals[i]||"—")+' · <select id="ks'+i+'"><option value="">—</option>'+["ok","dev","na"].map(function(x){return'<option value="'+x+'"'+(x===(st==="na"?"na":"")?" selected":"")+'>'+SL[x]+'</option>'}).join("")+'</select></td></tr>'}).join("")+'</table>'+
 '<h2>الإيجار المتفق عليه والمحصّل</h2>'+leaseCmp(c,p)+aiBox(p.doc)+(p.note?'<div class="sub">ملاحظة المشغّل: '+esc(p.note)+'</div>':'')+(c.revNote?'<div class="note">'+esc(c.revNote)+'</div>':'')+
 '<div class="grid"><label>الإجراء<select id="oa"><option value="rep">إصدار التقرير الدوري</option><option value="fix">تصحيح ضمن العقد أو استكمال</option><option value="esc">تصعيد انحراف جوهري للمخوّل</option></select></label><label>التقرير الدوري<input type="file" id="rf"></label><label>ملاحظة<input id="on"></label></div><div class="row"><button id="ok">تنفيذ</button></div>'};
B.opReview=function(c,u){$("ok").onclick=function(){var a=$("oa").value,st=c.kpis.map(function(k,i){return $("ks"+i).value}),bad=st.filter(function(x){return x!=="ok"}).length,note=$("on").value.trim();if(st.some(function(x){return!x})){toast("اختر حالة كل مؤشر");return}
 if(a==="rep"&&bad&&!c.escOk){toast("في المؤشرات انحراف أو نقص: صحّح أو صعّد");return}
 if(a==="rep"&&!hasFile("rf")){toast("أرفق التقرير الدوري");return}
 if(a!=="rep"&&!note){toast("اكتب الملاحظة");return}
 act("ok",a==="rep"?["rf"]:[],function(doc){var g=cur(c),p=g.periods[g.periods.length-1];p.status=st;p.revBy=u.id;
  if(a==="rep"){p.report=doc;p.reportBy=u.id;delete g.revNote;ilog(g,"أصدر التقرير الدوري للفترة "+g.period+(bad?" مع انحراف قرّره المخوّل":"")+" (وصل: "+doc.name+")");go(g,"opRev")}
  else if(a==="fix"){g.opNote=note;ilog(g,"طلب من المشغّل تصحيحًا أو استكمالًا: "+note);go(g,"opFix")}
  else{g.escNote=note;g.decReq=newNo(g,"ESC");ilog(g,"صعّد انحرافًا جوهريًا للمخوّل ("+g.decReq+"): "+note);go(g,"opEsc")}
  saveCase(g)})}};
F.opEsc=function(c){return'<div class="note">'+esc(c.escNote)+'</div><table><tr><th>الطلب</th><td>'+esc(c.decReq)+'</td></tr></table><div class="grid"><label>القرار<select id="ed"><option value="fix">يصحّح المشغّل ضمن العقد</option><option value="rep">إصدار التقرير بالانحراف</option><option value="end">إنهاء الإشراف</option></select></label><label>ملاحظة<input id="en"></label></div><div class="row"><button id="ok">قرار</button></div>'};
B.opEsc=function(c){$("ok").onclick=function(){var d=$("ed").value,n=$("en").value.trim(),g=cur(c),L={fix:"يصحّح المشغّل",rep:"يصدر التقرير بالانحراف",end:"إنهاء الإشراف"};g.escDec={v:d,note:n,no:g.decReq,by:g.auth.name,at:now()};ilog(g,"قرّر في الانحراف ("+g.decReq+"): "+L[d]+(n?" · "+n:""));
 if(d==="fix"){g.opNote="قرار المخوّل: "+(n||"تصحيح ضمن العقد");go(g,"opFix")}else if(d==="rep"){g.escOk=true;go(g,"opReview")}else close(g,"أنهى المخوّل الإشراف بعد انحراف جوهري");saveCase(g)}};
F.opRev=function(c){var p=c.periods[c.periods.length-1];return'<table><tr><th>الفترة</th><td>'+c.period+'</td></tr><tr><th>التقرير</th><td>'+att(p.report)+'</td></tr><tr><th>الحالة</th><td>'+p.status.map(function(x,i){return esc(c.kpis[i].n)+": "+({ok:"مطابق",dev:"انحراف",na:"غير متاح"}[x])}).join("<br>")+'</td></tr></table>'+leaseCmp(c,p)+'<label>ملاحظة<input id="rn"></label><div class="row"><button id="ok">إجازة</button><button class="q" id="no">إعادة</button></div>'};
B.opRev=function(c,u){$("ok").onclick=function(){var g=cur(c);g.periods[g.periods.length-1].okBy=u.id;ilog(g,"أجاز التقرير الدوري للفترة "+g.period);go(g,"opRecv");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب سبب الإعادة");return}var g=cur(c);g.revNote="أعاده المراجع: "+n;ilog(g,"أعاد التقرير: "+n);go(g,"opReview");saveCase(g,"تمت الإعادة")}};
F.opRecv=function(c){var p=c.periods[c.periods.length-1];return'<table><tr><th>الفترة</th><td>'+c.period+'</td></tr><tr><th>التقرير الدوري</th><td>'+att(p.report)+'</td></tr></table><div class="row"><button id="ok">استلام وفترة جديدة</button><button class="q" id="end">استلام وإنهاء الإشراف</button></div>'};
B.opRecv=function(c){function rcv(end){var g=cur(c);g.periods[g.periods.length-1].recvBy=g.auth.name;ilog(g,"استلم التقرير الدوري للفترة "+g.period);delete g.escOk;
 if(end)close(g,"انتهى الإشراف وسُلّم التقرير الأخير");else{g.period++;go(g,"opReport")}saveCase(g,end?"اكتمل الملف":"تم")}
 $("ok").onclick=function(){rcv(false)};$("end").onclick=function(){rcv(true)}};

/* ================= استقبال استشارة وإحالتها (S05) ================= */
function qBox(c){return'<table><tr><th>الموضوع</th><td>'+esc(c.asset.name)+'</td></tr>'+(c.q&&c.q.text?'<tr><th>الوصف</th><td>'+esc(c.q.text)+'</td></tr>':'')+(c.docs&&c.docs.qf?'<tr><th>وصف الموضوع</th><td>'+att(c.docs.qf)+'</td></tr>':'')+(c.docs&&c.docs.qx?'<tr><th>مرفق</th><td>'+att(c.docs.qx)+'</td></tr>':'')+(c.followQ?'<tr><th>سؤال المتابعة</th><td>'+esc(c.followQ)+'</td></tr>':'')+'</table>'+aiBox(c.docs&&c.docs.qf)}
function orgOpen(c){return Object.keys(cases).map(function(k){return cases[k]}).filter(function(o){return o.id!==c.id&&o.status==="open"&&o.svc!=="consult"&&norm(o.org)===norm(c.org)&&mix(c,o)})}
F.triage=function(c){var L=orgOpen(c);return qBox(c)+'<div class="grid"><label>الفرز<select id="ta"><option value="">—</option><option value="ans">رأي محدود</option>'+(L.length?'<option value="ref">إحالة لملف قائم</option>':'')+'<option value="new">يحتاج طلب خدمة</option><option value="out">خارج النطاق</option></select></label>'+
 (L.length?'<label>الملف القائم<select id="tf">'+L.map(function(o){return'<option value="'+esc(o.id)+'">'+esc(o.id)+' · '+esc(SVC[o.svc].name)+' · '+esc(o.asset.name)+'</option>'}).join("")+'</select></label>':'')+
 '<label>الخدمة<select id="ts"><option value="land">تطوير أرض</option><option value="oper">الإشراف على مشغّل</option><option value="buy">شراء أصل</option><option value="review">مراجعة مشروع مقاولة</option><option value="gov">حوكمة أصل</option><option value="hbu">أعلى وأفضل استخدام</option></select></label><label>ملاحظة<input id="tn"></label></div><div class="row"><button id="go">تنفيذ</button></div>'};
B.triage=function(c){$("go").onclick=function(){var a=$("ta").value,n=$("tn").value.trim(),g=cur(c);if(!a){toast("اختر الفرز");return}
 if(a==="ans"){ilog(g,"فرز الاستشارة: رأي محدود");go(g,"answer");saveCase(g);return}
 if(a==="ref"){var t=cur(cases[$("tf").value]);t.consults=(t.consults||[]).concat([{id:g.id,subject:g.asset.name,at:now()}]);ilog(t,"أُحيلت إليه الاستشارة "+g.id+": "+g.asset.name);cases[t.id]=t;putC(t);
  g.linked=[t.id];ilog(g,"أحال الاستشارة إلى الملف القائم "+t.id+(n?" · "+n:""));close(g,"أُحيلت إلى الملف "+t.id);saveCase(g,"تمت الإحالة");return}
 if(a==="new"){var sn={land:"تطوير أرض",oper:"الإشراف على مشغّل",buy:"شراء أصل",review:"مراجعة مشروع مقاولة",gov:"حوكمة أصل",hbu:"أعلى وأفضل استخدام"}[$("ts").value];ilog(g,"الموضوع يحتاج طلب «"+sn+"»"+(n?" · "+n:""));close(g,"يحتاج طلب «"+sn+"»");saveCase(g,"تم إقفال الملف");return}
 ilog(g,"فرز الاستشارة: خارج النطاق"+(n?" · "+n:""));close(g,"خارج نطاق نظارة");saveCase(g,"تم إقفال الملف")}};
F.answer=function(c){var a=c.ans||{};return qBox(c)+(c.revNote?'<div class="note">'+esc(c.revNote)+'</div>':'')+'<label>الرأي<textarea id="at" rows="4">'+esc(a.text||"")+'</textarea></label><div class="grid"><label>المرفق<input type="file" id="af2"></label></div><div class="row"><button id="ok">للمراجعة</button></div>'};
B.answer=function(c,u){$("ok").onclick=function(){var t=$("at").value.trim();if(!t){toast("اكتب الرأي");return}act("ok",["af2"],function(doc){var g=cur(c);if(g.ans)g.ansHist=(g.ansHist||[]).concat([g.ans]);g.ans={text:t,doc:doc||(g.ans&&g.ans.doc)||null,by:u.id,at:now(),v:(g.ansHist||[]).length+1};delete g.revNote;ilog(g,"أعد الرأي (إصدار "+g.ans.v+")");go(g,"cRev");saveCase(g)})}};
F.cRev=function(c){return qBox(c)+'<table><tr><th>الرأي · إصدار '+c.ans.v+'</th><td>'+esc(c.ans.text)+'</td></tr>'+(c.ans.doc?'<tr><th>المرفق</th><td>'+att(c.ans.doc)+'</td></tr>':'')+'</table>'+revForm("")};
B.cRev=function(c,u){$("ok").onclick=function(){var g=cur(c);g.ans.okBy=u.id;g.decReq=newNo(g,"OPN");ilog(g,"أجاز الرأي، وأُرسل للمخوّل ("+g.decReq+")");go(g,"cRecv");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب سبب الإعادة");return}var g=cur(c);g.revNote="أعاده المراجع: "+n;ilog(g,"أعاد الرأي: "+n);go(g,"answer");saveCase(g,"تمت الإعادة")}};
F.cRecv=function(c){return'<table><tr><th>الطلب</th><td>'+esc(c.decReq)+'</td></tr><tr><th>الرأي</th><td>'+esc(c.ans.text)+'</td></tr>'+(c.ans.doc?'<tr><th>المرفق</th><td>'+att(c.ans.doc)+'</td></tr>':'')+'</table><label>سؤال متابعة<input id="fq"></label><div class="row"><button id="ok">استلام</button><button class="q" id="fu">إرسال السؤال</button></div>'};
B.cRecv=function(c){$("ok").onclick=function(){var g=cur(c);g.ans.recvBy=g.auth.name;ilog(g,"استلم الرأي ("+g.decReq+")");close(g,"سُلّم الرأي");saveCase(g,"اكتمل الملف")};
 $("fu").onclick=function(){var q=$("fq").value.trim();if(!q){toast("اكتب السؤال");return}var g=cur(c);g.followQ=q;ilog(g,"سؤال متابعة: "+q);go(g,"answer");saveCase(g)}};

/* ================= مراجعة مشروع مقاولة (S06) ================= */
function rBox(c){var D=c.docs||{};return'<table><tr><th>المطلوب</th><td>'+esc(c.rq.type)+'</td></tr>'+(c.rq.contractor?'<tr><th>المقاول</th><td>'+esc(c.rq.contractor)+'</td></tr>':'')+(c.rq.value?'<tr><th>القيمة</th><td>'+money(c.rq.value)+'</td></tr>':'')+
 ['rc','rd','rb'].filter(function(k){return D[k]}).map(function(k){return'<tr><th>'+({rc:"العقد",rd:"المخططات",rb:"العروض"}[k])+'</th><td>'+att(D[k])+'</td></tr>'}).join("")+'</table>'+['rc','rd','rb'].map(function(k){return aiBox(D[k])}).join("")}
function orgTenders(c){return Object.keys(cases).map(function(k){return cases[k]}).filter(function(o){return o.id!==c.id&&o.status==="open"&&o.svc==="land"&&norm(o.org)===norm(c.org)&&mix(c,o)&&(o.scope||o.award||o.contract)})}
F.rLink=function(c){var L=orgTenders(c);return rBox(c)+'<div class="grid"><label>'+(c.rq.type==="مقارنة عروض"?'أحد أصحاب العروض':'المقاول')+' مرتبط بملّاك نظارة أو مديريها<select id="ol"><option>لا</option><option>نعم</option></select></label><label>الإجراء<select id="ra"><option value="">—</option><option value="study">مراجعة مستقلة</option>'+(L.length?'<option value="link">ربط بطرح قائم</option>':'')+'</select></label>'+
 (L.length?'<label>الطرح القائم<select id="rf">'+L.map(function(o){return'<option value="'+esc(o.id)+'">'+esc(o.id)+' · '+esc(o.asset.name)+'</option>'}).join("")+'</select></label>':'')+'<label>ملاحظة<input id="rn2"></label></div><div class="row"><button id="go">تنفيذ</button></div>'};
B.rLink=function(c){$("go").onclick=function(){if(!$("ol").value){toast("اختر نتيجة كل خانة");return}var a=$("ra").value,n=$("rn2").value.trim(),g=cur(c);
 if($("ol").value==="نعم"){ilog(g,"فحص التعارض: المقاول مرتبط بنظارة");close(g,"اعتذار نظارة لتعارض مع المقاول");saveCase(g,"تم إقفال الملف");return}
 if(!a){toast("اختر الإجراء");return}
 if(a==="link"){var t=cur(cases[$("rf").value]);t.reviews=(t.reviews||[]).concat([{id:g.id,subject:g.asset.name,at:now()}]);ilog(t,"رُبط به طلب المراجعة "+g.id+": "+g.asset.name);cases[t.id]=t;putC(t);g.linked=[t.id];ilog(g,"ربط المراجعة بالطرح القائم "+t.id+(n?" · "+n:""));close(g,"رُبطت بالطرح القائم "+t.id);saveCase(g,"تم الربط");return}
 ilog(g,"فحص التعارض: لا تعارض · مراجعة مستقلة"+(n?" · "+n:""));go(g,"rStudy");saveCase(g)}};
F.rStudy=function(c){var r=c.rv||{};return rBox(c)+(c.revNote?'<div class="note">'+esc(c.revNote)+'</div>':'')+'<div class="grid"><label>الملاحظات الجوهرية<textarea id="rfd" rows="3">'+esc(r.findings||"")+'</textarea></label><label>مستوى المخاطر'+lv("rl",r.risk)+'</label><label>التوصية<select id="rr"><option value="">—</option><option>المضي كما هو</option><option>المضي بعد تعديل</option><option>عدم المضي</option></select></label><label>تقرير المراجعة<input type="file" id="rpf"></label></div><div class="row"><button id="ok">للمراجعة</button></div>'};
B.rStudy=function(c,u){$("ok").onclick=function(){var f=$("rfd").value.trim(),r=$("rr").value;if(!f||!r||!$("rl").value||!hasFile("rpf")){toast("الملاحظات والمخاطر والتوصية والتقرير مطلوبة");return}act("ok",["rpf"],function(doc){var g=cur(c);if(g.rv)g.rvHist=(g.rvHist||[]).concat([g.rv]);g.rv={findings:f,risk:$("rl").value,rec:r,doc:doc,by:u.id,at:now(),v:(g.rvHist||[]).length+1};delete g.revNote;ilog(g,"أعد المراجعة: "+r+" (إصدار "+g.rv.v+")");go(g,"rRev");saveCase(g)})}};
F.rRev=function(c){return rBox(c)+'<table><tr><th>الملاحظات</th><td>'+esc(c.rv.findings)+'</td></tr><tr><th>المخاطر</th><td>'+esc(c.rv.risk)+'</td></tr><tr><th>التوصية</th><td><b>'+esc(c.rv.rec)+'</b></td></tr><tr><th>التقرير</th><td>'+att(c.rv.doc)+'</td></tr></table>'+revForm("")};
B.rRev=function(c,u){$("ok").onclick=function(){var g=cur(c);g.rv.okBy=u.id;g.decReq=newNo(g,"REV");ilog(g,"أجاز التوصية، وأُرسلت للمخوّل ("+g.decReq+")");go(g,"rDec");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب سبب الإعادة");return}var g=cur(c);g.revNote="أعاده المراجع: "+n;ilog(g,"أعاد التوصية: "+n);go(g,"rStudy");saveCase(g,"تمت الإعادة")}};
F.rDec=function(c){var last=(c.follows||[]).slice(-1)[0];return'<table><tr><th>الطلب</th><td>'+esc(c.decReq)+'</td></tr><tr><th>التوصية</th><td><b>'+esc(c.rv.rec)+'</b></td></tr><tr><th>الملاحظات</th><td>'+esc(c.rv.findings)+'</td></tr><tr><th>التقرير</th><td>'+att(c.rv.doc)+'</td></tr>'+(last?'<tr><th>آخر متابعة فنية</th><td>'+esc(last.note)+' '+att(last.doc)+'</td></tr>':'')+'</table><div class="grid"><label>القرار<select id="rdc"><option value="">—</option><option value="take">الأخذ بالتوصية</option><option value="no">عدم الأخذ بها</option><option value="follow">متابعة فنية</option></select></label><label>ملاحظة<input id="rdn"></label></div><div class="row"><button id="go">قرار</button></div>'};
B.rDec=function(c){$("go").onclick=function(){var d=$("rdc").value,n=$("rdn").value.trim();if(!d){toast("اختر القرار");return}var g=cur(c),L={take:"الأخذ بالتوصية",no:"عدم الأخذ بها",follow:"متابعة فنية"};g.rDecs=(g.rDecs||[]).concat([{v:d,note:n,no:g.decReq,by:g.auth.name,at:now()}]);ilog(g,"قرّر ("+g.decReq+"): "+L[d]+(n?" · "+n:""));
 if(d==="follow"){g.followNote=n;go(g,"rFollow")}else close(g,d==="take"?"سُلّمت التوصية وأخذ بها المخوّل":"سُلّمت التوصية ولم يأخذ بها المخوّل");saveCase(g,d==="follow"?"تم":"اكتمل الملف")}};
F.rFollow=function(c){return rBox(c)+(c.followNote?'<div class="note">'+esc(c.followNote)+'</div>':'')+'<div class="grid"><label>ما رُصد<input id="fn"></label><label>تقرير المتابعة<input type="file" id="fpf"></label></div><div class="row"><button id="ok">للمخوّل</button></div>'};
B.rFollow=function(c,u){$("ok").onclick=function(){var n=$("fn").value.trim();if(!n||!hasFile("fpf")){toast("اكتب ما رُصد وأرفق التقرير");return}act("ok",["fpf"],function(doc){var g=cur(c);g.follows=(g.follows||[]).concat([{note:n,doc:doc,by:u.id,at:now()}]);g.decReq=newNo(g,"FUP");ilog(g,"رفع تقرير متابعة فنية: "+n+" ("+g.decReq+")");go(g,"rDec");saveCase(g)})}};

/* ================= شراء أصل (S02) ================= */
function ovB(c){var b=c.bq&&c.bq.budget,p=c.prop&&c.prop.price;return b&&p>b?' <span class="pill ex">فوق الميزانية بـ'+money(p-b)+'</span>':""}
function pBox(c){var p=c.prop||{},D=c.docs||{};return'<table><tr><th>الطريقة</th><td>'+esc(c.bq.mode)+'</td></tr>'+(c.ask&&c.ask!==c.bq.need?'<tr><th>الطلب</th><td>'+esc(c.ask)+'</td></tr>':'')+(c.bq.need?'<tr><th>المطلوب</th><td>'+esc(c.bq.need)+'</td></tr>':'')+(c.bq.budget?'<tr><th>الميزانية</th><td>'+money(c.bq.budget)+'</td></tr>':'')+
 (p.name?'<tr><th>العقار</th><td>'+esc(p.name)+(p.price?' · '+money(p.price)+ovB(c):'')+'</td></tr><tr><th>البائع</th><td>'+esc(p.seller||"—")+'</td></tr><tr><th>الوسيط</th><td>'+esc(p.broker||"—")+'</td></tr><tr><th>المقيّم</th><td>'+esc(p.valuer||"—")+'</td></tr><tr><th>الصك</th><td>'+esc(p.deedNo||"—")+' '+att(p.deed||c.asset.doc)+'</td></tr>':'')+
 (p.income?'<tr><th>عقود الإيجار</th><td>'+att(p.lc||D.lc)+'</td></tr><tr><th>كشف التحصيل</th><td>'+att(p.cs||D.cs)+'</td></tr>':'')+'</table>'+aiBox(p.deed||c.asset.doc)+aiBox(p.lc||D.lc)+aiBox(p.cs||D.cs)}
F.bSearch=function(c){var p=c.prop||{};return pBox(c)+(c.bNote?'<div class="note">'+esc(c.bNote)+'</div>':'')+'<h2>العقار المرشّح</h2><div class="grid"><label>العقار<input id="pn" value="'+esc(p.name||"")+'"></label><label>السعر المطلوب (ر.س)<input id="pp" data-num="1" inputmode="decimal" step="any" value="'+esc(p.price||"")+'"></label><label>البائع<input id="ps" value="'+esc(p.seller||"")+'"></label><label>الوسيط<input id="pb" value="'+esc(p.broker||"")+'"></label><label>المقيّم<input id="pv" value="'+esc(p.valuer||"")+'"></label><label>الصك<input type="file" id="dfile" accept="image/*,application/pdf"></label><label>رقم الصك<input id="ad" value="'+esc(p.deedNo||"")+'"></label><label>تاريخه<input id="ddt" value="'+esc((p.deedInfo||{}).date||"")+'"></label><label>المالك<input id="dow" value="'+esc((p.deedInfo||{}).owner||"")+'"></label><label>المساحة م²<input id="aa" data-num="1" inputmode="decimal" step="any" value="'+esc(p.area||"")+'"></label><label style="grid-column:1/-1">الحدود<textarea id="dbd" rows="2">'+esc((p.deedInfo||{}).bounds||"")+'</textarea></label><label>مدرّ للدخل<select id="pi"><option value="">لا</option><option value="1"'+(p.income?" selected":"")+'>نعم</option></select></label><label>عقود الإيجار<input type="file" id="lc"></label><label>كشف التحصيل<input type="file" id="cs"></label><label>وكالة البائع <span class="sub">(إن لم يكن مالك الصك)</span><input type="file" id="bag"></label></div><div class="row"><button id="ok">لفحص الأطراف</button></div>'};
B.bSearch=function(c,u){$("ok").onclick=function(){var n=$("pn").value.trim(),inc=$("pi").value==="1",old=Object.assign({},c.prop||{});var D0=c.docs||{};old.deed=old.deed||c.asset.doc;old.agency=old.agency||D0.bag;old.lc=old.lc||D0.lc;old.cs=old.cs||D0.cs;if(!n||!(+$("pp").value>0)||!$("ps").value.trim()){toast("العقار والسعر والبائع مطلوبة");return}if(!$("dow").value.trim()){toast("اكتب المالك في الصك");return}if(!same($("dow").value,$("ps").value)&&!hasFile("bag")&&!old.agency){toast("البائع غير المالك في الصك: أرفق وكالة البائع");return}if(!hasFile("dfile")&&!old.deed){toast("أرفق الصك");return}if(inc&&((!hasFile("lc")&&!old.lc)||(!hasFile("cs")&&!old.cs))){toast("أرفق عقود الإيجار وكشف التحصيل");return}
 act("ok",["dfile","lc","cs","bag"],function(dd,lc,cs,ag){var g=cur(c);g.prop={name:n,price:+$("pp").value,seller:$("ps").value.trim(),broker:$("pb").value.trim(),valuer:$("pv").value.trim(),deedNo:$("ad").value.trim(),deedInfo:{no:$("ad").value.trim(),date:$("ddt").value.trim(),owner:$("dow").value.trim(),bounds:$("dbd").value.trim()},area:$("aa").value,deed:dd||old.deed,agency:ag||old.agency,income:inc,lc:lc||old.lc,cs:cs||old.cs,by:u.id,at:now()};delete g.bNote;ilog(g,"رشّح العقار «"+n+"» بسعر "+money(g.prop.price));go(g,"bParties");saveCase(g)})}};
F.bParties=function(c){var p=c.prop,di=p.deedInfo||{},ow=di.owner||"",sm=ow&&same(ow,p.seller);return pBox(c)+'<table><tr><th>البائع</th><td>'+esc(p.seller)+'</td></tr><tr><th>المالك في الصك</th><td>'+(ow?esc(ow)+(sm?' ✓':' <b>✗ غير البائع</b>'):'لم يُحدد')+'</td></tr>'+(!sm?'<tr><th>وكالة البائع</th><td>'+att(p.agency||(c.docs||{}).bag)+'</td></tr>':'')+'</table>'+'<div class="grid"><label>البائع مرتبط بملّاك نظارة أو مديريها<select id="ol"><option>لا</option><option>نعم</option></select></label><label>الوسيط أو المقيّم مرتبط<select id="oo"><option>لا</option><option>نعم</option></select></label><label>ملاحظة<input id="bn"></label></div><div class="row"><button id="ok">تنفيذ</button></div>'};
B.bParties=function(c){$("ok").onclick=function(){var g=cur(c),n=$("bn").value.trim();if($("ol").value==="نعم"){ilog(g,"فحص الأطراف: البائع مرتبط بنظارة، يُستبعد العقار"+(n?" · "+n:""));g.excluded=(g.excluded||[]).concat([g.prop]);delete g.prop;if(g.bq.mode==="بحث"){g.bNote="استُبعد العقار السابق لارتباط البائع";go(g,"bSearch")}else close(g,"اعتذار نظارة لارتباط البائع");saveCase(g);return}
 if($("oo").value==="نعم"){g.bNote="استبدل الوسيط أو المقيّم المرتبط بنظارة"+(n?": "+n:"");ilog(g,"فحص الأطراف: وسيط أو مقيّم مرتبط، يُستبدل");go(g,"bSearch");saveCase(g,"تمت الإعادة");return}
 ilog(g,"فحص الأطراف (البائع والوسيط والمقيّم): لا تعارض");go(g,"bStudy");saveCase(g)}};
F.bStudy=function(c){var s=c.bst||{};return pBox(c)+(c.revNote?'<div class="note">'+esc(c.revNote)+'</div>':'')+'<div class="grid"><label>القيمة المقدّرة (ر.س)<input id="sv" data-num="1" inputmode="decimal" step="any" value="'+esc(s.value||"")+'"></label><label>التوصية<select id="sr"><option value="">—</option><option value="nego">التفاوض</option><option value="no">عدم المضي</option></select></label><label>السقف المقترح (ر.س)<input id="sc" data-num="1" inputmode="decimal" step="any" value="'+esc(s.cap||"")+'"></label><label>الشروط المقترحة<input id="st" value="'+esc(s.terms||"")+'"></label><label>المخاطر'+lv("sk",s.risk)+'</label><label>الدراسة<input type="file" id="sf2"></label></div><div class="row"><button id="ok">للمراجعة</button></div>'};
B.bStudy=function(c,u){$("ok").onclick=function(){var r=$("sr").value;if(!$("sv").value||!r||(r==="nego"&&!$("sc").value)||!$("sk").value||!hasFile("sf2")){toast("القيمة والتوصية والسقف والمخاطر والدراسة مطلوبة");return}
 act("ok",["sf2"],function(doc){var g=cur(c);if(g.bst)g.bstHist=(g.bstHist||[]).concat([g.bst]);g.bst={value:+$("sv").value,rec:r,cap:+$("sc").value||0,terms:$("st").value.trim(),risk:$("sk").value,doc:doc,by:u.id,at:now()};delete g.revNote;ilog(g,"أعد الدراسة: "+(r==="nego"?"التفاوض بسقف "+money(g.bst.cap):"عدم المضي"));go(g,"bRev1");saveCase(g)})}};
F.bRev1=function(c){var s=c.bst;return pBox(c)+'<table><tr><th>القيمة المقدّرة</th><td>'+money(s.value)+'</td></tr><tr><th>التوصية</th><td><b>'+(s.rec==="nego"?"التفاوض":"عدم المضي")+'</b></td></tr>'+(s.cap?'<tr><th>السقف</th><td>'+money(s.cap)+'</td></tr>':'')+'<tr><th>الشروط</th><td>'+esc(s.terms||"—")+'</td></tr><tr><th>الدراسة</th><td>'+att(s.doc)+'</td></tr></table>'+revForm("")};
B.bRev1=function(c,u){$("ok").onclick=function(){var g=cur(c);g.bst.okBy=u.id;g.decReq=newNo(g,"NEG");ilog(g,"أجاز الدراسة، وأُرسل طلب إذن التفاوض ("+g.decReq+")");go(g,"bPermit");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب سبب الإعادة");return}var g=cur(c);g.revNote="أعاده المراجع: "+n;ilog(g,"أعاد الدراسة: "+n);go(g,"bStudy");saveCase(g,"تمت الإعادة")}};
F.bPermit=function(c){var s=c.bst,P=c.permit||{};return pnote(c)+(c.capNote?'<div class="note">'+esc(c.capNote)+'</div>':'')+'<table><tr><th>الطلب</th><td>'+esc(c.decReq)+'</td></tr><tr><th>العقار</th><td>'+esc(c.prop.name)+' · '+money(c.prop.price)+ovB(c)+'</td></tr><tr><th>القيمة المقدّرة</th><td>'+money(s.value)+'</td></tr><tr><th>التوصية</th><td>'+(s.rec==="nego"?"التفاوض":"عدم المضي")+'</td></tr><tr><th>الدراسة</th><td>'+att(s.doc)+'</td></tr></table>'+
 '<div class="grid"><label>القرار<select id="pd"><option value="">—</option><option value="ok">إذن تفاوض</option><option value="more">استكمال الدراسة</option><option value="no">عدم المضي</option><option value="later">تأجيل</option></select></label><label id="pcondL" style="display:none">شرط الاستئناف<input id="pcond"></label><label>السقف (ر.س)<input id="pc" data-num="1" inputmode="decimal" step="any" value="'+esc(c.bstCapReq||s.cap||"")+'"></label><label>الشروط<input id="pt" value="'+esc(s.terms||"")+'"></label><label>ينتهي في<input id="pe" type="date"></label><label>ملاحظة<input id="pn2"></label></div><div class="sub">الإذن لا يجيز شراء ولا عربونًا</div><div class="row"><button id="go">قرار</button></div>'};
B.bPermit=function(c){$("go").onclick=function(){var d=$("pd").value,g=cur(c),n=$("pn2").value.trim();if(!d){toast("اختر القرار");return}if(d==="later")return post(c,n);
 if(d==="ok"){if(!(+$("pc").value>0)||!$("pe").value){toast("السقف وتاريخ الانتهاء مطلوبان");return}if($("pe").value<today()){toast("تاريخ الانتهاء مضى");return}if(g.permit)g.permitHist=(g.permitHist||[]).concat([g.permit]);g.permit={no:g.decReq,cap:+$("pc").value,terms:$("pt").value.trim(),until:$("pe").value,by:g.auth.name,at:now()};delete g.capNote;ilog(g,"أذن بالتفاوض بسقف "+money(g.permit.cap)+" حتى "+g.permit.until+" ("+g.decReq+")، بلا شراء ولا عربون");go(g,"bNego")}
 else if(d==="more"){g.revNote="طلب المخوّل استكمال الدراسة"+(n?": "+n:"");ilog(g,"طلب استكمال الدراسة ("+g.decReq+")"+(n?" · "+n:""));go(g,"bStudy")}
 else{ilog(g,"قرّر عدم المضي ("+g.decReq+")"+(n?" · "+n:""));close(g,"قرّر المخوّل عدم المضي في الشراء")}saveCase(g)}};
F.bNego=function(c){var P=c.permit;return'<table><tr><th>إذن التفاوض</th><td>'+esc(P.no)+'</td></tr><tr><th>السقف</th><td><b>'+money(P.cap)+'</b></td></tr><tr><th>الشروط</th><td>'+esc(P.terms||"—")+'</td></tr><tr><th>ينتهي</th><td>'+esc(P.until)+'</td></tr><tr><th>السعر المطلوب</th><td>'+money(c.prop.price)+'</td></tr></table>'+(c.buyNote?'<div class="note">'+esc(c.buyNote)+'</div>':'')+
 '<div class="grid"><label>العرض النهائي (ر.س)<input id="nf" data-num="1" inputmode="decimal" step="any"></label><label>الشروط النهائية<input id="nt"></label><label>محضر التفاوض<input type="file" id="nm"></label></div><div class="row"><button id="ok">للمراجعة</button></div>'};
B.bNego=function(c,u){$("ok").onclick=function(){var f=+$("nf").value;if(!(f>0)||!hasFile("nm")){toast("العرض النهائي والمحضر مطلوبان");return}var g0=cases[c.id];if(g0.permit.until&&g0.permit.until<new Date().toISOString().slice(0,10)){var g1=cur(c);g1.capNote="انتهى إذن التفاوض";g1.decReq=newNo(g1,"NEG");ilog(g1,"انتهى إذن التفاوض، أُعيد طلب الإذن ("+g1.decReq+")");go(g1,"bPermit");saveCase(g1,"تمت الإعادة");return}
 act("ok",["nm"],function(doc){var g=cur(c);g.nego={price:f,terms:$("nt").value.trim(),doc:doc,by:u.id,at:now()};delete g.buyNote;
  if(f>g.permit.cap){g.bstCapReq=f;g.capNote="العرض النهائي "+money(f)+" يتجاوز السقف "+money(g.permit.cap)+"، ولا التزام";g.decReq=newNo(g,"NEG");ilog(g,"العرض "+money(f)+" تجاوز السقف، أُعيد طلب الإذن ("+g.decReq+") دون أي التزام");go(g,"bPermit");saveCase(g,"تجاوز السقف");return}
  ilog(g,"وثّق نتيجة التفاوض: "+money(f)+" (وصل: "+doc.name+")");go(g,"bRev2");saveCase(g)})}};
F.bRev2=function(c){var N=c.nego;return'<table><tr><th>العرض النهائي</th><td><b>'+money(N.price)+'</b> من سقف '+money(c.permit.cap)+'</td></tr><tr><th>الشروط</th><td>'+esc(N.terms||"—")+'</td></tr><tr><th>المحضر</th><td>'+att(N.doc)+'</td></tr><tr><th>القيمة المقدّرة</th><td>'+money(c.bst.value)+'</td></tr></table>'+revForm("")};
B.bRev2=function(c,u){$("ok").onclick=function(){var g=cur(c);g.nego.okBy=u.id;g.decReq=newNo(g,"BUY");ilog(g,"أجاز نتيجة التفاوض، وأُرسل طلب اعتماد الشراء ("+g.decReq+")");go(g,"bBuy");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب سبب الإعادة");return}var g=cur(c);g.buyNote="أعاده المراجع: "+n;ilog(g,"أعاد نتيجة التفاوض: "+n);go(g,"bNego");saveCase(g,"تمت الإعادة")}};
F.bBuy=function(c){var N=c.nego;return pnote(c)+'<table><tr><th>الطلب</th><td>'+esc(c.decReq)+'</td></tr><tr><th>العقار</th><td>'+esc(c.prop.name)+'</td></tr><tr><th>السعر</th><td><b>'+money(N.price)+'</b></td></tr><tr><th>الشروط</th><td>'+esc(N.terms||"—")+'</td></tr><tr><th>المحضر</th><td>'+att(N.doc)+'</td></tr></table>'+
 '<div class="grid"><label>القرار<select id="bd"><option value="">—</option><option value="ok">اعتماد الشراء</option><option value="amend">تعديل السعر أو الشروط</option><option value="no">عدم الشراء</option><option value="later">تأجيل</option></select></label><label id="pcondL" style="display:none">شرط الاستئناف<input id="pcond"></label><label>القرار الموقّع<input type="file" id="bdf"></label><label>المخوّل بالتوقيع<input id="sn"></label><label>تفويض التوقيع<input type="file" id="sd"></label><label>ملاحظة<input id="bn2"></label></div><div class="row"><button id="go">قرار</button></div>'};
B.bBuy=function(c){$("go").onclick=function(){var d=$("bd").value,n=$("bn2").value.trim();if(!d){toast("اختر القرار");return}if(d==="later")return post(c,n);
 if(d==="amend"){var g=cur(c);g.buyNote="طلب المخوّل تعديل السعر أو الشروط"+(n?": "+n:"");ilog(g,"طلب تعديل السعر أو الشروط ("+g.decReq+")");go(g,"bNego");saveCase(g,"تمت الإعادة");return}
 if(d==="no"){var g2=cur(c);ilog(g2,"قرّر عدم الشراء ("+g2.decReq+")"+(n?" · "+n:""));close(g2,"قرّر المخوّل عدم الشراء");saveCase(g2,"تم إقفال الملف");return}
 var sn=$("sn").value.trim();if(!hasFile("bdf")||!sn||!hasFile("sd")){toast("القرار الموقّع واسم المخوّل بالتوقيع وتفويضه مطلوبة");return}
 act("go",["bdf","sd"],function(dd,sd){var g=cur(c);g.buyDec={no:g.decReq,price:g.nego.price,doc:dd,by:g.auth.name,at:now()};g.signer={name:sn,doc:sd,status:"uploaded",at:now()};ilog(g,"اعتمد الشراء بسعر "+money(g.nego.price)+" ("+g.decReq+")، وسمّى "+sn+" للتوقيع");go(g,"bSV");saveCase(g)})}};
F.bSV=function(c){return'<table><tr><th>اعتماد الشراء</th><td>'+esc(c.buyDec.no)+' · '+money(c.buyDec.price)+' '+att(c.buyDec.doc)+'</td></tr><tr><th>المخوّل بالتوقيع</th><td>'+esc(c.signer.name)+'</td></tr><tr><th>التفويض</th><td>'+att(c.signer.doc)+'</td></tr></table>'+aiBox(c.buyDec.doc)+aiBox(c.signer.doc)+'<div class="grid"><label>القرار والتفويض موقّعان ويطابقان<select id="v1"><option>نعم</option><option>لا</option></select></label></div>'+sgSel(c)+'<div class="row"><button id="ok">مطابق</button><button class="q" id="no">إعادة للمخوّل</button></div>'};
B.bSV=function(c,u){$("ok").onclick=function(){if($("v1").value!=="نعم"){toast("غير مطابق: أعد للمخوّل");return}if(!acOk(c.signer.name,"اختر حساب الموقّع بعد التحقق منه"))return;var g=cur(c);g.signer.status="verified";g.signer.verifiedBy=u.id;sgBind(g);ilog(g,"تحقق من اعتماد الشراء وتفويض التوقيع لـ"+g.signer.name+acWho(g.signer.name));go(g,"bSign");saveCase(g)};
 $("no").onclick=function(){var w=needWhy("no");if(!w)return;var g=cur(c);g.buyNote="أعاده مسؤول الملف: "+w;ilog(g,"أعاد اعتماد الشراء وتفويض التوقيع: "+w);delete g.signer;delete g.buyDec;go(g,"bBuy");saveCase(g,"تمت الإعادة")}};
F.bSign=function(c){return'<table><tr><th>العقار</th><td>'+esc(c.prop.name)+'</td></tr><tr><th>السعر</th><td>'+money(c.buyDec.price)+'</td></tr><tr><th>الاعتماد</th><td>'+esc(c.buyDec.no)+'</td></tr></table><div class="grid"><label>رقم العقد<input id="cn"></label><label>العقد الموقّع<input type="file" id="cf"></label><label>محضر التسليم<input type="file" id="hf2"></label></div><div class="row"><button id="ok">إرسال</button></div>'};
B.bSign=function(c){$("ok").onclick=function(){var n=$("cn").value.trim();if(!n||!hasFile("cf")||!hasFile("hf2")){toast("رقم العقد والعقد الموقّع ومحضر التسليم مطلوبة");return}
 act("ok",["cf","hf2"],function(doc,hd){var g=cur(c);g.contract={no:n,doc:doc,handover:hd,by:g.signer.name,at:now()};ilog(g,"رفع عقد الشراء الموقّع "+n+" ومحضر التسليم");close(g,"اكتمل الشراء والتسليم");saveCase(g,"اكتمل الملف")})}};
/* ---------- حوكمة أصل ---------- */
function gBox(c){return'<table><tr><th>الأصل</th><td>'+esc(c.asset.name)+(c.asset.deed&&c.asset.deed.no?' · صك '+esc(c.asset.deed.no):'')+'</td></tr><tr><th>المطلوب</th><td>'+esc(c.gq.need)+'</td></tr><tr><th>القائم</th><td>'+(c.docs&&c.docs.gc?att(c.docs.gc):"لا يوجد")+'</td></tr></table>'}
function gRows(gv){return'<table><tr><th>نوع القرار</th><th>المخوّل</th><th>السقف أو النطاق</th></tr>'+gv.rows.map(function(r){return'<tr><td>'+esc(r.t)+'</td><td>'+esc(r.w)+'</td><td>'+esc(r.s)+'</td></tr>'}).join("")+'</table><table><tr><th>الفرق عن القائم</th><td>'+esc(gv.diff)+'</td></tr><tr><th>المسودة</th><td>'+att(gv.doc)+' · إصدار '+gv.v+'</td></tr></table>'}
var GDEF=["التأجير","الصيانة والصرف","البيع أو الشراء","التطوير"];
F.gCmp=function(c){var r=(c.gv&&c.gv.rows)||[];return gBox(c)+(c.revNote?'<div class="note">'+esc(c.revNote)+'</div>':'')+'<h2>المصفوفة المقترحة</h2><div class="grid">'+[0,1,2,3].map(function(i){var x=r[i]||{};return'<label>نوع القرار<input id="gt'+i+'" value="'+esc(x.t||GDEF[i])+'"></label><label>المخوّل<input id="gw'+i+'" value="'+esc(x.w||"")+'"></label><label>السقف أو النطاق<input id="gs'+i+'" value="'+esc(x.s||"")+'"></label>'}).join("")+'</div><div class="grid"><label>الفرق عن القائم<textarea id="gdf" rows="2">'+esc((c.gv&&c.gv.diff)||"")+'</textarea></label><label>مسودة السياسة<input type="file" id="gpf"></label></div><div class="row"><button id="ok">للمراجعة</button></div>'};
B.gCmp=function(c,u){$("ok").onclick=function(){var rows=[0,1,2,3].map(function(i){return{t:$("gt"+i).value.trim(),w:$("gw"+i).value.trim(),s:$("gs"+i).value.trim()}}).filter(function(r){return r.t&&r.w});var d=$("gdf").value.trim();if(!rows.length){toast("أكمل صفًا واحدًا على الأقل");return}if(!d){toast("اكتب الفرق عن القائم");return}if(!hasFile("gpf")&&!(c.gv&&c.gv.doc)){toast("أرفق مسودة السياسة");return}
 act("ok",["gpf"],function(doc){var g=cur(c);if(g.gv)g.gvHist=(g.gvHist||[]).concat([g.gv]);g.gv={rows:rows,diff:d,doc:doc||g.gv&&g.gv.doc,by:u.id,at:now(),v:(g.gvHist||[]).length+1};delete g.revNote;ilog(g,"أعد مسودة المصفوفة (إصدار "+g.gv.v+"، "+rows.length+" صلاحيات)");go(g,"gRev");saveCase(g)})}};
F.gRev=function(c){return gBox(c)+gRows(c.gv)+revForm("")};
B.gRev=function(c,u){$("ok").onclick=function(){var g=cur(c);g.gv.okBy=u.id;g.decReq=newNo(g,"GOV");ilog(g,"أجاز المسودة، وأُرسلت للمخوّل ("+g.decReq+")");go(g,"gApp");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب سبب الإعادة");return}var g=cur(c);g.revNote="أعاده المراجع: "+n;ilog(g,"أعاد المسودة: "+n);go(g,"gCmp");saveCase(g,"تمت الإعادة")}};
F.gApp=function(c){return pnote(c)+'<table><tr><th>الطلب</th><td>'+esc(c.decReq)+'</td></tr></table>'+gRows(c.gv)+'<div class="grid"><label>القرار<select id="gd"><option value="">—</option><option value="ok">اعتماد</option><option value="amend">تعديل</option><option value="no">عدم الاعتماد</option><option value="later">تأجيل</option></select></label><label id="pcondL" style="display:none">شرط الاستئناف<input id="pcond"></label><label>القرار الموقّع<input type="file" id="gaf"></label><label>ملاحظة<input id="gn"></label></div><div class="row"><button id="go">قرار</button></div>'};
B.gApp=function(c){$("go").onclick=function(){var d=$("gd").value,n=$("gn").value.trim();if(!d){toast("اختر القرار");return}if(d==="later")return post(c,n);if(d==="ok"&&!hasFile("gaf")){toast("أرفق القرار الموقّع");return}if(d==="amend"&&!n){toast("اكتب التعديل المطلوب");return}
 act("go",["gaf"],function(doc){var g=cur(c);if(d==="ok"){g.govDec={no:g.decReq,doc:doc,by:g.auth.name,at:now(),v:g.gv.v};ilog(g,"اعتمد السياسة والمصفوفة ("+g.decReq+")"+(n?" · "+n:""));go(g,"gIssue");saveCase(g)}
  else if(d==="amend"){g.revNote="طلب المخوّل تعديلًا: "+n;ilog(g,"طلب تعديل المصفوفة ("+g.decReq+"): "+n);go(g,"gCmp");saveCase(g,"تمت الإعادة")}
  else{ilog(g,"لم يعتمد المصفوفة ("+g.decReq+")"+(n?" · "+n:""));close(g,"لم يعتمد المخوّل السياسة والمصفوفة");saveCase(g,"تم إقفال الملف")}})}};
F.gIssue=function(c){return gRows(c.gv)+'<table><tr><th>الاعتماد</th><td>'+esc(c.govDec.no)+' · '+att(c.govDec.doc)+'</td></tr></table><div class="grid"><label>رقم الإصدار<input id="gvn" value="'+esc(c.gv.v+".0")+'"></label><label>تاريخ السريان<input id="gef" type="date"></label></div><div class="row"><button id="ok">إصدار</button></div>'};
B.gIssue=function(c,u){$("ok").onclick=function(){var v=$("gvn").value.trim(),e=$("gef").value;if(!v||!e){toast("رقم الإصدار وتاريخ السريان مطلوبان");return}var g=cur(c);if(!g.govDec||g.govDec.v!==g.gv.v){toast("المسودة غير معتمدة");return}g.govIssued={ver:v,eff:e,rows:clone(g.gv.rows),by:u.name,at:now()};ilog(g,"أصدر السياسة والمصفوفة إصدار "+v+" نافذًا من "+e);close(g,"صدرت السياسة والمصفوفة نافذتين من "+e);saveCase(g,"اكتمل الملف")}};

/* ---------- كفاءة التشغيل ---------- */
function expertReady(){return allUsers().some(function(u){return u.kind==="nazara"&&u.status==="active"&&has(u,"exp")})}
function eBox(c){var d=c.ed;return'<table><tr><th>الأصل</th><td>'+esc(c.asset.name)+'</td></tr><tr><th>أساس المقارنة</th><td>'+esc(d?d.basis:"—")+'</td></tr><tr><th>المصروف الإجمالي</th><td>'+money(d?d.total:c.eq.total)+'</td></tr><tr><th>مستوى الخدمة</th><td>'+esc(d?d.service:c.eq.service)+'</td></tr>'+(d?'<tr><th>البيانات</th><td>'+att(d.doc)+'</td></tr>':'')+'</table>'}
function eOptsT(eo){return'<table><tr><th>الخيار</th><th>الوفر السنوي</th><th>الأثر على الخدمة</th></tr>'+eo.opts.map(function(o){return'<tr><td>'+esc(o.n)+'</td><td>'+money(o.save)+'</td><td>'+esc(o.imp)+'</td></tr>'}).join("")+'</table><table><tr><th>التقرير</th><td>'+att(eo.doc)+' · إصدار '+eo.v+' · تقرير مراجعة فقط، دون شهادة أو ضمان</td></tr></table>'}
F.eData=function(c){return eBox(c)+'<div class="grid"><label>أساس المقارنة<select id="ebs"><option>السنة السابقة</option><option>أصول مماثلة</option><option>متوسط السوق</option></select></label><label>المصروف الإجمالي السنوي (ر.س)<input id="ett" data-num="1" inputmode="decimal" step="any" value="'+esc(c.eq.total||"")+'"></label><label>مستوى الخدمة<input id="esv" value="'+esc(c.eq.service||"")+'"></label><label>ملف البيانات<input type="file" id="edf"></label></div><div class="row"><button id="ok">للخبير</button></div>'};
B.eData=function(c,u){$("ok").onclick=function(){var t=+$("ett").value,s=$("esv").value.trim();if(!(t>0)||!s){toast("المصروف ومستوى الخدمة مطلوبان");return}if(!hasFile("edf")){toast("أرفق ملف البيانات");return}act("ok",["edf"],function(doc){var g=cur(c);g.ed={basis:$("ebs").value,total:t,service:s,doc:doc,by:u.id,at:now()};ilog(g,"ثبّت البيانات الأساسية: "+money(t)+" · "+g.ed.basis);go(g,"eOpts");saveCase(g)})}};
F.eOpts=function(c){var o=(c.eo&&c.eo.opts)||[];return eBox(c)+(c.revNote?'<div class="note">'+esc(c.revNote)+'</div>':'')+'<h2>الخيارات</h2><div class="grid">'+[0,1,2].map(function(i){var x=o[i]||{};return'<label>الخيار<input id="eo'+i+'" value="'+esc(x.n||"")+'"></label><label>الوفر السنوي (ر.س)<input id="ev'+i+'" data-num="1" inputmode="decimal" step="any" value="'+esc(x.save||"")+'"></label><label>الأثر على الخدمة<select id="ei'+i+'"><option>لا أثر</option><option>تحسّن</option><option>تراجع محدود</option></select></label>'}).join("")+'</div><div class="grid"><label>تقرير المراجعة<input type="file" id="erf"></label></div><div class="row"><button id="ok">للمراجعة</button></div>'};
B.eOpts=function(c,u){$("ok").onclick=function(){var o=[0,1,2].map(function(i){return{n:$("eo"+i).value.trim(),save:+$("ev"+i).value||0,imp:$("ei"+i).value}}).filter(function(x){return x.n});if(!o.length){toast("اكتب خيارًا واحدًا على الأقل");return}if(!hasFile("erf")&&!(c.eo&&c.eo.doc)){toast("أرفق تقرير المراجعة");return}
 act("ok",["erf"],function(doc){var g=cur(c);if(g.eo)g.eoHist=(g.eoHist||[]).concat([g.eo]);g.eo={opts:o,doc:doc||g.eo&&g.eo.doc,by:u.id,at:now(),v:(g.eoHist||[]).length+1};delete g.revNote;ilog(g,"أعد الخبير "+o.length+" خيارات (إصدار "+g.eo.v+")");go(g,"eRev");saveCase(g)})}};
F.eRev=function(c){return eBox(c)+eOptsT(c.eo)+revForm("")};
B.eRev=function(c,u){$("ok").onclick=function(){var g=cur(c);g.eo.okBy=u.id;g.decReq=newNo(g,"EFF");ilog(g,"أجاز التقرير، وأُرسل للمخوّل ("+g.decReq+")");go(g,"eDec");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب سبب الإعادة");return}var g=cur(c);g.revNote="أعاده المراجع: "+n;ilog(g,"أعاد التقرير: "+n);go(g,"eOpts");saveCase(g,"تمت الإعادة")}};
F.eDec=function(c){return pnote(c)+'<table><tr><th>الطلب</th><td>'+esc(c.decReq)+'</td></tr></table>'+eBox(c)+eOptsT(c.eo)+'<div class="grid"><label>القرار<select id="edc"><option value="">—</option>'+c.eo.opts.map(function(o,i){return'<option value="'+i+'">اعتماد: '+esc(o.n)+'</option>'}).join("")+'<option value="none">عدم التغيير</option><option value="more">استكمال</option><option value="later">تأجيل</option></select></label><label id="pcondL" style="display:none">شرط الاستئناف<input id="pcond"></label><label>قياس الأثر<select id="emz"><option value="">لا</option><option value="1">نعم</option></select></label><label>ملاحظة<input id="edn"></label></div><div class="row"><button id="go">قرار</button></div>'};
B.eDec=function(c){$("go").onclick=function(){var d=$("edc").value,n=$("edn").value.trim(),mz=$("emz").value==="1";if(!d){toast("اختر القرار");return}if(d==="later")return post(c,n);if(d==="more"&&!n){toast("اكتب المطلوب استكماله");return}var g=cur(c);
 if(d==="more"){g.revNote="طلب المخوّل استكمالًا: "+n;ilog(g,"طلب استكمال التقرير ("+g.decReq+"): "+n);go(g,"eOpts");saveCase(g,"تمت الإعادة");return}
 var lab=d==="none"?"عدم التغيير":"اعتماد «"+g.eo.opts[+d].n+"»";g.effDec={v:d,label:lab,measure:mz&&d!=="none",note:n,no:g.decReq,by:g.auth.name,at:now()};ilog(g,"قرّر ("+g.decReq+"): "+lab+(g.effDec.measure?" مع قياس الأثر":"")+(n?" · "+n:""));
 if(g.effDec.measure){go(g,"eMeas");saveCase(g)}else{close(g,"سُلّم تقرير المراجعة وقرّر المخوّل: "+lab);saveCase(g,"اكتمل الملف")}}};
F.eMeas=function(c){var o=c.eo.opts[+c.effDec.v];return'<table><tr><th>المعتمد</th><td>'+esc(o.n)+' · '+money(o.save)+' متوقع</td></tr></table><div class="grid"><label>الوفر الفعلي (ر.س)<input id="emv" data-num="1" inputmode="decimal" step="any"></label><label>مستوى الخدمة بعده<input id="ems"></label><label>تقرير القياس<input type="file" id="emf"></label></div><div class="row"><button id="ok">إرسال</button></div>'};
B.eMeas=function(c,u){$("ok").onclick=function(){var v=$("emv").value,s=$("ems").value.trim();if(v===""||!s){toast("الوفر ومستوى الخدمة مطلوبان");return}if(!hasFile("emf")){toast("أرفق تقرير القياس");return}act("ok",["emf"],function(doc){var g=cur(c);g.effMeas={save:+v,service:s,doc:doc,by:u.id,at:now()};ilog(g,"قاس الأثر: وفر "+money(+v)+" · الخدمة: "+s);close(g,"سُلّم تقرير المراجعة وقياس الأثر");saveCase(g,"اكتمل الملف")})}};

/* ---------- أعلى وأفضل استخدام ---------- */
function hBox(c){var d=c.asset.deed||{};return'<table><tr><th>الأصل</th><td>'+esc(c.asset.name)+(c.asset.area?' · '+esc(c.asset.area)+' م²':'')+'</td></tr><tr><th>الصك</th><td>'+esc(d.no||"")+' '+att(c.asset.doc)+'</td></tr><tr><th>الاستخدام الحالي</th><td>'+esc(c.hq.use||"—")+'</td></tr>'+(c.he?'<tr><th>الاشتراطات</th><td>'+esc(c.he.zoning)+'</td></tr><tr><th>القيود</th><td>'+esc(c.he.limits||"لا يوجد")+'</td></tr><tr><th>الأدلة</th><td>'+att(c.he.doc)+(c.he.gaps?' · النواقص: '+esc(c.he.gaps):'')+'</td></tr>':'')+'</table>'}
function hOptsT(hs,noRec){var Y=function(x){return x?"✓":"✗"};return'<table><tr><th>الاستخدام</th><th>مسموح</th><th>ممكن</th><th>مجدٍ</th><th>القيمة</th></tr>'+hs.opts.map(function(o){return'<tr><td>'+esc(o.n)+(o.w?'<span class="ow">'+esc(o.w)+'</span>':'')+'</td><td>'+Y(o.l)+'</td><td>'+Y(o.p)+'</td><td>'+Y(o.f)+'</td><td>'+money(o.v)+'</td></tr>'}).join("")+'</table>'+(noRec?'':'<table><tr><th>التوصية</th><td><b>'+esc(hs.rec)+'</b></td></tr><tr><th>الدراسة</th><td>'+att(hs.doc)+' · إصدار '+hs.ver+'</td></tr></table>')}
F.hEvid=function(c){return dupBox(c)+hBox(c)+aiBox(c.asset.doc)+'<div class="grid"><label>الاشتراطات النظامية<input id="hz"></label><label>القيود (شروط الواقف وغيرها)<input id="hc"></label><label>النواقص<input id="hg"></label><label>ملف الأدلة<input type="file" id="hef"></label></div><div class="row"><button id="ok">للدراسة</button></div>'};
B.hEvid=function(c,u){$("ok").onclick=function(){var z=$("hz").value.trim();if(!z){toast("اكتب الاشتراطات النظامية");return}var dn=$("dpn")?$("dpn").value.trim():"";if(c.dupHold&&!c.dupHold.ok&&!dn){toast("اكتب نتيجة مراجعة تكرار الصك");return}if(!hasFile("hef")){toast("أرفق ملف الأدلة");return}act("ok",["hef"],function(doc){var g=cur(c);if(g.dupHold&&!g.dupHold.ok){g.dupHold.ok=true;g.dupHold.note=dn;g.dupHold.by=u.id;inlog(g,"راجع تكرار الصك: "+dn)}g.he={zoning:z,limits:$("hc").value.trim(),gaps:$("hg").value.trim(),doc:doc,by:u.id,at:now()};ilog(g,"ثبّت أدلة الأصل"+(g.he.gaps?" · النواقص: "+g.he.gaps:""));go(g,"hStudy");saveCase(g)})}};
F.hStudy=function(c){var o=(c.hs&&c.hs.opts)||[],yn=function(id,v){return'<select id="'+id+'"><option value="">لا</option><option value="1"'+(v?" selected":"")+'>نعم</option></select>'};return hBox(c)+(c.revNote?'<div class="note">'+esc(c.revNote)+'</div>':'')+(function(){var b=(c.hs&&c.hs.brief)||{},I=b.items||[];return'<h2>التعريف</h2><label>المطلوب في سطرين<textarea id="bq" rows="2">'+esc(b.ask||"")+'</textarea></label><div class="grid">'+[0,1,2].map(function(i){var x=I[i]||{};return'<label>العقار<input id="bn'+i+'" value="'+esc(x.n||(i||I.length?"":c.asset.name))+'"></label><label>ما هو وما وضعه<textarea id="bd'+i+'" rows="2">'+esc(x.d||"")+'</textarea></label>'}).join("")+'</div>'})()+'<h2>الاستخدامات</h2><div class="grid">'+[0,1,2].map(function(i){var x=o[i]||{};return'<label>الاستخدام<input id="hu'+i+'" value="'+esc(x.n||"")+'"></label><label>مسموح نظامًا'+yn("hl"+i,x.l)+'</label><label>ممكن فعليًا'+yn("hp"+i,x.p)+'</label><label>مجدٍ ماليًا'+yn("hf"+i,x.f)+'</label><label>القيمة التقديرية (ر.س)<input id="hv'+i+'" data-num="1" inputmode="decimal" step="any" value="'+esc(x.v||"")+'"></label><label>سبب الحكم<input id="hn'+i+'" value="'+esc(x.w||"")+'"></label>'}).join("")+'</div><label>سبب التوصية<textarea id="bw" rows="2">'+esc(((c.hs&&c.hs.brief)||{}).why||"")+'</textarea></label><div class="grid"><label>التوصية<select id="hr"><option value="">—</option><option value="0">الاستخدام ١</option><option value="1">الاستخدام ٢</option><option value="2">الاستخدام ٣</option><option value="none">عدم المضي</option></select></label><label>الدراسة<input type="file" id="hsf"></label></div><div class="row"><button id="ok">للمراجعة</button></div>'};
B.hStudy=function(c,u){$("ok").onclick=function(){var all=[0,1,2].map(function(i){return{n:$("hu"+i).value.trim(),l:$("hl"+i).value==="1",p:$("hp"+i).value==="1",f:$("hf"+i).value==="1",v:+$("hv"+i).value||0,w:$("hn"+i).value.trim()}}),r=$("hr").value,bi=[0,1,2].map(function(i){return{n:$("bn"+i).value.trim(),d:$("bd"+i).value.trim()}}).filter(function(x){return x.n&&x.d}),bf={ask:$("bq").value.trim(),items:bi,why:$("bw").value.trim()};if(!bf.ask){toast("اكتب المطلوب من الدراسة");return}if(!bi.length){toast("عرّف العقار: ما هو وما وضعه");return}if(!bf.why){toast("اكتب سبب التوصية");return}var opts=all.filter(function(x){return x.n});if(opts.length<2){toast("قارن استخدامين على الأقل");return}if(!r){toast("اختر التوصية");return}
 var rec;if(r==="none")rec="عدم المضي";else{var x=all[+r];if(!x||!x.n){toast("الاستخدام المختار فارغ");return}if(!(x.l&&x.p&&x.f)){toast("الموصى به يجتاز الاختبارات الثلاثة");return}if(opts.some(function(o){return o.l&&o.p&&o.f&&o.v>x.v})){toast("يوجد استخدام مجتاز بقيمة أعلى");return}rec=x.n}
 if(!hasFile("hsf")&&!(c.hs&&c.hs.doc)){toast("أرفق الدراسة");return}
 act("ok",["hsf"],function(doc){var g=cur(c);if(g.hs)g.hsHist=(g.hsHist||[]).concat([g.hs]);g.hs={opts:opts,rec:rec,brief:bf,doc:doc||g.hs&&g.hs.doc,by:u.id,at:now(),ver:(g.hsHist||[]).length+1};delete g.revNote;ilog(g,"أعد الدراسة: "+rec+" (إصدار "+g.hs.ver+")");go(g,"hRev");saveCase(g)})}};
/* يمشي بالقارئ من المطلوب إلى القرار، سؤالًا في كل شاشة */
var GT=["ما المطلوب؟","ما العقار؟","ما توصية الدراسة؟","الدراسة كاملة","ما قرارك؟"],GD={hRev:1,hDec:1},gd={k:"",n:0};
function gStep(c){var k=[c.id,c.stage,(c.hs||{}).ver].join("|");if(gd.k!==k)gd={k:k,n:0};return gd.n}
function brief(c){var b=(c.hs&&c.hs.brief)||{},one=[c.asset.area?c.asset.area+" م²":"",c.hq&&c.hq.use].filter(Boolean).join("، ");return{ask:b.ask||c.ask||c.asset.name,items:b.items&&b.items.length?b.items:[{n:c.asset.name,d:one}],why:b.why||""}}
function gNav(n){return'<div class="row">'+(n<4?'<button id="ok" data-n="1">التالي</button>':'')+(n?'<button class="q" id="gpv">السابق</button>':'')+wins(n,5)+'</div>'}
function guide(c,last){var n=gStep(c),b=brief(c),h="",T=function(R){R=R.filter(function(x){return x[1]});return R.length?'<table>'+R.map(function(x){return'<tr><th>'+x[0]+'</th><td>'+x[1]+'</td></tr>'}).join("")+'</table>':""},by=users[c.hs.by];
 if(n===0)h='<p class="say">'+esc(b.ask)+'</p>'+T([["الجهة",esc(c.org)],["الخدمة",esc(SVC[c.svc].name)],["أعدّ الدراسة",by?esc(by.name):""],["موعد التسليم",c.quote&&c.quote.due?esc(dateTxt(c.quote.due)):""]]);
 if(n===1)h='<div class="its">'+b.items.map(function(x){return'<div><h3>'+esc(x.n)+'</h3><p>'+esc(x.d)+'</p></div>'}).join("")+'</div>'+T([["القيود",esc((c.he||{}).limits||"")],["ما لم يُستكمل",esc((c.he||{}).gaps||"")],["الوثائق",[c.asset.doc].concat(Object.keys(c.docs||{}).map(function(k){return c.docs[k]}),(c.he||{}).doc).filter(Boolean).map(att).join("<br>")]]);
 if(n===2)h='<p class="say">'+esc(c.hs.rec)+'</p>'+(b.why?'<p class="sy">'+esc(b.why)+'</p>':'')+hOptsT(c.hs,1);
 if(n===3)h='<div class="pdfv" id="pdfv" tabindex="0" aria-label="صفحات الدراسة"><p>تُفتح الدراسة…</p></div><p class="sy">'+att(c.hs.doc)+'</p>';
 if(n===4)h=last;
 return h+gNav(n)}
function guideBind(c){var n=gStep(c);if($("gpv"))$("gpv").onclick=function(){gd.n--;render(true);top0()};if(n<4)$("ok").onclick=function(){gd.n++;render(true);top0()};if(n===3)showDoc($("pdfv"),c.hs.doc);return n===4}
/* صفحات المستند داخل الشاشة */
function showDoc(el,d){var u=d&&d.url;if(!el||!u)return;if(/^image\//.test(d.type||"")){el.innerHTML="";var im=new Image();im.alt=d.name||"";im.src=u;el.appendChild(im);return}
 lib().then(loadPdf).then(function(L){return fetch(u).then(function(r){return r.arrayBuffer()}).then(function(b){return L.getDocument({data:b,disableFontFace:true,isEvalSupported:false}).promise})}).then(function(pdf){el.innerHTML="";var k=0,w=Math.min(1600,Math.round((el.clientWidth||700)*Math.min(2,window.devicePixelRatio||1)));
  function nx(){k++;if(k>pdf.numPages||!el.isConnected)return;return pdf.getPage(k).then(function(pg){var v0=pg.getViewport({scale:1}),v=pg.getViewport({scale:w/v0.width}),cv=document.createElement("canvas");cv.width=v.width;cv.height=v.height;cv.setAttribute("role","img");cv.setAttribute("aria-label","صفحة "+ar(k));el.appendChild(cv);return pg.render({canvasContext:cv.getContext("2d"),viewport:v}).promise}).then(nx)}return nx()}).then(null,function(){el.innerHTML='<p>تعذّر عرضها هنا، افتح الملف أدناه.</p>'})}
F.hRev=function(c){return guide(c,revForm(""))};
B.hRev=function(c,u){if(!guideBind(c))return;$("ok").onclick=function(){var g=cur(c);g.hs.okBy=u.id;g.decReq=newNo(g,"HBU");ilog(g,"أجاز الدراسة، وأُرسلت للمخوّل ("+g.decReq+")");go(g,"hDec");saveCase(g)};
 $("no").onclick=function(){var n=$("rn").value.trim();if(!n){toast("اكتب سبب الإعادة");return}var g=cur(c);g.revNote="أعاده المراجع: "+n;ilog(g,"أعاد الدراسة: "+n);go(g,"hStudy");saveCase(g,"تمت الإعادة")}};
F.hDec=function(c){return pnote(c)+guide(c,'<table><tr><th>التوصية</th><td><b>'+esc(c.hs.rec)+'</b></td></tr></table>'+'<div class="grid"><label>القرار<select id="hdc"><option value="">—</option><option value="take">استلام</option><option value="ask">استفسار</option><option value="later">تأجيل</option></select></label><label id="pcondL" style="display:none">شرط الاستئناف<input id="pcond"></label><label>ملاحظة<input id="hdn"></label></div><div class="row"><button id="go">قرار</button></div>')};
B.hDec=function(c){if(!guideBind(c))return;$("go").onclick=function(){var d=$("hdc").value,n=$("hdn").value.trim();if(!d){toast("اختر القرار");return}if(d==="later")return post(c,n);if(d==="ask"&&!n){toast("اكتب الاستفسار");return}var g=cur(c);
 if(d==="ask"){g.revNote="استفسار المخوّل: "+n;ilog(g,"استفسر ("+g.decReq+"): "+n);go(g,"hStudy");saveCase(g,"تمت الإعادة");return}
 g.hDecR={no:g.decReq,by:g.auth.name,at:now(),note:n};ilog(g,"استلم الدراسة ("+g.decReq+")"+(n?" · "+n:""));close(g,"سُلّمت دراسة أعلى وأفضل استخدام: "+g.hs.rec);saveCase(g,"اكتمل الملف")}};
/* grant follow-up */
F.evidence=function(c){return'<table><tr><th>المانح</th><td>'+esc(c.org)+'</td></tr><tr><th>الشروط</th><td>'+esc(c.conditions)+'</td></tr></table>'+(c.evNote?'<div class="note">'+esc(c.evNote)+'</div>':'')+'<div class="grid"><label>ما أُنجز<input id="ed"></label><label>الدليل<input type="file" id="ef"></label></div><div class="row"><button id="ok">إرسال</button></div>'};
B.evidence=function(c,u){$("ok").onclick=function(){var d=$("ed").value.trim();if(!d||!hasFile("ef")){toast("اكتب ما أُنجز وأرفق الدليل");return}act("ok",["ef"],function(doc){var g=cur(c);g.ev={desc:d,doc:doc,at:now(),by:u.id};ilog(g,"رفع دليل الإنجاز"+(u.kind==="nazara"?" نيابة عن "+g.benef:"")+": "+d);go(g,"evReview");saveCase(g)})}};
F.evReview=function(c){return'<table><tr><th>الشروط</th><td>'+esc(c.conditions)+'</td></tr><tr><th>ما أُنجز</th><td>'+esc(c.ev.desc)+'</td></tr><tr><th>الدليل</th><td>'+att(c.ev.doc)+'</td></tr></table><div class="grid"><label>التوصية<select id="er"><option value="met">الشرط مستوفى</option><option value="not">غير مستوفى</option></select></label><label>ملاحظة<input id="en"></label></div><div class="row"><button id="ok">للمانح</button></div>'};
B.evReview=function(c){$("ok").onclick=function(){var g=cur(c);g.evRec={v:$("er").value,note:$("en").value.trim(),at:now()};ilog(g,"راجع الدليل: "+($("er").value==="met"?"مستوفى":"غير مستوفى"));go(g,"evDecide");saveCase(g)}};
F.evDecide=function(c){return'<table><tr><th>ما أُنجز</th><td>'+esc(c.ev.desc)+'</td></tr><tr><th>الدليل</th><td>'+att(c.ev.doc)+'</td></tr><tr><th>توصية نظارة</th><td><b>'+(c.evRec.v==="met"?"الشرط مستوفى":"غير مستوفى")+'</b>'+(c.evRec.note?' · '+esc(c.evRec.note):'')+'</td></tr></table><label>ملاحظة<input id="dn"></label><div class="row"><button id="ok">استيفاء وإقفال</button><button class="q" id="no">دليل آخر</button></div>'};
B.evDecide=function(c){$("ok").onclick=function(){var g=cur(c);ilog(g,"اعتمد استيفاء الشروط");close(g,"استُوفيت شروط المنحة");saveCase(g,"اكتمل الملف")};
 $("no").onclick=function(){if(!$("dn").value.trim()){toast("اكتب السبب");return}var g=cur(c);g.evNote="طلب المانح: "+$("dn").value.trim();ilog(g,"طلب دليلًا آخر");go(g,"evidence");saveCase(g,"تمت الإعادة")}};

render();
init();
})();

