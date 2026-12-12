/* Lẩu cay Má La – dữ liệu mẫu & tiện ích dùng chung */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const vnd=n=>Math.round(n).toLocaleString('vi-VN')+'đ';
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dmy=s=>{const d=new Date(s);return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()}`};
const dmyhm=s=>{const d=new Date(s);return `${pad(d.getHours())}:${pad(d.getMinutes())} ${dmy(s)}`};
const ic=n=>`<svg class="ic"><use href="#i-${n}"/></svg>`;
const parseYMD=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
let _seed=20260,_uid=0;const rnd=()=>(_seed=(_seed*16807)%2147483647)/2147483647;
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));const pick=a=>a[Math.floor(rnd()*a.length)];

/* ---------- Ảnh món vẽ bằng SVG ---------- */
const CAT_COL={'Combo':['#7a1616','#f2b632'],'Món sống':['#f7e3dc','#d9534f'],'Món chín':['#fbecd0','#c9781e'],'Nước lẩu':['#3b1c12','#e0462e'],'Đồ uống':['#e4f1ea','#e98b3a'],'Tráng miệng':['#f2eaf6','#b56fc4']};
function dishSvg(cat,seed=1){
 const [bg,ac]=CAT_COL[cat]||CAT_COL['Món chín'];const h=(seed*47)%360;let s='';
 const R=(a,b)=>a+((seed*9301+49297)%233280)/233280*(b-a);
 if(cat==='Nước lẩu'){s=`<circle cx="100" cy="100" r="78" fill="#2a2a2a"/><circle cx="100" cy="100" r="68" fill="${ac}"/><path d="M100 32a34 34 0 0 1 0 68a34 34 0 0 0 0 68a68 68 0 0 0 0-136z" fill="#f0b23a"/>`;
  for(let i=0;i<9;i++){const a=i*0.7+seed,r=20+((i*13+seed)%40);s+=`<circle cx="${100+Math.cos(a)*r}" cy="${100+Math.sin(a)*r}" r="${3+i%3}" fill="${i%2?'#7cc46a':'#ffe9c2'}"/>`}
  s+=`<path d="M70 26q6-12 0-22M100 22q6-12 0-22M130 26q6-12 0-22" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none"/>`}
 else if(cat==='Đồ uống'){s=`<ellipse cx="100" cy="170" rx="46" ry="8" fill="#0002"/><path d="M62 50h76l-10 118a8 8 0 0 1-8 7H80a8 8 0 0 1-8-7z" fill="#fff" fill-opacity=".7" stroke="#0002"/><path d="M66 82h68l-7 84a6 6 0 0 1-6 5H79a6 6 0 0 1-6-5z" fill="hsl(${h},70%,58%)"/><circle cx="118" cy="66" r="18" fill="#f6c34a" stroke="#e39a1a" stroke-width="3"/><path d="M112 20l-10 120" stroke="#c0392b" stroke-width="5"/>`}
 else if(cat==='Tráng miệng'){s=`<ellipse cx="100" cy="132" rx="70" ry="22" fill="#fff"/><path d="M30 130q70 70 140 0z" fill="#fff" stroke="#0001"/><circle cx="78" cy="110" r="26" fill="hsl(${h},60%,85%)"/><circle cx="118" cy="104" r="28" fill="#fff8e7"/><circle cx="100" cy="86" r="22" fill="hsl(${(h+60)%360},55%,78%)"/><circle cx="104" cy="70" r="6" fill="#c0392b"/>`}
 else if(cat==='Combo'){s=`<rect x="18" y="38" width="164" height="124" rx="16" fill="#5a3418"/><rect x="26" y="46" width="148" height="108" rx="12" fill="#7a4a24"/><circle cx="70" cy="90" r="30" fill="#e0462e"/><circle cx="70" cy="90" r="22" fill="#f0b23a" fill-opacity=".8"/>`;
  for(let i=0;i<5;i++)s+=`<ellipse cx="${118+i*9}" cy="${78+i*4}" rx="22" ry="8" fill="#f2a9a0" stroke="#fff" stroke-width="2" transform="rotate(-20 ${118+i*9} ${78+i*4})"/>`;
  s+=`<circle cx="60" cy="136" r="9" fill="#7cc46a"/><circle cx="80" cy="138" r="8" fill="#ffe08a"/><circle cx="150" cy="134" r="10" fill="#fff"/>`}
 else{s=`<ellipse cx="100" cy="108" rx="82" ry="72" fill="#fff" stroke="#0001" stroke-width="2"/><ellipse cx="100" cy="106" rx="66" ry="56" fill="#fbf7f2"/>`;
  const raw=cat==='Món sống';for(let i=0;i<6;i++){const x=58+i*15,y=86+((i*17+seed)%30);
   s+=raw?`<ellipse cx="${x}" cy="${y}" rx="26" ry="10" fill="${i%2?'#e98b86':'#f4b2a8'}" stroke="#fff" stroke-width="3" transform="rotate(${-30+i*8} ${x} ${y})"/>`
   :`<rect x="${x-14}" y="${y-10}" width="28" height="22" rx="9" fill="${i%2?'#d98a2b':'#e9a94a'}" transform="rotate(${i*15} ${x} ${y})"/>`}
  s+=`<circle cx="140" cy="140" r="8" fill="#7cc46a"/><circle cx="62" cy="140" r="6" fill="#e0462e"/>`}
 return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="200" fill="${bg}"/>${s}</svg>`;
}
/* Ảnh món tạo bằng ChatGPT (img/p*.jpg, img/c*.jpg); món mới thêm sau dùng ảnh minh họa SVG */
const photoOf=p=>p.items?(p.id>=1&&p.id<=4?'img/c'+p.id+'.jpg':null):(p.id>=1&&p.id<=26?'img/p'+p.id+'.jpg':null);
const imgOf=p=>p.img?`<img src="${esc(p.img)}" alt="">`:photoOf(p)?`<img src="${photoOf(p)}" alt="${esc(p.name||'')}" loading="lazy">`:dishSvg(p.cat||'Combo',p.id);
const POST_IMG={1:'post1',2:'post2',3:'post3',4:'post4',5:'post5',6:'post6'};
const postImg=p=>p.imgs?.[0]?`<img src="${esc(p.imgs[0])}" alt="">`:POST_IMG[p.id]?`<img src="img/${POST_IMG[p.id]}.jpg" alt="${esc(p.title)}" loading="lazy">`:dishSvg(['Nước lẩu','Combo','Món sống','Tráng miệng','Món chín'][p.id%5],p.id+3);

/* ---------- Dữ liệu gốc ---------- */
const CATS=['Nước lẩu','Món sống','Món chín','Đồ uống','Tráng miệng'];
const P0=[
 ['Lẩu Thái chua cay','Nước lẩu',189000,'Nước dùng tôm yum chua cay, sả, lá chanh, nấm rơm.'],
 ['Lẩu nấm thiên nhiên','Nước lẩu',169000,'Hầm từ 7 loại nấm và rau củ, ngọt thanh, hợp người ăn chay.'],
 ['Lẩu Má La Tứ Xuyên','Nước lẩu',199000,'Món đặc trưng của quán: cay tê với hoa tiêu, ớt khô và mỡ bò.'],
 ['Lẩu riêu cua bắp bò','Nước lẩu',219000,'Riêu cua đồng, cà chua, đậu rán, chuẩn vị Hà Nội.'],
 ['Lẩu xương hầm','Nước lẩu',159000,'Xương ống hầm 12 tiếng, nước trong và ngọt tự nhiên.'],
 ['Ba chỉ bò Mỹ','Món sống',129000,'Thái mỏng, vân mỡ đều, nhúng 10 giây là chín.'],
 ['Bắp bò hoa','Món sống',119000,'Gân giòn sần sật, thái lát mỏng.'],
 ['Tôm sú tươi','Món sống',149000,'Tôm sú loại 1, bóc vỏ chừa đuôi.'],
 ['Mực ống','Món sống',139000,'Mực ống khứa vảy rồng, giòn ngọt.'],
 ['Nấm kim châm','Món sống',39000,'Nấm kim châm Hàn Quốc.'],
 ['Rau tổng hợp','Món sống',49000,'Cải cúc, rau muống, cải thảo, ngô ngọt.'],
 ['Đậu phụ non','Món sống',29000,'Đậu phụ non mềm mịn.'],
 ['Viên thả lẩu thập cẩm','Món sống',69000,'Bò viên, cá viên, phô mai viên.'],
 ['Gà rang muối','Món chín',159000,'Gà ta rang muối hạt tiêu, da giòn.'],
 ['Khoai tây chiên','Món chín',49000,'Khoai tây Bỉ chiên giòn, kèm sốt.'],
 ['Nem rán Hà Nội','Món chín',79000,'Nem cuốn thịt, mộc nhĩ, chiên vàng.'],
 ['Sườn nướng mật ong','Món chín',179000,'Sườn non nướng than, sốt mật ong.'],
 ['Mì xào hải sản','Món chín',99000,'Mì trứng xào tôm mực, rau cải.'],
 ['Trà đào cam sả','Đồ uống',45000,'Trà đen, đào miếng, cam và sả tươi.'],
 ['Trà tắc','Đồ uống',25000,'Trà xanh, tắc tươi, mật ong.'],
 ['Coca-Cola','Đồ uống',25000,'Lon 330ml.'],
 ['Bia Hà Nội','Đồ uống',30000,'Chai 450ml ướp lạnh.'],
 ['Nước ép dưa hấu','Đồ uống',45000,'Ép tươi, không đường.'],
 ['Chè khúc bạch','Tráng miệng',39000,'Khúc bạch sữa, hạnh nhân, vải.'],
 ['Kem dừa','Tráng miệng',45000,'Kem dừa trong trái dừa non.'],
 ['Bánh flan','Tráng miệng',25000,'Flan caramel mềm mịn.']];

function seed(){
 _seed=20260;_uid=0;const now=new Date();const D=(n,h=12,m=0)=>{const d=new Date(now);d.setDate(d.getDate()-n);d.setHours(h,m,0,0);if(n>=0&&d>now)d.setDate(d.getDate()-1);return d.toISOString()};
 const products=P0.map((p,i)=>({id:i+1,code:'SP'+String(i+1).padStart(3,'0'),name:p[0],cat:p[1],price:p[2],desc:p[3],status:i===22?'Ngừng kinh doanh':'Kinh doanh',created:D(200-i)}));
 const combos=[
  {id:1,code:'CB001',name:'Combo Đôi bạn',price:459000,desc:'Cho 2 người: 1 nồi lẩu Thái, ba chỉ bò, rau, 2 trà tắc.',status:'Kinh doanh',items:[[1,1],[6,1],[11,1],[20,2]]},
  {id:2,code:'CB002',name:'Combo Gia đình 4 người',price:899000,desc:'Lẩu riêu cua, bò, tôm, viên thả lẩu, rau, 4 đồ uống.',status:'Kinh doanh',items:[[4,1],[6,1],[8,1],[13,1],[11,2],[19,4]]},
  {id:3,code:'CB003',name:'Combo Hải sản',price:699000,desc:'Lẩu Thái, tôm sú, mực ống, nấm kim châm, rau.',status:'Kinh doanh',items:[[1,1],[8,1],[9,1],[10,2],[11,2]]},
  {id:4,code:'CB004',name:'Combo Má La cay nồng',price:549000,desc:'Lẩu Má La Tứ Xuyên, bắp bò hoa, đậu phụ, bia.',status:'Kinh doanh',items:[[3,1],[7,2],[12,1],[22,2]]}];
 const pv=[{id:1,code:'BOMY20',name:'Giảm 20% Ba chỉ bò Mỹ',pct:20,pid:6,qty:120,from:D(10),to:D(-20),status:'Hoạt động'},
  {id:2,code:'THAI15',name:'Lẩu Thái giảm 15%',pct:15,pid:1,qty:80,from:D(5),to:D(-25),status:'Hoạt động'},
  {id:3,code:'TRADAO10',name:'Trà đào giảm 10%',pct:10,pid:19,qty:200,from:D(3),to:D(-30),status:'Hoạt động'},
  {id:4,code:'FLAN30',name:'Bánh flan giảm 30%',pct:30,pid:26,qty:0,from:D(60),to:D(30),status:'Không hoạt động'}];
 const iv=[{id:1,code:'MALA10',name:'Giảm 10% hóa đơn từ 500K',pct:10,min:500000,qty:300,from:D(20),to:D(-40),status:'Hoạt động'},
  {id:2,code:'WELCOME',name:'Khách mới giảm 15%',pct:15,min:300000,qty:150,from:D(40),to:D(-60),status:'Hoạt động'},
  {id:3,code:'HAPPY20',name:'Tiệc lớn giảm 20% từ 2 triệu',pct:20,min:2000000,qty:40,from:D(15),to:D(-15),status:'Hoạt động'},
  {id:4,code:'TET2026',name:'Ưu đãi Tết',pct:12,min:400000,qty:0,from:D(320),to:D(290),status:'Hết hạn'}];
 const areas=['Sảnh chính','Cửa sổ','Phòng VIP','Sân vườn'];const tables=[];
 for(let i=1;i<=20;i++)tables.push({id:i,name:'Bàn '+i,area:i>16?'Phòng VIP':areas[(i-1)%2===0?0:i%3===0?3:1],floor:i>10?2:1,cap:i>16?10:[2,4,4,6,8][i%5],status:'Trống',created:D(300)});
 [3,7,8,12,15].forEach(i=>tables[i-1].status='Đang phục vụ');[5,11].forEach(i=>tables[i-1].status='Đã đặt');tables[19].status='Bảo trì';
 const ho=['Nguyễn','Trần','Lê','Phạm','Hoàng','Vũ','Đặng','Bùi','Đỗ','Ngô'],dem=['Minh','Thu','Gia','Ngọc','Văn','Thị','Đức','Hải','Bảo','Khánh'],ten=['Anh','Hà','Linh','Nam','Huy','Trang','Tuấn','Mai','Long','Vy','Dũng','Phương'];
 const strip=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase();
 const customers=[{id:1,name:'Nguyễn Minh Anh',phone:'0912345678',email:'minhanh@gmail.com',gender:'Nữ',dob:'2001-05-14',created:D(180),points:0,status:'Hoạt động',pw:'123456'}];
 for(let i=2;i<=36;i++){const g=rnd()<.5?'Nam':'Nữ';const n=`${pick(ho)} ${pick(dem)} ${pick(ten)}`;customers.push({id:i,name:n,phone:'09'+ri(10000000,99999999),email:strip(n.split(' ').pop())+i+'@gmail.com',gender:g,dob:`${ri(1975,2005)}-${pad(ri(1,12))}-${pad(ri(1,28))}`,created:D(ri(1,300)),points:0,status:rnd()<.9?'Hoạt động':'Không hoạt động',pw:'123456'})}
 const roles=['Admin','Lễ tân','Lễ tân','Phục vụ','Phục vụ','Phục vụ','Phục vụ','Bếp','Bếp','Bếp','Phục vụ','Lễ tân'];
 const staff=roles.map((r,i)=>{const n=`${pick(ho)} ${pick(dem)} ${pick(ten)}`;return{id:i+1,username:i?strip(n.split(' ').pop())+(i+1):'admin',name:i?n:'Lê Xuân Bách',role:r,gender:rnd()<.5?'Nam':'Nữ',phone:'09'+ri(10000000,99999999),email:(i?strip(n.split(' ').pop())+(i+1):'admin')+'@malahotpot.vn',created:D(ri(30,400)),status:i===10?'Đã khóa':'Hoạt động'}});
 const pays=['Tiền mặt','Chuyển khoản','Ví điện tử'];const invoices=[];let iid=1;
 for(let d=95;d>=0;d--){const n=ri(3,8)+(new Date(D(d)).getDay()%6===0?3:0);for(let k=0;k<n;k++){
  const hr=pick([11,11,12,12,12,13,17,18,18,19,19,19,20,20,21]),mn=ri(0,59),items=[],used=new Set();
  const nItems=ri(3,7);for(let j=0;j<nItems;j++){let p=rnd()<.15?null:pick(products);if(p&&!used.has(p.id)){used.add(p.id);items.push({kind:'p',id:p.id,name:p.name,cat:p.cat,price:p.price,qty:p.cat==='Đồ uống'?ri(1,3):ri(1,3)})}}
  if(rnd()<.35){const c=pick(combos.slice(0,3));items.push({kind:'c',id:c.id,name:c.name,cat:'Combo',price:c.price,qty:1})}
  const sub=items.reduce((s,x)=>s+x.price*x.qty,0);const v=sub>=500000&&rnd()<.3?pick(iv.slice(0,2)):null;const disc=v&&sub>=v.min?Math.round(sub*v.pct/100):0;
  const svc=Math.round((sub-disc)*.05),vat=Math.round((sub-disc+svc)*.08);const cust=rnd()<.7?ri(1,36):null;
  if(d===0&&hr*60+mn>now.getHours()*60+now.getMinutes())continue;const st=rnd()<.04?'Đã hủy':'Đã thanh toán';
  invoices.push({id:iid,code:'HD'+String(iid).padStart(5,'0'),type:rnd()<.45?'Online':'Tại quầy',table:ri(1,19),time:D(d,hr,mn),items,sub,disc,voucher:disc?v.code:'',svc,vat,total:sub-disc+svc+vat,status:st,pay:st==='Đã thanh toán'?pick(pays):'',cust});iid++}}
 const waiters=staff.filter(s=>s.role==='Phục vụ'&&s.status==='Hoạt động').map(s=>s.id);const ST=['Đã phục vụ','Đã phục vụ','Hoàn thành','Đang làm','Đã order','Đã order'];
 const mkItem=(p,st,min)=>({u:'i'+(++_uid),kind:'p',id:p.id,name:p.name,cat:p.cat,price:p.price,qty:p.cat==='Nước lẩu'?1:ri(1,3),st,ot:new Date(now-min*6e4).toISOString(),by:null});
 [3,7,8,12,15].forEach((t,j)=>{const ci=ri(25,95);const ps=[pick(products.slice(0,5)),pick(products.slice(5,9)),pick(products.slice(9,13)),pick(products.slice(13,18)),pick(products.slice(18,23))];
  const its=ps.map((p,k)=>mkItem(p,j===3?'Đã order':ST[(k+j)%6],ci-5-k*4));const c=j<3?customers[ri(1,35)]:j===3?customers[0]:null;
  invoices.push({id:iid,code:'HD'+String(iid).padStart(5,'0'),type:j===3||j===1?'Online':'Tại quầy',table:t,tables:[t],time:new Date(now-ci*6e4).toISOString(),checkin:new Date(now-ci*6e4).toISOString(),items:j===3?its.slice(0,1):its,sub:0,disc:0,voucher:'',svc:0,vat:0,total:0,status:'Đang phục vụ',pay:'',cust:c?.id||null,name:c?.name||'Khách vãng lai',phone:c?.phone||'',guests:[4,2,6,4,3][j],staff:[waiters[0],waiters[1],waiters[0],null,waiters[2]][j],note:j===3?'Món đặt trước: 2× Ba chỉ bò Mỹ, 1× Combo Đôi bạn, 2× Trà tắc':'',noteDone:j!==3});recalc(invoices[invoices.length-1]);iid++});
 invoices.forEach(v=>{if(v.cust&&v.status==='Đã thanh toán')customers[v.cust-1].points+=Math.floor(v.total/10000)});
 const bookings=[];const freeT=[1,2,4,6,9,10,13,14,16,17,18,19];
 for(let i=1;i<=20;i++){const c=customers[i<=4?0:ri(1,35)];const off=ri(-4,6)||1;const st=off<0?pick(['Đã thanh toán','Đã thanh toán','Đã hủy','Không đến']):pick(['Chờ xác nhận','Đã xác nhận']);const g=ri(2,10);
  const tb=st==='Chờ xác nhận'||st==='Đã hủy'?[]:[(freeT.map(id=>tables[id-1]).filter(t=>t.cap>=g).sort((a,b)=>a.cap-b.cap)[ri(0,1)]||tables[16]).id];
  bookings.push({id:i,code:'DB'+String(1000+i),cust:c.id,name:c.name,phone:c.phone,date:ymd(new Date(D(-off))),time:pick(['11:30','12:00','18:00','18:30','19:00','19:30','20:00']),guests:g,note:'',table:tb[0]||null,tables:tb,status:st,created:D(Math.max(off<0?-off+1:1,1),ri(8,22))})}
 const td=ymd(now),add=(o)=>bookings.push({id:bookings.length+1,code:'DB'+(1001+bookings.length),created:D(1,15),note:'',...o,table:o.tables[0]||null});
 add({cust:customers[5].id,name:customers[5].name,phone:customers[5].phone,date:td,time:'18:30',guests:6,tables:[5],status:'Đã xác nhận',note:'Sinh nhật, cần chuẩn bị nến'});
 add({cust:customers[8].id,name:customers[8].name,phone:customers[8].phone,date:td,time:'19:00',guests:4,tables:[11],status:'Đã xác nhận'});
 add({cust:customers[11].id,name:customers[11].name,phone:customers[11].phone,date:td,time:'19:30',guests:3,tables:[],status:'Chờ xác nhận',note:'Món đặt trước: 1× Lẩu Thái chua cay, 2× Bắp bò hoa'});
 add({cust:customers[14].id,name:customers[14].name,phone:customers[14].phone,date:td,time:'12:00',guests:8,tables:[],status:'Chờ xác nhận',note:'Có 2 trẻ em'});
 add({cust:1,name:customers[0].name,phone:customers[0].phone,date:td,time:pad(new Date(invoices[invoices.length-2].time).getHours())+':00',guests:4,tables:[12],status:'Đang phục vụ',note:'Món đặt trước: 2× Ba chỉ bò Mỹ, 1× Combo Đôi bạn, 2× Trà tắc'});
 invoices[invoices.length-2].booking=bookings.length;
 const rv=[['Gia đình','Nước lẩu riêu cua đậm đà, bò tươi. Nhân viên rót nước liên tục, bé nhà mình rất thích kem dừa.','Nên đặt bàn trước tối thứ 7 vì rất đông.',[5,5,5,4]],
  ['Bạn bè','Không gian rộng, ngồi 8 người thoải mái. Giá hợp lý so với chất lượng.','Gọi combo gia đình rẻ hơn gọi lẻ.',[5,4,5,5]],
  ['Cặp đôi','Lẩu Thái chua cay vừa miệng, ba chỉ bò thái mỏng chuẩn. Chỗ ngồi cửa sổ view đẹp.','Chọn bàn cửa sổ tầng 2.',[4,5,4,5]],
  ['Đồng nghiệp','Lên món nhanh, đặt bàn online xong đến là có bàn ngay, không phải chờ.','',[5,4,4,4]],
  ['Gia đình','Đồ ăn ổn, hơi đông nên phục vụ có lúc chậm. Nhìn chung vẫn sẽ quay lại.','Đi trước 18h để tránh giờ cao điểm.',[3,4,4,4]],
  ['Bạn bè','Lẩu Tứ Xuyên cay tê đúng điệu, nước chấm ngon. Bia lạnh.','',[4,5,4,4]],
  ['Một mình','Đi ăn một mình vẫn được phục vụ chu đáo, có suất nhỏ.','',[5,4,5,4]],
  ['Cặp đôi','Chè khúc bạch tráng miệng rất ngon, lẩu nấm thanh nhẹ.','Thử lẩu nấm nếu ăn chay.',[5,5,4,5]],
  ['Gia đình','Phòng VIP sạch sẽ, có điều hòa, phù hợp tổ chức sinh nhật.','Báo trước để quán chuẩn bị bánh.',[5,5,5,5]],
  ['Bạn bè','Giá hơi cao với món nướng, còn lẩu thì ổn.','',[4,4,3,4]],
  ['Đồng nghiệp','Thanh toán chuyển khoản QR nhanh gọn, hóa đơn rõ ràng.','',[4,4,4,4]],
  ['Gia đình','Món viên thả lẩu hơi ít. Nhân viên thân thiện.','',[4,3,4,4]],
  ['Bạn bè','Mình chờ hơi lâu dù đã đặt bàn trước.','',[3,4,4,3]],
  ['Cặp đôi','Rất hài lòng, sẽ giới thiệu cho bạn bè!','',[5,5,5,5]]];
 const reviews=rv.map((r,i)=>({id:i+1,cust:ri(2,36),with:r[0],text:r[1],tip:r[2],sc:{dv:r[3][0],da:r[3][1],gt:r[3][2],kg:r[3][3]},status:i>=12?'Chờ duyệt':'Đã duyệt',time:D(ri(1,60),ri(10,21))}));
 reviews[12].status='Chờ duyệt';reviews[13].status='Chờ duyệt';
 const posts=[
  ['Khai trương cơ sở mới tại Cầu Giấy – giảm 20% toàn bộ menu','Khuyến mãi','Mừng cơ sở thứ hai, Má La giảm 20% toàn bộ thực đơn trong tuần đầu khai trương.'],
  ['Bí quyết nấu nước lẩu riêu cua chuẩn vị Hà Nội','Ẩm thực','Gạch cua đồng, cà chua chín và mẻ chua là ba yếu tố làm nên nồi riêu đậm đà.'],
  ['Đêm nhạc acoustic cuối tuần tại Má La','Sự kiện','Mỗi tối thứ 7, ban nhạc acoustic biểu diễn từ 19h30 tại sảnh chính.'],
  ['Má La ra mắt tính năng đặt bàn online và chatbot hỗ trợ','Tin tức','Khách hàng giờ đây có thể đặt bàn, chọn món trước và hỏi đáp với trợ lý ảo 24/7.'],
  ['Combo Gia đình 4 người – ăn no chỉ 899K','Khuyến mãi','Combo mới gồm lẩu riêu cua, bò, tôm, viên thả lẩu và 4 đồ uống.'],
  ['5 loại nước chấm làm nên món lẩu ngon','Ẩm thực','Từ muối tiêu chanh đến sốt sa tế, mỗi loại nước chấm hợp với một kiểu lẩu.'],
  ['Tổ chức sinh nhật tại phòng VIP – tặng bánh kem','Sự kiện','Đặt phòng VIP cho nhóm từ 8 người, Má La tặng bánh kem và trang trí miễn phí.'],
  ['Thông báo giờ mở cửa dịp Tết Dương lịch','Tin tức','Má La mở cửa xuyên Tết từ 9h đến 23h, khách nên đặt bàn trước để giữ chỗ.'],
  ['Lẩu nấm thiên nhiên – lựa chọn thanh đạm cho ngày se lạnh','Ẩm thực','Bảy loại nấm hầm cùng rau củ cho vị ngọt thanh, phù hợp người ăn chay.']
 ].map((p,i)=>({id:i+1,title:p[0],cat:p[1],summary:p[2],content:p[2]+'\n\n'+'Má La luôn mong muốn mang đến trải nghiệm ẩm thực trọn vẹn: nguyên liệu tươi mỗi ngày, nước dùng ninh kỹ và phục vụ tận tình. Đội ngũ bếp của chúng tôi kiểm tra từng mẻ nguyên liệu trước khi đưa lên bàn.\n\nHãy đặt bàn trước qua website hoặc chatbot để được giữ chỗ đẹp và nhận ưu đãi dành riêng cho thành viên. Điểm tích lũy được cộng sau mỗi hóa đơn và có thể dùng cho các lần ghé sau.',author:'Admin',views:ri(120,3200),created:D(i*6+1),status:i===8?'Bản nháp':'Đã xuất bản',imgs:[]}));
 const logs=[];const acts=[['Đăng nhập','Hệ thống'],['Cập nhật sản phẩm','Sản phẩm'],['Xác nhận đặt bàn','Đặt bàn'],['Thanh toán hóa đơn','Hóa đơn'],['Check-in khách','Đặt bàn'],['Duyệt đánh giá','Đánh giá'],['Tạo voucher','Voucher'],['Cập nhật trạng thái món','Bếp']];
 for(let i=0;i<60;i++){const a=pick(acts),s=pick(staff.slice(0,10));logs.push({id:i+1,user:s.username,role:s.role,action:a[0],module:a[1],status:rnd()<.93?'Thành công':'Thất bại',ip:'192.168.1.'+ri(2,90),time:D(Math.floor(i/6),ri(8,22),ri(0,59)),detail:a[0]+' trên module '+a[1]})}
 logs.sort((a,b)=>b.time.localeCompare(a.time));
 return{v:2,products,combos,pv,iv,tables,customers,staff,invoices,bookings,reviews,posts,logs,me:1,cooldown:0,queries:[],dashes:[],aiHist:[]};
}

/* ---------- Kho dữ liệu (lưu trong trình duyệt của người xem) ---------- */
const KEY='mala-demo-v1';let S;
try{S=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){S=null}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const nextId=a=>a.reduce((m,x)=>Math.max(m,x.id),0)+1;
function addLog(action,module,user='admin',status='Thành công',detail=''){S.logs.unshift({id:nextId(S.logs),user,role:user==='admin'?'Admin':'Khách hàng',action,module,status,ip:'192.168.1.10',time:new Date().toISOString(),detail:detail||action});save()}
const custOf=id=>S.customers.find(c=>c.id===id);
const prodOf=id=>S.products.find(p=>p.id===id);
const pvFor=pid=>{const n=new Date().toISOString();return S.pv.find(v=>v.pid===pid&&v.status==='Hoạt động'&&v.qty>0&&v.from<=n&&v.to>=n)};
const finalPrice=p=>{const v=pvFor(p.id);return v?Math.round(p.price*(100-v.pct)/100):p.price};
const comboSum=c=>c.items.reduce((s,[pid,q])=>s+(prodOf(pid)?.price||0)*q,0);


/* ---------- Bảng dữ liệu dùng chung (Admin, Lễ tân) ---------- */
const G={};
function grid(key,o){const st=G[key]||(G[key]={q:'',f:{},sort:o.sort||null,dir:o.dir||-1,page:1,from:'',to:''});
 const dv=r=>ymd(new Date(r[o.date]));
 let rows=o.rows.filter(r=>(!st.q||o.search(r).toLowerCase().includes(st.q.toLowerCase().trim()))&&(o.filters||[]).every(f=>!st.f[f.k]||String(f.get?f.get(r):r[f.k])===st.f[f.k])&&(!o.date||((!st.from||dv(r)>=st.from)&&(!st.to||dv(r)<=st.to))));
 if(st.sort){const c=o.cols.find(c=>c.k===st.sort),g=c?.v||(r=>r[st.sort]);rows.sort((a,b)=>{const x=g(a),y=g(b);return(x>y?1:x<y?-1:0)*st.dir})}
 const per=o.per||8,pages=Math.max(1,Math.ceil(rows.length/per));st.page=Math.min(st.page,pages);const page=rows.slice((st.page-1)*per,st.page*per);
 const lo=Math.max(1,Math.min(st.page-2,pages-4)),nums=[];for(let i=lo;i<=Math.min(pages,lo+4);i++)nums.push(i);
 return `<div class="card"><div class="tools"><div class="q"><label for="g-${key}-q">Tìm kiếm</label><input id="g-${key}-q" data-g="${key}" data-gk="q" value="${esc(st.q)}" placeholder="${esc(o.ph||'Tìm kiếm...')}"></div>
 ${(o.filters||[]).map(f=>`<div><label for="g-${key}-${f.k}">${f.l}</label><select id="g-${key}-${f.k}" data-g="${key}" data-gk="f:${f.k}"><option value="">Tất cả</option>${f.opts.map(x=>`<option ${st.f[f.k]===String(x)?'selected':''}>${esc(x)}</option>`).join('')}</select></div>`).join('')}
 ${o.date?`<div><label for="g-${key}-from">${o.dl||'Từ ngày'}</label><input type="date" id="g-${key}-from" data-g="${key}" data-gk="from" value="${st.from}"></div><div><label for="g-${key}-to">Đến ngày</label><input type="date" id="g-${key}-to" data-g="${key}" data-gk="to" value="${st.to}"></div>`:''}</div>
 <div class="scroll"><table class="t stack"><thead><tr>${o.cols.map(c=>`<th class="${c.sort?'s':''}" ${c.sort?`data-g="${key}" data-sort="${c.k}"`:''}>${c.l}${st.sort===c.k?(st.dir>0?' ▲':' ▼'):''}</th>`).join('')}${o.act?'<th></th>':''}</tr></thead>
 <tbody>${page.map(r=>`<tr>${o.cols.map(c=>`<td>${c.r?c.r(r):esc(r[c.k])}</td>`).join('')}${o.act?`<td><div class="acts">${o.act(r)}</div></td>`:''}</tr>`).join('')}</tbody></table>${page.length?'':'<div class="empty">Không có dữ liệu phù hợp.</div>'}</div>
 <div class="pager"><span>Hiển thị ${page.length} / ${rows.length} bản ghi</span><div><button data-g="${key}" data-pg="${st.page-1}" ${st.page<=1?'disabled':''}>‹ Trước</button>${nums.map(i=>`<button data-g="${key}" data-pg="${i}" class="${i===st.page?'on':''}">${i}</button>`).join('')}<button data-g="${key}" data-pg="${st.page+1}" ${st.page>=pages?'disabled':''}>Sau ›</button></div></div></div>`}
function gridEvents(root,rerender){
 root.addEventListener('input',e=>{const t=e.target;if(!t.dataset.gk||!G[t.dataset.g])return;const st=G[t.dataset.g],k=t.dataset.gk;if(k==='q')st.q=t.value;else if(k.startsWith('f:'))st.f[k.slice(2)]=t.value;else st[k]=t.value;st.page=1;rerender()});
 root.addEventListener('click',e=>{const so=e.target.closest('[data-sort]');if(so){const st=G[so.dataset.g];st.dir=st.sort===so.dataset.sort?-st.dir:1;st.sort=so.dataset.sort;return rerender()}
  const pg=e.target.closest('[data-pg]');if(pg&&!pg.disabled){G[pg.dataset.g].page=+pg.dataset.pg;rerender()}})}

/* ---------- Nghiệp vụ dùng chung: bàn, hóa đơn, món ---------- */
const IST=['Đã order','Đang làm','Hoàn thành','Đã phục vụ','Đã hủy'];
const ist=x=>x.st||'Đã phục vụ';
const tblOf=id=>S.tables.find(t=>t.id===id);
const tIds=v=>v.tables||(v.table?[v.table]:[]);
const tblLabel=v=>tIds(v).map(id=>tblOf(id)?.name||'Bàn '+id).join(', ')||'—';
const staffOf=id=>S.staff.find(s=>s.id===id);
const uid=()=>'i'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
function recalc(v){v.sub=v.items.filter(x=>ist(x)!=='Đã hủy').reduce((s,x)=>s+x.price*x.qty,0);v.svc=Math.round(v.sub*.05);v.vat=Math.round((v.sub+v.svc)*.08);v.total=v.sub+v.svc+v.vat;v.disc=0}
function parseNote(note){return(String(note||'').match(/(\d+)× ([^,]+)/g)||[]).map(m=>{const[,q,n]=m.match(/(\d+)× (.+)/);const nm=n.trim();const p=S.products.find(p=>p.name===nm&&p.status==='Kinh doanh'),c=S.combos.find(c=>c.name===nm&&c.status==='Kinh doanh');return{name:nm,qty:+q,ref:p?{kind:'p',id:p.id}:c?{kind:'c',id:c.id}:null}})}
function newItem(kind,id,qty,by){const x=kind==='p'?prodOf(id):S.combos.find(c=>c.id===id);return{u:uid(),kind,id,name:x.name,cat:kind==='p'?x.cat:'Combo',price:kind==='p'?finalPrice(x):x.price,base:x.price,qty,st:'Đã order',ot:new Date().toISOString(),by}}
const invOfTable=tid=>S.invoices.find(v=>v.status==='Đang phục vụ'&&tIds(v).includes(tid));
function openInvoice(o){const v={id:nextId(S.invoices),code:'HD'+String(nextId(S.invoices)).padStart(5,'0'),table:o.tables[0],tables:o.tables,time:new Date().toISOString(),checkin:new Date().toISOString(),items:[],sub:0,disc:0,voucher:'',svc:0,vat:0,total:0,status:'Đang phục vụ',pay:'',staff:null,noteDone:!o.note,...o};
 S.invoices.push(v);o.tables.forEach(id=>{const t=tblOf(id);if(t)t.status='Đang phục vụ'});return v}
/* Chọn bàn: ưu tiên một bàn vừa đủ, nếu không thì ghép bàn cùng khu vực */
function suggestTables(n,pool){const one=pool.filter(t=>t.cap>=n).sort((a,b)=>a.cap-b.cap)[0];if(one)return[one.id];
 const g={};pool.forEach(t=>{(g[t.area+t.floor]=g[t.area+t.floor]||[]).push(t)});let best=null;
 Object.values(g).forEach(l=>{l.sort((a,b)=>b.cap-a.cap);const pick=[];let s=0;for(const t of l){if(s>=n)break;pick.push(t);s+=t.cap}if(s>=n&&(!best||pick.length<best.length||(pick.length===best.length&&s<best.s))){best=pick;best.s=s}});
 return best?best.map(t=>t.id):[]}
/* Tính tiền: tự chọn voucher hóa đơn có lợi nhất, VAT đồ ăn 8% – đồ uống 10% */
function bill(v){const items=v.items.filter(x=>ist(x)!=='Đã hủy');const sub=items.reduce((s,x)=>s+x.price*x.qty,0);const itemDisc=items.reduce((s,x)=>s+((x.base||x.price)-x.price)*x.qty,0);
 const now=new Date().toISOString();const ok=S.iv.filter(x=>x.status==='Hoạt động'&&x.qty>0&&x.from<=now&&x.to>=now&&sub>=x.min);const vc=ok.sort((a,b)=>b.pct-a.pct)[0]||null;
 const disc=vc?Math.round(sub*vc.pct/100):0,r=sub?(sub-disc)/sub:1,drink=items.filter(x=>x.cat==='Đồ uống').reduce((s,x)=>s+x.price*x.qty,0),food=sub-drink;
 const svc=Math.round((sub-disc)*.05),vf=Math.round((food*r+svc)*.08),vd=Math.round(drink*r*.1);return{items,sub,itemDisc,vc,disc,svc,vf,vd,vat:vf+vd,total:sub-disc+svc+vf+vd}}
function settle(v,pay,given,cashier){const b=bill(v);Object.assign(v,{sub:b.sub,disc:b.disc,voucher:b.vc?.code||'',vname:b.vc?.name||'',svc:b.svc,vat:b.vat,vf:b.vf,vd:b.vd,total:b.total,status:'Đã thanh toán',pay,given:pay==='Tiền mặt'?given:null,paidAt:new Date().toISOString(),cashier});
 v.items=v.items.filter(x=>ist(x)!=='Đã hủy');if(b.vc)b.vc.qty--;if(v.cust&&custOf(v.cust))custOf(v.cust).points+=Math.floor(b.total/10000);
 tIds(v).forEach(id=>{const t=tblOf(id);if(t)t.status='Trống'});const bk=v.booking?S.bookings.find(x=>x.id===v.booking):null;if(bk)bk.status='Đã thanh toán'}

/* ---------- Modal & thông báo ---------- */
function openModal(html,wide){$('#modalRoot').innerHTML=`<div class="modal" id="mdl"><div class="${wide?'wide':''}" role="dialog" aria-modal="true"><button class="x" data-close aria-label="Đóng">${ic('x')}</button>${html}</div></div>`;const f=$('#mdl input,#mdl select,#mdl textarea,#mdl .btn');f&&f.focus()}
function closeModal(){$('#modalRoot').innerHTML=''}
document.addEventListener('click',e=>{if(e.target.id==='mdl'||e.target.closest('[data-close]'))closeModal()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
let _tt;function toast(m,bad){clearTimeout(_tt);$('.toast')?.remove();const t=document.createElement('div');t.className='toast'+(bad?' bad':'');t.textContent=m;document.body.append(t);_tt=setTimeout(()=>t.remove(),2600)}
const stPill=s=>{const m={'Hoạt động':'ok','Kinh doanh':'ok','Đã thanh toán':'ok','Đã duyệt':'ok','Đã xuất bản':'ok','Thành công':'ok','Trống':'ok','Đã xác nhận':'info','Đang phục vụ':'info','Online':'info','Chờ xác nhận':'warn','Chờ duyệt':'warn','Đã đặt':'warn','Bản nháp':'warn','Đã dùng':'warn','Đã hủy':'bad','Không đến':'bad','Từ chối':'bad','Đã khóa':'bad','Thất bại':'bad','Hết hạn':'bad','Không hoạt động':'bad','Ngừng kinh doanh':'bad','Bảo trì':'','Ngừng phục vụ':'','Đã order':'warn','Đang làm':'info','Hoàn thành':'ok','Đã phục vụ':'','Tại quầy':''};return `<span class="pill ${m[s]??''}">${esc(s)}</span>`};
function invoiceDetail(v){const c=v.cust?custOf(v.cust):null,items=v.items.filter(x=>ist(x)!=='Đã hủy'),sv=staffOf(v.staff),cs=staffOf(v.cashier);
 return `<h2 style="font-size:24px">Hóa đơn ${esc(v.code)}</h2>
 <div class="kv"><span>Loại</span><b>${esc(v.type)}</b><span>Bàn</span><b>${esc(tblLabel(v))}</b><span>Thời gian</span><b>${dmyhm(v.paidAt||v.time)}</b><span>Trạng thái</span><div>${stPill(v.status)}</div>${sv?`<span>Nhân viên phục vụ</span><b>${esc(sv.name)}</b>`:''}${cs?`<span>Lễ tân thu ngân</span><b>${esc(cs.name)}</b>`:''}
 <span>Khách hàng</span><b>${c?esc(c.name)+' · '+esc(c.phone)+(c.email?' · '+esc(c.email):''):esc(v.name||'Khách vãng lai')+(v.phone?' · '+esc(v.phone):'')}</b></div>
 <table class="lines"><tr><th>Món</th><th class="n">SL</th><th class="n">Đơn giá</th><th class="n">Giảm</th><th class="n">Thành tiền</th></tr>${items.map(x=>`<tr><td>${esc(x.name)}</td><td class="n">${x.qty}</td><td class="n">${vnd(x.base||x.price)}</td><td class="n">${x.base&&x.base>x.price?'−'+vnd((x.base-x.price)*x.qty):'—'}</td><td class="n">${vnd(x.price*x.qty)}</td></tr>`).join('')}</table>
 <div class="kv"><span>Tạm tính</span><b>${vnd(v.sub)}</b><span>Voucher hóa đơn</span><b>${v.voucher?esc(v.voucher)+' (−'+vnd(v.disc)+')':'Không áp dụng'}</b><span>Phí dịch vụ 5%</span><b>${vnd(v.svc)}</b>${v.vf!=null?`<span>VAT đồ ăn 8%</span><b>${vnd(v.vf)}</b><span>VAT đồ uống 10%</span><b>${vnd(v.vd)}</b>`:''}<span>Tổng VAT</span><b>${vnd(v.vat)}</b><span>Tổng tiền</span><b style="font-size:20px;color:var(--red)">${vnd(v.total)}</b><span>Thanh toán</span><b>${esc(v.pay||'—')}</b>${v.given?`<span>Tiền khách đưa</span><b>${vnd(v.given)}</b><span>Tiền thối lại</span><b>${vnd(v.given-v.total)}</b>`:''}</div>`}

if(!S||S.v!==2)S=seed();
