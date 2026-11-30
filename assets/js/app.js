/* =====================================================
   赵慧 25 岁 · 生日回忆录
   ===================================================== */
(function () {
'use strict';

var $ = function (s, c) { return (c || document).querySelector(s); };
var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

/* ---------- 照片数据 ---------- */
var PHOTOS = [
  { src:'p01.jpg', cat:'hanfu', short:'簪花一支，把春天别在头发上', text:'簪花一支，把整个春天别在了头发上。\n好看的人有很多，\n敢这么打扮自己的，不多。' },
  { src:'p02.jpg', cat:'hanfu', short:'怀里抱着一团软，眼神里有光', text:'怀里抱着一团软，\n眼睛里装着亮。\n你一直是这样，\n把软留给别人，把亮留给自己。' },
  { src:'p03.jpg', cat:'hanfu', short:'古装很贵，这一口更值得', text:'古装很贵，但这一口更值得。\n认真吃饭的人，\n运气都不会太差。' },
  { src:'p04.jpg', cat:'hanfu', short:'汤圆要一个一个吃，愿望也是', text:'汤圆要一个一个吃，\n愿望也是。\n急什么，\n你的好事都在后面排队。' },
  { src:'p05.jpg', cat:'travel', short:'那天抬头，是一整树粉色的天空', text:'那天抬头，\n是一整树粉色的天空。\n你举起手机的那一刻，\n春天也被你留住了。' },
  { src:'p06.jpg', cat:'food', short:'这一年，你给自己写了封长信', text:'这一年，\n你给自己写了一封很长的信。\n要接纳自己，喜欢自己；\n有勇气开始，也有勇气说不。\n——这句话，是你的生日愿望。' },
  { src:'p07.jpg', cat:'light', short:'灯牌亮起的那一刻，你在发光', text:'灯牌亮起来的那一刻，\n你在发光。\n你从来都是那个\n敢在最黑的地方举起手的人。' },
  { src:'p08.jpg', cat:'light', short:'你奔赴的每一场光，都是证据', text:'你奔赴的每一场光，\n都是你爱过的证据。\n那些散场后的深夜，\n都算数的。' },
  { src:'p09.jpg', cat:'food', short:'两杯饮料一首歌，成年人的浪漫', text:'两杯饮料、一首歌，\n成年人的浪漫也就这么大。\n但我懂，\n这一刻你松弛得刚刚好。' },
  { src:'p10.jpg', cat:'travel', short:'长沙的熊猫很可爱，但你更可爱', text:'长沙的熊猫很可爱，\n但没你可爱。\n这座城市的夜，\n替你亮过一次灯。' },
  { src:'p11.jpg', cat:'soft', short:'你的世界软得能接住一切', text:'你的世界软得\n能接住一切不开心。\n毛茸茸的东西，\n是给自己留的力气。' },
  { src:'p12.jpg', cat:'soft', short:'出门也带上它，像带上安全感', text:'出门也要带上它，\n像带上一个小型安全感。\n你总这样，\n提前把自己照顾好。' },
  { src:'p13.jpg', cat:'travel', short:'洪崖洞的灯海，和灯下的你', text:'洪崖洞的灯海亮起来，\n你也在那盏灯下面。\n有些城市之所以好看，\n是因为你在。' },
  { src:'p14.jpg', cat:'travel', short:'你穿婚纱，像一场还没醒的梦', text:'你穿婚纱的样子，\n像一场还没醒的梦。\n先收好，\n以后一定用得上。' },
  { src:'p15.jpg', cat:'food', short:'认真吃饭的人，运气不会太差', text:'认真吃饭的人，\n运气都不会太差。\n这顿别急着吃完，\n后面还有很多顿。' },
  { src:'p16.jpg', cat:'travel', short:'冬天的树会发光，你也是', text:'冬天的树会发光，\n你也是。\n哪怕是萧瑟的季节，\n你也能把自己照亮。' },
  { src:'p17.jpg', cat:'soft', short:'你的可爱是成套的', text:'你的可爱是成套的，\n从头到脚。\n这条围巾、这几个小挂件，\n是你的小小勋章。' },
  { src:'p18.jpg', cat:'food', short:'蜡烛你吹，幸福你自己许', text:'蜡烛是你吹的，\n幸福是你自己许的。\n这一次，\n我只想说：愿你如愿。' },
  { src:'p19.jpg', cat:'food', short:'敬 25 岁的你，敬不妥协的你', text:'敬 25 岁的你，\n敬那个从不妥协的你。\n喝完这杯，\n明天又是新的一岁。' },
  { src:'p20.jpg', cat:'food', short:'生日快乐，赵慧', text:'生日快乐，赵慧。\n这一岁，\n请继续闪闪发光。' }
];

var TOTAL = PHOTOS.length;

/* ---------- 背景粒子 ---------- */
(function particles () {
  var cv = $('#bgCanvas'), ctx = cv.getContext('2d');
  var parts = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  var COLORS = ['#FF9BB3', '#FFC978', '#B9A2F0', '#8ED9C4', '#FFB6C9'];

  function resize () {
    W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr;
    cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
  }
  function make (y) {
    return {
      x: Math.random() * W,
      y: y === undefined ? H + 30 * dpr : y,
      r: (3 + Math.random() * 5) * dpr,
      s: (0.18 + Math.random() * 0.45) * dpr,
      a: 0.16 + Math.random() * 0.4,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      t: Math.random() * Math.PI * 2,
      k: (Math.random() * 3) | 0
    };
  }
  function heart (ctx, s) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(0, -s * 0.2, -s, -s * 0.2, -s, s * 0.25);
    ctx.bezierCurveTo(-s, s * 0.75, 0, s * 1.1, 0, s * 1.35);
    ctx.bezierCurveTo(0, s * 1.1, s, s * 0.75, s, s * 0.25);
    ctx.bezierCurveTo(s, -s * 0.2, 0, -s * 0.2, 0, s * 0.3);
    ctx.fill();
  }
  function star (ctx, s) {
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var ang = (Math.PI / 5) * i - Math.PI / 2;
      var rr = i % 2 ? s * 0.45 : s;
      ctx[i ? 'lineTo' : 'moveTo'](Math.cos(ang) * rr, Math.sin(ang) * rr);
    }
    ctx.closePath(); ctx.fill();
  }
  function tick () {
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      p.y -= p.s; p.t += 0.014; p.x += Math.sin(p.t) * 0.4 * dpr;
      if (p.y < -40 * dpr) { parts[i] = make(); continue; }
      ctx.globalAlpha = p.a;
      ctx.fillStyle = p.c;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.t * 0.5);
      if (p.k === 0) heart(ctx, p.r);
      else if (p.k === 1) star(ctx, p.r);
      else { ctx.beginPath(); ctx.arc(0, 0, p.r * 0.6, 0, 7); ctx.fill(); }
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  }
  resize(); addEventListener('resize', resize);
  var n = innerWidth < 500 ? 20 : 34;
  for (var i = 0; i < n; i++) parts.push(make(Math.random() * H));
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) tick();
})();

/* ---------- 进度条 / 顶栏 / 底导航 ---------- */
var bar = $('#progressBar'), topbar = $('.topbar');
var navLinks = $$('.bottom-nav a');
var sections = ['top', 'letter', 'album', 'world', 'wish', 'message'].map(function (id) {
  return document.getElementById(id);
}).filter(Boolean);

function onScroll () {
  var h = document.documentElement.scrollHeight - innerHeight;
  var p = h > 0 ? (scrollY / h) * 100 : 0;
  bar.style.width = p + '%';
  topbar.classList.toggle('show', scrollY > innerHeight * 0.55);
  var cur = 'top';
  for (var i = 0; i < sections.length; i++) {
    if (sections[i].getBoundingClientRect().top <= innerHeight * 0.42) cur = sections[i].id;
  }
  navLinks.forEach(function (a) {
    a.classList.toggle('on', a.getAttribute('data-nav') === cur);
  });
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- 进场动画 ---------- */
var io = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach(function (el) { io.observe(el); });

/* ---------- 信件逐行浮现 ---------- */
var lines = $$('#letterBody .l-line');
var lineIO = new IntersectionObserver(function (es) {
  es.forEach(function (e) {
    if (!e.isIntersecting) return;
    var items = lines.slice();
    items.forEach(function (l, i) { setTimeout(function () { l.classList.add('on'); }, i * 260); });
    lineIO.disconnect();
  });
}, { threshold: 0.25 });
if (lines.length) lineIO.observe($('#letterBody'));

/* ---------- 翻页相册 ---------- */
var deck = $('#deck'), deckCount = $('#deckCount'), deckDots = $('#deckDots');
var idx = 0, items = [];

PHOTOS.forEach(function (p, i) {
  var item = document.createElement('div');
  item.className = 'deck-item';
  item.innerHTML =
    '<div class="photo-card">' +
      '<div class="face face-front"><img src="assets/photos/' + p.src + '" alt="赵慧照片 ' + (i + 1) + '" loading="lazy" draggable="false"></div>' +
      '<div class="face face-back">' +
        '<span class="back-no">' + String(i + 1).padStart(2, '0') + ' / ' + TOTAL + '</span>' +
        '<p class="back-quote">' + p.text.replace(/\n/g, '<br>') + '</p>' +
        '<span class="back-tap">点一下翻回正面</span>' +
      '</div>' +
    '</div>';
  deck.appendChild(item);
  items.push(item);

  var dot = document.createElement('i');
  dot.addEventListener('click', function () { go(i); });
  deckDots.appendChild(dot);
});

function layout () {
  items.forEach(function (it, i) {
    var o = i - idx, st, op, z;
    if (o === 0) { st = 'translateX(0) scale(1)'; op = 1; z = 20; }
    else if (o > 0 && o <= 3) {
      var s = 1 - o * 0.055;
      st = 'translateX(' + (o * 24) + 'px) translateY(' + (o * 9) + 'px) scale(' + s + ') rotate(' + (o * 1.8) + 'deg)';
      op = 1 - o * 0.2; z = 20 - o;
    } else { st = 'translateX(70px) scale(.86)'; op = 0; z = 0; }
    it.style.setProperty('--stack', st);
    it.style.opacity = op;
    it.style.zIndex = z;
    it.style.pointerEvents = o === 0 ? 'auto' : 'none';
  });
  $$('i', deckDots).forEach(function (d, i) { d.classList.toggle('on', i === idx); });
  deckCount.textContent = String(idx + 1).padStart(2, '0') + ' / ' + TOTAL;
}

function go (n) {
  idx = Math.max(0, Math.min(TOTAL - 1, n));
  var card = $('.photo-card', items[idx]);
  card.style.setProperty('--flip', '0deg');
  layout();
}

$('#prevBtn').addEventListener('click', function () { go(idx - 1); });
$('#nextBtn').addEventListener('click', function () { go(idx + 1); });

/* 拖拽 + 点击翻面 */
(function deckGesture () {
  var startX = 0, startY = 0, dx = 0, moved = false, t0 = 0, active = false;
  var card = null;

  deck.addEventListener('pointerdown', function (e) {
    active = true; moved = false;
    startX = e.clientX; startY = e.clientY; dx = 0; t0 = Date.now();
    card = $('.photo-card', items[idx]);
    deck.setPointerCapture && deck.setPointerCapture(e.pointerId);
  });
  deck.addEventListener('pointermove', function (e) {
    if (!active) return;
    dx = e.clientX - startX;
    var dy = e.clientY - startY;
    if (!moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      moved = true;
      items[idx].classList.add('dragging');
      card.style.setProperty('--dragx', dx + 'px');
      card.style.setProperty('--dragr', (dx / 22) + 'deg');
    }
    if (moved) e.preventDefault();
  });
  function end (e) {
    if (!active) return;
    active = false;
    items[idx].classList.remove('dragging');
    card.style.setProperty('--dragx', '0px');
    card.style.setProperty('--dragr', '0deg');
    if (moved && Math.abs(dx) > 55) {
      go(dx < 0 ? idx + 1 : idx - 1);
    } else if (!moved && Date.now() - t0 < 600) {
      var cur = items[idx].querySelector('.photo-card');
      var flipped = cur.style.getPropertyValue('--flip') === '180deg';
      cur.style.setProperty('--flip', flipped ? '0deg' : '180deg');
    }
  }
  deck.addEventListener('pointerup', end);
  deck.addEventListener('pointercancel', end);
  deck.addEventListener('pointerleave', function (e) { if (active && !moved) end(e); });
})();

addEventListener('keydown', function (e) {
  if (e.key === 'ArrowLeft') go(idx - 1);
  if (e.key === 'ArrowRight') go(idx + 1);
});

layout();

/* ---------- 她的世界（分类 + 灯箱） ---------- */
var CATS = { hanfu: '古装', light: '追光', travel: '旅行', soft: '软乎', food: '吃喝' };
var grid = $('#worldGrid');

function renderGrid (cat) {
  grid.innerHTML = '';
  PHOTOS.forEach(function (p, i) {
    if (cat !== 'all' && p.cat !== cat) return;
    var d = document.createElement('div');
    d.className = 'grid-item' + (i % 5 === 0 ? ' tall' : '');
    d.style.animationDelay = (i * 40) + 'ms';
    d.innerHTML = '<img src="assets/photos/' + p.src + '" alt="赵慧照片" loading="lazy">' +
      '<div class="grid-cap">' + p.short + '</div>';
    d.addEventListener('click', function () { openLight(p); });
    grid.appendChild(d);
  });
}
renderGrid('all');

$$('#chips .chip').forEach(function (c) {
  c.addEventListener('click', function () {
    $$('#chips .chip').forEach(function (x) { x.classList.remove('on'); });
    c.classList.add('on');
    renderGrid(c.getAttribute('data-cat'));
  });
});

/* 灯箱 */
var lb = document.createElement('div');
lb.className = 'lightbox';
lb.innerHTML = '<div class="lb-inner"><img alt=""><p class="lb-text"></p><button class="lb-close" aria-label="关闭">×</button></div>';
document.body.appendChild(lb);
function openLight (p) {
  $('img', lb).src = 'assets/photos/' + p.src;
  $('.lb-text', lb).innerHTML = p.text.replace(/\n/g, '<br>');
  lb.classList.add('on');
}
lb.addEventListener('click', function (e) {
  if (e.target === lb || e.target.classList.contains('lb-close')) lb.classList.remove('on');
});

/* ---------- 许愿墙 / 留言（本地保存） ---------- */
var WISH_KEY = 'zh_wishes_v1', MSG_KEY = 'zh_msgs_v1';

var SEED_WISH = [
  { text: '25 岁，希望你每年都能去成想去的地方。', name: '弟弟' },
  { text: '想吃什么就吃什么，想去就去，别委屈自己。', name: '弟弟' },
  { text: '别太懂事，也别太委屈自己。', name: '' },
  { text: '平安喜乐，事事舒然。', name: '弟弟' },
  { text: '愿你被这个世界温柔以待。', name: '' },
  { text: '希望你每一次喜欢都有回响。', name: '' }
];
var SEED_MSG = [
  { text: '姐，你是我小时候的跟屁虫，现在是我心里的定海神针。\n25 岁了，往后换我罩着你。', name: '弟弟' }
];

function load (key, seed) {
  try {
    var raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return seed.slice();
}
function save (key, arr) {
  try { localStorage.setItem(key, JSON.stringify(arr)); } catch (e) {}
}

var wishes = load(WISH_KEY, SEED_WISH);
var msgs = load(MSG_KEY, SEED_MSG);

function stamp () {
  var d = new Date();
  return (d.getMonth() + 1) + '月' + d.getDate() + '日';
}
function renderWishes () {
  var wall = $('#wishWall');
  if (!wishes.length) { wall.innerHTML = '<p class="empty">还没有人许愿。<br>第一个，写你希望 25 岁的自己得到什么吧。</p>'; return; }
  wall.innerHTML = '';
  wishes.forEach(function (w, i) {
    var d = document.createElement('div');
    d.className = 'wish-card';
    d.style.animationDelay = (i * 60) + 'ms';
    d.innerHTML = '<button class="del" aria-label="删除">×</button><p></p><div class="who"></div>';
    $('p', d).textContent = w.text;
    $('.who', d).textContent = (w.name ? w.name + ' · ' : '') + (w.date || stamp());
    $('.del', d).addEventListener('click', function () {
      wishes.splice(i, 1); save(WISH_KEY, wishes); renderWishes();
    });
    wall.appendChild(d);
  });
}
function renderMsgs () {
  var wall = $('#msgWall');
  if (!msgs.length) { wall.innerHTML = '<p class="empty">信箱还空着。</p>'; return; }
  wall.innerHTML = '';
  msgs.forEach(function (m, i) {
    var d = document.createElement('div');
    d.className = 'msg-card';
    d.style.animationDelay = (i * 60) + 'ms';
    d.innerHTML = '<button class="del" aria-label="删除">×</button><p></p><div class="who"></div>';
    $('p', d).textContent = m.text;
    $('.who', d).textContent = (m.name ? m.name + ' · ' : '') + (m.date || stamp());
    $('.del', d).addEventListener('click', function () {
      msgs.splice(i, 1); save(MSG_KEY, msgs); renderMsgs();
    });
    wall.appendChild(d);
  });
}
renderWishes(); renderMsgs();

$('#wishBtn').addEventListener('click', function () {
  var t = $('#wishInput').value.trim();
  if (!t) { $('#wishInput').focus(); return; }
  wishes.unshift({ text: t, name: $('#wishName').value.trim(), date: stamp() });
  save(WISH_KEY, wishes); renderWishes();
  $('#wishInput').value = ''; $('#wishName').value = '';
  burst();
});
$('#msgBtn').addEventListener('click', function () {
  var t = $('#msgInput').value.trim();
  if (!t) { $('#msgInput').focus(); return; }
  msgs.unshift({ text: t, name: '', date: stamp() });
  save(MSG_KEY, msgs); renderMsgs();
  $('#msgInput').value = '';
  burst();
});
$('#copyBtn').addEventListener('click', function () {
  var t = $('#msgInput').value.trim();
  if (!t) { $('#msgInput').focus(); return; }
  var btn = this;
  var done = function () {
    btn.textContent = '已复制 ✓';
    setTimeout(function () { btn.textContent = '复制这段话'; }, 1800);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(t).then(done, done);
  } else {
    var ta = $('#msgInput'); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    done();
  }
});
$$('#wishInput,#wishName,#msgInput').forEach(function (el) {
  el.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey && el.tagName === 'INPUT') e.preventDefault();
  });
});

/* ---------- 礼花 ---------- */
var COLORS_C = ['#FF7C9C', '#FFD79A', '#C3AEF5', '#9ED9C4', '#FFB6C9', '#FFFFFF'];
function burst (n) {
  var layer = $('#confettiLayer');
  n = n || 42;
  var w = layer.offsetWidth || innerWidth;
  for (var i = 0; i < n; i++) {
    var c = document.createElement('i');
    c.className = 'confetti';
    c.style.left = Math.random() * 100 + '%';
    c.style.top = (Math.random() * 40) + '%';
    c.style.background = COLORS_C[(Math.random() * COLORS_C.length) | 0];
    c.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
    c.style.animationDelay = (Math.random() * 0.5) + 's';
    if (Math.random() > 0.55) c.style.borderRadius = '50%';
    layer.appendChild(c);
    (function (el) { setTimeout(function () { el.remove(); }, 4200); })(c);
  }
}

/* ---------- 吹蜡烛 ---------- */
var candle = $('#heroCandle'), blew = false;
candle.addEventListener('click', function () {
  if (blew) return;
  blew = true;
  candle.classList.add('out');
  $('#cakeTip').textContent = '愿望收到啦 ✦';
  $('#cakeTip').style.animation = 'none';
  burst(60);
  setTimeout(function () { burst(30); }, 500);
});

/* ---------- 结尾按钮 ---------- */
$('#replayBtn').addEventListener('click', function () {
  burst(70);
  scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(function () { go(0); }, 700);
});

/* ---------- 主题切换 ---------- */
var THEMES = ['cream', 'mint', 'night'];
var tIdx = 0;
try {
  var saved = localStorage.getItem('zh_theme');
  if (saved) tIdx = Math.max(0, THEMES.indexOf(saved));
} catch (e) {}
function applyTheme () {
  document.body.setAttribute('data-theme', THEMES[tIdx]);
  try { localStorage.setItem('zh_theme', THEMES[tIdx]); } catch (e) {}
}
applyTheme();
$('#themeBtn').addEventListener('click', function () {
  tIdx = (tIdx + 1) % THEMES.length;
  applyTheme();
});

/* ---------- 生日歌（WebAudio 合成） ---------- */
var audioCtx = null, playing = false, musicBtn = $('#musicBtn');
var MELODY = [
  ['G4', .5], ['G4', .5], ['A4', 1], ['G4', 1], ['C5', 1], ['B4', 2],
  ['G4', .5], ['G4', .5], ['A4', 1], ['G4', 1], ['D5', 1], ['C5', 2],
  ['G4', .5], ['G4', .5], ['G5', 1], ['E5', 1], ['C5', 1], ['B4', 2],
  ['F5', .5], ['F5', .5], ['E5', 1], ['C5', 1], ['D5', 1], ['C5', 2]
];
var FREQ = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00,
  B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99
};
function note (freq, when, dur) {
  var o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = 'triangle'; o.frequency.value = freq;
  g.gain.setValueAtTime(0, when);
  g.gain.linearRampToValueAtTime(0.26, when + 0.03);
  g.gain.exponentialRampToValueAtTime(0.001, when + dur * 0.92);
  o.connect(g); g.connect(audioCtx.destination);
  o.start(when); o.stop(when + dur);
}
function playSong () {
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  if (!audioCtx) audioCtx = new AC();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  var beat = 0.42, t = audioCtx.currentTime + 0.1;
  for (var i = 0; i < MELODY.length; i++) {
    var n = MELODY[i][0], b = MELODY[i][1];
    note(FREQ[n], t, b * beat);
    t += b * beat;
  }
}
musicBtn.addEventListener('click', function () {
  if (playing) { playing = false; musicBtn.classList.remove('on'); musicBtn.textContent = '🎵'; return; }
  playing = true;
  musicBtn.classList.add('on'); musicBtn.textContent = '🎶';
  playSong();
  setTimeout(function () {
    if (playing) { playing = false; musicBtn.classList.remove('on'); musicBtn.textContent = '🎵'; }
  }, MELODY.reduce(function (a, x) { return a + x[1]; }, 0) * 420 + 800);
});

/* ---------- 结尾进场放礼花 ---------- */
var endIO = new IntersectionObserver(function (es) {
  es.forEach(function (e) { if (e.isIntersecting) { burst(34); endIO.disconnect(); } });
}, { threshold: 0.5 });
endIO.observe($('#end'));

})();
