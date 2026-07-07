import { useState, useEffect } from "react";
import { Home, Plus, Target, Check, X, ChevronRight, Archive, Settings, BookOpen, Menu, User, LogOut, RefreshCw, Award, Layers, Trash2, Eye, Bell, FileText, Zap, Calendar } from "lucide-react";
import { supabase } from "./supabaseClient";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;900&display=swap');
*{box-sizing:border-box;margin:0;padding:0}html{direction:rtl}
body,#root{font-family:'Cairo',sans-serif;background:#F0EDFF;color:#1A1A2E;min-height:100vh}
.layout{display:flex;min-height:100vh}
.sidebar{width:240px;background:#1A0D4A;height:100vh;position:fixed;right:0;top:0;display:flex;flex-direction:column;z-index:200;transition:transform .3s ease;overflow-y:auto}
.s-logo{padding:22px 20px;border-bottom:1px solid rgba(255,255,255,.1)}
.s-title{font-size:24px;font-weight:900;color:#F59E0B}
.s-sub{font-size:11px;color:rgba(255,255,255,.35);margin-top:3px}
.s-nav{flex:1;padding:12px}
.nsec{font-size:10px;color:rgba(255,255,255,.28);letter-spacing:1.2px;padding:10px 10px 4px;margin-top:4px}
.ni{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;cursor:pointer;color:rgba(255,255,255,.6);font-size:14px;font-weight:500;transition:all .2s;margin-bottom:2px;border:none;background:none;font-family:'Cairo',sans-serif;width:100%;text-align:right}
.ni:hover{background:rgba(255,255,255,.08);color:rgba(255,255,255,.9)}
.ni.act{background:rgba(245,158,11,.18);color:#F59E0B}
.s-user{padding:16px 20px;border-top:1px solid rgba(255,255,255,.1)}
.content{margin-right:240px;flex:1;padding:28px;min-height:100vh}
.card{background:white;border-radius:16px;padding:20px;box-shadow:0 2px 20px rgba(45,27,105,.07);border:1px solid rgba(45,27,105,.07)}
.btn{padding:10px 20px;border-radius:10px;border:none;cursor:pointer;font-family:'Cairo',sans-serif;font-size:14px;font-weight:600;transition:all .2s;display:inline-flex;align-items:center;gap:8px;line-height:1}
.bp{background:#2D1B69;color:white}.bp:hover{background:#4C3494;transform:translateY(-1px)}
.ba{background:#F59E0B;color:#1A1A2E}.ba:hover{background:#EF8C00;transform:translateY(-1px)}
.bo{background:transparent;color:#2D1B69;border:1.5px solid #DDD8F0}.bo:hover{border-color:#2D1B69;background:#F0EDFF}
.bg_{background:transparent;color:#6B6B8E;border:none;padding:8px 12px}.bg_:hover{background:#F0EDFF;color:#2D1B69}
.inp{width:100%;padding:10px 14px;border:1.5px solid #DDD8F0;border-radius:10px;font-family:'Cairo',sans-serif;font-size:14px;color:#1A1A2E;background:white;outline:none;text-align:right;direction:rtl;transition:border-color .2s}
.inp:focus{border-color:#2D1B69}
.txta{width:100%;padding:10px 14px;border:1.5px solid #DDD8F0;border-radius:10px;font-family:'Cairo',sans-serif;font-size:14px;color:#1A1A2E;background:white;outline:none;resize:vertical;min-height:80px;text-align:right;direction:rtl}
.txta:focus{border-color:#2D1B69}
.sel{width:100%;padding:10px 14px;border:1.5px solid #DDD8F0;border-radius:10px;font-family:'Cairo',sans-serif;font-size:14px;color:#1A1A2E;background:white;outline:none;direction:rtl;cursor:pointer}
.lbl{display:block;font-size:13px;font-weight:600;color:#4C3494;margin-bottom:6px}
.fg{margin-bottom:16px}
.tabs{display:flex;gap:4px;background:#EBE8FF;padding:4px;border-radius:12px;margin-bottom:20px;flex-wrap:wrap}
.tab{padding:8px 14px;border-radius:8px;cursor:pointer;font-size:13px;font-weight:600;color:#6B6B8E;border:none;background:transparent;font-family:'Cairo',sans-serif;white-space:nowrap;transition:all .2s}
.tab.act{background:white;color:#2D1B69;box-shadow:0 2px 8px rgba(45,27,105,.12)}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.g3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
.ph{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;flex-wrap:wrap;gap:12px}
.pt{font-size:22px;font-weight:700;color:#1A1A2E}
.ps{font-size:14px;color:#6B6B8E;margin-top:2px}
.stat{background:white;border-radius:14px;padding:18px;border:1px solid rgba(45,27,105,.07);box-shadow:0 2px 12px rgba(45,27,105,.05)}
.sv{font-size:28px;font-weight:700;color:#2D1B69;margin:4px 0}
.sl{font-size:12px;color:#6B6B8E;font-weight:500}
.gc{background:white;border-radius:16px;padding:20px;border:1px solid rgba(45,27,105,.07);box-shadow:0 2px 12px rgba(45,27,105,.05);cursor:pointer;transition:all .2s}
.gc:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(45,27,105,.13);border-color:#DDD8F0}
.ti{display:flex;align-items:center;gap:12px;padding:11px 12px;background:#F8F7FF;border-radius:10px;margin-bottom:8px;transition:background .15s}
.ti:hover{background:#EBE8FF}
.ck{width:22px;height:22px;border-radius:50%;border:2px solid #DDD8F0;flex-shrink:0;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .2s}
.ck.dn{background:#059669;border-color:#059669}
.mov{position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:1000;padding:20px}
.mo{background:white;border-radius:20px;padding:28px;width:100%;max-width:480px;max-height:85vh;overflow-y:auto;animation:fi .2s ease}
.toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:#1A0D4A;color:white;padding:12px 28px;border-radius:50px;font-size:14px;font-weight:600;z-index:9999;animation:fi .3s ease;white-space:nowrap;pointer-events:none;box-shadow:0 4px 20px rgba(45,27,105,.4)}
.chip{padding:7px 16px;border-radius:50px;border:1.5px solid #DDD8F0;font-size:13px;font-weight:500;cursor:pointer;font-family:'Cairo',sans-serif;background:white;color:#6B6B8E;transition:all .2s}
.chip.on{background:#2D1B69;border-color:#2D1B69;color:white}
.chip:hover:not(.on){border-color:#2D1B69;color:#2D1B69}
.mc{background:white;border-radius:14px;padding:18px;border:1.5px solid #DDD8F0;cursor:pointer;transition:all .2s}
.mc:hover{border-color:#4C3494;transform:translateY(-2px);box-shadow:0 6px 20px rgba(45,27,105,.1)}
.mc.on{border-color:#F59E0B;background:#FFFBEB}
.emp{text-align:center;padding:56px 20px;color:#6B6B8E}
.bc{display:flex;align-items:center;gap:6px;font-size:13px;color:#6B6B8E;margin-bottom:20px;flex-wrap:wrap}
.stl{font-size:15px;font-weight:700;color:#1A1A2E;margin-bottom:14px}
.mob-hdr{display:none;align-items:center;justify-content:space-between;padding:16px 20px;background:white;border-bottom:1px solid #F0EDFF;margin:-28px -28px 24px;position:sticky;top:0;z-index:50}
@keyframes fi{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes confetti-fall{0%{transform:translateY(0) rotate(0deg);opacity:1}100%{transform:translateY(110vh) rotate(600deg);opacity:0}}
@keyframes glow-in{0%{opacity:0;transform:scale(.85)}60%{transform:scale(1.05)}100%{opacity:1;transform:scale(1)}}
.anim{animation:fi .3s ease}
.div{border:none;border-top:1px solid #F0EDFF;margin:16px 0}
.bdg{display:inline-flex;align-items:center;padding:3px 10px;border-radius:20px;font-size:11px;font-weight:700}
.av{width:36px;height:36px;background:rgba(245,158,11,.2);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.tc{background:white;border-radius:12px;padding:14px;border:1.5px solid #DDD8F0;cursor:pointer;transition:all .2s;text-align:center}
.tc:hover,.tc.on{border-color:#F59E0B;background:#FFFBEB}
.oc{background:#F8F7FF;border-radius:12px;padding:14px;margin-bottom:10px;border:1px solid #EBE8FF}
.wsw{display:flex;align-items:center;justify-content:center;margin-bottom:28px}
.wsc{width:34px;height:34px;border-radius:50%;border:2px solid #DDD8F0;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#6B6B8E;background:white;transition:all .3s;flex-shrink:0}
.wsc.act{background:#2D1B69;border-color:#2D1B69;color:white}
.wsc.dn{background:#059669;border-color:#059669;color:white}
.wsl{width:28px;height:2px;background:#DDD8F0;flex-shrink:0}
.wsl.dn{background:#059669}
.pc{background:white;border-radius:14px;padding:18px;border:1px solid rgba(45,27,105,.07);margin-bottom:12px;box-shadow:0 2px 10px rgba(45,27,105,.04)}
.art{background:white;border-radius:14px;padding:18px;border:1px solid rgba(45,27,105,.07);cursor:pointer;transition:all .2s;margin-bottom:12px;display:flex;gap:16px}
.art:hover{border-color:#DDD8F0;box-shadow:0 4px 16px rgba(45,27,105,.08);transform:translateY(-1px)}
.focus-task{background:white;border-radius:16px;padding:20px;border:2px solid #EBE8FF;cursor:pointer;transition:all .25s;margin-bottom:12px;display:flex;align-items:center;gap:16px}
.focus-task:hover{border-color:#2D1B69;box-shadow:0 4px 20px rgba(45,27,105,.1)}
.focus-task.fdn{border-color:#059669;background:#F0FDF4;cursor:default}
.streak-pill{display:inline-flex;align-items:center;gap:6px;background:linear-gradient(135deg,#F59E0B,#EF8C00);color:white;padding:7px 16px;border-radius:50px;font-weight:700;font-size:13px;box-shadow:0 2px 12px rgba(239,140,0,.4)}
.day-card{background:white;border-radius:14px;padding:16px;border:1px solid rgba(45,27,105,.07);box-shadow:0 2px 10px rgba(45,27,105,.04);margin-bottom:12px}
.day-card.today{border-color:#F59E0B;border-width:2px}
.qr-box{background:#F8F7FF;border-radius:12px;padding:16px;margin-bottom:12px}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#DDD8F0;border-radius:3px}
@media(max-width:768px){.sidebar{transform:translateX(240px)}.sidebar.open{transform:translateX(0)}.content{margin-right:0;padding:16px}.g2,.g3,.g4{grid-template-columns:1fr}.mob-hdr{display:flex}}
`;

const METHODS={annual:[{id:'quarters',name:'الأرباع السنوية',desc:'تقسيم السنة إلى 4 أرباع لأهداف تدريجية',when:'للأهداف السنوية',ex:'ربع 1: تعلم ← ربع 2: تطبيق ← ربع 3: مشاريع ← ربع 4: إتقان',icon:'📅'},{id:'halves',name:'نصف سنوي',desc:'تقسيم السنة إلى نصفين',when:'للمشاريع الكبيرة',ex:'النصف الأول: تعلم | النصف الثاني: تطبيق',icon:'📆'},{id:'milestones',name:'محطات الإنجاز',desc:'نقاط تحقق رئيسية على الطريق',when:'للمشاريع المتسلسلة',ex:'المستوى 1 → المستوى 2 → الامتحان',icon:'🏁'},{id:'progmap',name:'خريطة التقدم',desc:'رسم مسار التقدم بصرياً',when:'للمتعلمين البصريين',ex:'من A1 إلى C1 بمراحل واضحة',icon:'🗺️'}],monthly:[{id:'periods',name:'تقسيم الشهر',desc:'3-4 فترات عمل متتالية',when:'للأهداف المنتظمة',ex:'أسبوع 1: تعلم | 2: تطبيق | 3: مراجعة | 4: تقييم',icon:'📋'},{id:'4weeks',name:'أربعة أسابيع',desc:'تخطيط كل أسبوع بشكل مستقل',when:'للأهداف الشهرية',ex:'4 مواضيع، موضوع لكل أسبوع',icon:'📊'},{id:'onefocus',name:'شهر بمحور واحد',desc:'التركيز على شيء واحد طوال الشهر',when:'لبناء العادات',ex:'شهر كامل للرياضة الصباحية',icon:'🎯'},{id:'sprints',name:'دفعات العمل',desc:'عمل مكثف ثم استراحة',when:'لأصحاب الوقت المحدود',ex:'5 أيام مكثفة + يومان استراحة',icon:'⚡'}],weekly:[{id:'top3w',name:'أهم 3 أولويات',desc:'3 أولويات فقط لكل أسبوع',when:'مناسب للجميع',ex:'1: الفصل | 2: مشروع | 3: مراجعة',icon:'🏆'},{id:'themed',name:'أيام متخصصة',desc:'كل يوم لنوع محدد من العمل',when:'لأصحاب المشاريع المتعددة',ex:'الأحد: إدارة | الاثنين: تعلم',icon:'📅'},{id:'timesplit',name:'تقسيم الوقت',desc:'توزيع ساعات الأسبوع',when:'لمن يريد توازناً',ex:'20 ساعة دراسة + 10 مشروع',icon:'⏰'},{id:'points',name:'نظام النقاط',desc:'مهام تتحول إلى نقاط',when:'لمحبي التحدي',ex:'صغيرة=1 | متوسطة=3 | كبيرة=5',icon:'🎮'}],daily:[{id:'135',name:'طريقة 1-3-5',desc:'1 كبيرة + 3 متوسطة + 5 صغيرة',when:'لليوم المتنوع',ex:'1 درس + 3 تمارين + 5 مراجعات',icon:'📝'},{id:'top3d',name:'أهم 3 يومية',desc:'3 مهام يومياً فقط',when:'لمن يريد البساطة',ex:'1: الفصل | 2: التمارين | 3: الملخص',icon:'✅'},{id:'blocks',name:'كتل الوقت',desc:'اليوم إلى كتل زمنية ثابتة',when:'للتركيز العميق',ex:'8-10: دراسة | 10-12: مشروع',icon:'⏱️'},{id:'matrix',name:'مصفوفة الأولويات',desc:'تصنيف بالأهمية والإلحاح',when:'لكثيري المهام',ex:'عاجل+مهم | مهم+غير عاجل | ...',icon:'📊'},{id:'mit',name:'أهم مهمة واحدة',desc:'مهمة واحدة قبل كل شيء',when:'للمماطلين',ex:'ما المهمة التي لو أنجزتها سيكون يومي ناجحاً؟',icon:'⭐'}]};

const TMPLS=[{id:'prog',name:'تعلم البرمجة',days:365,icon:'💻'},{id:'lang',name:'تعلم لغة',days:180,icon:'🌍'},{id:'cert',name:'شهادة مهنية',days:90,icon:'🏆'},{id:'fit',name:'اللياقة البدنية',days:90,icon:'💪'},{id:'save',name:'الادخار',days:365,icon:'💰'},{id:'read',name:'القراءة',days:30,icon:'📚'},{id:'habit',name:'بناء عادة',days:66,icon:'🌱'},{id:'wt',name:'إدارة الوزن',days:90,icon:'⚖️'}];

const ARTS=[{id:1,title:'كيفية إنشاء هدف ذكي',cat:'الأهداف',mins:5,icon:'🎯',excerpt:'تعرف على معايير SMART لبناء أهداف واضحة.',body:'الهدف الذكي: محدد • قابل للقياس • قابل للتحقيق • ذو صلة • محدد بوقت.\n\nمثال جيد: "سأبني 3 مشاريع React خلال 6 أشهر بساعتين يومياً" بدلاً من "أريد تعلم البرمجة".'},{id:2,title:'الفرق بين الهدف والمشروع',cat:'التخطيط',mins:3,icon:'📊',excerpt:'الهدف هو الوجهة، والمشروع هو الطريق.',body:'🎯 الهدف: إتقان الإنجليزية\n📁 المشروع 1: كورس النحو\n📁 المشروع 2: ممارسة المحادثة\n\nبدون مشاريع يظل الهدف حلماً بلا خطة.'},{id:3,title:'أهمية المراجعات الدورية',cat:'المراجعات',mins:4,icon:'🔄',excerpt:'المراجعة الأسبوعية هي سر الأشخاص المنتجين.',body:'3 أسئلة كل أسبوع:\n• ما الذي أنجزته؟\n• ما الذي لم يتم ولماذا؟\n• ما خطة الأسبوع القادم؟\n\n15 دقيقة تغير مسار أي هدف.'},{id:4,title:'اختيار طريقة التخطيط',cat:'التخطيط',mins:6,icon:'🗺️',excerpt:'اختر نظام التخطيط الذي يناسب شخصيتك.',body:'أيام → تخطيط يومي\nأشهر → تخطيط أسبوعي\nسنوات → تخطيط ربع سنوي\n\nجرب أي طريقة لأسبوعين قبل الحكم عليها.'},{id:5,title:'بناء العادات الجديدة',cat:'العادات',mins:7,icon:'🌱',excerpt:'العلم وراء بناء العادات وكيف تطبقه.',body:'66 يوماً وليس 21 لتثبيت عادة.\n\nالصيغة الذهبية:\n"بعد [عادة قديمة] ← سأفعل [عادة جديدة]"\nمثال: "بعد الإفطار مباشرة، سأقرأ 10 صفحات"'},{id:6,title:'إدارة الوقت للمبتدئين',cat:'الإنتاجية',mins:5,icon:'⏰',excerpt:'أبسط الطرق لتنظيم وقتك وإنجاز المزيد.',body:'1. سجّل كيف تقضي وقتك لأسبوع\n2. حدد الـ20% الذي يحقق 80% من نتائجك\n3. احمِ هذا الوقت من المشتتات\n\nقاعدة: أصعب مهمة أولاً في الصباح.'}];

const REMINDERS=[{ar:'"وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ عَلَيْهِ تَوَكَّلْتُ"',src:'سورة هود — ٨٨'},{ar:'"إِنَّ مَعَ الْعُسْرِ يُسْرًا"',src:'سورة الشرح — ٦'},{ar:'قال ﷺ: "إن الله يحب إذا عمل أحدكم عملاً أن يُتقنه"',src:'صحيح الجامع'},{ar:'قال ﷺ: "احرص على ما ينفعك واستعن بالله ولا تعجز"',src:'صحيح مسلم'},{ar:'"وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ"',src:'سورة آل عمران — ١٣٩'},{ar:'"وَفِي ذَٰلِكَ فَلْيَتَنَافَسِ الْمُتَنَافِسُونَ"',src:'سورة المطففين — ٢٦'},{ar:'قال ﷺ: "خير الناس أنفعهم للناس"',src:'صحيح الجامع'}];

const DEMO={id:'demo-1',name:'تعلم البرمجة خلال سنة',desc:'إتقان أساسيات البرمجة والوصول لمستوى مطور مبتدئ',type:'long',dur:365,start:'2025-01-01',end:'2025-12-31',priority:'high',reason:'الحصول على فرص عمل أفضل وبناء مشاريع مستقلة',success:'بناء 3 مشاريع كاملة ونشرها على GitHub',method:'quarters',isDemo:true,projects:[{id:'p1',name:'أساسيات البرمجة',desc:'HTML وCSS وJS',priority:'high',outcomes:[{id:'o1',name:'إتقان HTML وCSS',target:'2025-03-31',priority:'high',tasks:[{id:'t1',name:'كورس HTML الأساسي',done:true},{id:'t2',name:'كورس CSS المتقدم',done:true},{id:'t3',name:'مشروع: صفحة شخصية',done:false}]},{id:'o2',name:'تعلم JavaScript',target:'2025-06-30',priority:'high',tasks:[{id:'t4',name:'أساسيات JavaScript',done:true},{id:'t5',name:'DOM وEvents',done:false},{id:'t6',name:'Async وAPIs',done:false}]}]},{id:'p2',name:'تطوير الويب المتقدم',desc:'React وNode.js',priority:'medium',outcomes:[{id:'o3',name:'تعلم React',target:'2025-09-30',priority:'medium',tasks:[{id:'t7',name:'أساسيات React وHooks',done:false},{id:'t8',name:'State Management',done:false},{id:'t9',name:'مشروع React كامل',done:false}]}]}],revs:[{id:'r1',type:'weekly',date:'2025-01-20',done:'أنهيت كورس HTML وبدأت CSS',obs:'الوقت أقل مما توقعت',next:'إنهاء CSS هذا الأسبوع'}]};

const uid=()=>(typeof crypto!=='undefined'&&crypto.randomUUID)?crypto.randomUUID():Math.random().toString(36).slice(2,9);
const fmtD=d=>d?new Date(d).toLocaleDateString('ar-EG',{year:'numeric',month:'short',day:'numeric'}):'';
const dLeft=end=>end?Math.ceil((new Date(end)-new Date())/86400000):0;
const todayStr=()=>new Date().toISOString().slice(0,10);
const tomorrowStr=()=>{const d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10);};
const calcP=goal=>{const outs=goal.projects?.flatMap(p=>p.outcomes||[])||[];if(!outs.length)return 0;return Math.round(outs.reduce((s,o)=>{const ts=o.tasks||[];return ts.length?s+Math.round(ts.filter(t=>t.done).length/ts.length*100):s},0)/outs.length);};
const getSI=goal=>{const p=calcP(goal),dl=dLeft(goal.end);if(p>=70||dl>30)return{l:'على المسار',c:'#059669',bg:'#DCFCE7'};if(p>=30||dl>7)return{l:'يحتاج انتباه',c:'#D97706',bg:'#FEF3C7'};return{l:'متأخر',c:'#DC2626',bg:'#FEE2E2'};};
const getPI=p=>({high:{l:'عالية',c:'#DC2626',bg:'#FEE2E2'},medium:{l:'متوسطة',c:'#D97706',bg:'#FEF3C7'},low:{l:'منخفضة',c:'#059669',bg:'#DCFCE7'}}[p]||{l:'متوسطة',c:'#D97706',bg:'#FEF3C7'});
const allM=()=>Object.values(METHODS).flat();
const getTopTasks=goals=>goals.filter(g=>!g.archived).flatMap(g=>g.projects?.flatMap(p=>p.outcomes?.flatMap(o=>o.tasks?.filter(t=>!t.done).map(t=>({...t,pid:p.id,oid:o.id,gid:g.id,gname:g.name,gprio:g.priority,overdue:!!(t.due&&t.due<todayStr()),dueToday:t.due===todayStr()}))||[])||[])||[]).sort((a,b)=>{if(a.overdue&&!b.overdue)return -1;if(!a.overdue&&b.overdue)return 1;if(a.dueToday&&!b.dueToday)return -1;if(!a.dueToday&&b.dueToday)return 1;return({high:0,medium:1,low:2}[a.gprio]||1)-({high:0,medium:1,low:2}[b.gprio]||1);}).slice(0,3);
const getWeekDays=()=>{const t=new Date(),days=[];for(let i=-1;i<=5;i++){const d=new Date(t);d.setDate(t.getDate()+i);days.push(d.toISOString().slice(0,10));}return days;};
const arDay=d=>['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'][new Date(d).getDay()];

const Ring=({v=0,sz=64,sw=5,col='#F59E0B'})=>{const r=(sz-sw*2)/2,circ=r*2*Math.PI,off=circ-(Math.min(100,Math.max(0,v))/100)*circ;return(<svg width={sz} height={sz} style={{flexShrink:0}}><circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke="#EBE8FF" strokeWidth={sw}/><circle cx={sz/2} cy={sz/2} r={r} fill="none" stroke={col} strokeWidth={sw} strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round" style={{transform:'rotate(-90deg)',transformOrigin:'center',transition:'stroke-dashoffset .8s ease'}}/><text x={sz/2} y={sz/2} textAnchor="middle" dominantBaseline="central" fontSize={sz>50?12:9} fontWeight="700" fill="#1A1A2E" fontFamily="Cairo,sans-serif">{v}%</text></svg>);};
const Bar=({v=0,col='#F59E0B',h=7})=>(<div style={{background:'#EBE8FF',borderRadius:h/2,height:h,overflow:'hidden'}}><div style={{width:`${Math.min(100,v)}%`,height:'100%',background:col,borderRadius:h/2,transition:'width .8s ease'}}/></div>);
const Bdg=({l,c,bg})=>(<span className="bdg" style={{color:c,background:bg}}>{l}</span>);
const MBox=({title,onClose,children})=>(<div className="mov" onClick={e=>e.target===e.currentTarget&&onClose()}><div className="mo"><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20}}><h3 style={{fontSize:17,fontWeight:700,color:'#1A1A2E'}}>{title}</h3><button onClick={onClose} className="btn bg_"><X size={16}/></button></div>{children}</div></div>);

const Celebration=({onDone})=>{
  const cols=['#F59E0B','#059669','#7C3AED','#EF4444','#3B82F6','#EC4899'];
  const pieces=Array.from({length:32},(_,i)=>({id:i,col:cols[i%6],left:4+(i/32)*92,delay:(i%8)*.1,sz:5+(i%4)*3}));
  useEffect(()=>{const t=setTimeout(onDone,1800);return()=>clearTimeout(t);},[]);
  return(<div style={{position:'fixed',inset:0,pointerEvents:'none',zIndex:9990,overflow:'hidden'}}>{pieces.map(p=>(<div key={p.id} style={{position:'absolute',left:`${p.left}%`,top:-20,width:p.sz,height:p.sz,background:p.col,borderRadius:p.id%3===0?'50%':2,animation:'confetti-fall 1.5s ease forwards',animationDelay:`${p.delay}s`}}/>))}</div>);
};

function QuickReview({goals,setGoals,onClose,toast}){
  const active=goals.filter(g=>!g.archived);
  const[gid,setGid]=useState(active[0]?.id||'');
  const[f,setF]=useState({done:'',obs:'',next:''});
  const u=(k,v)=>setF({...f,[k]:v});
  const submit=()=>{if(!f.done.trim())return;setGoals(prev=>prev.map(g=>g.id!==gid?g:{...g,revs:[...(g.revs||[]),{id:uid(),type:'daily_quick',done:f.done,obs:f.obs,next:f.next,date:todayStr()}]}));toast('✅ تم حفظ مراجعتك السريعة!');onClose();};
  return(<MBox title="📝 مراجعة سريعة — 3 أسئلة" onClose={onClose}>
    {active.length>1&&<div className="fg"><label className="lbl">الهدف</label><select className="sel" value={gid} onChange={e=>setGid(e.target.value)}>{active.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}</select></div>}
    <div className="qr-box"><div style={{fontWeight:700,color:'#059669',marginBottom:8,fontSize:13}}>✅ إيه أنجزت النهارده؟</div><textarea className="txta" rows={2} placeholder="إنجاز واحد على الأقل..." value={f.done} onChange={e=>u('done',e.target.value)} style={{minHeight:60}}/></div>
    <div className="qr-box"><div style={{fontWeight:700,color:'#D97706',marginBottom:8,fontSize:13}}>⚠️ إيه وقفك؟ (اختياري)</div><textarea className="txta" rows={2} placeholder="ما الذي أعاقك؟" value={f.obs} onChange={e=>u('obs',e.target.value)} style={{minHeight:60}}/></div>
    <div className="qr-box"><div style={{fontWeight:700,color:'#2D1B69',marginBottom:8,fontSize:13}}>🚀 خطتك لبكرا؟</div><textarea className="txta" rows={2} placeholder="مهمة واحدة تلتزم بيها غداً..." value={f.next} onChange={e=>u('next',e.target.value)} style={{minHeight:60}}/></div>
    <div style={{display:'flex',gap:8}}><button className="btn ba" style={{flex:1,justifyContent:'center'}} onClick={submit} disabled={!f.done.trim()}><FileText size={14}/>حفظ</button><button className="btn bo" onClick={onClose}>لاحقاً</button></div>
  </MBox>);
}

function FocusScreen({goals,setGoals,streak,onCelebrate,toast,go}){
  const[showQR,setShowQR]=useState(false);
  const topTasks=getTopTasks(goals);
  const reminder=REMINDERS[new Date().getDay()%REMINDERS.length];
  const allDone=topTasks.length>0&&topTasks.every(t=>t.done);
  const greet=()=>{const h=new Date().getHours();return h<12?'صباح الخير':h<17?'نهارك سعيد':'مساء الخير';};
  const toggleFT=task=>{
    const wasNotDone=!task.done;
    setGoals(prev=>prev.map(g=>{if(g.id!==task.gid)return g;return{...g,projects:g.projects.map(p=>{if(p.id!==task.pid)return p;return{...p,outcomes:p.outcomes.map(o=>{if(o.id!==task.oid)return o;return{...o,tasks:o.tasks.map(t=>t.id!==task.id?t:{...t,done:!t.done})};})};})};}));
    if(wasNotDone){onCelebrate();const g=goals.find(x=>x.id===task.gid);if(g){const at=g.projects?.flatMap(p=>p.outcomes?.flatMap(o=>o.tasks||[])||[])||[];const pct=Math.round((at.filter(t=>t.done).length+1)/at.length*100);toast(`🎉 أحسنت! التقدم في "${g.name}" ${pct}%`);}}
  };
  return(<div className="anim">
    <div style={{background:'linear-gradient(135deg,#1A0D4A,#2D1B69,#4C3494)',borderRadius:20,padding:'28px 28px 32px',marginBottom:20,position:'relative',overflow:'hidden'}}>
      <div style={{position:'absolute',top:-40,left:-40,width:140,height:140,background:'rgba(245,158,11,.06)',borderRadius:'50%'}}/>
      <div style={{position:'relative',zIndex:1}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:16,flexWrap:'wrap',gap:12}}>
          <div><div style={{color:'rgba(255,255,255,.5)',fontSize:13,marginBottom:4}}>{new Date().toLocaleDateString('ar-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div><div style={{color:'white',fontSize:22,fontWeight:800}}>{greet()} 👋</div></div>
          {streak>0&&<div className="streak-pill">🔥 {streak} يوم متتالي</div>}
        </div>
        <div style={{background:'rgba(255,255,255,.08)',borderRadius:12,padding:'13px 16px',borderRight:'3px solid #F59E0B'}}>
          <div style={{color:'rgba(255,255,255,.92)',fontSize:14,fontWeight:600,lineHeight:1.7,marginBottom:3}}>{reminder.ar}</div>
          <div style={{color:'rgba(255,255,255,.4)',fontSize:12}}>{reminder.src}</div>
        </div>
      </div>
    </div>
    {allDone?(
      <div style={{background:'linear-gradient(135deg,#059669,#065F46)',borderRadius:20,padding:32,textAlign:'center',marginBottom:20,animation:'glow-in .4s ease'}}>
        <div style={{fontSize:56,marginBottom:12}}>🎉</div>
        <div style={{color:'white',fontSize:20,fontWeight:800,marginBottom:8}}>أحسنت! أنهيت مهام اليوم!</div>
        <div style={{color:'rgba(255,255,255,.7)',fontSize:14,marginBottom:20}}>🔥 {streak} يوم متتالي من الإنجاز</div>
        <div style={{display:'flex',gap:12,justifyContent:'center',flexWrap:'wrap'}}>
          <button className="btn" style={{background:'white',color:'#059669',fontWeight:700}} onClick={()=>setShowQR(true)}><FileText size={15}/>راجع يومك</button>
          <button className="btn" style={{background:'rgba(255,255,255,.15)',color:'white',border:'1px solid rgba(255,255,255,.3)'}} onClick={()=>go('dashboard')}>شوف كل الأهداف</button>
        </div>
      </div>
    ):(
      <>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:14}}>
          <div className="stl" style={{margin:0}}>مهامك الثلاث الأهم اليوم</div>
          <button className="btn bg_" style={{fontSize:13}} onClick={()=>go('week')}><Calendar size={14}/>نظرة الأسبوع</button>
        </div>
        {topTasks.length===0?(<div className="card emp"><div style={{fontSize:40,marginBottom:12}}>✨</div><div style={{fontWeight:700,color:'#1A1A2E',marginBottom:8}}>لا توجد مهام معلقة!</div><p style={{marginBottom:16}}>أضف مهام لأهدافك وستظهر هنا</p><button className="btn ba" onClick={()=>go('create')}><Plus size={14}/>هدف جديد</button></div>):(
          topTasks.map(t=>(<div key={t.id} className={`focus-task${t.done?' fdn':''}`} onClick={()=>!t.done&&toggleFT(t)}>
            <div className={`ck${t.done?' dn':''}`} style={{width:28,height:28,flexShrink:0}}>{t.done&&<Check size={14} color="white"/>}</div>
            <div style={{flex:1}}><div style={{fontWeight:600,fontSize:15,color:t.done?'#9CA3AF':'#1A1A2E',textDecoration:t.done?'line-through':'none',marginBottom:4}}>{t.name}</div><div style={{display:'flex',gap:8,alignItems:'center',flexWrap:'wrap'}}><span style={{fontSize:12,color:'#9CA3AF'}}>من: {t.gname}</span>{t.overdue&&<Bdg l="متأخرة ⚠️" c="#DC2626" bg="#FEE2E2"/>}{t.dueToday&&!t.overdue&&<Bdg l="اليوم" c="#D97706" bg="#FEF3C7"/>}</div></div>
            {t.done?<div style={{fontSize:24}}>✅</div>:<div style={{fontSize:22,color:'#DDD8F0'}}>○</div>}
          </div>))
        )}
        {goals.filter(g=>!g.archived).length>0&&(<div className="card" style={{marginTop:4,marginBottom:20}}><div className="stl" style={{marginBottom:12}}>التقدم في أهدافك</div>{goals.filter(g=>!g.archived).slice(0,3).map(g=>{const p=calcP(g);return(<div key={g.id} style={{marginBottom:12}}><div style={{display:'flex',justifyContent:'space-between',fontSize:13,marginBottom:4}}><span style={{fontWeight:600,color:'#1A1A2E'}}>{g.name}</span><span style={{fontWeight:700,color:'#2D1B69'}}>{p}%</span></div><Bar v={p} h={6}/></div>);})}</div>)}
        <div style={{display:'flex',gap:12,flexWrap:'wrap'}}>
          <button className="btn bp" style={{flex:1,justifyContent:'center'}} onClick={()=>setShowQR(true)}><FileText size={14}/>مراجعة سريعة</button>
          <button className="btn bo" onClick={()=>go('dashboard')}>شوف كل الأهداف</button>
        </div>
      </>
    )}
    {showQR&&<QuickReview goals={goals} setGoals={setGoals} onClose={()=>setShowQR(false)} toast={toast}/>}
  </div>);
}

function WeekScreen({goals,setGoals,onCelebrate,toast}){
  const days=getWeekDays(),today=todayStr();
  const allTasks=goals.filter(g=>!g.archived).flatMap(g=>g.projects?.flatMap(p=>p.outcomes?.flatMap(o=>o.tasks?.map(t=>({...t,pid:p.id,oid:o.id,gid:g.id,gname:g.name}))||[])||[])||[]);
  const overdue=allTasks.filter(t=>!t.done&&t.due&&t.due<days[0]);
  const noDue=allTasks.filter(t=>!t.done&&!t.due);
  const toggle=task=>{
    const wasNotDone=!task.done;
    setGoals(prev=>prev.map(g=>{if(g.id!==task.gid)return g;return{...g,projects:g.projects.map(p=>{if(p.id!==task.pid)return p;return{...p,outcomes:p.outcomes.map(o=>{if(o.id!==task.oid)return o;return{...o,tasks:o.tasks.map(t=>t.id!==task.id?t:{...t,done:!t.done})};})};})};}));
    if(wasNotDone){onCelebrate();toast('🎉 أحسنت! مهمة مكتملة');}
  };
  const TRow=({task})=>(<div className="ti"><div className={`ck${task.done?' dn':''}`} onClick={()=>toggle(task)}>{task.done&&<Check size={12} color="white"/>}</div><div style={{flex:1}}><div style={{fontSize:13,fontWeight:500,color:task.done?'#9CA3AF':'#1A1A2E',textDecoration:task.done?'line-through':'none'}}>{task.name}</div><div style={{fontSize:11,color:'#9CA3AF',marginTop:1}}>{task.gname}</div></div></div>);
  return(<div className="anim">
    <div className="ph"><div><div className="pt">نظرة الأسبوع</div><div className="ps">كل مهامك للأيام القادمة في مكان واحد</div></div></div>
    {overdue.length>0&&(<div style={{background:'#FEF2F2',borderRadius:14,padding:16,marginBottom:16,border:'2px solid #FECACA'}}><div style={{fontWeight:700,color:'#DC2626',marginBottom:12,fontSize:14}}>⚠️ مهام متأخرة ({overdue.length})</div>{overdue.map(t=><TRow key={t.id} task={t}/>)}</div>)}
    {days.map(d=>{const dayTasks=allTasks.filter(t=>t.due===d),isToday=d===today,isPast=d<today;return(<div key={d} className={`day-card${isToday?' today':''}`}><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:dayTasks.length?12:4}}><div style={{display:'flex',alignItems:'center',gap:8}}><span style={{fontWeight:700,fontSize:15,color:isToday?'#F59E0B':'#1A1A2E'}}>{arDay(d)}</span>{isToday&&<span style={{background:'#F59E0B',color:'white',fontSize:11,fontWeight:700,padding:'2px 8px',borderRadius:50}}>اليوم</span>}{d===tomorrowStr()&&<span style={{background:'#EDE9FE',color:'#7C3AED',fontSize:11,fontWeight:700,padding:'2px 8px',borderRadius:50}}>غداً</span>}</div><div style={{display:'flex',gap:8,alignItems:'center'}}><span style={{fontSize:11,color:'#9CA3AF'}}>{fmtD(d)}</span>{dayTasks.length>0&&<span style={{fontSize:12,fontWeight:700,color:dayTasks.every(t=>t.done)?'#059669':'#6B6B8E'}}>{dayTasks.filter(t=>t.done).length}/{dayTasks.length}</span>}</div></div>{dayTasks.length===0?(<div style={{fontSize:13,color:'#C4B5FD'}}>{isPast?'لا توجد مهام سابقة':'يوم فارغ — فرصة للتقدم 🚀'}</div>):dayTasks.map(t=><TRow key={t.id} task={t}/>)}</div>);})}
    {noDue.length>0&&(<div className="day-card"><div style={{fontWeight:700,color:'#6B6B8E',marginBottom:12,fontSize:14}}>📋 بدون تاريخ ({noDue.length})</div>{noDue.slice(0,5).map(t=><TRow key={t.id} task={t}/>)}{noDue.length>5&&<div style={{fontSize:12,color:'#9CA3AF',textAlign:'center',marginTop:8}}>و {noDue.length-5} مهام أخرى...</div>}</div>)}
  </div>);
}

function Landing({onAuth}){
  const[mode,setMode]=useState(null);const[isLogin,setIsLogin]=useState(false);const[f,setF]=useState({n:'',e:'',p:''});
  const[loading,setLoading]=useState(false);const[err,setErr]=useState('');
  const u=(k,v)=>setF({...f,[k]:v});

  const sub=async(e)=>{
    e.preventDefault();setErr('');setLoading(true);
    try{
      if(isLogin){
        const{error}=await supabase.auth.signInWithPassword({email:f.e,password:f.p});
        if(error)throw error;
      }else{
        const{error}=await supabase.auth.signUp({email:f.e,password:f.p,options:{data:{name:f.n||'المستخدم'}}});
        if(error)throw error;
      }
      // onAuth سيُستدعى تلقائياً عبر onAuthStateChange في App
    }catch(ex){
      setErr(ex.message==='Invalid login credentials'?'بيانات الدخول غير صحيحة':ex.message);
    }finally{setLoading(false);}
  };

  const google=async()=>{
    setErr('');
    const{error}=await supabase.auth.signInWithOAuth({provider:'google'});
    if(error)setErr('تسجيل Google غير مفعّل بعد في إعدادات Supabase');
  };

  return(<div dir="rtl" style={{minHeight:'100vh',background:'linear-gradient(135deg,#0A0520,#1A0D4A 55%,#2D1B69)',display:'flex',alignItems:'center',justifyContent:'center',padding:20,fontFamily:'Cairo,sans-serif'}}>
    <div style={{width:'100%',maxWidth:420}}>
      <div style={{textAlign:'center',marginBottom:36}}><div style={{width:76,height:76,background:'rgba(245,158,11,.18)',borderRadius:22,display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 18px',border:'1px solid rgba(245,158,11,.3)'}}><Target size={38} color="#F59E0B"/></div><h1 style={{fontSize:40,fontWeight:900,color:'#F59E0B'}}>مساري</h1><p style={{color:'rgba(255,255,255,.55)',fontSize:15,marginTop:8}}>منصة التخطيط الشخصي لتحقيق أهدافك</p></div>
      <div style={{background:'rgba(255,255,255,.07)',backdropFilter:'blur(16px)',borderRadius:24,padding:28,border:'1px solid rgba(255,255,255,.1)'}}>
        {err&&<div style={{background:'rgba(220,38,38,.15)',border:'1px solid rgba(220,38,38,.3)',borderRadius:10,padding:'10px 14px',color:'#FCA5A5',fontSize:13,marginBottom:16}}>{err}</div>}
        {!mode?(<>
          <h2 style={{color:'white',fontSize:18,fontWeight:700,marginBottom:20,textAlign:'center'}}>ابدأ رحلتك الآن</h2>
          <button onClick={google} style={{width:'100%',padding:'13px',background:'white',border:'none',borderRadius:12,display:'flex',alignItems:'center',justifyContent:'center',gap:12,cursor:'pointer',fontFamily:'Cairo,sans-serif',fontSize:15,fontWeight:600,color:'#1A1A2E',marginBottom:12}}><svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>الدخول بـ Google</button>
          <button onClick={()=>setMode('email')} style={{width:'100%',padding:'13px',background:'rgba(255,255,255,.1)',border:'1px solid rgba(255,255,255,.18)',borderRadius:12,color:'white',fontFamily:'Cairo,sans-serif',fontSize:15,fontWeight:600,cursor:'pointer',marginBottom:20}}>التسجيل بالبريد الإلكتروني</button>
          <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:20}}><div style={{flex:1,height:1,background:'rgba(255,255,255,.12)'}}/><span style={{color:'rgba(255,255,255,.35)',fontSize:13}}>أو</span><div style={{flex:1,height:1,background:'rgba(255,255,255,.12)'}}/></div>
          <button onClick={()=>onAuth({name:'زائر',email:null,isGuest:true})} style={{width:'100%',padding:'12px',background:'transparent',border:'1px dashed rgba(255,255,255,.25)',borderRadius:12,color:'rgba(255,255,255,.65)',fontFamily:'Cairo,sans-serif',fontSize:14,cursor:'pointer'}}>👤 دخول كضيف — البيانات تُحفظ محلياً فقط</button>
          <div style={{display:'flex',justifyContent:'center',gap:8,marginTop:16,flexWrap:'wrap'}}>{['🔥 Streak يومي','🎯 فوكاس اليوم','📆 نظرة الأسبوع','📝 مراجعة سريعة'].map(x=>(<span key={x} style={{padding:'4px 12px',background:'rgba(255,255,255,.08)',borderRadius:50,color:'rgba(255,255,255,.5)',fontSize:12}}>{x}</span>))}</div>
        </>):(<>
          <button onClick={()=>{setMode(null);setErr('');}} style={{background:'none',border:'none',cursor:'pointer',color:'rgba(255,255,255,.55)',fontFamily:'Cairo,sans-serif',fontSize:13,marginBottom:16}}>← رجوع</button>
          <div style={{display:'flex',background:'rgba(255,255,255,.07)',borderRadius:10,padding:4,marginBottom:20}}>{['تسجيل جديد','دخول'].map((t,i)=>(<button key={i} onClick={()=>setIsLogin(i===1)} style={{flex:1,padding:'8px',border:'none',borderRadius:8,fontFamily:'Cairo,sans-serif',fontSize:13,fontWeight:600,cursor:'pointer',background:isLogin===(i===1)?'rgba(255,255,255,.15)':'transparent',color:isLogin===(i===1)?'white':'rgba(255,255,255,.45)'}}>{t}</button>))}</div>
          <form onSubmit={sub} style={{display:'flex',flexDirection:'column',gap:12}}>
            {!isLogin&&<input className="inp" placeholder="اسمك الكريم" value={f.n} onChange={e=>u('n',e.target.value)} style={{background:'rgba(255,255,255,.1)',border:'1px solid rgba(255,255,255,.18)',color:'white'}}/>}
            <input className="inp" type="email" placeholder="البريد الإلكتروني" value={f.e} onChange={e=>u('e',e.target.value)} required style={{background:'rgba(255,255,255,.1)',border:'1px solid rgba(255,255,255,.18)',color:'white'}}/>
            <input className="inp" type="password" placeholder="كلمة المرور (6 أحرف على الأقل)" value={f.p} onChange={e=>u('p',e.target.value)} required minLength={6} style={{background:'rgba(255,255,255,.1)',border:'1px solid rgba(255,255,255,.18)',color:'white'}}/>
            <button type="submit" disabled={loading} style={{width:'100%',padding:'13px',background:'#F59E0B',border:'none',borderRadius:12,fontFamily:'Cairo,sans-serif',fontSize:15,fontWeight:700,color:'#1A1A2E',cursor:'pointer',opacity:loading?.6:1}}>{loading?'لحظة...':isLogin?'دخول':'إنشاء الحساب مجاناً'}</button>
            {!isLogin&&<p style={{color:'rgba(255,255,255,.4)',fontSize:11,textAlign:'center'}}>هيوصلك إيميل تأكيد — لازم تفتحه قبل الدخول</p>}
          </form>
        </>)}
      </div>
    </div>
  </div>);
}

function Sidebar({screen,go,user,logout,open,close,streak}){
  const nav=[{sec:'يومي',items:[{id:'focus',l:'فوكاس اليوم',ic:<Zap size={17}/>,badge:streak>0?`🔥${streak}`:''},{id:'week',l:'نظرة الأسبوع',ic:<Calendar size={17}/>}]},{sec:'الأهداف',items:[{id:'dashboard',l:'لوحة التحكم',ic:<Home size={17}/>},{id:'create',l:'هدف جديد',ic:<Plus size={17}/>}]},{sec:'الأدوات',items:[{id:'library',l:'مكتبة التخطيط',ic:<Layers size={17}/>},{id:'reviews',l:'المراجعات',ic:<RefreshCw size={17}/>},{id:'knowledge',l:'مركز المعرفة',ic:<BookOpen size={17}/>}]},{sec:'أخرى',items:[{id:'archive',l:'أرشيف الإنجازات',ic:<Award size={17}/>},{id:'settings',l:'الإعدادات',ic:<Settings size={17}/>}]}];
  return(<>{open&&<div onClick={close} style={{position:'fixed',inset:0,background:'rgba(0,0,0,.5)',zIndex:199}}/>}<nav className={`sidebar${open?' open':''}`}><div className="s-logo"><div className="s-title">مساري</div><div className="s-sub">نظام تحقيق الأهداف</div></div><div className="s-nav">{nav.map(g=>(<div key={g.sec}><div className="nsec">{g.sec}</div>{g.items.map(i=>(<button key={i.id} className={`ni${screen===i.id?' act':''}`} onClick={()=>{go(i.id);close();}}>{i.ic}<span style={{flex:1,textAlign:'right'}}>{i.l}</span>{i.badge&&<span style={{background:'rgba(245,158,11,.25)',color:'#F59E0B',fontSize:11,fontWeight:700,padding:'2px 7px',borderRadius:50}}>{i.badge}</span>}</button>))}</div>))}</div><div className="s-user"><div style={{display:'flex',alignItems:'center',gap:10,marginBottom:12}}><div className="av"><User size={17} color="#F59E0B"/></div><div><div style={{color:'white',fontSize:13,fontWeight:600}}>{user?.name||'المستخدم'}</div><div style={{color:'rgba(255,255,255,.35)',fontSize:11}}>{user?.isGuest?'وضع الضيف':user?.email||''}</div></div>{streak>0&&<div style={{marginRight:'auto',fontSize:18}}>🔥</div>}</div><button onClick={logout} className="ni" style={{color:'rgba(255,120,120,.8)'}}><LogOut size={15}/>تسجيل الخروج</button></div></nav></>);
}

function GCard({g,onClick}){const p=calcP(g),si=getSI(g),pi=getPI(g.priority),dl=dLeft(g.end);const tasks=g.projects?.flatMap(pr=>pr.outcomes?.flatMap(o=>o.tasks||[])||[])||[];return(<div className="gc anim" onClick={onClick}><div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:14,gap:12}}><div style={{flex:1}}><div style={{fontWeight:700,fontSize:15,color:'#1A1A2E',marginBottom:8,lineHeight:1.4}}>{g.name}</div><div style={{display:'flex',gap:6,flexWrap:'wrap'}}><Bdg l={si.l} c={si.c} bg={si.bg}/><Bdg l={pi.l} c={pi.c} bg={pi.bg}/>{g.isDemo&&<Bdg l="تجريبي" c="#7C3AED" bg="#EDE9FE"/>}</div></div><Ring v={p} sz={58} sw={5}/></div><Bar v={p} h={6}/><div style={{display:'flex',justifyContent:'space-between',marginTop:12,fontSize:12,color:'#6B6B8E'}}><span>📁 {g.projects?.length||0} مشاريع</span><span>✅ {tasks.filter(t=>t.done).length}/{tasks.length} مهام</span><span style={{color:dl<=0?'#DC2626':dl<=7?'#D97706':'#6B6B8E'}}>{dl>0?`⏳ ${dl} يوم`:dl===0?'⚠️ اليوم':'⚠️ انتهى'}</span></div></div>);}

function Dashboard({goals,go,user,setGoals,streak,onQuickReview}){
  const active=goals.filter(g=>!g.archived);const allTasks=goals.flatMap(g=>g.projects?.flatMap(p=>p.outcomes?.flatMap(o=>o.tasks||[])||[])||[]);const totalP=active.length?Math.round(active.reduce((s,g)=>s+calcP(g),0)/active.length):0;
  const stats=[{v:active.length,l:'الأهداف النشطة',i:'🎯',c:'#2D1B69'},{v:`${totalP}%`,l:'متوسط الإنجاز',i:'📊',c:'#059669'},{v:allTasks.filter(t=>t.done).length,l:'المهام المنجزة',i:'✅',c:'#D97706'},{v:`${streak}🔥`,l:'أيام متتالية',i:'🔥',c:'#EF8C00'}];
  return(<div className="anim"><div className="mob-hdr"><span/><span style={{fontWeight:800,color:'#2D1B69',fontSize:18}}>مساري</span><div style={{fontSize:14,fontWeight:700,color:'#F59E0B'}}>🔥{streak}</div></div><div className="ph"><div><div className="pt">مرحباً، {user?.name?.split(' ')[0]||'بك'} 👋</div><div className="ps">{new Date().toLocaleDateString('ar-EG',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</div></div><div style={{display:'flex',gap:8}}><button className="btn bo" onClick={()=>go('focus')}><Zap size={15}/>ابدأ يومك</button><button className="btn ba" onClick={()=>go('create')}><Plus size={16}/>هدف جديد</button></div></div><div className="g4" style={{marginBottom:24}}>{stats.map((s,i)=>(<div key={i} className="stat"><div style={{fontSize:22,marginBottom:4}}>{s.i}</div><div className="sv" style={{color:s.c}}>{s.v}</div><div className="sl">{s.l}</div></div>))}</div><div style={{marginBottom:24}}><div className="stl">🎯 أهدافي النشطة</div>{active.length===0?(<div className="card emp"><div style={{fontSize:48,marginBottom:16}}>🎯</div><div style={{fontSize:16,fontWeight:700,marginBottom:8,color:'#1A1A2E'}}>لا توجد أهداف نشطة</div><button className="btn ba" onClick={()=>go('create')} style={{marginTop:8}}><Plus size={15}/>أنشئ هدفك الأول</button></div>):(<div className="g2">{active.map(g=><GCard key={g.id} g={g} onClick={()=>go('goal',g.id)}/>)}</div>)}</div><div className="g3">{[{i:'🗺️',t:'مكتبة التخطيط',d:'17 أسلوب تخطيط',s:'library'},{i:'📝',t:'مراجعة سريعة',d:'3 أسئلة كل يوم',fn:onQuickReview},{i:'📆',t:'نظرة الأسبوع',d:'كل مهامك أمامك',s:'week'}].map((q,i)=>(<div key={i} className="card" onClick={q.fn||(()=>go(q.s))} style={{cursor:'pointer',transition:'all .2s'}} onMouseEnter={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseLeave={e=>e.currentTarget.style.transform='none'}><div style={{fontSize:28,marginBottom:10}}>{q.i}</div><div style={{fontWeight:700,fontSize:14,color:'#1A1A2E',marginBottom:4}}>{q.t}</div><div style={{fontSize:12,color:'#6B6B8E'}}>{q.d}</div></div>))}</div>{goals.some(g=>g.isDemo)&&(<div style={{background:'linear-gradient(135deg,#F59E0B,#EF8C00)',borderRadius:16,padding:20,marginTop:20,display:'flex',gap:16,alignItems:'center',flexWrap:'wrap'}}><div style={{fontSize:36}}>✨</div><div style={{flex:1}}><div style={{fontWeight:700,color:'#1A1A2E',marginBottom:3}}>جرب التجربة التوضيحية</div><div style={{fontSize:13,color:'rgba(0,0,0,.6)'}}>هدف "تعلم البرمجة" متاح للاستكشاف</div></div><button className="btn" onClick={()=>go('goal','demo-1')} style={{background:'rgba(0,0,0,.12)',color:'#1A1A2E',border:'none'}}><Eye size={14}/>استعرض</button></div>)}</div>);
}

function CreateGoal({goals,setGoals,go,toast}){
  const[step,setStep]=useState(1);const[f,setF]=useState({name:'',desc:'',reason:'',success:'',type:'medium',priority:'medium',dur:'90',start:new Date().toISOString().slice(0,10),method:'',tmpl:null});
  const u=(k,v)=>setF({...f,[k]:v});
  const DURS=[{v:'7',l:'أسبوع'},{v:'14',l:'أسبوعان'},{v:'30',l:'شهر'},{v:'90',l:'3 أشهر'},{v:'180',l:'6 أشهر'},{v:'365',l:'سنة'}];
  const endD=()=>{const d=new Date(f.start);d.setDate(d.getDate()+(parseInt(f.dur)||90));return d.toISOString().slice(0,10);};
  const steps=['معلومات الهدف','المدة والنوع','طريقة التخطيط','مراجعة'];
  const relM=()=>{const d=parseInt(f.dur)||90;if(d>=180)return Object.entries(METHODS);if(d>=60)return Object.entries(METHODS).filter(([k])=>k!=='annual');if(d>=14)return Object.entries(METHODS).filter(([k])=>['monthly','weekly','daily'].includes(k));return Object.entries(METHODS).filter(([k])=>k==='daily');};
  const catL={annual:'📅 سنوي',monthly:'🗓️ شهري',weekly:'📋 أسبوعي',daily:'⚡ يومي'};
  const submit=()=>{if(!f.name)return;const ng={id:uid(),name:f.name,desc:f.desc,reason:f.reason,success:f.success,type:f.type,priority:f.priority,dur:parseInt(f.dur),start:f.start,end:endD(),method:f.method,projects:[],revs:[]};setGoals([...goals,ng]);toast('✅ تم إنشاء الهدف!');go('goal',ng.id);};
  return(<div className="anim" style={{maxWidth:600,margin:'0 auto'}}><div className="bc"><button className="btn bg_" onClick={()=>go('dashboard')}>الرئيسية</button><ChevronRight size={14} color="#C4B5FD"/><span>هدف جديد</span></div><div className="card"><h2 style={{fontSize:20,fontWeight:700,marginBottom:24}}>إنشاء هدف جديد</h2><div className="wsw">{steps.map((s,i)=>(<div key={i} style={{display:'flex',alignItems:'center'}}><div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:6}}><div className={`wsc${step>i+1?' dn':step===i+1?' act':''}`}>{step>i+1?<Check size={14}/>:i+1}</div><div style={{fontSize:10,color:'#6B6B8E',textAlign:'center',maxWidth:56}}>{s}</div></div>{i<steps.length-1&&<div className={`wsl${step>i+1?' dn':''}`} style={{marginBottom:18}}/>}</div>))}</div>
  {step===1&&(<div><div className="fg"><label className="lbl">اسم الهدف *</label><input className="inp" placeholder="مثال: تعلم اللغة الإنجليزية" value={f.name} onChange={e=>u('name',e.target.value)}/></div><div className="fg"><label className="lbl">وصف الهدف</label><textarea className="txta" value={f.desc} onChange={e=>u('desc',e.target.value)}/></div><div className="fg"><label className="lbl">لماذا تريد هذا الهدف؟</label><textarea className="txta" rows={2} value={f.reason} onChange={e=>u('reason',e.target.value)}/></div><div className="fg"><label className="lbl">معيار النجاح</label><input className="inp" placeholder="كيف ستعرف أنك حققت الهدف؟" value={f.success} onChange={e=>u('success',e.target.value)}/></div><div className="fg"><label className="lbl">أو ابدأ من قالب</label><div className="g4">{TMPLS.map(t=>(<div key={t.id} className={`tc${f.tmpl===t.id?' on':''}`} onClick={()=>{u('name',t.name);u('dur',String(t.days));u('tmpl',t.id);}}><div style={{fontSize:22,marginBottom:4}}>{t.icon}</div><div style={{fontSize:12,fontWeight:600,color:'#1A1A2E'}}>{t.name}</div></div>))}</div></div></div>)}
  {step===2&&(<div><div className="fg"><label className="lbl">نوع الهدف</label><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{[{v:'short',l:'قصير'},{v:'medium',l:'متوسط'},{v:'long',l:'طويل'}].map(o=><button key={o.v} className={`chip${f.type===o.v?' on':''}`} onClick={()=>u('type',o.v)}>{o.l}</button>)}</div></div><div className="fg"><label className="lbl">المدة</label><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{DURS.map(d=><button key={d.v} className={`chip${f.dur===d.v?' on':''}`} onClick={()=>u('dur',d.v)}>{d.l}</button>)}</div></div><div className="fg"><label className="lbl">تاريخ البداية</label><input className="inp" type="date" value={f.start} onChange={e=>u('start',e.target.value)}/></div>{f.dur&&f.start&&(<div style={{background:'#F0EDFF',borderRadius:10,padding:14,fontSize:13,color:'#4C3494',marginBottom:16}}>📅 تاريخ الانتهاء: <strong>{fmtD(endD())}</strong></div>)}<div className="fg"><label className="lbl">الأولوية</label><div style={{display:'flex',gap:8}}>{[{v:'high',l:'🔴 عالية'},{v:'medium',l:'🟡 متوسطة'},{v:'low',l:'🟢 منخفضة'}].map(p=><button key={p.v} className={`chip${f.priority===p.v?' on':''}`} onClick={()=>u('priority',p.v)}>{p.l}</button>)}</div></div></div>)}
  {step===3&&(<div><p style={{fontSize:14,color:'#6B6B8E',marginBottom:20}}>اختر طريقة التخطيط المناسبة</p>{relM().map(([cat,methods])=>(<div key={cat} style={{marginBottom:20}}><div style={{fontWeight:700,fontSize:14,color:'#4C3494',marginBottom:10}}>{catL[cat]}</div><div className="g2">{methods.map(m=>(<div key={m.id} className={`mc${f.method===m.id?' on':''}`} onClick={()=>u('method',m.id)}><div style={{fontSize:18,marginBottom:6}}>{m.icon}</div><div style={{fontWeight:700,fontSize:14,marginBottom:4}}>{m.name}</div><div style={{fontSize:12,color:'#6B6B8E',lineHeight:1.5}}>{m.desc}</div></div>))}</div></div>))}</div>)}
  {step===4&&(<div><div style={{background:'#F0EDFF',borderRadius:14,padding:20,marginBottom:16}}><div style={{fontWeight:700,fontSize:15,color:'#2D1B69',marginBottom:14}}>مراجعة الهدف</div>{[{l:'الاسم',v:f.name||'—'},{l:'المدة',v:DURS.find(d=>d.v===f.dur)?.l||`${f.dur} يوم`},{l:'الفترة',v:`${fmtD(f.start)} ← ${fmtD(endD())}`},{l:'الأولوية',v:getPI(f.priority).l},{l:'طريقة التخطيط',v:allM().find(m=>m.id===f.method)?.name||'لم تُحدد'}].map(r=>(<div key={r.l} style={{display:'flex',justifyContent:'space-between',padding:'8px 0',borderBottom:'1px solid #DDD8F0',fontSize:14}}><span style={{color:'#6B6B8E'}}>{r.l}</span><span style={{fontWeight:600}}>{r.v}</span></div>))}</div></div>)}
  <div style={{display:'flex',justifyContent:'space-between',marginTop:28}}><button className="btn bo" onClick={()=>step>1?setStep(step-1):go('dashboard')}>{step===1?'إلغاء':'← السابق'}</button>{step<4?(<button className="btn bp" onClick={()=>f.name.length>1&&setStep(step+1)} style={{opacity:step===1&&f.name.length<2?.45:1}}>التالي →</button>):(<button className="btn ba" onClick={submit} disabled={!f.name}><Target size={15}/>إنشاء الهدف</button>)}</div></div></div>);
}

function GoalDetail({goal,goals,setGoals,go,toast,onCelebrate}){
  const[tab,setTab]=useState('overview');const[modal,setModal]=useState(null);const[ctx,setCtx]=useState({});const[mf,setMf]=useState({name:'',desc:'',priority:'medium',target:'',due:'',type:'weekly',done:'',obs:'',next:''});const[exp,setExp]=useState({});
  if(!goal)return(<div className="emp"><div style={{fontSize:48,marginBottom:16}}>🔍</div><p>الهدف غير موجود</p><button className="btn bp" onClick={()=>go('dashboard')} style={{marginTop:16}}>العودة</button></div>);
  const p=calcP(goal),si=getSI(goal),pi=getPI(goal.priority),dl=dLeft(goal.end);
  const allTasks=goal.projects?.flatMap(pr=>pr.outcomes?.flatMap(o=>o.tasks?.map(t=>({...t,pid:pr.id,pname:pr.name,oid:o.id,oname:o.name}))||[])||[])||[];
  const mInfo=allM().find(m=>m.id===goal.method);
  const mu=(k,v)=>setMf({...mf,[k]:v});
  const upd=fn=>setGoals(prev=>prev.map(g=>g.id===goal.id?fn(g):g));
  const toggleTask=(pid,oid,tid)=>{
    const pr=goal.projects?.find(x=>x.id===pid),o=pr?.outcomes?.find(x=>x.id===oid),task=o?.tasks?.find(x=>x.id===tid),wasNotDone=task&&!task.done;
    upd(g=>({...g,projects:g.projects.map(pr=>pr.id!==pid?pr:{...pr,outcomes:pr.outcomes.map(o=>o.id!==oid?o:{...o,tasks:o.tasks.map(t=>t.id!==tid?t:{...t,done:!t.done})})})}));
    if(wasNotDone){onCelebrate();const at=allTasks;const pct=Math.round((at.filter(t=>t.done).length+1)/at.length*100);toast("🎉 " + pct + "%");}
  };
  const resetMf=()=>setMf({name:'',desc:'',priority:'medium',target:'',due:'',type:'weekly',done:'',obs:'',next:''});
  const addProject=()=>{if(!mf.name)return;upd(g=>({...g,projects:[...(g.projects||[]),{id:uid(),name:mf.name,desc:mf.desc,priority:mf.priority,outcomes:[]}]}));setModal(null);resetMf();toast('✅ تم إضافة المشروع');};
  const addOutcome=()=>{if(!mf.name)return;upd(g=>({...g,projects:g.projects.map(pr=>pr.id!==ctx.pid?pr:{...pr,outcomes:[...(pr.outcomes||[]),{id:uid(),name:mf.name,desc:mf.desc,priority:mf.priority,target:mf.target,tasks:[]}]})}));setModal(null);resetMf();toast('✅ تم إضافة النتيجة');};
  const addTask=()=>{if(!mf.name)return;upd(g=>({...g,projects:g.projects.map(pr=>pr.id!==ctx.pid?pr:{...pr,outcomes:pr.outcomes.map(o=>o.id!==ctx.oid?o:{...o,tasks:[...(o.tasks||[]),{id:uid(),name:mf.name,done:false,due:mf.due}]})})}));setModal(null);resetMf();toast('✅ تم إضافة المهمة');};
  const addReview=()=>{upd(g=>({...g,revs:[...(g.revs||[]),{id:uid(),type:mf.type,done:mf.done,obs:mf.obs,next:mf.next,date:todayStr()}]}));setModal(null);resetMf();toast('✅ تم حفظ المراجعة');};
  const delProject=pid=>{upd(g=>({...g,projects:g.projects.filter(pr=>pr.id!==pid)}));toast('🗑️ تم الحذف');};
  const delTask=(pid,oid,tid)=>{upd(g=>({...g,projects:g.projects.map(pr=>pr.id!==pid?pr:{...pr,outcomes:pr.outcomes.map(o=>o.id!==oid?o:{...o,tasks:o.tasks.filter(t=>t.id!==tid)})})}));toast('🗑️ تم الحذف');};
  const archiveGoal=()=>{upd(g=>({...g,archived:true}));toast('🏆 تم النقل لأرشيف الإنجازات!');go('archive');};
  const revL={daily:'يومية',weekly:'أسبوعية',monthly:'شهرية',quarterly:'ربع سنوية',daily_quick:'سريعة'};
  return(<div className="anim">
    <div className="bc"><button className="btn bg_" onClick={()=>go('dashboard')}>الرئيسية</button><ChevronRight size={14} color="#C4B5FD"/><span style={{color:'#1A1A2E',fontWeight:600}}>{goal.name}</span>{goal.isDemo&&<Bdg l="تجريبي" c="#7C3AED" bg="#EDE9FE"/>}</div>
    <div className="card" style={{marginBottom:20}}>
      <div style={{display:'flex',gap:16,alignItems:'flex-start',flexWrap:'wrap'}}><Ring v={p} sz={84} sw={7}/><div style={{flex:1,minWidth:200}}><h1 style={{fontSize:20,fontWeight:800,color:'#1A1A2E',marginBottom:8}}>{goal.name}</h1><div style={{display:'flex',gap:6,flexWrap:'wrap',marginBottom:10}}><Bdg l={si.l} c={si.c} bg={si.bg}/><Bdg l={pi.l} c={pi.c} bg={pi.bg}/>{mInfo&&<Bdg l={mInfo.name} c="#4C3494" bg="#EDE9FE"/>}</div>{goal.desc&&<p style={{fontSize:13,color:'#6B6B8E',lineHeight:1.6,marginBottom:8}}>{goal.desc}</p>}<div style={{display:'flex',gap:16,fontSize:12,color:'#6B6B8E',flexWrap:'wrap'}}><span>📅 {fmtD(goal.start)}</span><span>🏁 {fmtD(goal.end)}</span><span style={{fontWeight:600,color:dl<=0?'#DC2626':dl<=7?'#D97706':'#059669'}}>{dl>0?`⏳ ${dl} يوم`:dl===0?'⚠️ آخر يوم':'⚠️ انتهت'}</span></div></div>{!goal.isDemo&&<button className="btn bo" style={{padding:'8px 14px',fontSize:13}} onClick={archiveGoal}><Archive size={14}/>أرشفة</button>}</div>
      <hr className="div"/><Bar v={p} h={8}/><div style={{display:'flex',justifyContent:'space-between',marginTop:6,fontSize:12,color:'#6B6B8E'}}><span>التقدم الكلي</span><span style={{fontWeight:700,color:'#2D1B69'}}>{p}%</span></div>
    </div>
    <div className="tabs">{[{id:'overview',l:'نظرة عامة'},{id:'projects',l:'المشاريع'},{id:'tasks',l:'المهام'},{id:'reviews',l:'المراجعات'},{id:'method',l:'طريقة التخطيط'}].map(t=>(<button key={t.id} className={`tab${tab===t.id?' act':''}`} onClick={()=>setTab(t.id)}>{t.l}</button>))}</div>
    {tab==='overview'&&(<div className="anim"><div className="g4" style={{marginBottom:20}}>{[{l:'المشاريع',v:goal.projects?.length||0,i:'📁'},{l:'النتائج',v:goal.projects?.reduce((s,pr)=>s+(pr.outcomes?.length||0),0)||0,i:'🎯'},{l:'المهام',v:allTasks.length,i:'📋'},{l:'تم إنجازه',v:allTasks.filter(t=>t.done).length,i:'✅'}].map(s=>(<div key={s.l} className="stat"><div style={{fontSize:20,marginBottom:4}}>{s.i}</div><div className="sv" style={{fontSize:24}}>{s.v}</div><div className="sl">{s.l}</div></div>))}</div>{goal.reason&&<div className="card" style={{marginBottom:12,borderRight:'3px solid #F59E0B'}}><div style={{fontWeight:700,color:'#92400E',marginBottom:6,fontSize:13}}>💡 سبب الهدف</div><p style={{fontSize:14,color:'#6B6B8E',lineHeight:1.7}}>{goal.reason}</p></div>}{goal.success&&<div className="card" style={{borderRight:'3px solid #059669'}}><div style={{fontWeight:700,color:'#065F46',marginBottom:6,fontSize:13}}>🏆 معيار النجاح</div><p style={{fontSize:14,color:'#6B6B8E',lineHeight:1.7}}>{goal.success}</p></div>}</div>)}
    {tab==='projects'&&(<div className="anim"><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}><div className="stl" style={{margin:0}}>المشاريع ({goal.projects?.length||0})</div>{!goal.isDemo&&<button className="btn bp" style={{padding:'8px 14px',fontSize:13}} onClick={()=>setModal('project')}><Plus size={14}/>مشروع جديد</button>}</div>{!goal.projects?.length?(<div className="emp"><div style={{fontSize:40,marginBottom:12}}>📁</div><p style={{marginBottom:16}}>لا توجد مشاريع بعد</p>{!goal.isDemo&&<button className="btn ba" onClick={()=>setModal('project')}><Plus size={14}/>أضف مشروعك الأول</button>}</div>):(goal.projects.map(pr=>{const isExp=exp[pr.id],prT=pr.outcomes?.flatMap(o=>o.tasks||[])||[],prP=prT.length?Math.round(prT.filter(t=>t.done).length/prT.length*100):0;return(<div key={pr.id} className="pc"><div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:8}}><div style={{flex:1}}><div style={{fontWeight:700,fontSize:15,color:'#1A1A2E',marginBottom:4}}>{pr.name}</div>{pr.desc&&<div style={{fontSize:13,color:'#6B6B8E',marginBottom:6}}>{pr.desc}</div>}<div style={{display:'flex',gap:6}}><Bdg l={getPI(pr.priority).l} c={getPI(pr.priority).c} bg={getPI(pr.priority).bg}/><span style={{fontSize:12,color:'#6B6B8E'}}>{pr.outcomes?.length||0} نتائج</span></div></div><div style={{display:'flex',gap:8,alignItems:'center'}}><Ring v={prP} sz={44} sw={4}/>{!goal.isDemo&&<button className="btn bg_" style={{padding:6}} onClick={()=>delProject(pr.id)}><Trash2 size={14}/></button>}<button className="btn bg_" style={{padding:6}} onClick={()=>setExp({...exp,[pr.id]:!isExp})}>{isExp?'▲':'▼'}</button></div></div><Bar v={prP} h={5}/>{isExp&&(<div style={{marginTop:14}}>{pr.outcomes?.map(o=>{const oP=o.tasks?.length?Math.round(o.tasks.filter(t=>t.done).length/o.tasks.length*100):0;return(<div key={o.id} className="oc"><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}><div><div style={{fontWeight:600,fontSize:14,color:'#1A1A2E'}}>{o.name}</div>{o.target&&<div style={{fontSize:11,color:'#6B6B8E',marginTop:2}}>📅 {fmtD(o.target)}</div>}</div><div style={{display:'flex',gap:8,alignItems:'center'}}><span style={{fontSize:12,fontWeight:700,color:'#2D1B69'}}>{oP}%</span>{!goal.isDemo&&<button className="btn bg_" style={{padding:'4px 8px',fontSize:12}} onClick={()=>{setCtx({pid:pr.id,oid:o.id});setModal('task');}}>+ مهمة</button>}</div></div><Bar v={oP} h={4} col="#4C3494"/><div style={{marginTop:10}}>{o.tasks?.map(t=>(<div key={t.id} className="ti"><div className={`ck${t.done?' dn':''}`} onClick={()=>toggleTask(pr.id,o.id,t.id)}>{t.done&&<Check size={12} color="white"/>}</div><span style={{flex:1,fontSize:13,color:t.done?'#9CA3AF':'#1A1A2E',textDecoration:t.done?'line-through':'none'}}>{t.name}</span>{t.due&&<span style={{fontSize:11,color:'#9CA3AF'}}>{fmtD(t.due)}</span>}{!goal.isDemo&&<button className="btn bg_" style={{padding:4}} onClick={()=>delTask(pr.id,o.id,t.id)}><Trash2 size={12}/></button>}</div>))}{!o.tasks?.length&&<div style={{fontSize:13,color:'#9CA3AF',textAlign:'center',padding:'8px 0'}}>لا توجد مهام</div>}</div></div>);})} {!goal.isDemo&&<button className="btn bo" style={{width:'100%',justifyContent:'center',marginTop:8,fontSize:13}} onClick={()=>{setCtx({pid:pr.id});setModal('outcome');}}><Plus size={13}/>إضافة نتيجة</button>}</div>)}</div>);}))} </div>)}
    {tab==='tasks'&&(<div className="anim"><div className="stl">كل المهام ({allTasks.filter(t=>t.done).length}/{allTasks.length})</div>{allTasks.length===0?(<div className="emp"><div style={{fontSize:40,marginBottom:12}}>📋</div><p>أضف مشاريع ونتائج أولاً</p></div>):(allTasks.map(t=>(<div key={t.id} className="ti"><div className={`ck${t.done?' dn':''}`} onClick={()=>toggleTask(t.pid,t.oid,t.id)}>{t.done&&<Check size={12} color="white"/>}</div><div style={{flex:1}}><div style={{fontSize:13,fontWeight:500,color:t.done?'#9CA3AF':'#1A1A2E',textDecoration:t.done?'line-through':'none'}}>{t.name}</div><div style={{fontSize:11,color:'#9CA3AF',marginTop:2}}>{t.pname} ← {t.oname}</div></div>{t.due&&<span style={{fontSize:11,color:'#9CA3AF'}}>{fmtD(t.due)}</span>}</div>)))}</div>)}
    {tab==='reviews'&&(<div className="anim"><div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:16}}><div className="stl" style={{margin:0}}>المراجعات ({goal.revs?.length||0})</div><button className="btn bp" style={{padding:'8px 14px',fontSize:13}} onClick={()=>setModal('review')}><Plus size={14}/>مراجعة</button></div>{!goal.revs?.length?(<div className="emp"><div style={{fontSize:40,marginBottom:12}}>🔄</div><p>لا توجد مراجعات بعد</p></div>):(goal.revs.slice().reverse().map(r=>(<div key={r.id} style={{background:'linear-gradient(135deg,#2D1B69,#4C3494)',borderRadius:14,padding:20,color:'white',marginBottom:12}}><div style={{display:'flex',justifyContent:'space-between',marginBottom:12}}><span style={{fontWeight:700,fontSize:14}}>{revL[r.type]||r.type}</span><span style={{fontSize:12,color:'rgba(255,255,255,.6)'}}>{fmtD(r.date)}</span></div>{r.done&&<div style={{marginBottom:8}}><div style={{fontSize:11,color:'rgba(255,255,255,.5)',marginBottom:3}}>✅ الإنجاز</div><div style={{fontSize:13,lineHeight:1.6}}>{r.done}</div></div>}{r.obs&&<div style={{marginBottom:8}}><div style={{fontSize:11,color:'rgba(255,255,255,.5)',marginBottom:3}}>⚠️ العقبات</div><div style={{fontSize:13}}>{r.obs}</div></div>}{r.next&&<div><div style={{fontSize:11,color:'rgba(255,255,255,.5)',marginBottom:3}}>🚀 الخطة</div><div style={{fontSize:13}}>{r.next}</div></div>}</div>)))}</div>)}
    {tab==='method'&&(<div className="anim">{mInfo?(<div className="card"><div style={{fontSize:36,marginBottom:12}}>{mInfo.icon}</div><h3 style={{fontSize:18,fontWeight:700,marginBottom:8}}>{mInfo.name}</h3><p style={{fontSize:14,color:'#6B6B8E',marginBottom:16,lineHeight:1.7}}>{mInfo.desc}</p><div style={{background:'#F0EDFF',borderRadius:12,padding:16,marginBottom:12}}><div style={{fontSize:12,fontWeight:600,color:'#4C3494',marginBottom:6}}>متى تستخدمها؟</div><p style={{fontSize:13}}>{mInfo.when}</p></div><div style={{background:'#FFFBEB',borderRadius:12,padding:16}}><div style={{fontSize:12,fontWeight:600,color:'#92400E',marginBottom:6}}>مثال عملي</div><p style={{fontSize:13}}>{mInfo.ex}</p></div></div>):(<div className="emp"><div style={{fontSize:40,marginBottom:12}}>🗺️</div><p style={{marginBottom:16}}>لم تُحدد طريقة تخطيط</p><button className="btn bp" onClick={()=>go('library')}>استعرض مكتبة التخطيط</button></div>)}</div>)}
    {modal==='project'&&(<MBox title="مشروع جديد" onClose={()=>setModal(null)}><div className="fg"><label className="lbl">الاسم *</label><input className="inp" value={mf.name} onChange={e=>mu('name',e.target.value)}/></div><div className="fg"><label className="lbl">وصف</label><textarea className="txta" rows={2} value={mf.desc} onChange={e=>mu('desc',e.target.value)}/></div><div className="fg"><label className="lbl">الأولوية</label><div style={{display:'flex',gap:8}}>{[{v:'high',l:'🔴'},{v:'medium',l:'🟡'},{v:'low',l:'🟢'}].map(pp=><button key={pp.v} className={`chip${mf.priority===pp.v?' on':''}`} onClick={()=>mu('priority',pp.v)}>{pp.l}</button>)}</div></div><div style={{display:'flex',gap:8}}><button className="btn ba" onClick={addProject}><Plus size={14}/>إضافة</button><button className="btn bo" onClick={()=>setModal(null)}>إلغاء</button></div></MBox>)}
    {modal==='outcome'&&(<MBox title="نتيجة جديدة" onClose={()=>setModal(null)}><div className="fg"><label className="lbl">الاسم *</label><input className="inp" value={mf.name} onChange={e=>mu('name',e.target.value)}/></div><div className="fg"><label className="lbl">التاريخ المستهدف</label><input className="inp" type="date" value={mf.target} onChange={e=>mu('target',e.target.value)}/></div><div style={{display:'flex',gap:8}}><button className="btn ba" onClick={addOutcome}><Plus size={14}/>إضافة</button><button className="btn bo" onClick={()=>setModal(null)}>إلغاء</button></div></MBox>)}
    {modal==='task'&&(<MBox title="مهمة جديدة" onClose={()=>setModal(null)}><div className="fg"><label className="lbl">اسم المهمة *</label><input className="inp" value={mf.name} onChange={e=>mu('name',e.target.value)}/></div><div className="fg"><label className="lbl">تاريخ الاستحقاق</label><input className="inp" type="date" value={mf.due} onChange={e=>mu('due',e.target.value)}/></div><div style={{display:'flex',gap:8}}><button className="btn ba" onClick={addTask}><Plus size={14}/>إضافة</button><button className="btn bo" onClick={()=>setModal(null)}>إلغاء</button></div></MBox>)}
    {modal==='review'&&(<MBox title="مراجعة جديدة" onClose={()=>setModal(null)}><div className="fg"><label className="lbl">نوع المراجعة</label><select className="sel" value={mf.type} onChange={e=>mu('type',e.target.value)}>{Object.entries(revL).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div><div className="fg"><label className="lbl">✅ ما الذي أنجزته؟</label><textarea className="txta" value={mf.done} onChange={e=>mu('done',e.target.value)}/></div><div className="fg"><label className="lbl">⚠️ ما العقبات؟</label><textarea className="txta" rows={2} value={mf.obs} onChange={e=>mu('obs',e.target.value)}/></div><div className="fg"><label className="lbl">🚀 الخطة القادمة؟</label><textarea className="txta" rows={2} value={mf.next} onChange={e=>mu('next',e.target.value)}/></div><div style={{display:'flex',gap:8}}><button className="btn ba" onClick={addReview}><FileText size={14}/>حفظ</button><button className="btn bo" onClick={()=>setModal(null)}>إلغاء</button></div></MBox>)}
  </div>);
}

function Library(){const[cat,setCat]=useState('all');const[exp,setExp]=useState(null);const catL={all:'الكل',annual:'📅 سنوي',monthly:'🗓️ شهري',weekly:'📋 أسبوعي',daily:'⚡ يومي'};const methods=cat==='all'?allM():METHODS[cat]||[];return(<div className="anim"><div className="ph"><div><div className="pt">مكتبة التخطيط</div><div className="ps">17 أسلوب لمختلف أنواع الأهداف</div></div></div><div className="tabs" style={{marginBottom:24}}>{Object.entries(catL).map(([k,v])=>(<button key={k} className={`tab${cat===k?' act':''}`} onClick={()=>{setCat(k);setExp(null);}}>{v}</button>))}</div><div className="g2">{methods.map(m=>(<div key={m.id} className="mc" onClick={()=>setExp(exp===m.id?null:m.id)} style={{borderColor:exp===m.id?'#F59E0B':'#DDD8F0',background:exp===m.id?'#FFFBEB':'white'}}><div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}><div style={{fontSize:24}}>{m.icon}</div><span style={{fontSize:11,color:'#9CA3AF'}}>{exp===m.id?'▲':'▼'}</span></div><div style={{fontWeight:700,fontSize:15,marginBottom:6}}>{m.name}</div><div style={{fontSize:13,color:'#6B6B8E',lineHeight:1.6}}>{m.desc}</div>{exp===m.id&&(<div style={{marginTop:14,paddingTop:14,borderTop:'1px solid #EBE8FF'}}><div style={{background:'#F0EDFF',borderRadius:10,padding:12,marginBottom:10}}><div style={{fontSize:11,fontWeight:700,color:'#4C3494',marginBottom:4}}>🎯 متى تستخدمها؟</div><div style={{fontSize:13}}>{m.when}</div></div><div style={{background:'#FFFBEB',borderRadius:10,padding:12}}><div style={{fontSize:11,fontWeight:700,color:'#92400E',marginBottom:4}}>💡 مثال</div><div style={{fontSize:13}}>{m.ex}</div></div></div>)}</div>))}</div></div>);}

function Reviews({goals,toast,setGoals}){const active=goals.filter(g=>!g.archived);const[gid,setGid]=useState(active[0]?.id||'');const[rtype,setRtype]=useState('weekly');const[f,setF]=useState({done:'',obs:'',next:''});const u=(k,v)=>setF({...f,[k]:v});const allRevs=active.flatMap(g=>(g.revs||[]).map(r=>({...r,goalName:g.name})));const submit=()=>{if(!f.done)return;setGoals(prev=>prev.map(g=>g.id!==gid?g:{...g,revs:[...(g.revs||[]),{id:uid(),type:rtype,done:f.done,obs:f.obs,next:f.next,date:todayStr()}]}));toast('✅ تم حفظ المراجعة!');setF({done:'',obs:'',next:''});};const rtypes=[{v:'daily',l:'يومية'},{v:'weekly',l:'أسبوعية'},{v:'monthly',l:'شهرية'},{v:'quarterly',l:'ربع سنوية'}];const rqs={daily:['ماذا أنجزت اليوم؟','هل واجهت عقبات؟'],weekly:['ما الذي تم إنجازه؟','ما الذي لم يتم؟','ما خطة الأسبوع القادم؟'],monthly:['هل الهدف ما زال مهماً؟','هل تحتاج تعديل الخطة؟'],quarterly:['ما مستوى التقدم العام؟','ما التغييرات المطلوبة؟']};return(<div className="anim"><div className="ph"><div><div className="pt">المراجعات</div><div className="ps">راجع تقدمك في أهدافك</div></div></div>{active.length===0?(<div className="card emp"><div style={{fontSize:40,marginBottom:12}}>🎯</div><p>أنشئ هدفاً أولاً</p></div>):(<div className="g2" style={{alignItems:'flex-start'}}><div><div className="card" style={{marginBottom:16}}><div className="stl">مراجعة جديدة</div><div className="fg"><label className="lbl">الهدف</label><select className="sel" value={gid} onChange={e=>setGid(e.target.value)}>{active.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}</select></div><div className="fg"><label className="lbl">نوع المراجعة</label><div style={{display:'flex',gap:8,flexWrap:'wrap'}}>{rtypes.map(r=><button key={r.v} className={`chip${rtype===r.v?' on':''}`} onClick={()=>setRtype(r.v)}>{r.l}</button>)}</div></div>{rqs[rtype]?.map((q,i)=>(<div key={i} className="fg"><label className="lbl">{q}</label><textarea className="txta" rows={2} value={i===0?f.done:i===1?f.obs:f.next} onChange={e=>u(i===0?'done':i===1?'obs':'next',e.target.value)}/></div>))}<button className="btn ba" style={{width:'100%',justifyContent:'center'}} onClick={submit}><RefreshCw size={14}/>حفظ المراجعة</button></div></div><div><div className="stl">سجل المراجعات ({allRevs.length})</div>{allRevs.length===0?(<div className="card emp" style={{padding:'32px 20px'}}><div style={{fontSize:36,marginBottom:10}}>📝</div><p>لا توجد مراجعات</p></div>):(allRevs.slice().reverse().map(r=>(<div key={r.id} style={{background:'linear-gradient(135deg,#2D1B69,#4C3494)',borderRadius:14,padding:18,color:'white',marginBottom:12}}><div style={{display:'flex',justifyContent:'space-between',marginBottom:10}}><span style={{fontWeight:700,fontSize:13}}>{r.type==='weekly'?'أسبوعية':r.type==='daily'?'يومية':r.type==='monthly'?'شهرية':r.type==='daily_quick'?'سريعة':'ربع سنوية'}</span><span style={{fontSize:11,color:'rgba(255,255,255,.5)'}}>{fmtD(r.date)} • {r.goalName}</span></div>{r.done&&<p style={{fontSize:13,lineHeight:1.6,color:'rgba(255,255,255,.85)'}}>{r.done}</p>}</div>)))}</div></div>)}</div>);}

function Knowledge(){const[cat,setCat]=useState('all');const[exp,setExp]=useState(null);const cats=['all',...new Set(ARTS.map(a=>a.cat))];const filtered=cat==='all'?ARTS:ARTS.filter(a=>a.cat===cat);return(<div className="anim"><div className="ph"><div><div className="pt">مركز المعرفة</div><div className="ps">أدلة ونصائح لرحلة أهدافك</div></div></div><div className="tabs" style={{marginBottom:20}}>{cats.map(c=><button key={c} className={`tab${cat===c?' act':''}`} onClick={()=>setCat(c)}>{c==='all'?'الكل':c}</button>)}</div>{filtered.map(a=>(<div key={a.id} className="art" onClick={()=>setExp(exp===a.id?null:a.id)}><div style={{fontSize:32,flexShrink:0,marginTop:2}}>{a.icon}</div><div style={{flex:1}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:6}}><div style={{fontWeight:700,fontSize:15,color:'#1A1A2E'}}>{a.title}</div><div style={{display:'flex',gap:6,alignItems:'center',flexShrink:0}}><span style={{fontSize:11,color:'#9CA3AF'}}>{a.mins} دقائق</span><Bdg l={a.cat} c="#4C3494" bg="#EDE9FE"/></div></div><p style={{fontSize:13,color:'#6B6B8E',lineHeight:1.6}}>{a.excerpt}</p>{exp===a.id&&<p style={{fontSize:14,color:'#374151',lineHeight:1.9,whiteSpace:'pre-line',marginTop:14,paddingTop:14,borderTop:'1px solid #EBE8FF'}}>{a.body}</p>}<div style={{marginTop:8,fontSize:12,color:'#4C3494',fontWeight:600}}>{exp===a.id?'▲ طيّ المقال':'▼ اقرأ كاملاً'}</div></div></div>))}</div>);}

function ArchivePage({goals}){const archived=goals.filter(g=>g.archived);return(<div className="anim"><div className="ph"><div><div className="pt">أرشيف الإنجازات</div><div className="ps">{archived.length} هدف مكتمل</div></div></div>{archived.length===0?(<div className="card emp"><div style={{fontSize:48,marginBottom:16}}>🏆</div><div style={{fontSize:16,fontWeight:700,marginBottom:8,color:'#1A1A2E'}}>لا توجد إنجازات بعد</div><p>أكمل أهدافك وستظهر هنا</p></div>):(<div className="g2">{archived.map(g=>{const p=calcP(g);const tasks=g.projects?.flatMap(pr=>pr.outcomes?.flatMap(o=>o.tasks||[])||[])||[];return(<div key={g.id} style={{background:'white',borderRadius:16,padding:20,border:'1px solid rgba(45,27,105,.07)',borderTop:'4px solid #059669',boxShadow:'0 2px 12px rgba(45,27,105,.05)'}}><div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:12}}><div style={{flex:1}}><div style={{fontWeight:700,fontSize:15,color:'#1A1A2E',marginBottom:6}}>{g.name}</div><Bdg l="مكتمل" c="#059669" bg="#DCFCE7"/></div><Ring v={p} sz={52} sw={5} col="#059669"/></div><div style={{display:'flex',gap:16,fontSize:12,color:'#6B6B8E',flexWrap:'wrap',marginTop:8}}><span>📁 {g.projects?.length||0} مشاريع</span><span>✅ {tasks.filter(t=>t.done).length} مهمة</span></div>{g.success&&<div style={{background:'#F0FDF4',borderRadius:10,padding:12,marginTop:12,fontSize:13,color:'#065F46'}}>{g.success}</div>}</div>);})}</div>)}</div>);}

function AppSettings({user,setUser}){const[f,setF]=useState({name:user?.name||'',email:user?.email||''});const[saved,setSaved]=useState(false);const save=()=>{setUser({...user,...f});setSaved(true);setTimeout(()=>setSaved(false),2000);};return(<div className="anim" style={{maxWidth:560}}><div className="ph"><div><div className="pt">الإعدادات</div></div></div><div className="card" style={{marginBottom:16}}><div className="stl">الملف الشخصي</div><div className="fg"><label className="lbl">الاسم</label><input className="inp" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/></div><div className="fg"><label className="lbl">البريد الإلكتروني</label><input className="inp" type="email" value={f.email||''} onChange={e=>setF({...f,email:e.target.value})} disabled={user?.isGuest} placeholder={user?.isGuest?'لا يوجد (وضع الضيف)':''}/></div>{user?.isGuest&&<div style={{background:'#FEF3C7',borderRadius:10,padding:14,fontSize:13,color:'#92400E',marginBottom:16}}>⚠️ أنت في وضع الضيف. بياناتك محفوظة محلياً.</div>}<button className="btn ba" onClick={save}>{saved?'✅ تم الحفظ!':'حفظ التغييرات'}</button></div><div className="card"><div className="stl">حول مساري</div>{[{l:'الإصدار',v:'2.0.0'},{l:'المطور',v:'Nova × Yahya'},{l:'الجديد',v:'فوكاس يومي + Streak + مراجعة سريعة + نظرة الأسبوع'}].map(r=>(<div key={r.l} style={{display:'flex',justifyContent:'space-between',padding:'10px 0',borderBottom:'1px solid #F0EDFF',fontSize:14}}><span style={{color:'#6B6B8E'}}>{r.l}</span><span style={{fontWeight:600,color:'#1A1A2E',textAlign:'left',maxWidth:'60%'}}>{r.v}</span></div>))}</div></div>);}

// تحويل صف Supabase (id, archived, data) إلى شكل الهدف اللي التطبيق متعوّد عليه
const rowToGoal=row=>({...row.data,id:row.id,archived:row.archived});
// فصل الهدف إلى الشكل اللي هيتخزن في عمود data (بدون id/archived لأنهم أعمدة منفصلة)
const goalToRow=(goal,userId)=>{const{id,archived,...data}=goal;return{id,user_id:userId,archived:!!archived,data};};

export default function App(){
  const[screen,setScreen]=useState('landing');
  const[user,setUser]=useState(null);
  const[session,setSession]=useState(null);
  const[goals,setGoals]=useState([DEMO]);
  const[loadingGoals,setLoadingGoals]=useState(false);
  const[gid,setGid]=useState(null);const[open,setOpen]=useState(false);const[msg,setMsg]=useState(null);const[celebrate,setCelebrate]=useState(false);const[streak,setStreak]=useState(0);const[showQR,setShowQR]=useState(false);

  // تحميل الخط
  useEffect(()=>{if(document.getElementById('masari-font'))return;const l=document.createElement('link');l.id='masari-font';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;900&display=swap';document.head.appendChild(l);},[]);

  // متابعة حالة تسجيل الدخول من Supabase (يشمل الدخول بالإيميل و Google)
  useEffect(()=>{
    supabase.auth.getSession().then(({data})=>{
      if(data.session)handleSession(data.session);
    });
    const{data:listener}=supabase.auth.onAuthStateChange((event,sess)=>{
      if(sess)handleSession(sess);
      if(event==='SIGNED_OUT'){setUser(null);setSession(null);setScreen('landing');}
    });
    return()=>listener.subscription.unsubscribe();
  },[]);

  const handleSession=async(sess)=>{
    setSession(sess);
    const authUser=sess.user;
    setUser({name:authUser.user_metadata?.name||authUser.email,email:authUser.email,isGuest:false,id:authUser.id});
    setScreen(prev=>prev==='landing'?'focus':prev);
    await fetchGoalsFromCloud(authUser.id);
    await syncStreakFromCloud(authUser.id);
  };

  // جلب الأهداف من Supabase
  const fetchGoalsFromCloud=async(userId)=>{
    setLoadingGoals(true);
    const{data,error}=await supabase.from('goals').select('*').eq('user_id',userId).order('created_at',{ascending:true});
    if(!error&&data){
      // أول مرة يدخل المستخدم ولا عنده أهداف: نضيفله الهدف التجريبي محلياً بس (مش هيتزامن لحد ما يعمله حاجة)
      setGoals(data.length?data.map(rowToGoal):[DEMO]);
    }
    setLoadingGoals(false);
  };

  // مزامنة الـ streak مع جدول profiles
  const syncStreakFromCloud=async(userId)=>{
    const today=todayStr();
    const{data}=await supabase.from('profiles').select('streak_count,last_active_date').eq('id',userId).single();
    const last=data?.last_active_date;
    const cur=data?.streak_count||0;
    if(last===today){setStreak(cur);return;}
    const yest=new Date();yest.setDate(yest.getDate()-1);
    const ns=last===yest.toISOString().slice(0,10)?cur+1:1;
    await supabase.from('profiles').update({streak_count:ns,last_active_date:today}).eq('id',userId);
    setStreak(ns);
    if(ns>1)setTimeout(()=>toast(`🔥 ${ns} يوم متتالي! استمر على المسار`),1200);
    if(ns===7)setTimeout(()=>toast('🏆 أسبوع كامل! إنجاز رائع!'),2200);
  };

  // مزامنة أي تعديل على الأهداف مع Supabase (فقط للمستخدمين المسجلين، الضيف يفضل محلي)
  useEffect(()=>{
    if(user?.isGuest){try{localStorage.setItem('masari_guest',JSON.stringify(goals));}catch{}return;}
    if(!session)return;
    const realGoals=goals.filter(g=>!g.isDemo);
    realGoals.forEach(async(g)=>{
      await supabase.from('goals').upsert(goalToRow(g,session.user.id));
    });
  },[goals]);

  // تحميل بيانات الضيف من التخزين المحلي
  useEffect(()=>{
    if(user?.isGuest){
      try{const s=localStorage.getItem('masari_guest');setGoals(s?JSON.parse(s):[DEMO]);}catch{setGoals([DEMO]);}
      const today=todayStr(),last=localStorage.getItem('masari_last'),cur=parseInt(localStorage.getItem('masari_streak')||'0');
      let ns=cur;
      if(last!==today){
        const yest=new Date();yest.setDate(yest.getDate()-1);
        ns=last===yest.toISOString().slice(0,10)?cur+1:1;
        localStorage.setItem('masari_last',today);localStorage.setItem('masari_streak',String(ns));
      }
      setStreak(ns);
    }
  },[user?.isGuest]);

  const go=(s,id=null)=>{setScreen(s);if(id)setGid(id);setOpen(false);window.scrollTo(0,0);};
  const toast=m=>{setMsg(m);setTimeout(()=>setMsg(null),2800);};
  const onCelebrate=()=>{setCelebrate(true);setTimeout(()=>setCelebrate(false),1900);};
  const handleLogout=async()=>{
    if(session)await supabase.auth.signOut();
    setUser(null);setSession(null);setScreen('landing');setGoals([DEMO]);
  };
  if(!user)return <Landing onAuth={u=>{setUser(u);setScreen('focus');}}/>;
  const cur=goals.find(g=>g.id===gid);
  return(<div dir="rtl" style={{fontFamily:'Cairo,sans-serif',minHeight:'100vh',background:'#F0EDFF'}}>
    <style>{CSS}</style>
    {celebrate&&<Celebration onDone={()=>setCelebrate(false)}/>}
    <div className="layout">
      <Sidebar screen={screen} go={go} user={user} logout={handleLogout} open={open} close={()=>setOpen(false)} streak={streak}/>
      <main className="content">
        <div className="mob-hdr"><button onClick={()=>setOpen(true)} style={{background:'none',border:'none',cursor:'pointer',display:'flex'}}><Menu size={22} color="#2D1B69"/></button><span style={{fontWeight:800,color:'#2D1B69',fontSize:18}}>مساري</span><div style={{fontSize:14,fontWeight:700,color:'#F59E0B'}}>🔥{streak}</div></div>
        {screen==='focus'&&<FocusScreen goals={goals} setGoals={setGoals} streak={streak} onCelebrate={onCelebrate} toast={toast} go={go}/>}
        {screen==='week'&&<WeekScreen goals={goals} setGoals={setGoals} onCelebrate={onCelebrate} toast={toast}/>}
        {screen==='dashboard'&&<Dashboard goals={goals} go={go} user={user} setGoals={setGoals} streak={streak} onQuickReview={()=>setShowQR(true)}/>}
        {screen==='create'&&<CreateGoal goals={goals} setGoals={setGoals} go={go} toast={toast}/>}
        {screen==='goal'&&<GoalDetail goal={cur} goals={goals} setGoals={setGoals} go={go} toast={toast} onCelebrate={onCelebrate}/>}
        {screen==='library'&&<Library/>}
        {screen==='reviews'&&<Reviews goals={goals} toast={toast} setGoals={setGoals}/>}
        {screen==='knowledge'&&<Knowledge/>}
        {screen==='archive'&&<ArchivePage goals={goals}/>}
        {screen==='settings'&&<AppSettings user={user} setUser={setUser}/>}
      </main>
    </div>
    {showQR&&<QuickReview goals={goals} setGoals={setGoals} onClose={()=>setShowQR(false)} toast={toast}/>}
    {msg&&<div className="toast">{msg}</div>}
  </div>);
}