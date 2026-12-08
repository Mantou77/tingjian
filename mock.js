/* 听见 · 作品集页面里的动画样机。
   配色、字体、圆角照产品设计稿（design/diary-p2、p3）。全部是虚构人物「许诺」的假数据。
   每个样机静止时就是完整的最后一帧；进入视野时从头播一遍，可点「重播」。减少动态效果时不自动播。 */
(() => {
const css = `
:root{
  --m-bar:#ffffff;--m-bg:#efefec;--m-ink:#111111;--m-sub:#5c5c5a;--m-faint:#737371;--m-line:#e4e4e1;
  --m-focus:#9a9a97;--m-field:#f4f4f2;--m-pill:rgba(17,17,17,.06);--m-ok:#1e7a4b;--m-paper:#ffffff;--m-red:#d8341d;
  --m-out:#151515;--m-out-ink:#ffffff;--m-in:#ffffff;--m-shadow:0 12px 32px rgba(0,0,0,.14);--m-hl:rgba(216,52,29,.09);
  --m-sans:'Noto Sans SC','PingFang SC','Microsoft YaHei',system-ui,sans-serif;
  --m-serif:'Noto Serif SC','Songti SC','STSong','SimSun',serif;
  --m-kai:"Kaiti SC",STKaiti,KaiTi,'Noto Serif SC',serif;
}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){
  --m-bar:#111111;--m-bg:#0a0a0a;--m-ink:#ededec;--m-sub:#a3a3a1;--m-faint:#8e8e8c;--m-line:#262626;
  --m-focus:#5a5a58;--m-field:#1a1a1a;--m-pill:rgba(255,255,255,.08);--m-ok:#4cc38a;--m-paper:#151515;--m-red:#ff5a43;
  --m-out:#e9e9e6;--m-out-ink:#111111;--m-in:#1e1e1f;--m-shadow:0 12px 32px rgba(0,0,0,.5);--m-hl:rgba(255,90,67,.14);}}
:root[data-theme="dark"]{
  --m-bar:#111111;--m-bg:#0a0a0a;--m-ink:#ededec;--m-sub:#a3a3a1;--m-faint:#8e8e8c;--m-line:#262626;
  --m-focus:#5a5a58;--m-field:#1a1a1a;--m-pill:rgba(255,255,255,.08);--m-ok:#4cc38a;--m-paper:#151515;--m-red:#ff5a43;
  --m-out:#e9e9e6;--m-out-ink:#111111;--m-in:#1e1e1f;--m-shadow:0 12px 32px rgba(0,0,0,.5);--m-hl:rgba(255,90,67,.14);}

.m-wrap{display:flex;flex-direction:column;gap:10px;min-width:0}
.m-row{display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start;justify-content:center}
.m-row>*{flex:1 1 280px;min-width:0;max-width:380px}
.m-replay{align-self:center;appearance:none;border:0;background:none;font:13px/1 var(--m-sans);color:var(--m-faint);cursor:pointer;padding:6px 10px;border-radius:8px}
.m-replay:hover{color:var(--m-ink);background:var(--m-pill)}
.m-replay:focus-visible{outline:2px solid var(--m-focus);outline-offset:2px}

/* 手机 */
.m-phone{position:relative;width:320px;max-width:100%;height:640px;margin:0 auto;border-radius:34px;overflow:hidden;background:var(--m-bg);color:var(--m-ink);
  font-family:var(--m-sans);box-shadow:0 0 0 7px var(--m-ink),0 24px 60px rgba(0,0,0,.18);display:flex;flex-direction:column}
.m-bar{flex:none;display:flex;align-items:center;gap:6px;padding:40px 12px 10px 16px;background:var(--m-bar);border-bottom:1px solid var(--m-line)}
.m-title{flex:1;font:600 18px/1 var(--m-serif);letter-spacing:.02em}
.m-title.c{text-align:center}
.m-lock{display:flex;align-items:center;gap:3px;height:24px;padding:0 8px;border-radius:12px;border:1px solid var(--m-line);color:var(--m-sub);font-size:11px;font-weight:600}
.m-ic{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.m-body{flex:1;min-height:0;overflow-y:auto;position:relative;scrollbar-width:none}
.m-body::-webkit-scrollbar{display:none}
.m-tabs{flex:none;display:grid;grid-template-columns:repeat(5,1fr);align-items:end;padding:6px 4px 20px;background:var(--m-bar);border-top:1px solid var(--m-line)}
.m-tab{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;color:var(--m-faint)}
.m-tab svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.m-tab.on{color:var(--m-ink);font-weight:600}
.m-tab .pb{width:42px;height:42px;border-radius:21px;background:var(--m-red);color:#fff;display:flex;align-items:center;justify-content:center;margin-top:-14px}

/* 解锁 */
.m-gate{position:absolute;inset:0;z-index:5;background:var(--m-bar);display:flex;flex-direction:column;padding:0 26px;transition:opacity .45s ease}
.m-gate.gone{opacity:0;pointer-events:none}
.m-glyph{width:52px;height:52px;border-radius:50%;background:var(--m-ink);color:var(--m-bar);display:flex;align-items:center;justify-content:center;margin:120px 0 20px}
.m-glyph svg{width:22px;height:22px}
.m-gate h4{margin:0 0 8px;font:600 22px/1.3 var(--m-serif)}
.m-gate p{margin:0 0 26px;font-size:13px;line-height:1.65;color:var(--m-sub)}
.m-field{height:46px;border-radius:14px;background:var(--m-field);border:1px solid var(--m-focus);display:flex;align-items:center;padding:0 14px;gap:5px}
.m-field i{width:8px;height:8px;border-radius:50%;background:var(--m-ink)}
.m-field .car{width:1.5px;height:20px;background:var(--m-ink);animation:m-blink 1s steps(1) infinite}
.m-btn{margin-top:12px;height:44px;border-radius:22px;background:var(--m-ink);color:var(--m-bar);display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:600;transition:transform .15s}
.m-btn.press{transform:scale(.96)}
@keyframes m-blink{50%{opacity:0}}

/* 日记列表 */
.m-month{padding:12px 18px 8px;font-size:13px;color:var(--m-sub)}
.m-group{margin:0 10px 10px;border-radius:16px;background:var(--m-paper);overflow:hidden}
.m-day{display:flex;gap:12px;padding:13px 14px}
.m-day+.m-day{border-top:1px solid var(--m-line)}
.m-dn{flex:none;width:50px}
.m-dn b{font:600 24px/1 var(--m-sans);font-variant-numeric:tabular-nums}
.m-dn span{font-size:11px;font-weight:600;margin-left:1px}
.m-dn i{display:block;margin-top:4px;font-style:normal;font-size:10.5px;color:var(--m-faint)}
.m-pcs{flex:1;min-width:0;display:flex;flex-direction:column;gap:9px}
.m-pc small{display:block;font-size:11px;color:var(--m-faint);margin-bottom:3px;font-variant-numeric:tabular-nums}
.m-pc p{margin:0;font-size:13.5px;line-height:1.55}
.m-slip{position:absolute;z-index:6;left:10px;right:10px;top:44px;display:flex;align-items:center;gap:10px;padding:11px 13px;border-radius:14px;background:var(--m-paper);border:1px solid var(--m-line);box-shadow:var(--m-shadow);
  transition:transform .5s cubic-bezier(.2,.9,.3,1.2),opacity .3s}
.m-slip.off{transform:translateY(-130%);opacity:0}
.m-slip svg{flex:none;width:30px;height:22px;fill:none;stroke:var(--m-ink);stroke-width:1.3;stroke-linejoin:round}
.m-slip b{flex:1;font-size:14px}
.m-slip span{font-size:13px;color:var(--m-sub)}

/* 对话面板 */
.m-panel{border-radius:22px;overflow:hidden;background:var(--m-bg);color:var(--m-ink);font-family:var(--m-sans);box-shadow:0 1px 0 var(--m-line),0 14px 36px rgba(0,0,0,.08);display:flex;flex-direction:column}
.m-ph{flex:none;display:flex;align-items:center;gap:8px;padding:12px 16px;background:var(--m-bar);border-bottom:1px solid var(--m-line);font-size:14px;font-weight:600}
.m-ph em{font-style:normal;font-weight:400;font-size:12px;color:var(--m-faint);margin-left:auto}
.m-av{width:24px;height:24px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font:600 12px/1 var(--m-serif);background:var(--m-ink);color:var(--m-bar)}
.m-av.g{background:var(--m-pill);color:var(--m-sub);font-family:var(--m-sans);font-size:11px}
.m-th{padding:14px 14px 16px;display:flex;flex-direction:column;gap:12px;min-height:150px}
.m-when{align-self:center;font-size:11px;color:var(--m-faint)}
.m-me{align-self:flex-end;max-width:84%;background:var(--m-out);color:var(--m-out-ink);border-radius:18px;padding:8px 13px;font-size:14px;line-height:1.55}
.m-me.m-old{opacity:.5}
.m-ai{align-self:flex-start;max-width:92%;background:var(--m-in);border-radius:18px;padding:9px 13px;font-size:14px;line-height:1.65;white-space:pre-line}
.m-ai.wait{color:var(--m-faint)}
.m-dots{display:inline-flex;gap:3px;vertical-align:middle}
.m-dots i{width:4px;height:4px;border-radius:2px;background:var(--m-faint);animation:m-hop 1.2s infinite ease-in-out}
.m-dots i:nth-child(2){animation-delay:.15s}.m-dots i:nth-child(3){animation-delay:.3s}
@keyframes m-hop{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-3px);opacity:1}}
.m-hide{display:none!important}
.m-card{align-self:stretch;margin-right:18px;background:var(--m-paper);border:1px solid var(--m-line);border-radius:16px;padding:13px 15px 12px}
.m-card h5{margin:0 0 7px;font-size:12px;font-weight:600;color:var(--m-sub)}
.m-card q{display:block;font:400 14.5px/1.75 var(--m-serif);quotes:none}
.m-acts{display:flex;justify-content:flex-end;gap:8px;margin-top:11px}
.m-acts span{height:32px;padding:0 14px;border-radius:16px;display:inline-flex;align-items:center;font-size:13px;font-weight:600;background:var(--m-pill)}
.m-acts span.go{background:var(--m-red);color:#fff;transition:transform .15s}
.m-acts span.go.press{transform:scale(.92)}
.m-done{display:flex;align-items:center;gap:6px;margin-top:11px;padding-top:10px;border-top:1px solid var(--m-line);font-size:12.5px;color:var(--m-sub)}
.m-done svg{width:14px;height:14px;fill:none;stroke:var(--m-ok);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}

/* 它记得的 */
.m-know{border-radius:22px;background:var(--m-paper);color:var(--m-ink);font-family:var(--m-sans);padding:16px 16px 10px;box-shadow:0 1px 0 var(--m-line),0 14px 36px rgba(0,0,0,.08);border:1px solid var(--m-line)}
.m-know h5{margin:0 0 2px;font:600 15px/1.4 var(--m-serif)}
.m-know>p{margin:0 0 10px;font-size:12px;color:var(--m-faint)}
.m-kg{padding:9px 0;border-top:1px solid var(--m-line)}
.m-kg b{display:block;font-size:11.5px;font-weight:600;color:var(--m-faint);letter-spacing:.04em;margin-bottom:5px}
.m-kg div{font-size:13.5px;line-height:1.5;padding:3px 6px;margin:0 -6px;border-radius:8px;transition:background .6s}
.m-kg div.new{background:var(--m-hl)}
.m-kg div.new::after{content:'刚记住';margin-left:8px;font-size:11px;color:var(--m-red);font-weight:600}
.m-kg div.in{animation:m-in .5s ease}
@keyframes m-in{from{opacity:0;transform:translateY(-4px)}}

/* 重要的日子 */
.m-days{border-radius:22px;background:var(--m-bg);color:var(--m-ink);font-family:var(--m-sans);overflow:hidden;box-shadow:0 1px 0 var(--m-line),0 14px 36px rgba(0,0,0,.08)}
.m-days .m-ph{justify-content:center}
.m-dl{padding:12px 16px 6px;font-size:11.5px;color:var(--m-faint)}
.m-dg{margin:0 10px;border-radius:14px;background:var(--m-paper);overflow:hidden}
.m-dr{display:flex;align-items:center;gap:10px;padding:12px 14px}
.m-dr+.m-dr{border-top:1px solid var(--m-line)}
.m-dr .d{flex:none;width:92px;font-size:13.5px;font-variant-numeric:tabular-nums}
.m-dr .d small{display:block;font-size:10.5px;color:var(--m-faint);margin-top:1px}
.m-dr .n{flex:1;min-width:0;font:500 14.5px/1.35 var(--m-serif)}
.m-dr .t{flex:none;font-size:10.5px;color:var(--m-faint)}
.m-dr .go{flex:none;color:var(--m-faint)}
.m-dr.new{background:var(--m-hl)}
.m-dr.in{animation:m-in .5s ease}
.m-add{display:flex;align-items:center;gap:6px;margin:10px 10px 14px;padding:12px 14px;border-radius:14px;background:var(--m-paper);font-size:13.5px}
.m-auto{margin:0 10px;padding:10px 12px;border-radius:12px;background:var(--m-pill);font-size:12px;line-height:1.6;color:var(--m-sub)}

/* 信 */
.m-stage{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transition:opacity .5s}
.m-stage.gone{opacity:0;pointer-events:none}
.m-env{position:relative;width:250px;height:150px}
.m-env .back{position:absolute;inset:0;border-radius:6px;background:var(--m-paper);border:1px solid var(--m-line);box-shadow:0 10px 24px rgba(0,0,0,.08)}
.m-env .paper{position:absolute;left:12px;right:12px;bottom:10px;height:130px;background:var(--m-paper);border:1px solid var(--m-line);border-radius:3px;padding:14px 14px;transition:transform .8s cubic-bezier(.3,.7,.2,1);z-index:1}
.m-env .paper i{display:block;height:5px;border-radius:3px;background:var(--m-line);margin:9px 0}
.m-env .paper i:first-child{width:40%;margin-left:auto}
.m-env.open .paper{transform:translateY(-110px)}
.m-env .pocket{position:absolute;left:0;right:0;bottom:0;height:62%;z-index:2;background:var(--m-paper);border:1px solid var(--m-line);border-top:0;border-radius:0 0 6px 6px}
.m-env .pocket span{position:absolute;left:14px;bottom:12px;font:17px/1 var(--m-kai)}
.m-env .flap{position:absolute;left:0;top:0;width:100%;height:58%;z-index:3;transform-origin:top;transition:transform .5s ease}
.m-env .flap path{fill:var(--m-paper);stroke:var(--m-line);stroke-width:1;vector-effect:non-scaling-stroke}
.m-env.open .flap{transform:rotateX(180deg);z-index:0}
.m-seal{position:absolute;left:50%;top:58%;width:30px;height:30px;margin:-15px 0 0 -15px;z-index:4;border-radius:48% 52% 50% 47%;background:var(--m-red);color:rgba(255,255,255,.92);font:14px/30px var(--m-kai);text-align:center;transition:opacity .3s,transform .3s}
.m-env.crack .m-seal{opacity:0;transform:scale(1.3) rotate(12deg)}
.m-letter{margin:12px 10px 20px;padding:26px 22px 30px;background:var(--m-paper);border-radius:4px;box-shadow:0 1px 2px rgba(0,0,0,.05),0 10px 26px rgba(0,0,0,.07)}
.m-letter .dt{text-align:right;font:15px/1 var(--m-kai);color:var(--m-sub);letter-spacing:.04em}
.m-letter .hi{margin:20px 0 6px;font:500 15.5px/2 var(--m-serif)}
.m-letter p{margin:0 0 .6em;font:14.5px/1.95 var(--m-serif);text-indent:2em;text-align:justify}
.m-letter .sg{margin-top:22px;text-align:right;font:19px/1.2 var(--m-kai);letter-spacing:.06em}
.m-letter.in{animation:m-in .6s ease}

@media (prefers-reduced-motion:reduce){.m-slip,.m-gate,.m-env .paper,.m-env .flap,.m-kg div,.m-stage{transition:none!important}.m-kg div.in,.m-dr.in,.m-letter.in{animation:none}}
`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

const I = {
  lock: '<svg class="m-ic" viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>',
  book: '<svg viewBox="0 0 24 24"><path d="M5 4.5h10.5A3.5 3.5 0 0 1 19 8v11.5H8.5A3.5 3.5 0 0 1 5 16z"/><path d="M5 16a3.5 3.5 0 0 1 3.5-3.5H19"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M4.5 6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H10l-4 3.5v-3.5h0a2 2 0 0 1-1.5-2z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><rect x="3.5" y="6" width="17" height="12.5" rx="2"/><path d="m4 7 8 6 8-6"/></svg>',
  me: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.5"/><path d="M5.5 19.5a6.5 6.5 0 0 1 13 0"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  env: '<svg viewBox="0 0 34 26"><rect x="1" y="1" width="32" height="24" rx="3"/><path d="m2 3 15 11L32 3"/></svg>',
};
const tabs = (on) => `<div class="m-tabs">${[['日记', I.book], ['对话', I.chat], ['', ''], ['信', I.mail], ['我', I.me]].map(([t, ic], i) =>
  i === 2 ? `<div class="m-tab"><span class="pb">${I.plus}</span>记一笔</div>` : `<div class="m-tab${t === on ? ' on' : ''}">${ic}${t}</div>`).join('')}</div>`;
const dots = '<span class="m-dots"><i></i><i></i><i></i></span>';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/* 时间线：steps = [[等多久, fn(instant)]]；instant 时一步到位 */
function scene(root, build) {
  const s = build(root);
  let run = 0;
  async function play(instant) {
    const my = ++run;
    s.reset();
    for (const [wait, fn] of s.steps) {
      if (!instant) await sleep(wait);
      if (my !== run) return;
      await fn(instant, () => my !== run);
    }
  }
  play(true);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const btn = document.createElement('button');
  btn.className = 'm-replay'; btn.type = 'button'; btn.textContent = '↻ 重播';
  btn.addEventListener('click', (e) => { e.stopPropagation(); play(false); });
  root.appendChild(btn);
  /* 幻灯片模式（body 带 data-deck）：由翻页来播，不看是否进入视野 */
  root.mockPlay = () => { if (!reduce) play(false); };
  root.mockRest = () => play(true);
  if (document.body.dataset.deck !== undefined) return;
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); play(false); } }, { threshold: 0.45 });
    io.observe(root);
  }
}

/* 逐字出现 */
async function stream(el, text, instant, stop, speed = 38) {
  el.classList.remove('wait');
  if (instant) { el.textContent = text; return; }
  el.textContent = '';
  for (let i = 0; i < text.length; i++) {
    if (stop()) return;
    el.textContent = text.slice(0, i + 1);
    await sleep(speed);
  }
}
async function reply(el, text, instant, stop) {
  el.classList.remove('m-hide');
  if (!instant) { el.classList.add('wait'); el.innerHTML = dots; await sleep(1100); if (stop()) return; }
  await stream(el, text, instant, stop);
}
const panel = (av, name, note, inner) =>
  `<div class="m-panel"><div class="m-ph"><span class="m-av${av === 'AI' ? ' g' : ''}">${av}</span>${name}${note ? `<em>${note}</em>` : ''}</div><div class="m-th">${inner}</div></div>`;

const B = {};

/* 开场：解锁 → 日记 → 来信 */
B.hero = (root) => {
  root.insertAdjacentHTML('afterbegin', `<div class="m-phone">
    <div class="m-bar"><div class="m-title">日记</div><span class="m-lock">${I.lock}已加锁</span></div>
    <div class="m-body">
      <div class="m-month">2026 年 12 月</div>
      <div class="m-group">
        <div class="m-day"><div class="m-dn"><b>6</b><span>日</span><i>周日</i></div><div class="m-pcs">
          <div class="m-pc"><small>21:40 · 录音</small><p>又去了一趟大梅沙。风很大，跑到最后什么都没想。</p></div>
          <div class="m-pc"><small>12:15</small><p>中午跟阿杰吃猪脚饭，他说我瘦了。我说跑步跑的。</p></div></div></div>
        <div class="m-day"><div class="m-dn"><b>5</b><span>日</span><i>周六</i></div><div class="m-pcs">
          <div class="m-pc"><small>18:02 · 录音</small><p>下午路过那家店，没进去。换了条路去地铁站，多走了五分钟。</p></div></div></div>
        <div class="m-day"><div class="m-dn"><b>3</b><span>日</span><i>周四</i></div><div class="m-pcs">
          <div class="m-pc"><small>23:11</small><p>季度会开到十点。回家路上突然不想回家，屋里到处还是两个人的东西。</p></div></div></div>
      </div>
    </div>
    ${tabs('日记')}
    <div class="m-slip">${I.env}<b>小满来信了</b><span>去看看 ›</span></div>
    <div class="m-gate"><div class="m-glyph">${I.lock}</div><h4>解锁日记</h4><p>输入你的日记口令。</p>
      <div class="m-field"></div><div class="m-btn">解锁</div></div>
  </div>`);
  const gate = root.querySelector('.m-gate'), field = root.querySelector('.m-field'), btn = root.querySelector('.m-btn'), slip = root.querySelector('.m-slip');
  return {
    reset() { gate.classList.remove('gone'); field.innerHTML = '<span class="car"></span>'; slip.classList.add('off'); },
    steps: [
      [700, async (inst, stop) => { for (let i = 0; i < 12; i++) { if (!inst) { await sleep(85); if (stop()) return; } field.insertAdjacentHTML('afterbegin', '<i></i>'); } }],
      [350, () => btn.classList.add('press')],
      [180, () => { btn.classList.remove('press'); gate.classList.add('gone'); }],
      [1300, () => slip.classList.remove('off')],
    ],
  };
};

/* 对照：同一句话，两种回答。opts: {me, left:{av,name,note,text}, right:{...}} */
const pair = (o) => (root) => {
  root.insertAdjacentHTML('afterbegin', `<div class="m-row">${[o.left, o.right].map((p) =>
    panel(p.av, p.name, p.note, `${(p.ctx || []).map(([w, t]) => `<div class="m-when">${w}</div><div class="m-me m-old">${esc(t)}</div>`).join('')}<div class="m-when">${o.when}</div><div class="m-me">${esc(p.me || o.me)}</div><div class="m-ai"></div>`)).join('')}</div>`);
  const ais = root.querySelectorAll('.m-ai');
  return {
    reset() { ais.forEach((a) => { a.textContent = ''; a.classList.add('m-hide'); }); },
    steps: [[600, (inst, stop) => Promise.all([reply(ais[0], o.left.text, inst, stop), reply(ais[1], o.right.text, inst, stop)])]],
  };
};

B.compare1 = pair({
  when: '12 月 5 日 周六 18:10',
  left: { av: 'AI', name: '通用 AI 助手', note: '每次都要从头说', me: '我三周前分手了，我们在一起四年。以前每个周六我们都会去一家店，今天我一个人又路过了那家店，心里很堵，说不上来是难过还是不甘心。我该怎么办？', text: '分手后路过有共同回忆的地方，心里堵是很正常的反应。你可以试试：\n· 允许自己难过，不必急着走出来\n· 暂时绕开那条路，给自己一点缓冲\n· 找信任的朋友聊一聊\n· 把注意力放到运动或新的爱好上\n如果愿意，可以和我说说你们在那家店的回忆。' },
  right: { av: '满', name: '小满', note: '不用解释', me: '今天又路过那家店了，心里有点堵。', text: '又是一个人出门的周末啊。\n下回去地铁站换条路走吧，也就多绕五分钟。\n今天是看一眼就走了，还是在门口站了会儿？' },
});

B.compare2 = pair({
  when: '周六 10:20',
  me: '周末又不知道干嘛。',
  left: { av: '满', name: '小满', note: '刚开始写的第一周', text: '一下子空出来，是挺难受的。你以前周末都干嘛？' },
  right: { av: '满', name: '小满', note: '三个月后', text: '咖啡课这周不是停了嘛。今天天好，去大梅沙跑一圈？阿杰上回不还说想一起去，喊上他呗。' },
});

/* 越来越懂你：聊了一句，它记住了 */
B.memory = (root) => {
  root.insertAdjacentHTML('afterbegin', `<div class="m-row">
    ${panel('满', '小满', '', `<div class="m-when">12 月 2 日 周三 22:31</div><div class="m-me">最近想报个周末的咖啡课，学拉花那种。</div><div class="m-ai"></div>`)}
    <div class="m-know"><h5>小满了解的你</h5><p>从你写的日记和聊过的话里来</p>
      <div class="m-kg"><b>关于你</b><div>30 岁，在深圳做销售</div><div>周末喜欢去大梅沙跑步</div></div>
      <div class="m-kg"><b>身边的人</b><div>阿杰：大学室友，最常一起吃饭的人</div><div>妈妈：每周日晚上打电话，总问什么时候回家</div></div>
      <div class="m-kg"><b>你现在</b><div>刚结束一段四年的感情</div><div>年底在冲季度业绩</div><div class="nw">想报一个周末的咖啡课</div></div>
      <div class="m-kg"><b>它对你的了解</b><div>难过的时候，会把日程排得很满</div><div>嘴上说没事，日记会写得很长</div><div>对新东西上头快，容易一次买太多</div></div>
    </div></div>`);
  const ai = root.querySelector('.m-ai'), nw = root.querySelector('.nw');
  return {
    reset() { ai.classList.add('m-hide'); nw.classList.add('m-hide'); nw.classList.remove('new', 'in'); },
    steps: [
      [600, (inst, stop) => reply(ai, '挺好的，周末下午正好空着。不过先报个体验课试试，别一上来就买一学期。你那张健身卡后来去了几次？', inst, stop)],
      [900, () => { nw.classList.remove('m-hide'); nw.classList.add('new', 'in'); }],
    ],
  };
};

/* 主动记住重要的日子 */
B.days = (root) => {
  root.insertAdjacentHTML('afterbegin', `<div class="m-row">
    ${panel('满', '小满', '', `<div class="m-when">11 月 30 日 周一 23:05</div><div class="m-me">算了，不想了。就从下周一开始吧，重新过自己的日子。</div><div class="m-ai"></div>`)}
    <div class="m-days"><div class="m-ph">重要的日子</div>
      <div class="m-auto">每月 1 号、元旦、春节和年中，小满都会给你写信。下面这些日子也会。</div>
      <div class="m-dl">小满记下的，你也可以自己改</div>
      <div class="m-dg">
        <div class="m-dr nd"><div class="d">12 月 7 日<small>2026 年</small></div><div class="n">重新开始</div><span class="t">聊天里提到</span><span class="go">›</span></div>
        <div class="m-dr"><div class="d">3 月 14 日<small>每年</small></div><div class="n">妈妈的生日</div><span class="go">›</span></div>
        <div class="m-dr"><div class="d">八月廿二<small>每年 · 农历</small></div><div class="n">我的生日</div><span class="go">›</span></div>
      </div>
      <div class="m-add">＋ 添加一个日子</div>
    </div></div>`);
  const ai = root.querySelector('.m-ai'), nd = root.querySelector('.nd');
  return {
    reset() { ai.classList.add('m-hide'); nd.classList.add('m-hide'); nd.classList.remove('new', 'in'); },
    steps: [
      [600, (inst, stop) => reply(ai, '行，那就下周一，12 月 7 号。那天早上别急着上班，先去跑一圈？', inst, stop)],
      [900, () => { nd.classList.remove('m-hide'); nd.classList.add('new', 'in'); }],
    ],
  };
};

/* 来信：信封 → 拆开 → 读信 */
B.letter = (root) => {
  root.insertAdjacentHTML('afterbegin', `<div class="m-phone">
    <div class="m-bar"><div class="m-title c">信</div></div>
    <div class="m-body">
      <div class="m-stage"><div class="m-env"><div class="back"></div><div class="paper"><i></i><i></i><i></i><i></i></div>
        <svg class="flap" viewBox="0 0 100 58" preserveAspectRatio="none"><path d="M0 0h100L50 58z"/></svg>
        <div class="pocket"><span>重新开始</span></div><div class="m-seal">满</div></div></div>
      <div class="m-letter"><div class="dt">十二月七日</div><div class="hi">许诺：</div>
        <p>今天是你给自己定的「重新开始」。我想借这封信，跟你聊一件这阵子我一直放在心上的事。</p>
        <p>你最近很忙，忙得有点刻意。会开到十点，周末也排得满满的。看着是在往前走，可你有天晚上写，回家路上突然不想回家，屋里到处还是两个人的东西。</p>
        <p>我想，让你难受的也许不是周末太空，是那个家。每天下班回去，都要把那段日子再过一遍，换谁都想在外面多待一会儿。</p>
        <p>所以我想问问你：重新开始，要不要也从那个屋子开始？不用搬家。找个周末，把那些东西收进箱子，换一套床单，或者干脆喊阿杰来陪你收拾一晚上。</p>
        <p>还有件小事。你跟我说话，总是先说「没事」，过一会儿才说真的。跟妈妈打电话，大概也是这样。下周日她再问你什么时候回家，试着跟她说一句实话，一句就行。</p>
        <p>不用急着变好。今天能把一个抽屉收拾出来，就很好了。</p>
        <div class="sg">小满</div></div>
    </div>
    ${tabs('信')}
  </div>`);
  const stage = root.querySelector('.m-stage'), env = root.querySelector('.m-env'), letter = root.querySelector('.m-letter'), body = root.querySelector('.m-body');
  return {
    reset() { stage.classList.remove('gone'); env.classList.remove('crack', 'open'); letter.classList.add('m-hide'); letter.classList.remove('in'); body.scrollTop = 0; },
    steps: [
      [900, () => env.classList.add('crack')],
      [450, () => env.classList.add('open')],
      [1100, () => { stage.classList.add('gone'); letter.classList.remove('m-hide'); letter.classList.add('in'); }],
    ],
  };
};

/* 主动提议记进日记 */
B.offer = (root) => {
  root.insertAdjacentHTML('afterbegin', `<div class="m-row">${panel('满', '小满', '', `<div class="m-when">12 月 6 日 周日 21:52</div>
    <div class="m-me">今天在海边坐了很久。突然觉得一个人也挺好的，不是逞强，是真的。</div>
    <div class="m-ai"></div>
    <div class="m-card"><h5>记进今天的日记？</h5><q>今天在海边坐了很久。突然觉得一个人也挺好的，不是逞强，是真的。</q>
      <div class="m-acts"><span>改一改</span><span class="go">落笔</span></div>
      <div class="m-done">${I.check}已记进 12 月 6 日 ›</div></div>`)}</div>`);
  const ai = root.querySelector('.m-ai'), card = root.querySelector('.m-card'), acts = root.querySelector('.m-acts'), go = root.querySelector('.go'), done = root.querySelector('.m-done');
  return {
    reset() { ai.classList.add('m-hide'); card.classList.add('m-hide'); acts.classList.remove('m-hide'); done.classList.add('m-hide'); },
    steps: [
      [600, (inst, stop) => reply(ai, '听得出来，这回不是嘴硬。这句话，要不要记进今天的日记？', inst, stop)],
      [500, () => card.classList.remove('m-hide')],
      [1500, () => go.classList.add('press')],
      [200, () => { go.classList.remove('press'); acts.classList.add('m-hide'); done.classList.remove('m-hide'); }],
    ],
  };
};

document.querySelectorAll('[data-mock]').forEach((el) => {
  const b = B[el.dataset.mock];
  if (!b) return;
  el.classList.add('m-wrap');
  scene(el, b);
});
})();
