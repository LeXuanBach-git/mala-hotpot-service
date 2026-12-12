/* Má La – cổng Khách hàng */
const Client=(()=>{
let cat='Tất cả',q='',postCat='Tất cả',postQ='',postSort='new',postPage=1,bkPage=1,profTab='info';
S.cart=S.cart||[];
const me=()=>S.me?custOf(S.me):null;
const items=()=>[...S.combos.filter(c=>c.status==='Kinh doanh').map(c=>({...c,cat:'Combo',kind:'c'})),...S.products.filter(p=>p.status==='Kinh doanh').map(p=>({...p,kind:'p'}))];
const findItem=(k,id)=>items().find(x=>x.kind===k&&x.id===id);
const priceOf=x=>x.kind==='p'?finalPrice(x):x.price;
const approved=()=>S.reviews.filter(r=>r.status==='Đã duyệt').sort((a,b)=>b.time.localeCompare(a.time));
const ovr=r=>(r.sc.dv+r.sc.da+r.sc.gt+r.sc.kg)/4;
const stars=(n,sz=16)=>`<span style="color:var(--gold);font-size:${sz}px;letter-spacing:1px" aria-label="${n.toFixed(1)} sao">${'★'.repeat(Math.round(n))}<span style="opacity:.3">${'★'.repeat(5-Math.round(n))}</span></span>`;
const ini=n=>n.split(' ').slice(-1)[0][0];
const avatar=c=>`<div class="av">${S.avatar&&c?.id===S.me?`<img src="${esc(S.avatar)}" alt="">`:esc(ini(c?.name||'?'))}</div>`;

const heroSvg=`<svg viewBox="0 0 600 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Nồi lẩu uyên ương cùng các đĩa bò, tôm và rau">
<defs><radialGradient id="hg" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".45"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient></defs>
<circle cx="300" cy="270" r="250" fill="url(#hg)"/>
<g transform="translate(280 270)"><circle r="168" fill="#262020"/><circle r="156" fill="#3a3232"/><circle r="142" fill="#d83a22"/>
<path d="M0-142a71 71 0 0 1 0 142a71 71 0 0 0 0 142a142 142 0 0 0 0-284z" fill="#f2b232"/><path d="M0-142a71 71 0 0 1 0 142a71 71 0 0 0 0 142" fill="none" stroke="#262020" stroke-width="10"/>
${[...Array(16)].map((_,i)=>{const a=i*.83,r=40+(i*29)%90,x=Math.cos(a)*r,y=Math.sin(a)*r;return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${5+i%4*2}" fill="${['#7cc46a','#fff2c8','#b0261a','#ffd36b'][i%4]}" opacity=".9"/>`}).join('')}
<path d="M-60-60q12-20 30-6" stroke="#ffe08a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M50 70q14-16 30-2" stroke="#7cc46a" stroke-width="6" fill="none" stroke-linecap="round"/></g>
<g transform="translate(470 120)"><ellipse rx="92" ry="80" fill="#fff"/><ellipse rx="74" ry="62" fill="#fbf3ea"/>${[0,1,2,3,4,5].map(i=>`<ellipse cx="${-40+i*16}" cy="${-8+(i%2)*14}" rx="34" ry="12" fill="${i%2?'#e98b86':'#f4b2a8'}" stroke="#fff" stroke-width="4" transform="rotate(${-28+i*6} ${-40+i*16} ${-8+(i%2)*14})"/>`).join('')}<text y="96" text-anchor="middle" fill="#f8e1c8" font-size="17" font-weight="600">Ba chỉ bò Mỹ</text></g>
<g transform="translate(110 410)"><ellipse rx="86" ry="70" fill="#fff"/><ellipse rx="70" ry="54" fill="#eef6e8"/>${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${Math.cos(i)*36}" cy="${Math.sin(i)*28}" r="${14+i%3*3}" fill="${['#5aa84a','#7cc46a','#ffe08a','#f2f2f2'][i%4]}"/>`).join('')}<text y="96" text-anchor="middle" fill="#f8e1c8" font-size="17" font-weight="600">Rau & nấm</text></g>
<g transform="translate(500 400)"><ellipse rx="74" ry="62" fill="#fff"/><ellipse rx="58" ry="46" fill="#fdf0e6"/>${[0,1,2,3].map(i=>`<path d="M${-34+i*18} ${-10+i%2*16}q18-22 34 0q-6 14-20 12" fill="#ff8f6b" stroke="#e3603e" stroke-width="3"/>`).join('')}<text y="88" text-anchor="middle" fill="#f8e1c8" font-size="17" font-weight="600">Tôm sú</text></g>
<path d="M20 90l250 120M30 70l250 128" stroke="#c99a5b" stroke-width="9" stroke-linecap="round"/>
<g stroke="#fff" stroke-opacity=".55" stroke-width="5" fill="none" stroke-linecap="round"><path d="M230 120q16-26 0-52t0-52"/><path d="M290 110q16-26 0-52t0-52"/><path d="M350 125q16-26 0-52t0-52"/></g>
</svg>`;

/* ---------- Thẻ món ---------- */
const card=x=>{const p=priceOf(x),dis=p<x.price;return `<article class="dc" data-item="${x.kind}:${x.id}" tabindex="0">
 <div class="dimg">${imgOf(x)}${dis?`<span class="sale">−${Math.round(100-p/x.price*100)}%</span>`:''}${x.kind==='c'?'<span class="tag">Combo</span>':''}</div>
 <div class="db"><h3>${esc(x.name)}</h3><p>${esc(x.desc)}</p><div class="pr"><b>${vnd(p)}</b>${dis?`<s>${vnd(x.price)}</s>`:''}<button class="btn sm" data-add="${x.kind}:${x.id}" aria-label="Thêm ${esc(x.name)}">${ic('plus')}Thêm</button></div></div></article>`};
const cardCss=`<style>.dgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));gap:18px}
.dc{background:var(--card);border-radius:16px;overflow:hidden;border:1px solid var(--line);cursor:pointer;display:flex;flex-direction:column;transition:transform .15s,box-shadow .15s}.dc:hover{transform:translateY(-3px);box-shadow:0 12px 28px #5a0e0e22}
.dimg{aspect-ratio:4/3;position:relative}.dimg svg,.dimg img{width:100%;height:100%;object-fit:cover;display:block}
.sale{position:absolute;top:10px;left:10px;background:var(--bad);color:#fff;font-weight:700;font-size:13px;padding:3px 9px;border-radius:999px}.tag{position:absolute;top:10px;right:10px;background:var(--gold);color:#3a1a00;font-weight:700;font-size:12px;padding:3px 9px;border-radius:999px}
.db{padding:14px 16px 16px;display:flex;flex-direction:column;flex:1}.db h3{font-size:17px;margin:0 0 4px}.db p{font-size:14px;color:var(--mut);margin:0 0 12px;flex:1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.pr{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.pr b{color:var(--red);font-size:18px}:root[data-theme=dark] .pr b{color:#ff9d8a}.pr s{color:var(--mut);font-size:14px}.pr .btn{margin-left:auto}</style>`;

/* ---------- Trang chủ ---------- */
function home(){
 const ap=approved(),avg=ap.length?ap.reduce((s,r)=>s+ovr(r),0)/ap.length:0;
 const now=new Date().toISOString();const vs=[...S.iv.filter(v=>v.status==='Hoạt động'&&v.to>=now).map(v=>({t:`Giảm ${v.pct}%`,n:v.name,c:v.code,d:`Đơn từ ${vnd(v.min)} · HSD ${dmy(v.to)}`})),...S.pv.filter(v=>v.status==='Hoạt động'&&v.to>=now&&v.qty>0).map(v=>({t:`−${v.pct}%`,n:v.name,c:v.code,d:`Áp dụng: ${prodOf(v.pid)?.name} · HSD ${dmy(v.to)}`}))];
 const feat=items().filter(x=>x.kind==='c'||pvFor(x.id)||[4,17,14,24].includes(x.id)).slice(0,8);
 const posts=S.posts.filter(p=>p.status==='Đã xuất bản').sort((a,b)=>b.created.localeCompare(a.created)).slice(0,3);
 return `<style>.hero{color:#fff;overflow:hidden;background:linear-gradient(90deg,#1a0505f2 0%,#2a0808cc 34%,#2a080840 62%,#0000 100%),url(img/banner.jpg) center right/cover no-repeat,#3a0d0d}.hero .wrap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:20px;min-height:min(82vh,680px);padding-block:56px}.hero .wrap>div{text-shadow:0 2px 14px #0008}
 .hero h1{font-size:clamp(38px,5.4vw,64px);line-height:1.04;font-weight:800;margin-bottom:18px}.hero p{font-size:18px;color:#f6d6c9;max-width:34em}.hero .cta{display:flex;gap:12px;flex-wrap:wrap;margin:26px 0}
 .hstat{display:flex;gap:28px;flex-wrap:wrap}.hstat b{display:block;font-size:28px;color:var(--gold)}.hstat span{font-size:14px;color:#f6d6c9}
 @media(max-width:820px){.hero{background:linear-gradient(180deg,#1a0505e6 0%,#1a0505b3 55%,#1a050566 100%),url(img/banner.jpg) 70% center/cover no-repeat,#3a0d0d}.hero .wrap{grid-template-columns:minmax(0,1fr);min-height:auto}}
 .about{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:20px}.about div{background:var(--card);border-radius:16px;padding:22px;border:1px solid var(--line)}.about b{font-size:34px;color:var(--red);display:block}:root[data-theme=dark] .about b{color:var(--gold)}
 .vgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(260px,100%),1fr));gap:16px}.vc{display:flex;border-radius:14px;overflow:hidden;background:#ffffff14;border:1px dashed #ffffff55}.vc .l{background:var(--gold);color:#3a1a00;padding:16px;display:grid;place-items:center;font-weight:800;font-size:22px;min-width:96px;text-align:center}.vc .r{padding:12px 14px;font-size:14px}.vc .r b{display:block;font-size:16px}.vc code{background:#0003;padding:2px 8px;border-radius:6px;font-weight:700;color:var(--gold)}
 .pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:18px}.pc{background:var(--card);border-radius:16px;overflow:hidden;border:1px solid var(--line);text-decoration:none;display:block}.pc .dimg{aspect-ratio:16/9}.pc div.b{padding:14px 16px}.pc h3{font-size:17px}.pc p{font-size:14px;color:var(--mut);margin:0}
 .rgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:16px}.rc{background:var(--card);border-radius:16px;padding:18px;border:1px solid var(--line)}.rc header{display:flex;gap:10px;align-items:center;margin-bottom:8px}.rc header small{display:block;color:var(--mut);font-size:13px}.rc p{margin:6px 0;font-size:15px}.rc .tip{font-size:14px;background:var(--soft);padding:8px 12px;border-radius:10px}</style>
 <section class="hero"><div class="wrap"><div><h1><span class="wm" style="font-size:1.25em;margin-bottom:6px">Lẩu cay Má La</span><span style="color:var(--gold)">Cay tê đúng điệu,<br>ăn là ghiền</span></h1>
 <p>Nồi lẩu đỏ rực ninh 12 tiếng với ớt khô, hoa tiêu và hơn 20 vị thảo mộc. Đặt bàn online trong 30 giây, chọn món trước, đến nơi là ăn.</p>
 <div class="cta"><button class="btn gold" data-act="book">${ic('cal')}Đặt bàn ngay</button><a class="btn ghost" href="#menu">Xem thực đơn</a></div>
 <div class="hstat"><div><b>${avg.toFixed(1)}★</b><span>${ap.length} đánh giá</span></div><div><b>${S.tables.length}</b><span>bàn · 2 tầng</span></div><div><b>${items().length}+</b><span>món & combo</span></div></div></div><div></div></div></section>
 <section class="sec"><div class="wrap"><div class="shead"><div><h2>Về chúng tôi</h2><p>Lẩu cay Má La – lẩu Tứ Xuyên cay tê theo khẩu vị Việt, nơi gia đình và bạn bè quây quần bên nồi lẩu đỏ rực.</p></div></div>
 <div class="about"><div><b>12h</b>Nước dùng hầm xương liên tục, không bột ngọt công nghiệp.</div><div><b>30s</b>Đặt bàn online, xem bàn trống theo thời gian thực, nhận xác nhận ngay.</div><div><b>5%</b>Mỗi 10.000đ chi tiêu được cộng 1 điểm thành viên để đổi ưu đãi.</div></div></div></section>
 <section class="sec alt">${cardCss}<div class="wrap"><div class="shead"><div><h2>Món ngon tại Má La</h2><p>Combo bán chạy và món đang giảm giá</p></div><a class="btn" href="#menu">Xem toàn bộ thực đơn</a></div><div class="dgrid">${feat.map(card).join('')}</div></div></section>
 <section class="sec dark"><div class="wrap"><div class="shead"><div><h2>Chương trình ưu đãi</h2><p>Nhập mã khi thanh toán tại quầy</p></div></div><div class="vgrid">${vs.map(v=>`<div class="vc"><div class="l">${esc(v.t)}</div><div class="r"><b>${esc(v.n)}</b>${esc(v.d)}<div style="margin-top:6px">Mã: <code>${esc(v.c)}</code></div></div></div>`).join('')}</div></div></section>
 <section class="sec"><div class="wrap"><div class="shead"><div><h2>Tin tức & bài viết</h2><p>Sự kiện, khuyến mãi và câu chuyện ẩm thực</p></div><a class="btn light" href="#posts">Tất cả bài viết</a></div><div class="pgrid">${posts.map(postCard).join('')}</div></div></section>
 <section class="sec alt"><div class="wrap"><div class="shead"><div><h2>Khách hàng nói gì về Má La</h2><p>${stars(avg,20)} <b>${avg.toFixed(1)}/5</b> từ ${ap.length} đánh giá đã duyệt</p></div><a class="btn" href="#reviews">Viết đánh giá</a></div><div class="rgrid">${ap.slice(0,3).map(revCard).join('')}</div></div></section>`}
const postCard=p=>`<a class="pc" href="#post-${p.id}"><div class="dimg">${postImg(p)}<span class="tag">${esc(p.cat)}</span></div><div class="b"><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><p style="margin-top:8px;font-size:13px">${dmy(p.created)} · ${p.views.toLocaleString('vi-VN')} lượt xem</p></div></a>`;
const revCard=r=>{const c=custOf(r.cust);return `<article class="rc"><header>${avatar(c)}<div><b>${esc(c?.name||'Khách')}</b><small>${dmy(r.time)} · Đi cùng ${esc(r.with.toLowerCase())}</small></div><span style="margin-left:auto">${stars(ovr(r))}</span></header><p>${esc(r.text)}</p>
 <div style="font-size:13px;color:var(--mut);display:flex;gap:12px;flex-wrap:wrap">Dịch vụ ${r.sc.dv}★ · Đồ ăn ${r.sc.da}★ · Giá trị ${r.sc.gt}★ · Không gian ${r.sc.kg}★</div>${r.tip?`<p class="tip"><b>Mẹo:</b> ${esc(r.tip)}</p>`:''}</article>`};

/* ---------- Thực đơn ---------- */
function menu(){
 const cats=['Tất cả','Combo',...CATS];const list=items().filter(x=>(cat==='Tất cả'||x.cat===cat)&&(!q||x.name.toLowerCase().includes(q.toLowerCase())));
 return `${cardCss}<style>.band{background:var(--red);color:#fff;padding:44px 0 30px}.band p{color:#f6d6c9;margin:0}.cats{display:flex;gap:8px;flex-wrap:wrap;margin:18px 0 0}.cats button{border:1.5px solid #ffffff66;background:none;color:#fff;border-radius:999px;padding:0 16px;min-height:42px;cursor:pointer;font-weight:600}.cats button.on{background:var(--gold);border-color:var(--gold);color:#3a1a00}</style>
 <section class="band"><div class="wrap"><h1 style="font-size:clamp(32px,4vw,48px)">Thực đơn</h1><p>Giá chưa bao gồm VAT 8% và phí dịch vụ 5%. Bấm vào món để xem chi tiết và thêm vào tạm tính.</p>
 <div class="cats">${cats.map(c=>`<button data-cat="${c}" class="${c===cat?'on':''}">${c}</button>`).join('')}</div></div></section>
 <section class="sec" style="padding-top:28px"><div class="wrap"><div style="display:flex;gap:12px;margin-bottom:20px;flex-wrap:wrap;align-items:center"><input id="mq" placeholder="Tìm món..." value="${esc(q)}" style="max-width:360px"><span style="color:var(--mut)">${list.length} món</span></div>
 <div class="dgrid" id="mgrid">${list.map(card).join('')||'<p class="empty">Không tìm thấy món phù hợp.</p>'}</div></div></section>`}
function itemModal(k,id){const x=findItem(k,id);if(!x)return;const p=priceOf(x);let n=1;
 const inc=x.kind==='c'?`<p style="font-size:14px"><b>Gồm:</b> ${x.items.map(([pid,qq])=>`${qq}× ${esc(prodOf(pid)?.name)}`).join(', ')}</p>`:'';
 openModal(`<div style="border-radius:14px;overflow:hidden;aspect-ratio:16/9;margin:-4px 0 16px">${imgOf(x)}</div><span class="pill">${esc(x.cat)}</span><h2 style="font-size:26px;margin-top:8px">${esc(x.name)}</h2><p>${esc(x.desc)}</p>${inc}
 <div class="pr" style="display:flex;gap:10px;align-items:baseline"><b style="font-size:24px;color:var(--red)">${vnd(p)}</b>${p<x.price?`<s style="color:var(--mut)">${vnd(x.price)}</s>`:''}<small style="color:var(--mut)">Giá chưa bao gồm VAT</small></div>
 <div class="foot" style="justify-content:space-between"><div style="display:flex;align-items:center;gap:10px"><button class="btn light sm" id="qm" aria-label="Giảm">−</button><b id="qn" style="min-width:24px;text-align:center">1</b><button class="btn light sm" id="qp" aria-label="Tăng">+</button></div><button class="btn" id="qadd">${ic('cart')}Thêm vào tạm tính</button></div>`);
 $('#qm').onclick=()=>{n=Math.max(1,n-1);$('#qn').textContent=n};$('#qp').onclick=()=>{n++;$('#qn').textContent=n};$('#qadd').onclick=()=>{addCart(k,id,n);closeModal()}}

/* ---------- Tạm tính ---------- */
function addCart(k,id,n=1){const e=S.cart.find(c=>c.k===k&&c.id===id);e?e.n+=n:S.cart.push({k,id,n});save();cartFab();toast('Đã thêm '+findItem(k,id).name+' vào tạm tính')}
const cartTotal=()=>S.cart.reduce((s,c)=>{const x=findItem(c.k,c.id);return s+(x?priceOf(x)*c.n:0)},0);
function cartFab(){const n=S.cart.reduce((s,c)=>s+c.n,0);$('#cartfab').classList.toggle('hide',!n||location.hash.startsWith('#admin'));$('#cartfabt').textContent=`${n} món · ${vnd(cartTotal())}`}
function cartModal(){S.cart=S.cart.filter(c=>findItem(c.k,c.id));
 openModal(`<h2 style="font-size:26px">Tạm tính</h2>${S.cart.length?`<table class="lines">${S.cart.map((c,i)=>{const x=findItem(c.k,c.id);return `<tr><td><b>${esc(x.name)}</b><br><small style="color:var(--mut)">${vnd(priceOf(x))}</small></td><td class="n"><button class="btn light sm" data-cq="${i}:-1" aria-label="Giảm">−</button> <b>${c.n}</b> <button class="btn light sm" data-cq="${i}:1" aria-label="Tăng">+</button></td><td class="n">${vnd(priceOf(x)*c.n)}</td><td class="n"><button class="btn light sm" data-cq="${i}:x" aria-label="Xóa">${ic('x')}</button></td></tr>`}).join('')}</table>
 <div style="display:flex;justify-content:space-between;font-size:18px"><span>Tổng tạm tính</span><b style="color:var(--red)">${vnd(cartTotal())}</b></div><p style="font-size:13px;color:var(--mut)">Chưa gồm VAT 8% và phí dịch vụ 5%. Danh sách món sẽ được gửi kèm ghi chú khi bạn đặt bàn.</p>
 <div class="foot"><button class="btn light" data-cq="all">Xóa hết tạm tính</button><button class="btn gold" data-act="book">Đặt bàn kèm món</button></div>`:'<div class="empty">Bạn chưa chọn món nào.<br><br><a class="btn" href="#menu" data-close>Xem thực đơn</a></div>'}`)}

/* ---------- Đăng nhập / đăng ký ---------- */
function loginModal(then){let tab='in';const draw=()=>{openModal(`<div class="tabs" style="margin-top:-4px"><button class="${tab==='in'?'on':''} btn light sm" data-lt="in">Đăng nhập</button><button class="${tab==='up'?'on':''} btn light sm" data-lt="up">Đăng ký</button></div>
 <style>.modal .tabs .on{background:var(--red);color:#fff}</style>
 ${tab==='in'?`<h2 style="font-size:26px">Chào mừng trở lại</h2><form id="lf"><label for="lu">Số điện thoại hoặc email</label><input id="lu" value="0912345678" required><label for="lp">Mật khẩu</label><input id="lp" type="password" value="123456" required><p style="font-size:13px;color:var(--mut)">Tài khoản demo: 0912345678 / 123456</p><div class="err" id="le"></div><div class="foot"><button class="btn">Đăng nhập</button></div></form>`
 :`<h2 style="font-size:26px">Tạo tài khoản</h2><form id="rf"><div class="f2"><div><label for="rn">Họ tên</label><input id="rn" required></div><div><label for="rp">Số điện thoại</label><input id="rp" inputmode="tel" required></div></div><label for="re">Email</label><input id="re" type="email" required><div class="f2"><div><label for="rw">Mật khẩu</label><input id="rw" type="password" required></div><div><label for="rw2">Xác nhận mật khẩu</label><input id="rw2" type="password" required></div></div><div class="err" id="le"></div><div class="foot"><button class="btn">Đăng ký</button></div></form>`}`);
 $$('[data-lt]').forEach(b=>b.onclick=()=>{tab=b.dataset.lt;draw()});
 $('#lf')&&($('#lf').onsubmit=e=>{e.preventDefault();const u=$('#lu').value.trim(),c=S.customers.find(c=>c.phone===u||c.email===u);if(!c||c.pw!==$('#lp').value)return $('#le').textContent='Sai thông tin đăng nhập.';if(c.status!=='Hoạt động')return $('#le').textContent='Tài khoản đã bị khóa, vui lòng liên hệ nhà hàng.';S.me=c.id;save();addLog('Đăng nhập','Khách hàng',c.phone);closeModal();toast('Xin chào '+c.name);render(location.hash.slice(1)||'home');then&&then()});
 $('#rf')&&($('#rf').onsubmit=e=>{e.preventDefault();const n=$('#rn').value.trim(),p=$('#rp').value.trim(),m=$('#re').value.trim(),w=$('#rw').value;
  if(!/^0\d{9}$/.test(p))return $('#le').textContent='Số điện thoại gồm 10 số, bắt đầu bằng 0.';if(S.customers.some(c=>c.phone===p||c.email===m))return $('#le').textContent='Số điện thoại hoặc email đã được sử dụng.';if(w.length<6)return $('#le').textContent='Mật khẩu tối thiểu 6 ký tự.';if(w!==$('#rw2').value)return $('#le').textContent='Mật khẩu xác nhận không khớp.';
  const c={id:nextId(S.customers),name:n,phone:p,email:m,gender:'Khác',dob:'',created:new Date().toISOString(),points:0,status:'Hoạt động',pw:w};S.customers.push(c);S.me=c.id;save();addLog('Đăng ký tài khoản','Khách hàng',p);closeModal();toast('Đăng ký thành công!');render(location.hash.slice(1)||'home');then&&then()})};draw()}
const needLogin=f=>me()?f():loginModal(f);

/* ---------- Đặt bàn ---------- */
const TIMES=[];for(let h=10;h<=21;h++)for(const m of['00','30'])TIMES.push(`${pad(h)}:${m}`);
const freeTables=(date,time,g)=>{const busy=new Set(S.bookings.filter(b=>b.date===date&&b.time===time&&!['Đã hủy','Không đến','Đã thanh toán'].includes(b.status)).flatMap(b=>b.tables||[]));return S.tables.filter(t=>t.status!=='Bảo trì'&&t.cap>=g&&!busy.has(t.id)).length};
function bookModal(pre={}){needLogin(()=>{const c=me();
 if(S.cooldown>Date.now()){const m=Math.ceil((S.cooldown-Date.now())/60000);return openModal(`<h2 style="font-size:24px">Tạm thời chưa thể đặt bàn</h2><p>Bạn vừa hủy một đơn đặt bàn. Bạn có thể đặt lại sau <b>${m} phút</b> nữa.</p><div class="foot"><button class="btn" data-close>Đã hiểu</button></div>`)}
 const note=S.cart.length?'Món đặt trước: '+S.cart.map(x=>{const it=findItem(x.k,x.id);return it?`${x.n}× ${it.name}`:''}).filter(Boolean).join(', '):'';
 const t=new Date();const today=ymd(t);const nt=TIMES.find(x=>x>`${pad(t.getHours()+1)}:${pad(t.getMinutes())}`);
 openModal(`<h2 style="font-size:26px">Đặt bàn</h2><p style="color:var(--mut);margin-top:-4px">Nhà hàng sẽ xác nhận đơn và giữ bàn 15 phút kể từ giờ hẹn.</p><form id="bf">
 <div class="f2"><div><label for="bn">Họ tên</label><input id="bn" value="${esc(c.name)}" required></div><div><label for="bp">Số điện thoại</label><input id="bp" value="${esc(c.phone)}" required></div>
 <div><label for="bd">Ngày</label><input id="bd" type="date" min="${today}" value="${esc(pre.date||(nt?today:ymd(new Date(t.getTime()+864e5))))}" required></div><div><label for="bt">Giờ đến</label><select id="bt">${TIMES.map(x=>`<option ${x===(pre.time||nt||'18:00')?'selected':''}>${x}</option>`).join('')}</select></div>
 <div><label for="bg">Số khách</label><input id="bg" type="number" min="1" max="30" value="${pre.g||2}" required></div><div><label>Bàn trống phù hợp</label><div id="bfree" class="pill ok" style="margin-top:8px"></div></div></div>
 <label for="bno">Ghi chú</label><textarea id="bno" placeholder="Ví dụ: ngồi gần cửa sổ, có trẻ em...">${esc(pre.note||note)}</textarea><div class="err" id="be"></div>
 <div class="foot"><button type="button" class="btn light" data-close>Hủy</button><button class="btn gold">Xác nhận đặt bàn</button></div></form>`);
 const upd=()=>{const n=freeTables($('#bd').value,$('#bt').value,+$('#bg').value||1);const el=$('#bfree');el.textContent=n?`Còn ${n} bàn`:'Hết bàn phù hợp';el.className='pill '+(n?'ok':'bad')};upd();['bd','bt','bg'].forEach(i=>$('#'+i).addEventListener('input',upd));
 $('#bf').onsubmit=e=>{e.preventDefault();const d=$('#bd').value,tm=$('#bt').value,g=+$('#bg').value;
  if(d===today&&tm<=`${pad(t.getHours())}:${pad(t.getMinutes())}`)return $('#be').textContent='Giờ đến phải sau thời điểm hiện tại.';if(!/^0\d{9}$/.test($('#bp').value.trim()))return $('#be').textContent='Số điện thoại không hợp lệ.';if(!freeTables(d,tm,g))return $('#be').textContent='Khung giờ này đã hết bàn phù hợp, vui lòng chọn giờ khác.';
  const b={id:nextId(S.bookings),code:'DB'+(1000+nextId(S.bookings)),cust:c.id,name:$('#bn').value.trim(),phone:$('#bp').value.trim(),date:d,time:tm,guests:g,note:$('#bno').value.trim(),table:null,status:'Chờ xác nhận',created:new Date().toISOString()};
  S.bookings.push(b);S.cart=[];save();addLog('Tạo đơn đặt bàn '+b.code,'Đặt bàn',c.phone);cartFab();closeModal();toast('Đặt bàn thành công! Mã đơn '+b.code);location.hash='booking';render('booking')}})}
function bookings(){const c=me();if(!c)return gate('xem đơn đặt bàn');
 const list=S.bookings.filter(b=>b.cust===c.id).sort((a,b)=>b.created.localeCompare(a.created));const per=6,pages=Math.max(1,Math.ceil(list.length/per));bkPage=Math.min(bkPage,pages);
 const col={'Chờ xác nhận':'#c27c0e','Đã xác nhận':'#2563a8','Đang phục vụ':'#7a1616','Đã thanh toán':'#1f8a4c','Đã hủy':'#888','Không đến':'#888'};
 return `<style>.bk{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:16px}.bc{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;border-top:5px solid}.bc .d{display:flex;gap:16px;align-items:center;margin:10px 0}.bc .d b{font-size:30px;line-height:1}.bc .kv{font-size:14px}</style>
 <section class="sec"><div class="wrap"><div class="shead"><div><h2>Đơn đặt bàn của tôi</h2><p>Điểm tích lũy hiện có: <b>${c.points.toLocaleString('vi-VN')} điểm</b></p></div><button class="btn gold" data-act="book">${ic('plus')}Đặt bàn mới</button></div>
 ${list.length?`<div class="bk">${list.slice((bkPage-1)*per,bkPage*per).map(b=>{const d=parseYMD(b.date);return `<article class="bc" style="border-top-color:${col[b.status]}"><div style="display:flex;justify-content:space-between;align-items:center"><b>${esc(b.code)}</b>${stPill(b.status)}</div>
 <div class="d"><div><b>${pad(d.getDate())}</b><small>Th${d.getMonth()+1}</small></div><div class="kv"><span>Giờ đến</span><b>${b.time}</b><span>Số khách</span><b>${b.guests} người</b>${b.tables?.length?`<span>Bàn</span><b>${esc(tblLabel(b))}</b>`:''}</div></div>
 ${b.note?`<p style="font-size:13px;color:var(--mut);margin:0 0 10px">${esc(b.note)}</p>`:''}${['Chờ xác nhận','Đã xác nhận'].includes(b.status)?`<button class="btn light sm" data-cancel="${b.id}">Hủy đơn</button>`:''}</article>`}).join('')}</div>
 ${pages>1?`<div class="pager" style="justify-content:center">${[...Array(pages)].map((_,i)=>`<button class="${i+1===bkPage?'on':''}" data-bkp="${i+1}">${i+1}</button>`).join('')}</div>`:''}`
 :`<div class="empty">Bạn chưa có đơn đặt bàn nào.<br><br><button class="btn gold" data-act="book">Đặt bàn ngay</button></div>`}</div></section>`}
function cancelModal(id){const b=S.bookings.find(x=>x.id===id);openModal(`<h2 style="font-size:24px">Hủy đơn ${esc(b.code)}?</h2><p>Sau khi hủy, bạn <b>không thể đặt bàn mới trong vòng 1 tiếng</b>.</p><div class="foot"><button class="btn light" data-close>Giữ đơn</button><button class="btn danger" id="cc">Xác nhận hủy</button></div>`);
 $('#cc').onclick=()=>{b.status='Đã hủy';S.cooldown=Date.now()+36e5;save();addLog('Hủy đơn đặt bàn '+b.code,'Đặt bàn',me().phone);closeModal();toast('Đã hủy đơn '+b.code);render('booking')}}
const gate=w=>`<section class="sec"><div class="wrap"><div class="empty"><h2>Vui lòng đăng nhập</h2><p>Bạn cần đăng nhập để ${w}.</p><button class="btn" data-act="login">Đăng nhập</button></div></div></section>`;

/* ---------- Đánh giá ---------- */
function reviews(){const ap=approved(),n=ap.length||1,avg=k=>ap.reduce((s,r)=>s+(k?r.sc[k]:ovr(r)),0)/n;const c=me();
 const crit=[['dv','Dịch vụ'],['da','Đồ ăn'],['gt','Giá trị'],['kg','Không gian']];
 return `<style>.rsum{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:24px;align-items:start}@media(max-width:820px){.rsum{grid-template-columns:minmax(0,1fr)}}.big{font-size:64px;font-weight:800;line-height:1}
 .srate{display:flex;flex-direction:row-reverse;justify-content:flex-end;gap:2px}.srate input{position:absolute;opacity:0;width:1px}.srate label{font-size:28px;color:#ccc;cursor:pointer;margin:0;line-height:1}.srate input:checked~label,.srate label:hover,.srate label:hover~label{color:var(--gold)}.srate input:focus-visible+label{outline:2px solid var(--gold)}</style>
 <section class="sec dark" style="padding:44px 0"><div class="wrap"><h1 style="font-size:clamp(32px,4vw,48px)">Khách hàng nói gì về Má La</h1><p style="color:#f6d6c9;margin:0">Đánh giá & chia sẻ trải nghiệm của bạn</p></div></section>
 <section class="sec"><div class="wrap rsum"><div class="rc" style="background:var(--card);border:1px solid var(--line);border-radius:16px;padding:22px">
  <div style="display:flex;gap:16px;align-items:center"><span class="big">${avg().toFixed(1)}</span><div>${stars(avg(),22)}<div style="color:var(--mut)">${ap.length} đánh giá</div></div></div>
  <div class="bars" style="margin-top:18px">${crit.map(([k,l])=>`<div class="r"><span>${l}</span><b>${avg(k).toFixed(1)}</b><i><s style="width:${avg(k)/5*100}%;background:var(--gold)"></s></i></div>`).join('')}</div>
  <style>.bars .r{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;margin-bottom:12px;font-size:15px}.bars .r i{grid-column:1/-1;height:8px;border-radius:4px;background:var(--soft);overflow:hidden}.bars .r i s{display:block;height:100%;border-radius:4px}</style></div>
 <div style="background:var(--card);border:1px solid var(--line);border-radius:16px;padding:22px"><h3>Gửi đánh giá của bạn</h3>${c?`<form id="rvf"><div class="f2"><div><label>Tên hiển thị</label><input value="${esc(c.name)}" disabled></div><div><label for="rw">Bạn đi cùng ai?</label><select id="rw">${['Gia đình','Bạn bè','Cặp đôi','Đồng nghiệp','Một mình'].map(x=>`<option>${x}</option>`).join('')}</select></div></div>
  <div class="f2">${crit.map(([k,l])=>`<div><label>${l}</label><div class="srate">${[5,4,3,2,1].map(s=>`<input type="radio" name="${k}" id="${k}${s}" value="${s}" ${s===5?'checked':''}><label for="${k}${s}" aria-label="${s} sao">★</label>`).join('')}</div></div>`).join('')}</div>
  <p style="margin:12px 0 0">Đánh giá chung: <b id="rvAvg">5.0</b> ★</p>
  <label for="rt">Cảm nhận của bạn</label><textarea id="rt" placeholder="Tối thiểu 10 ký tự"></textarea><label for="rtip">Mẹo cho khách khác (không bắt buộc)</label><input id="rtip"><div class="err" id="rve"></div><div class="foot"><button class="btn">Gửi đánh giá</button></div></form>`
  :`<p>Đăng nhập để chia sẻ trải nghiệm của bạn.</p><button class="btn" data-act="login">Đăng nhập</button>`}</div></div>
 <div class="wrap" style="margin-top:36px"><h2>Đánh giá gần đây</h2><div class="rgrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:16px">${ap.map(revCard).join('')}</div></div></section>
 <style>.rc{background:var(--card);border-radius:16px;padding:18px;border:1px solid var(--line)}.rc header{display:flex;gap:10px;align-items:center;margin-bottom:8px}.rc header small{display:block;color:var(--mut);font-size:13px}.rc p{margin:6px 0;font-size:15px}.rc .tip{font-size:14px;background:var(--soft);padding:8px 12px;border-radius:10px}</style>`}

/* ---------- Bài viết ---------- */
function posts(){const all=S.posts.filter(p=>p.status==='Đã xuất bản'&&(postCat==='Tất cả'||p.cat===postCat)&&(!postQ||(p.title+p.content).toLowerCase().includes(postQ.toLowerCase()))).sort((a,b)=>postSort==='new'?b.created.localeCompare(a.created):b.views-a.views);
 const per=6,pages=Math.max(1,Math.ceil(all.length/per));postPage=Math.min(postPage,pages);
 return `<section class="sec dark" style="padding:44px 0"><div class="wrap"><h1 style="font-size:clamp(32px,4vw,48px)">Tin tức & bài viết</h1><p style="color:#f6d6c9;margin:0">Cập nhật khuyến mãi, sự kiện và câu chuyện ẩm thực từ Má La</p></div></section>
 <section class="sec" style="padding-top:28px"><div class="wrap"><div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px;align-items:center"><input id="pq" placeholder="Tìm bài viết..." value="${esc(postQ)}" style="max-width:320px">
 <div class="tabs" style="margin:0">${['Tất cả','Tin tức','Khuyến mãi','Ẩm thực','Sự kiện'].map(c=>`<button class="${c===postCat?'on':''}" data-pc="${c}">${c}</button>`).join('')}</div>
 <select id="ps" style="max-width:200px;margin-left:auto"><option value="new" ${postSort==='new'?'selected':''}>Mới nhất</option><option value="view" ${postSort==='view'?'selected':''}>Nhiều lượt xem</option></select></div>
 <style>.tabs{display:flex;gap:6px;flex-wrap:wrap}.tabs button{border:1px solid var(--line);background:var(--card);border-radius:999px;padding:0 16px;min-height:42px;cursor:pointer;font-weight:600}.tabs button.on{background:var(--red);color:#fff;border-color:var(--red)}</style>
 ${all.length?`<div class="pgrid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:18px">${all.slice((postPage-1)*per,postPage*per).map(postCard).join('')}</div>`:'<div class="empty">Chưa có bài viết nào.</div>'}
 ${pages>1?`<div class="pager" style="justify-content:center;display:flex;gap:6px;margin-top:20px">${[...Array(pages)].map((_,i)=>`<button class="btn sm ${i+1===postPage?'':'light'}" data-pp="${i+1}">${i+1}</button>`).join('')}</div>`:''}</div></section>${pcCss}`}
const pcCss=`<style>.pc{background:var(--card);border-radius:16px;overflow:hidden;border:1px solid var(--line);text-decoration:none;display:block}.pc .dimg{aspect-ratio:16/9;position:relative}.pc .dimg svg,.pc .dimg img{width:100%;height:100%;object-fit:cover;display:block}.pc div.b{padding:14px 16px}.pc h3{font-size:17px}.pc p{font-size:14px;color:var(--mut);margin:0}.tag{position:absolute;top:10px;right:10px;background:var(--gold);color:#3a1a00;font-weight:700;font-size:12px;padding:3px 9px;border-radius:999px}</style>`;
function post(id){const p=S.posts.find(x=>x.id===id&&x.status==='Đã xuất bản');if(!p)return `<div class="empty">Không tìm thấy bài viết.</div>`;
 if(!post._seen?.[id]){p.views++;save();(post._seen||(post._seen={}))[id]=1}
 const latest=S.posts.filter(x=>x.status==='Đã xuất bản'&&x.id!==id).sort((a,b)=>b.created.localeCompare(a.created));const rel=latest.filter(x=>x.cat===p.cat).slice(0,3);
 return `${pcCss}<section class="sec" style="padding-top:28px"><div class="wrap"><p style="font-size:14px;color:var(--mut)"><a href="#home">Trang chủ</a> › <a href="#posts">Bài viết</a> › ${esc(p.cat)}</p>
 <div style="display:grid;grid-template-columns:minmax(0,2.2fr) minmax(0,1fr);gap:36px" class="pd"><style>@media(max-width:860px){.pd{grid-template-columns:minmax(0,1fr)!important}}</style>
 <article><span class="pill">${esc(p.cat)}</span><h1 style="font-size:clamp(30px,3.6vw,44px);margin:12px 0">${esc(p.title)}</h1><p style="color:var(--mut)">${dmy(p.created)} · ${esc(p.author)} · ${p.views.toLocaleString('vi-VN')} lượt xem</p>
 <div style="border-radius:16px;overflow:hidden;aspect-ratio:16/8;margin:18px 0">${postImg(p)}</div>${p.content.split('\n\n').map(x=>`<p style="font-size:17px;max-width:68ch">${esc(x)}</p>`).join('')}
 ${p.imgs?.length>1?`<div class="imgs">${p.imgs.slice(1).map(s=>`<div style="width:160px;height:120px"><img src="${esc(s)}" alt=""></div>`).join('')}</div>`:''}</article>
 <aside><h3>Bài viết mới</h3>${latest.slice(0,5).map(x=>`<a href="#post-${x.id}" style="display:flex;gap:12px;text-decoration:none;margin-bottom:14px"><div style="width:84px;height:64px;border-radius:10px;overflow:hidden;flex:none">${postImg(x)}</div><div><b style="font-size:14px;line-height:1.3;display:block">${esc(x.title)}</b><small style="color:var(--mut)">${dmy(x.created)}</small></div></a>`).join('')}</aside></div>
 ${rel.length?`<h2 style="margin-top:36px">Bài viết liên quan</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:18px">${rel.map(postCard).join('')}</div>`:''}</div></section>`}

/* ---------- Hồ sơ ---------- */
function profile(){const c=me();if(!c)return gate('xem thông tin cá nhân');
 const inv=S.invoices.filter(v=>v.cust===c.id&&v.status==='Đã thanh toán').sort((a,b)=>b.time.localeCompare(a.time));
 const tabs=[['info','Thông tin cá nhân','user'],['inv','Lịch sử hóa đơn','receipt'],['pw','Đổi mật khẩu','badge']];
 return `<style>.prof{display:grid;grid-template-columns:280px minmax(0,1fr);gap:24px;align-items:start}@media(max-width:820px){.prof{grid-template-columns:minmax(0,1fr)}}
 .pside{background:var(--card);border:1px solid var(--line);border-radius:16px;overflow:hidden}.pside .top{background:var(--red);color:#fff;padding:24px;text-align:center}.pside .top .av{width:88px;height:88px;font-size:34px;margin:0 auto 10px;border:4px solid #fff4}
 .pside .pts{background:var(--gold);color:#3a1a00;margin:14px;border-radius:12px;padding:12px;text-align:center}.pside .pts b{font-size:26px;display:block}
 .pside nav a{display:flex;gap:10px;align-items:center;padding:12px 20px;text-decoration:none;border-top:1px solid var(--line);cursor:pointer}.pside nav a.on{color:var(--red);font-weight:700;background:var(--soft)}
 .pmain{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:24px}</style>
 <section class="sec"><div class="wrap prof"><aside class="pside"><div class="top">${avatar(c).replace('class="av"','class="av" style="width:88px;height:88px;font-size:34px;margin:0 auto 10px"')}<b style="font-size:18px">${esc(c.name)}</b><div style="font-size:14px;opacity:.85">${esc(c.email)}</div>
 <label class="btn ghost sm" style="margin-top:12px;color:#fff">Đổi ảnh đại diện<input type="file" accept="image/*" id="avIn" hidden></label></div>
 <div class="pts"><small>Điểm tích lũy</small><b>${c.points.toLocaleString('vi-VN')}</b></div>
 <nav>${tabs.map(([k,l,i])=>`<a data-pt="${k}" class="${profTab===k?'on':''}" tabindex="0">${ic(i)}${l}</a>`).join('')}<a data-act="logout" tabindex="0">${ic('out')}Đăng xuất</a></nav></aside>
 <div class="pmain">${profTab==='info'?`<h2 style="font-size:26px">Thông tin cá nhân</h2><form id="pf"><div class="f2"><div><label for="pn">Họ tên</label><input id="pn" value="${esc(c.name)}" required></div><div><label for="pp">Số điện thoại</label><input id="pp" value="${esc(c.phone)}" required></div><div><label for="pe">Email</label><input id="pe" type="email" value="${esc(c.email)}" required></div><div><label for="pd">Ngày sinh</label><input id="pd" type="date" value="${esc(c.dob)}"></div><div><label>Ngày tạo tài khoản</label><input value="${dmy(c.created)}" disabled></div></div><div class="err" id="pfe"></div><div class="foot"><button class="btn">Cập nhật thông tin</button></div></form>`
 :profTab==='inv'?`<h2 style="font-size:26px">Lịch sử hóa đơn</h2>${inv.length?`<div class="scroll"><table class="t stack" style="width:100%;border-collapse:collapse"><thead><tr><th>Mã hóa đơn</th><th>Ngày tạo</th><th>Tổng tiền</th><th>Trạng thái</th><th></th></tr></thead><tbody>${inv.map(v=>`<tr><td><b>${v.code}</b></td><td>${dmyhm(v.time)}</td><td>${vnd(v.total)}</td><td>${stPill(v.status)}</td><td><button class="btn light sm" data-inv="${v.id}">Xem chi tiết</button></td></tr>`).join('')}</tbody></table></div>
 <style>.t td,.t th{padding:10px;border-bottom:1px solid var(--line);text-align:left;font-size:14px}</style>`:'<div class="empty">Bạn chưa có hóa đơn nào.</div>'}`
 :`<h2 style="font-size:26px">Đổi mật khẩu</h2><form id="pwf" style="max-width:420px"><label for="w0">Mật khẩu hiện tại</label><input id="w0" type="password"><label for="w1">Mật khẩu mới</label><input id="w1" type="password"><label for="w2">Xác nhận mật khẩu mới</label><input id="w2" type="password"><div class="err" id="pwe"></div><div class="foot" style="justify-content:flex-start"><button class="btn">Đổi mật khẩu</button></div></form>`}</div></div></section>`}

/* ---------- Chatbot ---------- */
const QUICK=['Món đang giảm giá','Đặt bàn 4 người 19h tối mai','Giờ mở cửa','Đơn đặt bàn của tôi','Địa chỉ ở đâu?'];
let chatInit=false;
function botSay(t,extra=''){const m=$('#msgs');const ty=document.createElement('div');ty.className='msg b typing';ty.innerHTML='<span></span><span></span><span></span>';m.append(ty);m.scrollTop=m.scrollHeight;
 setTimeout(()=>{ty.className='msg b';ty.textContent=t;if(extra){const d=document.createElement('div');d.innerHTML=extra;ty.append(d)}m.scrollTop=m.scrollHeight},650)}
function userSay(t){const d=document.createElement('div');d.className='msg u';d.textContent=t;$('#msgs').append(d);reply(t)}
function reply(t){const s=t.toLowerCase();const now=new Date().toISOString();
 if(/giảm|ưu đãi|khuyến mãi|voucher|sale/.test(s)){const a=S.pv.filter(v=>v.status==='Hoạt động'&&v.to>=now&&v.qty>0).map(v=>`• ${prodOf(v.pid).name}: giảm ${v.pct}% (còn ${vnd(finalPrice(prodOf(v.pid)))})`);const b=S.iv.filter(v=>v.status==='Hoạt động'&&v.to>=now).map(v=>`• Mã ${v.code}: giảm ${v.pct}% đơn từ ${vnd(v.min)}`);return botSay(`Hiện Má La đang có:\n${a.join('\n')}\n\nMã giảm hóa đơn:\n${b.join('\n')}`)}
 if(/đặt bàn|book|giữ chỗ/.test(s)){const g=(s.match(/(\d+)\s*(người|khách)/)||[])[1];let h=(s.match(/(\d{1,2})\s*(h|giờ|:)\s*(\d{2})?/)||[]);let time=h[1]?`${pad(+h[1]+(+h[1]<10&&/tối|chiều/.test(s)?12:0))}:${h[3]==='30'?'30':'00'}`:null;
  const d=new Date();if(/mai/.test(s))d.setDate(d.getDate()+1);
  botSay(`Mình đã chuẩn bị form đặt bàn${g?` cho ${g} người`:''}${time?` lúc ${time}`:''}${/mai/.test(s)?' ngày mai':''}. Bạn kiểm tra lại và bấm xác nhận nhé!`);setTimeout(()=>bookModal({g:g?+g:2,time:TIMES.includes(time)?time:null,date:ymd(d)}),900);return}
 if(/giờ|mở cửa|đóng cửa/.test(s))return botSay('Má La mở cửa:\n• Thứ 2 – Thứ 6: 10:00 – 22:30\n• Thứ 7 – Chủ nhật: 09:00 – 23:00');
 if(/địa chỉ|ở đâu|chỗ nào|đường/.test(s))return botSay('Má La ở 12 Trịnh Văn Bô, Nam Từ Liêm, Hà Nội. Có chỗ đỗ ô tô và xe máy miễn phí. Hotline 1900 6868.');
 if(/đơn|tra cứu|của tôi/.test(s)){const c=me();if(!c)return botSay('Bạn cần đăng nhập để mình tra cứu đơn đặt bàn nhé.');const l=S.bookings.filter(b=>b.cust===c.id&&['Chờ xác nhận','Đã xác nhận'].includes(b.status));return botSay(l.length?`Bạn có ${l.length} đơn đang hiệu lực:\n`+l.map(b=>`• ${b.code}: ${b.time} ngày ${dmy(b.date)}, ${b.guests} người – ${b.status}`).join('\n'):'Bạn chưa có đơn đặt bàn nào đang hiệu lực.','<a class="btn sm" href="#booking" style="margin-top:8px">Xem đơn đặt bàn</a>')}
 if(/điểm|tích lũy/.test(s)){const c=me();return botSay(c?`${c.name} đang có ${c.points.toLocaleString('vi-VN')} điểm tích lũy. Cứ 10.000đ chi tiêu được 1 điểm.`:'Đăng nhập để xem điểm tích lũy của bạn nhé.')}
 if(/món|thực đơn|menu|lẩu|ăn gì|gợi ý/.test(s))return botSay('Món đặc trưng của quán là Lẩu Má La Tứ Xuyên cay tê. Ngoài ra được gọi nhiều: Lẩu riêu cua bắp bò, Ba chỉ bò Mỹ, Combo Gia đình 4 người. Ăn không quen cay, bạn có thể gọi lẩu uyên ương hoặc lẩu nấm. Đi 2 người bạn có thể thử Combo Đôi bạn 459K.','<a class="btn sm" href="#menu" style="margin-top:8px">Xem thực đơn</a>');
 if(/chào|hello|hi\b/.test(s))return botSay('Chào bạn! Mình có thể giúp gì cho bạn hôm nay?');
 botSay('Mình chưa hiểu ý bạn lắm. Bạn có thể hỏi về thực đơn, ưu đãi, giờ mở cửa hoặc nhờ mình đặt bàn nhé. Cần gặp nhân viên, gọi 1900 6868.')}
function chatReset(){$('#msgs').innerHTML='';botSay('Xin chào! Mình là Má La Assistant.\nMình có thể tư vấn thực đơn, ưu đãi hoặc đặt bàn giúp bạn.');$('#quick').innerHTML=QUICK.map(x=>`<button>${x}</button>`).join('')}

/* ---------- Điều hướng & sự kiện ---------- */
function render(h){
 const m=$('#cmain');$$('#cnav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+h||(h.startsWith('post')&&a.getAttribute('href')==='#posts')));$('#cnav').classList.remove('open');
 const c=me();$('#who').innerHTML=c?`${avatar(c)}<span>${esc(c.name)}</span>`:`<span class="btn ghost sm" style="display:inline-flex">${ic('user')}Đăng nhập</span>`;
 m.innerHTML=h==='menu'?menu():h==='posts'?posts():h.startsWith('post-')?post(+h.slice(5)):h==='reviews'?reviews():h==='booking'?bookings():h==='profile'?profile():home();
 cartFab();bind()}
function bind(){
 const mq=$('#mq');if(mq)mq.oninput=()=>{q=mq.value;$('#mgrid').innerHTML=items().filter(x=>(cat==='Tất cả'||x.cat===cat)&&(!q||x.name.toLowerCase().includes(q.toLowerCase()))).map(card).join('')||'<p class="empty">Không tìm thấy món phù hợp.</p>'};
 const pq=$('#pq');if(pq)pq.onchange=()=>{postQ=pq.value;postPage=1;render('posts')};const ps=$('#ps');if(ps)ps.onchange=()=>{postSort=ps.value;render('posts')};
 const rvf=$('#rvf');if(rvf){const calc=()=>{const v=['dv','da','gt','kg'].map(k=>+$(`input[name=${k}]:checked`).value);$('#rvAvg').textContent=(v.reduce((a,b)=>a+b)/4).toFixed(1);return v};rvf.onchange=calc;
  rvf.onsubmit=e=>{e.preventDefault();const t=$('#rt').value.trim();if(t.length<10)return $('#rve').textContent='Nội dung cảm nhận tối thiểu 10 ký tự.';const v=calc();
   S.reviews.push({id:nextId(S.reviews),cust:S.me,with:$('#rw').value,text:t,tip:$('#rtip').value.trim(),sc:{dv:v[0],da:v[1],gt:v[2],kg:v[3]},status:'Chờ duyệt',time:new Date().toISOString()});save();addLog('Gửi đánh giá','Đánh giá',me().phone);
   openModal(`<h2 style="font-size:24px">Cảm ơn bạn!</h2><p>Đánh giá đã được gửi và đang chờ quản trị viên duyệt trước khi hiển thị công khai.</p><div class="foot"><button class="btn" data-close>Đóng</button></div>`);render('reviews')}}
 const pf=$('#pf');if(pf)pf.onsubmit=e=>{e.preventDefault();const c=me(),p=$('#pp').value.trim(),em=$('#pe').value.trim();if(!/^0\d{9}$/.test(p))return $('#pfe').textContent='Số điện thoại không hợp lệ.';if(S.customers.some(x=>x.id!==c.id&&(x.phone===p||x.email===em)))return $('#pfe').textContent='Số điện thoại hoặc email đã được dùng bởi tài khoản khác.';
  Object.assign(c,{name:$('#pn').value.trim(),phone:p,email:em,dob:$('#pd').value});save();addLog('Cập nhật hồ sơ','Khách hàng',p);toast('Đã cập nhật thông tin');render('profile')};
 const pwf=$('#pwf');if(pwf)pwf.onsubmit=e=>{e.preventDefault();const c=me(),[a,b,d]=['w0','w1','w2'].map(i=>$('#'+i).value),er=$('#pwe');
  if(!a||!b||!d)return er.textContent='Vui lòng nhập đầy đủ thông tin.';if(a!==c.pw)return er.textContent='Mật khẩu hiện tại không đúng.';if(b.length<6)return er.textContent='Mật khẩu mới tối thiểu 6 ký tự.';if(b!==d)return er.textContent='Mật khẩu xác nhận không khớp.';if(b===a)return er.textContent='Mật khẩu mới không được trùng mật khẩu cũ.';
  c.pw=b;save();addLog('Đổi mật khẩu','Khách hàng',c.phone);toast('Đổi mật khẩu thành công');render('profile')};
 const av=$('#avIn');if(av)av.onchange=()=>{const f=av.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const cv=document.createElement('canvas');cv.width=cv.height=160;const k=Math.max(160/im.width,160/im.height);cv.getContext('2d').drawImage(im,(160-im.width*k)/2,(160-im.height*k)/2,im.width*k,im.height*k);S.avatar=cv.toDataURL('image/jpeg',.85);save();render('profile')};im.src=r.result};r.readAsDataURL(f)}}

document.addEventListener('click',e=>{const t=e.target;if(location.hash.startsWith('#admin'))return;
 const add=t.closest('[data-add]');if(add){e.stopPropagation();const[k,id]=add.dataset.add.split(':');return addCart(k,+id)}
 const it=t.closest('[data-item]');if(it){const[k,id]=it.dataset.item.split(':');return itemModal(k,+id)}
 const a=t.closest('[data-act]')?.dataset.act;if(a==='book')return bookModal();if(a==='login')return loginModal();
 if(a==='logout'){addLog('Đăng xuất','Khách hàng',me()?.phone||'');S.me=null;save();toast('Đã đăng xuất');location.hash='home';return render('home')}
 const cq=t.closest('[data-cq]')?.dataset.cq;if(cq){if(cq==='all')S.cart=[];else{const[i,d]=cq.split(':');if(d==='x')S.cart.splice(+i,1);else{S.cart[+i].n+=+d;if(S.cart[+i].n<1)S.cart.splice(+i,1)}}save();cartFab();return cartModal()}
 const ct=t.closest('[data-cat]');if(ct){cat=ct.dataset.cat;return render('menu')}
 const pc=t.closest('[data-pc]');if(pc){postCat=pc.dataset.pc;postPage=1;return render('posts')}
 const pp=t.closest('[data-pp]');if(pp){postPage=+pp.dataset.pp;return render('posts')}
 const bp=t.closest('[data-bkp]');if(bp){bkPage=+bp.dataset.bkp;return render('booking')}
 const cn=t.closest('[data-cancel]');if(cn)return cancelModal(+cn.dataset.cancel);
 const pt=t.closest('[data-pt]');if(pt){profTab=pt.dataset.pt;return render('profile')}
 const iv=t.closest('[data-inv]');if(iv)return openModal(invoiceDetail(S.invoices.find(v=>v.id===+iv.dataset.inv)));
});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('[data-item],[data-pt]'))e.target.click()});
$('#who').onclick=()=>me()?(location.hash='profile'):loginModal();
$('#burger').onclick=()=>$('#cnav').classList.toggle('open');
$('#cartfab').onclick=cartModal;
$('#fab').onclick=()=>{$('#chat').classList.toggle('hide');if(!chatInit){chatInit=true;chatReset()}$('#chatIn').focus()};
$('#chatClose').onclick=()=>$('#chat').classList.add('hide');$('#chatReset').onclick=chatReset;
$('#quick').onclick=e=>{const b=e.target.closest('button');if(b)userSay(b.textContent)};
$('#chatForm').onsubmit=e=>{e.preventDefault();const v=$('#chatIn').value.trim();if(v){userSay(v);$('#chatIn').value=''}};
return{render,cartFab};
})();
