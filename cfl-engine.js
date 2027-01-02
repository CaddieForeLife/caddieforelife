/* CaddieForeLife card engine v2 — builds the whole lesson from cflContent.
   One card on screen at a time. Card colors: green, blue, red. A card without a title is a paragraph card.
   A card with "video" plays it in the 16:9 box. The quiz is optional.
   A picture link ending in .mp4 plays as a silent animation that loops on its own. */
(function () {
var C = window.cflContent, R = document.getElementById("cfl-lesson-root");
if (!C || !R || R.getAttribute("data-cfl")) return;
R.setAttribute("data-cfl", "1");

var SYS = '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif', SERIF = 'Georgia,Gelasio,"Times New Roman",serif';
var LIFT = "0.45px 0.85px 0 rgba(20,10,4,.5),0.6px 1.15px 0 rgba(20,10,4,.42),0.8px 1.5px 2px rgba(0,0,0,.18)";
var GOLD = ".031em .059em 0 rgba(197,160,89,.9),.041em .079em 0 rgba(197,160,89,.75),.055em .103em .14em rgba(197,160,89,.35)";
var P = "#cfl-lesson-root ";
var CSS = '@import url("https://fonts.googleapis.com/css2?family=Gelasio:wght@400;700&family=Tinos:wght@400;700&display=swap");' + `
#R{padding-top:0!important;font-family:"Times New Roman",Tinos,Times,serif}
#R,#R *{box-sizing:border-box;-webkit-text-size-adjust:100%;text-size-adjust:100%}
#R [hidden]{display:none!important}
#R button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}
.lesson-wrapper{background:#fff;border:1px solid #dfe5e1;border-top:0;border-radius:0 0 14px 14px;box-shadow:0 6px 24px rgba(19,50,35,.06);overflow:clip;display:flex;flex-direction:column}
.breadcrumb,.cfl-quiz-heading{position:sticky;top:0;z-index:24;flex:0 0 var(--bar);height:var(--bar);padding:0 10px;background:#fff;color:#c5a059;font:700 var(--banner-px) /1.22 ${SYS};letter-spacing:.08em;text-transform:uppercase;text-align:center;text-shadow:${LIFT};display:flex;align-items:center;justify-content:center}
.cfl-course-name-lines{max-width:100%;overflow:hidden}
.cfl-course-name-lines>span{display:block;white-space:nowrap;overflow:hidden;padding-left:.08em}
#R.cfl-banner-off .breadcrumb,#R.cfl-heading-off #cfl-diagram-heading{visibility:hidden}
.lesson-header{display:flex;flex-direction:column;margin:20px 10px 0;padding:24px 20px 15px;border:5px solid #c5a059;border-radius:12px;box-shadow:0 6px 24px rgba(19,50,35,.08);color:#fff}
.lesson-title{font:700 26px/1.22 ${SERIF};color:#fffaf0;text-align:center;text-shadow:${GOLD};white-space:nowrap;overflow:hidden;padding:8px 6px;margin:-8px -6px 2px}
.cfl-box{display:flex;flex-direction:column;justify-content:center;text-align:center;color:#fff;font:400 14px ${SYS};background:linear-gradient(135deg,var(--b1) 0%,var(--b2) 100%);border:1px solid var(--bb);border-radius:8px;box-shadow:inset 0 1px 1px rgba(255,255,255,.06);overflow:hidden}
.cfl-paragraph-inner{display:block;width:100%;overflow:hidden;max-height:calc(var(--lines) * var(--lh))}
.objective-box{--lines:4;height:var(--obj-h);padding:14px 16px 14px 18px}
.tap-hint{display:flex;align-items:center;justify-content:safe center;min-height:52px;padding:12px 10px;white-space:nowrap;overflow:hidden;font:700 20px/1.25 -apple-system,BlinkMacSystemFont,Roboto,sans-serif;letter-spacing:.03em;color:#fff;text-align:center;text-shadow:0 1px 2px rgba(0,0,0,.45);background:linear-gradient(135deg,var(--k1) 0%,var(--k2) 100%);border:1px solid var(--kb);border-radius:8px;box-shadow:inset 0 2px 1px rgba(255,255,255,.16),inset 0 -3px 1px rgba(0,0,0,.25),inset 1px 0 1px rgba(255,255,255,.05),inset -1px 0 1px rgba(0,0,0,.12)}
.cfl-intro-begin{align-self:center;width:75%;margin-top:15px}
.cfl-intro-pair{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;margin:15px 6px 0}
.cfl-intro-pair>.tap-hint{width:100%;margin-top:0!important}
#R.cfl-tight .cfl-intro-pair{margin-top:calc(8px + var(--tx,0px) / 2)}
.lesson-header,.cfl-green{background:#0b1f15;--b1:#163b29;--b2:#245c40;--bb:#4e6959;--k1:#193c2e;--k2:#2b5542;--kb:#536f5e}
.cfl-blue{background:#0a1a33;--b1:#12325c;--b2:#1d4a80;--bb:#4f6f99;--k1:#142f55;--k2:#21467a;--kb:#50709a}
.cfl-red{background:#4a0808;--b1:#7a1010;--b2:#9e1a1a;--bb:#c45a5a;--k1:#7a1010;--k2:#9e1a1a;--kb:#c45a5a}
.lesson-header.cfl-black{background:#000;--b1:#111;--b2:#292929;--bb:#59665e;--k1:#111;--k2:#292929;--kb:#59665e}
.lesson-body{position:relative;display:flex;flex-direction:column;flex-shrink:0;padding:10px}
.section-heading{position:sticky;top:0;z-index:25;display:flex;align-items:center;justify-content:center;padding:14px 0 9px;margin-bottom:20px;background:#fff;font:700 21px/1.22 ${SERIF};color:#133223;text-align:center;text-shadow:0 0 6px rgba(197,160,89,.7)}
.section-heading>span{white-space:nowrap;overflow:hidden;max-width:100%;padding:6px;margin:-6px}
.diagram-card{position:relative;margin-bottom:10px;border:5px solid #c5a059;border-radius:12px;background:#3d8a30;overflow:hidden;box-shadow:0 4px 14px rgba(197,160,89,.18)}
.diagram-card>*{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#3d8a30;border:0}
.step-card{position:relative;margin:10px 0;padding:0 16px 16px;border:5px solid #c5a059;border-radius:10px;color:#fff;box-shadow:0 6px 24px rgba(19,50,35,.08);overflow:hidden}
.step-top{display:flex;align-items:center;justify-content:center;padding:17px 0}
.step-title{width:calc(100% + 12px);max-width:none;margin:-9px -6px;padding:9px 6px;font:700 16px ${SERIF};color:#fffaf0;text-align:center;text-shadow:${GOLD};white-space:nowrap;overflow:hidden}
.step-desc{--lines:var(--desc-lines);height:calc(var(--desc-h) - var(--cut,0px));padding:10px 14px 10px 16px}
.cfl-no-title .step-top{display:none}
.cfl-big .step-top{height:calc(var(--top-h) + var(--desc-h) - var(--obj-h) - var(--lh) - var(--cut,0px));padding:0}
.cfl-big .step-desc{--lines:6;height:calc(var(--obj-h) + var(--lh))}
.cfl-big .step-title{line-height:1.15;text-transform:uppercase}
.cfl-no-title .step-desc{--lines:var(--par-lines);height:calc(var(--top-h) + var(--desc-h) - 14px - var(--cut,0px));margin-top:14px}
.action-frame{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 12px;padding-top:6px}
.lesson-progress{grid-column:1/-1;font:600 14px/1.4 ${SYS};letter-spacing:.02em;color:#c5a059;text-align:center}
.action-frame>.tap-hint{width:100%}
.cfl-solo>.tap-hint{grid-column:1/-1;width:75%;justify-self:center;padding:12px 32px 12px 30px}
#R.cfl-tight .lesson-header{padding-top:12px;padding-bottom:calc(9px + var(--tx,0px) / 2)}#R.cfl-tight .cfl-intro-begin{margin-top:calc(8px + var(--tx,0px) / 2)}#R.cfl-tight .section-heading{margin-bottom:4px}#R.cfl-tight .diagram-card{margin-bottom:1px}#R.cfl-tight .step-card{margin:3px 0;padding-bottom:calc(6px + var(--tx,0px) / 2)}#R.cfl-tight .step-card:not(.cfl-big):not(.cfl-no-title) .step-top{height:auto;padding:6px 0 2px}#R.cfl-tight .step-card:not(.cfl-no-title){padding-bottom:calc(10px + var(--tx,0px) * .75)}#R.cfl-tight .step-desc{height:calc(var(--desc-h) - 12px - var(--cut,0px))}#R.cfl-tight .cfl-no-title .step-desc{margin-top:16px;height:calc(var(--top-h) + var(--desc-h) - 34px - var(--cut,0px))}#R.cfl-tight .step-card.cfl-no-title{padding-bottom:calc(6px + var(--tx,0px))}#R.cfl-tight .step-card .action-frame{padding-top:10px}#R.cfl-tight .cfl-big .step-top{height:calc(var(--top-h) + var(--desc-h) - var(--obj-h) - var(--lh) - 28px);padding:0}#R.cfl-tight .cfl-big .step-desc{height:calc(var(--desc-h) - 42px - var(--cut,0px))}#R.cfl-tight .step-card:not(.cfl-no-title) .action-frame{padding-top:calc(14px - var(--sub-d,0px) + var(--tx,0px) / 4)}#R.cfl-tight .step-card.cfl-big .action-frame{padding-top:calc(14px + var(--tx,0px) / 4)}
.cfl-quiz-heading{z-index:26;margin:10px 0 20px;padding-left:calc(10px + .25em);letter-spacing:.25em}
.quiz-box{margin-bottom:10px;padding:14px 16px;border:5px solid #c5a059;border-radius:10px;background:#000;color:#fff;box-shadow:0 6px 24px rgba(19,50,35,.08);--b1:#171b19;--b2:#303733;--bb:#59665e;--k1:#171b19;--k2:#303733;--kb:#59665e}
.quiz-options{display:flex;flex-direction:column;gap:14px}
.quiz-btn{--lines:4;height:var(--ans-h);padding:10px 14px 10px 16px;text-align:left;align-items:flex-start}
.quiz-btn .cfl-paragraph-inner{margin:auto 0}
.quiz-feedback{--lines:6;height:var(--fb-h);margin-top:10px;padding:12px 14px 12px 16px}
.quiz-feedback.cfl-short{height:auto;padding:12px 14px;display:flex;align-items:center;justify-content:center;text-align:center}
.cfl-done .quiz-btn{order:0}.cfl-done .quiz-btn.cfl-chosen{order:9}
.cfl-done .quiz-btn:not(.cfl-chosen):not(.cfl-right){background:#000;color:#959b98;border-color:transparent;box-shadow:none}
.cfl-correct:not(.cfl-wait) .cfl-chosen,.cfl-correct:not(.cfl-wait) .quiz-feedback,.cfl-correct:not(.cfl-wait) .tap-hint{--b1:#163b29;--b2:#245c40;--bb:#4e6959;--k1:#163b29;--k2:#245c40;--kb:#4e6959}
.cfl-incorrect:not(.cfl-wait) .cfl-chosen,.cfl-incorrect:not(.cfl-wait) .quiz-feedback,.cfl-incorrect:not(.cfl-wait) .tap-hint{--b1:#7a1010;--b2:#9e1a1a;--bb:#c45a5a;--k1:#7a1010;--k2:#9e1a1a;--kb:#c45a5a}
.lesson-footer{display:flex;justify-content:space-between;align-items:center;padding:12px 20px;border-top:5px solid #dfe5e1;background:#f4f6f5;font:600 11px/1.55 ${SYS};color:#526059}
.lesson-footer>span{white-space:nowrap;overflow:hidden;min-width:0;max-width:100%}
.cfl-probe{position:absolute;left:0;top:0;visibility:hidden;pointer-events:none}
@media (max-width:540px){
.lesson-header{margin:9px 6px 0;padding:20px 14px 15px}
.cfl-box{font-size:18px}
.tap-hint{min-height:54px}
.lesson-body{padding:3px 6px 6px}
.section-heading{height:44px;padding:0;margin-bottom:9px;font-size:var(--title-px)}
.diagram-card{margin-bottom:3px}
.step-card{margin:6px 0}
.step-title{font-size:var(--title-px)}
.step-card:not(.cfl-big) .step-title{font-size:var(--sub-px,var(--title-px))}
.step-card:not(.cfl-big):not(.cfl-no-title) .step-top{height:var(--top-h);padding:0}
.action-frame{column-gap:12px}
.cfl-solo>.tap-hint{font-size:21px;padding:12px 24px 12px 22px}
.cfl-quiz-heading{margin:6px 0 9px}
.quiz-box{margin-bottom:6px}
.lesson-footer{flex-direction:column;gap:4px;text-align:center;font-size:12px}
}
/* ---------- Pinstripe look (matches the Knowledge Check) ---------- */
.lesson-body{padding-left:0!important;padding-right:0!important}
.lesson-header{position:relative;margin-left:0!important;margin-right:0!important;margin-top:4px!important}
.breadcrumb,#cfl-diagram-heading,.cfl-quiz-heading{border-radius:6px}
.breadcrumb::after,#cfl-diagram-heading::after,.cfl-quiz-heading::after{content:"";position:absolute;inset:0;border:2px solid #c5a059;border-radius:6px;pointer-events:none}
.breadcrumb::before,#cfl-diagram-heading::before,.cfl-quiz-heading::before{content:"";position:absolute;inset:0;background:#fff;z-index:-1;border-radius:6px}
/* even spacing: the same gap between every bar, picture and card */
.lesson-header{margin-top:8px!important;margin-bottom:7px!important}
#cfl-diagram-heading{margin-top:0!important;margin-bottom:8px!important}
.diagram-card{margin-top:0!important;margin-bottom:8px!important}
.step-card{margin-top:0!important;margin-bottom:8px!important}
.cfl-quiz-heading{margin-top:0!important;margin-bottom:8px!important}
.quiz-box{margin-top:0!important;margin-bottom:8px!important}
.quiz-box{position:relative;padding:18.5px!important}
.lesson-header::after,.step-card::after,.quiz-box::after{content:"";position:absolute;inset:3px;border:1.5px solid rgba(255,250,240,.6);border-radius:8px;pointer-events:none}
.diagram-card>.cfl-qcard{position:relative;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(ellipse at center,#0b281a 55%,#061610 100%)}
.cfl-qtext{width:84%;text-align:center;text-transform:uppercase;font-family:Gelasio,Georgia,"Times New Roman",serif;font-weight:700;line-height:1.16;color:#fffaf0;text-wrap:balance;text-shadow:.06em .06em 0 #c5a059}
.quiz-box .quiz-btn{height:calc(var(--ans-h) - 2px)}
.quiz-btn[data-l]{position:relative;overflow:hidden;text-align:center;padding-left:16px;padding-right:16px}
.quiz-btn[data-l]::before{content:attr(data-l);position:absolute;right:6px;top:50%;transform:translateY(-50%);margin-top:calc(var(--ans-h) * 0.085);font:700 calc(var(--ans-h) * 1.42)/1 Gelasio,Georgia,serif;color:#000;pointer-events:none;z-index:0}
.quiz-btn[data-l] .cfl-paragraph-inner{position:relative;z-index:2}
.cfl-done .quiz-btn:not(.cfl-chosen):not(.cfl-right)[data-l]::before{z-index:1;text-shadow:1px 0 0 #333230,-1px 0 0 #333230,0 1px 0 #333230,0 -1px 0 #333230,.7px .7px 0 #333230,-.7px .7px 0 #333230,.7px -.7px 0 #333230,-.7px -.7px 0 #333230}
.cfl-done .quiz-btn:not(.cfl-chosen):not(.cfl-right)[data-l]::after{content:"";position:absolute;inset:0;border:1px solid #333230;border-radius:inherit;z-index:0;pointer-events:none}
.cfl-correct:not(.cfl-wait) .quiz-btn.cfl-chosen[data-l]::before{color:#06331a}
.cfl-incorrect:not(.cfl-wait) .quiz-btn.cfl-chosen[data-l]::before{color:#4a0606}
#R .diagram-card{position:relative}
#R .diagram-card.cfl-framed{padding:4.5px;background:#0b1f15}
#R .diagram-card.cfl-framed>*{border-radius:6.5px}
#R .diagram-card.cfl-framed::after{content:"";position:absolute;inset:3px;width:auto;aspect-ratio:auto;background:none;border:1.5px solid rgba(255,250,240,.6);border-radius:8px;pointer-events:none}
#R .lesson-body{padding-left:0!important;padding-right:0!important}
#R #cfl-diagram-heading,#R .cfl-quiz-heading{box-shadow:inset 0 2px #c5a059,inset 0 -2px #c5a059}
#R .quiz-box,#R .quiz-box.quiz-box{padding:16px!important}
#R .quiz-box .quiz-btn{height:calc(var(--ans-h) - 2px)}
#R .quiz-box{position:relative}
#R .lesson-header{position:relative;margin-left:0!important;margin-right:0!important}
#R .lesson-header::after,#R .step-card::after,#R .quiz-box::after{content:"";position:absolute;inset:3px;border:1.5px solid rgba(255,250,240,.6);border-radius:8px;pointer-events:none}
#R #cfl-diagram-heading#cfl-diagram-heading,#R .cfl-quiz-heading.cfl-quiz-heading{height:calc(var(--bar) + 2px)!important;flex:0 0 calc(var(--bar) + 2px)!important;padding-top:2px!important;box-sizing:border-box;margin-top:-2px!important;top:-2px!important}
#R,#R *{overflow-anchor:none}
#R .cfl-quiz-heading{z-index:6}
#R .quiz-options>.action-frame{order:11;margin:0}
#R .breadcrumb::before,#R #cfl-diagram-heading::before,#R .cfl-quiz-heading::before{border-radius:6px}
#R .breadcrumb,#R .breadcrumb::before,#R .breadcrumb::after,#R #cfl-diagram-heading,#R #cfl-diagram-heading::before,#R #cfl-diagram-heading::after,#R .cfl-quiz-heading,#R .cfl-quiz-heading::before,#R .cfl-quiz-heading::after{border-radius:0!important}
#R .quiz-box .action-frame{column-gap:12px!important}
#R #cfl-lesson-header .lesson-title{margin-top:-12px!important}
#R .cfl-quiz-heading.cfl-quiz-heading.cfl-quiz-heading{margin-top:0!important}
#R .quiz-box .quiz-options{gap:14px!important}
#R .step-card.cfl-no-title{padding:0 16px 16px!important}
#R .step-card.cfl-no-title .step-desc{margin-top:16px!important;height:calc(var(--top-h) + var(--desc-h) - 18px - var(--cut,0px))!important}
#R #cfl-lesson-header{padding-bottom:16px!important}
#R #cfl-lesson-header .objective-box{margin-left:6px!important;margin-right:6px!important;height:calc(var(--obj-h) - 1px - var(--icut,0px))!important}

#R .quiz-box .quiz-feedback.cfl-short{flex-direction:column;height:calc(var(--ans-h) - 2px);padding-top:0;padding-bottom:0}
#R .quiz-box.cfl-wait .quiz-feedback{opacity:0;pointer-events:none}
#R .quiz-box .quiz-feedback>.action-frame{width:100%;margin:10px 0 0!important;padding:0!important}
#R .quiz-box .quiz-feedback>.action-frame>.lesson-progress{display:none}
#R .quiz-box .quiz-feedback>.action-frame>.tap-hint{width:100%}
#R .quiz-box.cfl-correct:not(.cfl-wait) .quiz-feedback .tap-hint{--k1:#06331a;--k2:#0d4727;--kb:#3a6b50}
#R .quiz-box.cfl-incorrect:not(.cfl-wait) .quiz-feedback .tap-hint{--k1:#4a0606;--k2:#6b0d0d;--kb:#8a3a3a}
#R .quiz-box.cfl-wait .quiz-btn:not(.cfl-chosen){background:#000!important;color:#959b98!important;border-color:transparent!important;box-shadow:none!important}
#R .quiz-box.cfl-wait .quiz-btn:not(.cfl-chosen)[data-l]::before{color:#000!important;text-shadow:1px 0px 0 #333230,-1px 0px 0 #333230,0px 1px 0 #333230,0px -1px 0 #333230,0.7px 0.7px 0 #333230,-0.7px 0.7px 0 #333230,0.7px -0.7px 0 #333230,-0.7px -0.7px 0 #333230!important;z-index:1}
#R .quiz-box.cfl-wait .quiz-btn:not(.cfl-chosen)[data-l]::after{content:"";position:absolute;inset:0;border:1px solid #333230;border-radius:inherit;z-index:0;pointer-events:none}
#R .quiz-box.cfl-wait .quiz-btn.cfl-chosen{--b1:#fff;--b2:#fff;--bb:#c9c9c9;background:#fff!important;border:2px solid #c9c9c9!important;box-shadow:none!important;color:#000!important;text-shadow:none!important}
#R .quiz-box.cfl-wait .quiz-btn.cfl-chosen *{color:#000!important;text-shadow:none!important}
#R .quiz-box.cfl-wait .quiz-btn.cfl-chosen[data-l]::before{color:#c9c9c9!important;text-shadow:none!important;z-index:1}
#R .quiz-box.cfl-wait .quiz-btn.cfl-chosen::after{display:none!important}
`.replace(/(^|[{}])([^{}@]+)\{/g, function (m, a, sel) {
  return a + sel.split(",").map(function (x) { x = x.trim(); return x.indexOf("#R") === 0 ? x.replace("#R", "#cfl-lesson-root") : P + x; }).join(",") + "{";
});

var B = C.buttons || {}, cards = C.cards || [], Q = C.quiz, n = cards.length, total = n + (Q ? 1 : 0);
R.insertAdjacentHTML("beforeend", "<style>" + CSS + "</style>" +
'<div class="lesson-wrapper" id="cfl-lesson-wrapper">' +
 '<div class="breadcrumb" role="heading" aria-level="2"><span class="cfl-course-name-lines"><span></span><span></span></span></div>' +
 '<div class="lesson-header" id="cfl-lesson-header"><div class="lesson-title" role="heading" aria-level="1"></div>' +
  '<div class="objective-box cfl-box"><span class="cfl-paragraph-inner"></span></div><button type="button" class="tap-hint cfl-intro-quiz" hidden></button><button type="button" class="tap-hint cfl-intro-begin"></button></div>' +
 '<div class="lesson-body" id="cfl-lesson-body"><div class="cfl-top-anchor"></div>' +
  '<div class="section-heading" id="cfl-diagram-heading" role="heading" aria-level="2"><span></span></div>' +
  '<div class="diagram-card"><img class="diagram-img" id="cfl-stage-image" alt=""></div>' +
  '<div class="step-card" id="cfl-card" hidden><div class="step-top"><div class="step-title" role="heading" aria-level="3"></div></div>' +
   '<div class="step-desc cfl-box"><span class="cfl-paragraph-inner"></span></div>' +
   '<div class="action-frame" id="cfl-action-frame"><div class="lesson-progress" role="status" aria-live="polite"></div>' +
   '<button type="button" class="tap-hint nav-back"></button><button type="button" class="tap-hint" id="cfl-tap-hint"></button></div></div>' +
  '<div class="cfl-quiz-heading" id="cfl-quiz-heading" hidden></div>' +
  '<div class="quiz-box" id="cfl-quiz-box" hidden><div class="quiz-options"></div><div class="quiz-feedback cfl-box" hidden><span class="cfl-paragraph-inner"></span></div></div>' +
 '</div><div class="lesson-footer"><span></span><span></span></div></div>');

function $(s) { return R.querySelector(s); }
var wrapper = $(".lesson-wrapper"), banner = $(".breadcrumb"), header = $(".lesson-header"), begin = $(".cfl-intro-begin"), quizBtn = $(".cfl-intro-quiz");
var body = $(".lesson-body"), anchor = $(".cfl-top-anchor"), heading = $("#cfl-diagram-heading"), stage = $(".diagram-card"), img = $("#cfl-stage-image");
var card = $("#cfl-card"), frame = $("#cfl-action-frame"), count = $(".lesson-progress"), back = $(".nav-back"), next = $("#cfl-tap-hint");
var qhead = $("#cfl-quiz-heading"), quiz = $("#cfl-quiz-box"), feedback = $(".quiz-feedback"), footer = $(".lesson-footer");
function inner(el) { return el.querySelector(".cfl-paragraph-inner"); }

/* ---------- Two buttons in the main header: Quiz (or Exam) on the left, Begin on the right. ---------- */
function pairUp(label) {
  var pair = document.createElement("div"); pair.className = "cfl-intro-pair";
  begin.parentNode.insertBefore(pair, begin); pair.appendChild(quizBtn); pair.appendChild(begin);
  quizBtn.textContent = label; quizBtn.hidden = false; B.begin = "Begin";
}
if (Q) { pairUp(B.quiz || "Quiz"); quizBtn.addEventListener("click", function () { goQuiz(); }); }
/* Introduction and summary lessons (no quiz): Exam on the left. It does nothing until the lesson has an "examLink". */
else {
  pairUp(B.exam || "Exam"); quizBtn.classList.add("cfl-intro-exam");
  quizBtn.addEventListener("click", function () { var u = String(C.examLink || ""); if (/^https:\/\//i.test(u)) window.open(u, "_top"); });
}
/* ---------- Fixed text ---------- */
var bl = banner.querySelectorAll(".cfl-course-name-lines>span");
bl[0].textContent = (C.banner || [])[0] || ""; bl[1].textContent = (C.banner || [])[1] || "";
$(".lesson-title").textContent = C.title || "";
/* Lesson title: shrink only as much as needed so it fits narrow phones (wider phones keep 26px). */
function fitTitle() { var t = $(".lesson-title"), s = 26; t.style.fontSize = ""; while (t.scrollWidth > t.clientWidth + 1 && s > 16) { s -= 0.5; t.style.fontSize = s + "px"; } }
fitTitle(); window.addEventListener("resize", fitTitle); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle);
heading.firstChild.textContent = C.section || "";
inner($(".objective-box")).innerHTML = C.intro || "";
qhead.textContent = "◀︎ " + (B.selectOne || "Select One") + " ▶︎";
footer.children[0].textContent = (C.footer || [])[0] || ""; footer.children[1].textContent = (C.footer || [])[1] || "";
img.alt = C.imageAlt || "";
back.textContent = B.back || "Back";
var answers = [], right = Q ? String(Q.correct || "A").trim().toUpperCase().charCodeAt(0) - 65 : -1;
if (Q) Q.answers.forEach(function (text, k) {
  var b = document.createElement("button");
  b.type = "button"; b.className = "quiz-btn cfl-box"; b.innerHTML = '<span class="cfl-paragraph-inner"></span>';
  inner(b).textContent = text; b.setAttribute("data-l", String.fromCharCode(65 + k));
  b.addEventListener("click", function () { answer(k); });
  $(".quiz-options").appendChild(b); answers.push(b);
});

/* ---------- Question pool: each lesson can carry more questions (quizPool). One is picked at random,
   with its answers mixed, and a new one comes up each time the lesson starts over after an answer. ---------- */
var QS = Q ? [Q].concat(C.quizPool || []) : [], qOrder = [], qAt = -1;
function mix(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function nextQ() {
  if (QS.length < 2) return;
  if (!qOrder.length) { qOrder = mix(QS.map(function (q, k) { return k; })); if (qOrder[0] === qAt) qOrder.push(qOrder.shift()); }
  qAt = qOrder.shift(); var q = QS[qAt];
  var c0 = String(q.correct || "A").trim().toUpperCase().charCodeAt(0) - 65, perm = mix([0, 1, 2, 3]);
  Q = { question: q.question, image: q.image, right: q.right || QS[0].right, wrong: q.wrong || QS[0].wrong, answers: perm.map(function (k) { return q.answers[k]; }) };
  right = perm.indexOf(c0);
  answers.forEach(function (b, k) { inner(b).textContent = Q.answers[k]; });
}
nextQ();

/* ---------- Quiz sounds: the ball drops for a right answer, the crowd reacts to a wrong one ---------- */
/* Phones only allow sound that a tap starts. The tap on an answer starts its sound,
   timed to play when the green or red shows. One sound player is shared by every lesson on the page.
   The wrong-answer sound sits next to the ball sound on GitHub (wrong-answer.mp3). */
/* files from GitHub get the hour added to their address, so phones pick up a replaced sound or video within the hour */
function fresh(u) { return /^https:\/\/cdn\.jsdelivr\.net\//.test(u) ? u + (u.indexOf("?") < 0 ? "?" : "&") + "v=" + Math.floor(Date.now() / 3600000) : u; }
var SOUNDS = { correct: C.completeSound || "", incorrect: C.missSound || "" };
if (!SOUNDS.incorrect && /ball-in-hole\.mp3/.test(SOUNDS.correct)) SOUNDS.incorrect = SOUNDS.correct.replace("ball-in-hole.mp3", "wrong-answer.mp3");
SOUNDS.correct = fresh(SOUNDS.correct); SOUNDS.incorrect = fresh(SOUNDS.incorrect);
var soundPlayed = false, actx = null, AC = window.AudioContext || window.webkitAudioContext, SOUND_DELAY = 1.1, players = {};
var cache = window.cflSoundCache = window.cflSoundCache || {};
if (SOUNDS.correct || SOUNDS.incorrect) {
  try { if (AC) actx = window.cflAudioCtx = window.cflAudioCtx || new AC(); } catch (x) { actx = null; }
  ["correct", "incorrect"].forEach(function (k) {
    var u = SOUNDS[k]; if (!u) return;
    if (actx && window.fetch && !cache[u]) cache[u] = fetch(u).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })
      .then(function (a) { return new Promise(function (ok, no) { actx.decodeAudioData(a, ok, no); }); })
      .then(function (b) { cache[u + "#buf"] = b; return b; }, function () { return null; });
    players[k] = new Audio(u); players[k].preload = "auto";
  });
}
function buffer(k) { return SOUNDS[k] ? cache[SOUNDS[k] + "#buf"] || null : null; }
function startBuffer(k, when) {
  var src = actx.createBufferSource(); src.buffer = buffer(k); src.connect(actx.destination);
  src.start(when ? actx.currentTime + when : 0);
}
function primeSound(k) { /* runs inside the tap on an answer */
  if (!SOUNDS[k]) return;
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (x) {}   /* iPhone: play even with the ringer on silent */
  if (actx) {
    try {
      if (actx.state !== "running" && actx.resume) actx.resume();
      if (buffer(k)) { startBuffer(k, reduced() ? 0.3 : SOUND_DELAY); soundPlayed = true; return; }
      var s = actx.createBufferSource(); s.buffer = actx.createBuffer(1, 1, 22050); s.connect(actx.destination); s.start(0);
    } catch (x) {}
  }
  if (players[k]) { try { players[k].load(); } catch (x) {} }
}
function playSound(k) { /* when the green or red shows; only needed if the tap could not schedule it */
  if (!SOUNDS[k] || soundPlayed) return;
  soundPlayed = true;
  if (actx && buffer(k)) {
    try {
      if (actx.state === "running") { startBuffer(k, 0); return; }
      if (actx.resume) { actx.resume().then(function () { startBuffer(k, 0); }, function () {}); return; }
    } catch (x) {}
  }
  var p = players[k]; if (p) { p.currentTime = 0; p.muted = false; var q = p.play(); if (q && q.catch) q.catch(function () {}); }
}

/* ---------- State ---------- */
var S = { i: 0, started: false, black: false, result: "", chosen: -1, wait: false }, blackTimer = 0, revealTimer = 0, answeredAt = 0;
function reduced() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
/* Video in the 16:9 box: a direct .mp4 file, a Vimeo link or a YouTube link. onEnd runs when it finishes. */
function embed(u) {
  var m = u.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/i);
  if (m) return { kind: "vimeo", src: "https://player.vimeo.com/video/" + m[1] + "?autoplay=1&playsinline=1&controls=0" + (m[2] ? "&h=" + m[2] : "") };
  m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/i);
  if (m) return { kind: "youtube", src: "https://www.youtube.com/embed/" + m[1] + "?autoplay=1&playsinline=1&rel=0&enablejsapi=1&controls=0&disablekb=1" };
  return { kind: "other", src: u + (u.indexOf("?") < 0 ? "?" : "&") + "autoplay=1&playsinline=1" };
}
var videoEnd = null;
addEventListener("message", function (e) {
  var f = stage.querySelector("iframe"), d = e.data;
  if (!f || !videoEnd || e.source !== f.contentWindow) return;
  try { if (typeof d === "string") d = JSON.parse(d); } catch (x) { return; }
  if (!d) return;
  if (d.event === "ready") f.contentWindow.postMessage(JSON.stringify({ method: "addEventListener", value: "ended" }), "*");
  if (d.event === "ended" || (d.event === "onStateChange" && d.info === 0) || (d.event === "infoDelivery" && d.info && d.info.playerState === 0)) videoEnd();
});
function showVideo(u, onEnd, still) {
  var old = stage.querySelector("video,iframe");
  videoEnd = onEnd || null;
  if (old && old.error) { old.remove(); old = null; }   /* a video that failed to load gets a fresh try */
  if (old && old.getAttribute("data-src") === u) {
    if (still && old.tagName === "VIDEO") { old.pause(); try { old.currentTime = 0.1; } catch (x) {} return; }
    /* the opening frame is already showing: Play starts it from the beginning, with sound */
    if (!still && old.tagName === "VIDEO" && old.paused) { old.muted = false; try { old.currentTime = 0; } catch (x) {} var q = old.play(); if (q && q.catch) q.catch(function () {}); }
    return;
  }
  if (old) old.remove();
  var mp4 = /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(u), v = document.createElement(mp4 ? "video" : "iframe"), e;
  v.setAttribute("data-src", u);
  if (mp4) {
    v.src = still ? u + "#t=0.1" : u; v.preload = "auto"; v.controls = false; v.playsInline = true; v.setAttribute("playsinline", "");
    v.disablePictureInPicture = true; v.setAttribute("disablepictureinpicture", ""); v.setAttribute("disableremoteplayback", "");
    /* no controls: if a phone blocks the start, a tap on the video starts it (a tap never pauses) */
    v.addEventListener("click", function () { if (v.paused && !v.ended) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } });
    v.addEventListener("ended", function () { if (videoEnd) videoEnd(); });
    v.addEventListener("error", function () { if (videoEnd) videoEnd(); });
  } else {
    e = embed(u); v.src = e.src; v.allow = "autoplay; fullscreen; picture-in-picture"; v.setAttribute("allowfullscreen", "");
    v.addEventListener("load", function () {
      if (e.kind === "vimeo") v.contentWindow.postMessage(JSON.stringify({ method: "addEventListener", value: "ended" }), "*");
      if (e.kind === "youtube") v.contentWindow.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*");
    });
  }
  stage.appendChild(v); img.hidden = true;
  if (mp4 && v.play && !still) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
}
/* Animations: a picture link that ends in .mp4 plays silently and loops, with no tap.
   If a phone holds it back (low power mode), a tap on it starts it. */
function isMp4(u) { return /\.(mp4|webm|m4v)(\?|#|$)/i.test(u || ""); }
/* The clean green shows at once, so the box is never blank while an animation loads. */
var STILL = "https://cdn.jsdelivr.net/gh/CaddieForeLife/caddieforelife@main/images/green-still.jpg";
var LOGO = "https://cdn.jsdelivr.net/gh/CaddieForeLife/caddieforelife@main/images/logo-still.jpg";   /* the school logo shows in any 16:9 box that has no picture yet */
var BLOBS = {}, LOADING = false;   /* animations already downloaded for this lesson, and whether they are still coming */
function posterOf(u) { return fresh(STILL); }   /* one shared green picture: loads once, then shows instantly on every card */
function warmNext(i) {   /* quietly fetch the next card's animation so Next feels instant */
  var c = i + 1 >= 1 && i + 1 <= n ? cards[i] : null, u = c && c.image;
  if (u && isMp4(u) && window.fetch) { try { fetch(fresh(u), { mode: "no-cors" }).catch(function () {}); } catch (e) {} }
}
function showLoop(u) {
  var old = stage.querySelector("video,iframe");
  videoEnd = null;
  if (old && old.getAttribute("data-src") === u && !old.error) { img.hidden = true; return; }
  if (old) old.remove();
  var v = document.createElement("video");
  v.setAttribute("data-src", u);
  v.muted = true; v.defaultMuted = true; v.setAttribute("muted", "");
  v.loop = true; v.autoplay = true; v.playsInline = true; v.setAttribute("playsinline", ""); v.setAttribute("autoplay", "");
  v.preload = "auto"; v.controls = false;
  v.disablePictureInPicture = true; v.setAttribute("disablepictureinpicture", ""); v.setAttribute("disableremoteplayback", "");
  v.poster = posterOf(u);
  v.src = u;
  v.addEventListener("click", function () { if (v.paused) { var q = v.play(); if (q && q.catch) q.catch(function () {}); } });
  stage.appendChild(v); img.hidden = true;
  var p = v.play(); if (p && p.catch) p.catch(function () {});
}
function media(i) {
  var c = i >= 1 && i <= n ? cards[i - 1] : null, url = i === 0 ? C.introImage : c ? c.image : Q && Q.image;
  var qc = stage.querySelector(".cfl-qcard");
  stage.classList.add("cfl-framed");   /* same frame on every screen, the quiz question too, so the 16:9 box never changes size */
  if (Q && Q.question && i === n + 1) {   /* quiz: the question is drawn as a game-show card, no picture needed */
    var ov = stage.querySelector("video,iframe"); if (ov) ov.remove(); img.hidden = true; videoEnd = null;
    if (!qc) { qc = document.createElement("div"); qc.className = "cfl-qcard"; qc.innerHTML = '<div class="cfl-qtext"></div>'; stage.appendChild(qc); }
    qc.firstChild.textContent = Q.question; qc.hidden = false; fitQ(); return;
  }
  if (qc) qc.hidden = true;
  var old = stage.querySelector("video,iframe");
  if (S.playing) return showVideo(C.video, videoDone);
  if (i === 0 && big && C.video) return showVideo(C.video, null, true);   /* Summary: show the video's first frame until Play */
  if (c && c.video) return showVideo(c.video);
  if (isMp4(url)) { if (BLOBS[url]) return showLoop(BLOBS[url]); showLoop(fresh(url)); return warmNext(i); }
  videoEnd = null;
  if (!url) url = LOGO;
  if (old) old.remove(); img.hidden = false;
  img.style.visibility = url ? "" : "hidden";   /* no picture yet: plain green box, no description text */
  if (!url) return img.removeAttribute("src");
  if (img.getAttribute("src") === url) return;
  var pre = new Image(); pre.onload = function () { if (pre.want === media.want) img.src = url; };
  pre.want = media.want = url; pre.src = url;
  if (pre.complete && pre.naturalWidth) img.src = url;
}
/* question card text: full size unless too long, then shrink just enough to keep the space above and below */
function fitQ() {
  var qc = stage.querySelector(".cfl-qcard"); if (!qc || qc.hidden) return;
  var t = qc.firstChild, w = qc.clientWidth, h = qc.clientHeight; if (!w) return;
  var size = w * 0.061; t.style.fontSize = size + "px";
  while (size > 8 && (t.scrollHeight > h * 0.72 || t.scrollWidth > w * 0.86)) { size -= 0.5; t.style.fontSize = size + "px"; }
}
window.addEventListener("resize", function () { setTimeout(fitQ, 60); });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitQ);
function render() {
  var i = S.i, isCard = i >= 1 && i <= n, isQuiz = Q && i === n + 1, c = isCard ? cards[i - 1] : null;
  R.classList.toggle("cfl-opening", i === 0);
  header.classList.toggle("cfl-black", S.black);
  begin.textContent = S.black ? B.startOver || "Start Over" : B.begin || "Begin";
  card.hidden = !isCard; quiz.hidden = qhead.hidden = !isQuiz;
  if (isCard) {
    card.className = "step-card cfl-" + String(c.color || "green").toLowerCase() + (c.title ? (big ? " cfl-big" : "") : " cfl-no-title");
    card.querySelector(".step-title").textContent = c.title || "";
    card.querySelector(".step-title").style.fontSize = "";
    inner(card.querySelector(".step-desc")).innerHTML = c.text || "";
    if (frame.parentNode !== card) card.appendChild(frame);
  }
  var home = S.result ? feedback : quiz;   /* after an answer the button sits inside the Correct / Incorrect box, like the exam */
  if (isQuiz && frame.parentNode !== home) home.appendChild(frame);
  var lastSummary = !Q && isCard && i === total;   /* last card of a lesson with no quiz (Introduction, Summary): one Complete button, no Back */
  frame.classList.toggle("cfl-solo", !!isQuiz || lastSummary);
  count.textContent = isQuiz ? "" : i + " of " + n;   /* quiz is not counted as a page */
  count.style.visibility = isQuiz ? "hidden" : "";
  back.hidden = (isQuiz && !!S.result) || lastSummary;
  next.hidden = isQuiz && !S.result;
  next.textContent = isQuiz ? (S.result === "correct" ? B.complete || "Complete" : B.tryAgain || "Try Again") : i < total ? B.next || "Next" : B.complete || "Complete";
  quiz.className = "quiz-box" + (S.result ? " cfl-done cfl-" + S.result : "") + (S.wait ? " cfl-wait" : "");
  answers.forEach(function (b, k) { b.disabled = !!S.result; b.classList.toggle("cfl-chosen", k === S.chosen); b.classList.toggle("cfl-right", S.result === "correct" && k === right); });
  qhead.textContent = "◀︎ " + (S.result ? B.selected || "Selected" : B.selectOne || "Select One") + " ▶︎";   /* Selected as soon as an answer is tapped */
  feedback.hidden = !S.result;
  inner(feedback).innerHTML = S.result ? (S.result === "correct" ? "<strong>Correct</strong>" : "<strong>Incorrect</strong>") : "";
  feedback.classList.toggle("cfl-short", !!S.result && inner(feedback).textContent.trim().length <= 20);   /* just "Correct" / "Incorrect": a one-line box, like the exam */
  media(i);
  layout(); sticky(); fitBig();
}
/* Summary cards: the subtitle word is as large as fits its space */
var big = String(C.type || "").toLowerCase() === "summary";
if (big) R.classList.add("cfl-summary");
/* Summary lessons with no video of their own play the shared placeholder video from GitHub. */
if (big && !C.video) C.video = "https://cdn.jsdelivr.net/gh/CaddieForeLife/caddieforelife@main/summary-video.mp4";
if (C.video) C.video = fresh(C.video);
function fitBig() {
  if (!big || card.hidden || !card.classList.contains("cfl-big")) return;
  var t = card.querySelector(".step-title"), top = card.querySelector(".step-top"), m = probe.querySelector(".cfl-fit");
  var w = top.clientWidth - 8, h = top.clientHeight - 6, size = 200;
  if (w <= 0 || h <= 0) return;
  m.style.textTransform = "uppercase";
  /* one size for the whole lesson: the largest at which every subtitle word fits */
  cards.forEach(function (c) {
    if (!c.title) return;
    var lo = 10, hi = 200; m.textContent = c.title;
    for (var k = 0; k < 16; k++) { var mid = (lo + hi) / 2; m.style.fontSize = mid + "px"; var r = m.getBoundingClientRect(); if (r.width <= w && r.height <= h) lo = mid; else hi = mid; }
    size = Math.min(size, lo);
  });
  /* halfway between the regular subtitle size and the largest that fits */
  t.style.fontSize = "";
  var regular = parseFloat(getComputedStyle(t).fontSize);
  t.style.fontSize = Math.floor((regular + Math.max(regular, size)) / 2 * 10) / 10 + "px";
}

/* ---------- Sizes: one place for every measurement ---------- */
var probe = document.createElement("div");
probe.className = "cfl-probe cfl-green";
probe.innerHTML = '<span class="step-title cfl-fit" style="display:inline-block;width:auto;margin:0;padding:0;line-height:1.15"></span><div class="step-title">X</div><div class="cfl-box step-desc" style="height:auto"><span>As the player exits the bunker, hand the putter directly to them and take their wedge. <strong>Never toss or leave the putter lying on the green.</strong> Wipe the wedge clean and secure it with the bucket technique.</span></div><div class="cfl-box"><span>X<br>X<br>X</span></div>' +
  '<div class="breadcrumb" style="position:absolute;width:auto;height:auto;flex:none"><span class="cfl-course-name-lines"><span>BAG CARRY • PUTTING GREEN</span><span>ON-COURSE FUNDAMENTALS</span></span></div>';
body.appendChild(probe);
function vh() { return window.visualViewport ? visualViewport.height : innerHeight; }
function setVar(k, v) { if (R.style.getPropertyValue(k) !== v) R.style.setProperty(k, v); }
var SUB = 1.18;
function layout() {
  var phone = (innerWidth || document.documentElement.clientWidth) <= 540, cs = getComputedStyle(body);
  var w = body.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  if (w <= 0) return;
  if (phone) {
    var tp = Math.min(26, (w - 42) * 0.0581), sp = tp * SUB;   /* card headers: SUB times the lesson-name size */
    setVar("--title-px", tp.toFixed(2) + "px"); setVar("--sub-px", sp.toFixed(2) + "px"); setVar("--sub-d", ((sp - tp) * 1.3).toFixed(2) + "px");
  }
  var bar = phone ? 44 : heading.getBoundingClientRect().height;
  setVar("--bar", bar + "px");
  /* course banner: largest size where the reference lines fit, eased toward 11px */
  var ref = probe.querySelector(".breadcrumb"), rs = ref.firstChild, bw = banner.clientWidth - 22, lo = 1, hi = 128;
  for (var k = 0; k < 16; k++) { var mid = (lo + hi) / 2; ref.style.fontSize = mid + "px"; if (rs.scrollWidth <= bw && rs.scrollHeight <= banner.clientHeight - 2) lo = mid; else hi = mid; }
  lo = Math.floor(lo * 10) / 10; setVar("--banner-px", Math.floor(Math.min(lo, (11 + lo) / 2) * 10) / 10 + "px");
  /* text boxes: card text box = a full-length reference paragraph plus one line */
  probe.style.width = w - 42 + "px";
  var boxes = probe.querySelectorAll(".cfl-box"), lh = boxes[1].firstChild.getBoundingClientRect().height / 3;
  if (!(lh > 0)) return;
  var desc = boxes[0].getBoundingClientRect().height + lh, top = probe.querySelector("div.step-title").getBoundingClientRect().height + 16;
  setVar("--lh", lh + "px"); setVar("--desc-h", desc + "px"); setVar("--top-h", top + "px");
  setVar("--desc-lines", Math.max(1, Math.min(6, Math.floor((desc - 22 + 0.5) / lh))));
  setVar("--par-lines", Math.max(1, Math.floor((top + desc - 36 + 0.5) / lh)));
  setVar("--obj-h", Math.ceil((5 * lh + 30) * 100) / 100 + "px");
  setVar("--ans-h", Math.ceil(4.5 * lh + 22) + "px");
  setVar("--fb-h", Math.ceil(6 * lh + 26) + "px");
  /* opening: push the footer just below the screen on phones; later cards: room to scroll the section banner to the top */
  var sc = scrollers(body)[0], d = document.scrollingElement || document.documentElement, pad = "";
  body.style.minHeight = S.i === 0 && !S.playing ? "" : Math.ceil(sc === d ? vh() : Math.min(vh(), sc.clientHeight)) + "px";
  if (S.i === 0 && !S.playing && phone) {
    var cur = parseFloat(body.style.paddingBottom) || 0;
    pad = Math.max(0, Math.ceil(vh() - (footer.getBoundingClientRect().top - R.getBoundingClientRect().top - cur) + 2)) + "px";
  }
  body.style.paddingBottom = pad;
  if (phone) tighten();
}
/* Short screens (e.g. Samsung with the LearnWorlds bar): tighten only the spaces between pieces so the whole card fits. Text, boxes and borders keep their size. */
function lwBar() {
  var h = vh(), el = document.elementFromPoint(innerWidth / 2, h - 2);
  for (var e = el; e && e !== document.body; e = e.parentElement) {
    if (R.contains(e)) return 0;
    if (getComputedStyle(e).position === "fixed") { var bh = h - e.getBoundingClientRect().top; return e.contains(R) || bh > 140 ? 0 : Math.max(0, bh); }
  }
  return 0;
}
function tighten() {
  if (!quiz.hidden) return;   /* quiz screen: keep the spacing the cards had, so nothing shifts going into the quiz */
  var was = R.classList.contains("cfl-tight"); R.classList.remove("cfl-tight"); R.style.setProperty("--cut", "0px"); R.style.setProperty("--icut", "0px");
  var avail = vh() - lwBar(), need = 0, card = [].filter.call(R.querySelectorAll(".step-card"), function (c) { return c.id === "cfl-card" && c.offsetParent; })[0], dg = R.querySelector(".diagram-card");
  if (S.i === 0) { if (dg && dg.offsetParent) need = dg.getBoundingClientRect().bottom - R.getBoundingClientRect().top; }
  else if (card && dg) { var om = function (e) { var cs = getComputedStyle(e); return e.offsetHeight + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom); };
    need = om(heading) + om(dg) + om(card) - parseFloat(getComputedStyle(card).marginBottom); }
  var tight = need > avail + 1 && !dg, tx = 0;   /* lesson cards keep their spacing; their text box fits the screen instead (below) */
  if (tight) { R.classList.add("cfl-tight"); R.style.setProperty("--tx", "0px");
    if (!(S.i === 0) && card && dg) { var om2 = function (e) { var cs = getComputedStyle(e); return e.offsetHeight + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom); };
      var need2 = om2(heading) + om2(dg) + om2(card) - parseFloat(getComputedStyle(card).marginBottom);
      tx = Math.max(0, Math.min(18, Math.floor(avail - need2 - 4))); }
    else if (S.i === 0 && dg && dg.offsetParent) tx = Math.max(0, Math.min(18, Math.floor(avail - (dg.getBoundingClientRect().bottom - R.getBoundingClientRect().top) - 4))); }
  R.style.setProperty("--tx", tx + "px");
  /* every card's gold border ends 8px above the bottom (the LearnWorlds bar), the same white space as between the cards: the text box takes up the difference */
  /* opening screen: the 16:9 under the lesson name ends 8px above the bottom too: the opening's paragraph box takes up the difference */
  if (S.i === 0 && dg && dg.offsetParent) R.style.setProperty("--icut", Math.round((dg.getBoundingClientRect().bottom - R.getBoundingClientRect().top + 8 - avail) * 10) / 10 + "px");
  if (!(S.i === 0) && card && dg) { R.style.setProperty("--tx", "0px"); var om3 = function (e) { var cs = getComputedStyle(e); return e.getBoundingClientRect().height + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom); };
    var need3 = om3(heading) + om3(dg) + om3(card) - parseFloat(getComputedStyle(card).marginBottom);
    R.style.setProperty("--cut", Math.round((need3 + 8 - avail) * 10) / 10 + "px"); }
  if (tight !== was) relayout();
}
/* banners hand over at the top of the screen */
function sticky() {
  var t = 0;
  for (var p = body.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement)
    if (/(auto|scroll|overlay)/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight) { t = p.getBoundingClientRect().top + p.clientTop; break; }
  R.classList.toggle("cfl-banner-off", anchor.getBoundingClientRect().top <= t + 1);
  R.classList.toggle("cfl-heading-off", !qhead.hidden && qhead.getBoundingClientRect().top <= t + 1);
}

/* ---------- Scrolling: one helper ---------- */
var scrollTok = 0;
function scrollers(el) {
  var d = document.scrollingElement || document.documentElement, list = [];
  for (var p = el.parentElement; p; p = p.parentElement)
    if (p === d || (/(auto|scroll|overlay)/.test(getComputedStyle(p).overflowY) && p.scrollHeight > p.clientHeight)) list.push(p);
  if (list.indexOf(d) < 0) list.push(d);
  return list;
}
var EASE = { smooth: function (k) { return k * k * (3 - 2 * k); }, out: function (k) { return 1 - Math.pow(1 - k, 3); }, inOut: function (k) { return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; } };
/* Move every scrolling container so el's top (or bottom, 16px above the screen edge) lines up; ms = 0 jumps. */
function glide(el, edge, ms, ease, done) {
  var tok = ++scrollTok, d = document.scrollingElement || document.documentElement, list = scrollers(el);
  var saved = list.concat([document.documentElement, document.body]).map(function (s) { var v = s.style.scrollBehavior; s.style.scrollBehavior = "auto"; return [s, v]; });
  function restore() { saved.forEach(function (x) { x[0].style.scrollBehavior = x[1]; }); }
  var jobs = list.map(function (s) {
    var vt = s === d ? (window.visualViewport && visualViewport.offsetTop) || 0 : s.getBoundingClientRect().top + s.clientTop;
    var r = el.getBoundingClientRect(), from = s.scrollTop;
    var delta = edge === "top" ? r.top - vt : r.bottom - vt - (s === d ? vh() - lwBar() : s.clientHeight) + 16;
    s.scrollTop = Math.max(0, Math.round(from + delta));
    return { s: s, from: from, to: s.scrollTop };
  });
  if (!ms || reduced() || jobs.every(function (j) { return Math.abs(j.to - j.from) < 2; })) { restore(); if (done) done(); return; }
  jobs.forEach(function (j) { j.s.scrollTop = j.from; });
  var t0 = performance.now();
  requestAnimationFrame(function step(now) {
    if (tok !== scrollTok) { restore(); if (done) done(); return; }
    var k = Math.min(1, (now - t0) / ms), e = ease(k);
    jobs.forEach(function (j) { j.s.scrollTop = Math.round(j.from + (j.to - j.from) * e); });
    if (k < 1) requestAnimationFrame(step); else { restore(); if (done) done(); }
  });
}
["touchstart", "wheel", "keydown"].forEach(function (e) { R.addEventListener(e, function () { scrollTok++; }, { passive: true }); });

/* ---------- Animations ---------- */
function active() { return !quiz.hidden ? quiz : !card.hidden ? card : null; }
function ghost(el, inFlow) {
  var g = el.cloneNode(true), r = el.getBoundingClientRect(), b = body.getBoundingClientRect();
  g.removeAttribute("id"); g.querySelectorAll("[id]").forEach(function (x) { x.removeAttribute("id"); });
  g.setAttribute("aria-hidden", "true"); g.style.pointerEvents = "none";
  if (!inFlow) g.style.cssText += ";position:absolute;margin:0;z-index:27;top:" + (r.top - b.top - body.clientTop) + "px;left:" + (r.left - b.left - body.clientLeft) + "px;width:" + r.width + "px;height:" + r.height + "px";
  return g;
}
function slide(go, dir) {
  var old = active(), g = old && !reduced() && R.animate ? ghost(old) : null;
  go();
  var now = active();
  if (!g || !now) return;
  body.appendChild(g);
  var dx = g.getBoundingClientRect().width + 12, o = { duration: 550, easing: "cubic-bezier(.45,0,.55,1)" };
  g.animate([{ transform: "translateX(0)" }, { transform: "translateX(" + dir * dx + "px)" }], o).onfinish = function () { g.remove(); };
  now.animate([{ transform: "translateX(" + -dir * dx + "px)" }, { transform: "translateX(0)" }], o);
}

/* ---------- Actions ---------- */
function reset(drop) {
  var g = drop && !reduced() && R.animate ? ghost(card, true) : null, top0 = R.getBoundingClientRect().top;
  clearTimeout(blackTimer); clearTimeout(revealTimer);
  if (S.result) nextQ();   /* answered: the next try gets a new question */
  S = { i: 0, started: false, black: false, result: "", chosen: -1, wait: false, playing: false };
  render();
  glide(wrapper, "top", 0); setTimeout(function () { if (S.i === 0) glide(wrapper, "top", 0); }, 150);
  if (!g) return;
  var shift = R.getBoundingClientRect().top - top0;
  if (Math.abs(shift) <= 1) return;
  body.insertBefore(g, card); dropping = true;
  var ex = Math.max(0, Math.ceil(vh() - g.getBoundingClientRect().top + 6));
  g.animate([{ transform: "translateY(0)" }, { transform: "translateY(" + ex + "px)" }], { duration: 550, easing: "cubic-bezier(.5,0,.9,.6)", fill: "forwards" });
  R.animate([{ transform: "translateY(" + -shift + "px)" }, { transform: "translateY(0)" }], { duration: 550, easing: "cubic-bezier(.45,0,.55,1)" }).onfinish = function () {
    g.remove(); dropping = false; relayout(); footer.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: "ease-out" });
  };
}
function setBlack() { S.black = true; header.classList.add("cfl-black"); begin.textContent = B.startOver || "Start Over"; }
function start() {
  if (C.video) {   /* Begin plays the video where it is; the page scrolls to the cards after it ends */
    S.started = true; S.playing = true; render();
    if (stage.getBoundingClientRect().bottom > vh() + 60) requestAnimationFrame(function () { glide(stage, "bottom", 600, EASE.inOut); });
    return;
  }
  S.i = 1; S.started = true; render();
  blackTimer = setTimeout(setBlack, reduced() ? 0 : 650);
  enterCard();
  requestAnimationFrame(function () { requestAnimationFrame(function () { glide(anchor, "top", 400, EASE.smooth); }); });
}
/* When the video ends: show the first talking point and scroll down to it */
function videoDone() {
  if (!S.playing) return;
  S.playing = false; S.i = 1; render(); enterCard();
  /* the top button turns black "Start Over" once the scroll to the cards is complete */
  requestAnimationFrame(function () { requestAnimationFrame(function () { glide(anchor, "top", 400, EASE.smooth, function () { if (S.started && !S.black) setBlack(); }); }); });
}
function enterCard(noFooter) {
  if (!reduced() && card.animate) {
    var ex = Math.ceil(vh() - card.getBoundingClientRect().top + 6);
    if (ex > 0) card.animate([{ transform: "translateY(" + ex + "px)" }, { transform: "translateY(0)" }], { duration: 550, easing: "cubic-bezier(.1,.4,.5,1)" });
    if (!noFooter) footer.animate([{ opacity: 0 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }], { duration: 850, easing: "ease-out" });
  }
}
function answer(k) {
  if (S.result) return;
  var tops = answers.map(function (b) { return b.getBoundingClientRect().top; });
  S.result = k === right ? "correct" : "incorrect"; S.chosen = k; S.wait = true; answeredAt = performance.now();
  soundPlayed = false; primeSound(S.result);
  render();
  if (!reduced() && R.animate) answers.forEach(function (b, j) {
    var dy = tops[j] - b.getBoundingClientRect().top;
    if (Math.abs(dy) > 1) { if (j === k) b.style.zIndex = 2; b.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "translateY(0)" }], { duration: 1000, easing: "cubic-bezier(.65,0,.35,1)" }).onfinish = function () { b.style.zIndex = ""; }; }
  });
  revealTimer = setTimeout(reveal, 1800);
  showQuizEnd();
}
function reveal() { clearTimeout(revealTimer); if (S.wait) { S.wait = false; quiz.classList.remove("cfl-wait"); playSound(S.result);
  /* measure again now the box is showing: if the phone's bars moved and its bottom is cut off, finish the scroll (never after a touch) */
  if (scrollTok === endTok) requestAnimationFrame(function () { if (scrollTok === endTok) glide(quiz, "bottom", 250, EASE.inOut); });
} }
var endTok = -1;
function showQuizEnd() {
  requestAnimationFrame(function () { requestAnimationFrame(function () {
    glide(quiz, "bottom", 1000, EASE.inOut, function () { var left = 1100 - (performance.now() - answeredAt); clearTimeout(revealTimer); revealTimer = setTimeout(reveal, Math.max(0, left)); });
    endTok = scrollTok;
  }); });
}
/* Quiz button: straight to the quiz at the end of the lesson. After an answer it brings up a new question. */
function goQuiz() {
  clearTimeout(blackTimer); clearTimeout(revealTimer);
  if (S.result) nextQ();
  S = { i: n + 1, started: true, black: true, result: "", chosen: -1, wait: false, playing: false };
  render();
  requestAnimationFrame(function () { requestAnimationFrame(function () { glide(anchor, "top", 400, EASE.smooth); }); });
}
begin.addEventListener("click", function () { if (S.playing || LOADING) return; if (S.i === 0 && !S.started) start(); else reset(false); });
next.addEventListener("click", function () {
  if (!S.i) return;
  if (S.result === "incorrect") return glide(R, "top", 800, EASE.inOut);
  if (S.result === "correct") return showQuizEnd();
  if (S.i >= total) return glide(card, "bottom", 1000, EASE.inOut);
  if (S.i === 1) setBlack();
  slide(function () { S.i++; render(); }, -1);
  glide(anchor, "top", 360, EASE.out);
});
back.addEventListener("click", function () {
  if (!S.i) return;
  if (S.i <= 1) return reset(true);
  slide(function () { S.i--; render(); }, 1);
  glide(anchor, "top", 0);
});

/* ---------- Start ---------- */
(function unclip() {
  for (var p = R.parentElement; p && p !== document.documentElement; p = p.parentElement) {
    var cs = getComputedStyle(p);
    if (/flex|grid/.test(cs.display)) { p.style.alignItems = p.style.justifyContent = p.style.alignContent = "flex-start"; }
    if (cs.overflowY === "hidden") p.style.overflowY = "auto";
  }
  try { scrollTo(0, 0); } catch (e) {}
  if (!unclip.again) { unclip.again = 1; setTimeout(unclip, 500); }
})();
render();
/* Load the whole lesson up front: every picture and animation is fetched while the opening card shows.
   Begin fills with gold as it loads and turns on when everything is ready (or after 15 seconds at most). */
(function preloadAll() {
  var list = [], seen = {};
  cards.map(function (c) { return c.image; }).concat([C.introImage, Q && Q.image, STILL, LOGO]).forEach(function (u) { if (u && !seen[u]) { seen[u] = 1; list.push(u); } });
  var total = list.length, done = 0, finished = false;
  if (!total) return;
  LOADING = true;
  var label = begin.textContent;
  function paint() {
    var p = Math.round(done / total * 100);
    begin.style.backgroundImage = "linear-gradient(90deg,rgba(197,161,91,.45) " + p + "%,transparent " + p + "%),linear-gradient(135deg,var(--k1) 0%,var(--k2) 100%)";
    begin.textContent = (B.loading || "Loading") + " " + p + "%";
    begin.style.opacity = ".85";
  }
  function finish() {
    if (finished) return; finished = true; LOADING = false;
    begin.style.backgroundImage = ""; begin.style.opacity = "";
    begin.textContent = S.black ? B.startOver || "Start Over" : B.begin || "Begin";
  }
  function one() { done++; paint(); if (done >= total) finish(); }
  paint();
  setTimeout(finish, 15000);
  list.forEach(function (u) {
    if (isMp4(u) && window.fetch && window.URL && URL.createObjectURL) {
      fetch(fresh(u)).then(function (r) { if (!r.ok) throw 0; return r.blob(); })
        .then(function (b) { BLOBS[u] = URL.createObjectURL(b); one(); })
        .catch(function () { one(); });
    } else {
      var im = new Image(); im.onload = im.onerror = one; im.src = u === STILL ? fresh(u) : u;
    }
  });
})();
var queued = 0, dropping = false;
function relayout() { if (!queued && !dropping) queued = requestAnimationFrame(function () { queued = 0; layout(); sticky(); fitBig(); }); }
addEventListener("resize", relayout);
if (window.visualViewport) visualViewport.addEventListener("resize", relayout);
document.addEventListener("scroll", function () { if (!queued) queued = requestAnimationFrame(function () { queued = 0; sticky(); }); }, { capture: true, passive: true });
if (document.fonts && document.fonts.ready) document.fonts.ready.then(relayout);
if (window.ResizeObserver) new ResizeObserver(relayout).observe(R);
})();
