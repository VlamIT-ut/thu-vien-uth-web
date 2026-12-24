{
{
const IC={search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',left:'<path d="m15 18-6-6 6-6"/>',right:'<path d="m9 18 6-6-6-6"/>',bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',refresh:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',hold:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',sliders:'<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4"/>',list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',pin:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',read:'<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',check:'<path d="M20 6 9 17l-5-5"/>'};
const ic=(n,s)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${s?` style="width:${s}px;height:${s}px"`:''}>${IC[n]}</svg>`;
const paint=r=>r.querySelectorAll('[data-i]').forEach(e=>{e.innerHTML=ic(e.dataset.i);e.removeAttribute('data-i')});
const $=s=>document.querySelector(s);
const LN={K:'Kỹ thuật công trình',H:'Hàng hải',V:'Kinh tế vận tải',L:'Logistics','Đ':'Điện – điện tử và CNTT'};
/* Bìa sách: vẽ theo kiểu trình bày của từng nhà xuất bản, thay ảnh chụp khi chưa nối kho dữ liệu bìa */
const CVP={
 khkt:'Nhà xuất bản Khoa học và Kỹ thuật',gd:'Nhà xuất bản Giáo dục Việt Nam',xd:'Nhà xuất bản Xây dựng',
 qg:'Nhà xuất bản Đại học Quốc gia TP. Hồ Chí Minh',ct:'Nhà xuất bản Chính trị quốc gia Sự thật',
 gt:'Nhà xuất bản Giao thông vận tải',tk:'Nhà xuất bản Kinh tế TP. Hồ Chí Minh'};
/* tên sách -> [kiểu bìa, nhà xuất bản hoặc nhãn, hình minh họa, năm] */
const CVB=[
 [/^Bài tập Sức bền/,'gd','gd','beam'],
 [/^Sức bền vật liệu tàu/,'uth','Giáo trình','ship',2021],
 [/^Sức bền vật liệu \(tập bài giảng\)/,'uth','Tập bài giảng','beam',2023],
 [/^Sức bền vật liệu/,'khkt','khkt','beam'],
 [/^Cơ học vật liệu/,'qg','qg','beam'],
 [/^Cơ học kết cấu/,'khkt','khkt','truss'],
 [/^Kết cấu thép/,'khkt','khkt','frame'],
 [/^Kết cấu bê tông/,'xd','xd','frame'],
 [/^Thiết kế cầu|^Kỹ thuật thi công cầu/,'xd','xd','bridge'],
 [/^Vật liệu xây dựng/,'gd','gd','grain'],
 [/^Thí nghiệm vật liệu/,'xd','xd','press'],
 [/^Thủy lực/,'xd','xd','wave'],
 [/^Kinh tế vận tải biển|^Cảng biển/,'gt','gt','ship'],
 [/Luật Hàng hải/,'ct','ct',''],
 [/^Giáo trình Luật/,'uth','Giáo trình','ship',2020],
 [/^Tiếng Anh chuyên ngành/,'uth','Giáo trình','ship',2022],
 [/chuỗi cung ứng|^Logistics/,'tk','tk','box'],
 [/^Quy hoạch giao thông/,'uth','Giáo trình','city',2022],
 [/^Cấu trúc dữ liệu/,'khkt','khkt','graph'],
 [/^Machine Learning/,'khkt','khkt','graph'],
 [/^Tự động hóa/,'gd','gd','gear'],
 [/^Kỹ thuật nền móng|^Phương pháp phần tử/,'thesis','Luận văn','frame'],
 [/^Đánh giá độ bền mỏi dầm|^Phân tích ứng suất/,'thesis','Luận văn thạc sĩ',''],
 [/^Đánh giá độ bền mỏi của mối hàn/,'art','Tạp chí Giao thông vận tải',''],
 [/^Mechanics of Materials|^Structural Analysis/,'en','Pearson','beam',0,'#8a3a1c'],
 [/^Supply Chain/,'en','Pearson','box',0,'#2b4a6f'],
 [/^Strength of Materials/,'en','S. Chand','beam',0,'#9e2a2b'],
 [/^Bridge Engineering/,'en','CRC Press','bridge',0,'#1f4e79']];
const CVI={
 beam:'<path d="M8 34h84M8 38h84"/><path d="M14 38l-5 8h10zM86 38v8"/><path d="M82 46h8"/><path d="M20 16v14M32 16v14M44 16v14M56 16v14M68 16v14M80 16v14"/><path d="M17 26l3 4 3-4M29 26l3 4 3-4M41 26l3 4 3-4M53 26l3 4 3-4M65 26l3 4 3-4M77 26l3 4 3-4"/><path d="M20 16h60"/><path d="M8 52q42 14 84 0" opacity=".55"/>',
 truss:'<path d="M6 44h88M6 44l11-20h66l11 20"/><path d="M17 24l11 20 11-20 11 20 11-20 11 20 11-20"/><path d="M6 44l-3 6h6zM94 44v6"/>',
 frame:'<path d="M14 50V14h72v36M14 32h72M38 14v36M62 14v36"/><path d="M10 50h80"/><path d="M14 14l24 18M38 14l24 18M62 14l24 18" opacity=".5"/>',
 bridge:'<path d="M4 36h92"/><path d="M12 36q38-34 76 0"/><path d="M22 36V22M32 36V15M42 36V11M50 36V10M58 36V11M68 36V15M78 36V22"/><path d="M12 36v14M88 36v14"/><path d="M2 52q8-3 16 0t16 0 16 0 16 0 16 0 16 0" opacity=".55"/>',
 ship:'<path d="M8 36h84l-9 12H18z"/><path d="M24 36V24h30v12M58 36V18h18v18"/><path d="M28 24v-6h8v6M62 18v-5h5v5"/><path d="M2 54q8-3 16 0t16 0 16 0 16 0 16 0 16 0" opacity=".55"/>',
 wave:'<path d="M4 18q12-8 24 0t24 0 24 0 24 0M4 30q12-8 24 0t24 0 24 0 24 0M4 42q12-8 24 0t24 0 24 0 24 0"/><path d="M8 52h84" opacity=".5"/>',
 box:'<path d="M10 50h80M12 50V36h24v14M38 50V36h24v14M64 50V36h24v14M25 36V22h24v14M51 36V22h24v14M38 22V10h24v12"/><path d="M18 36v14M30 36v14M44 36v14M56 36v14M70 36v14M82 36v14" opacity=".45"/>',
 grain:'<circle cx="22" cy="22" r="7"/><circle cx="44" cy="18" r="5"/><circle cx="64" cy="26" r="9"/><circle cx="82" cy="18" r="5"/><circle cx="30" cy="40" r="9"/><circle cx="52" cy="42" r="6"/><circle cx="76" cy="44" r="7"/><circle cx="12" cy="44" r="4"/>',
 graph:'<path d="M16 40L36 18l20 22 18-24 14 26M36 18l38-2M16 40h72" opacity=".6"/><circle cx="16" cy="40" r="3"/><circle cx="36" cy="18" r="3"/><circle cx="56" cy="40" r="3"/><circle cx="74" cy="16" r="3"/><circle cx="88" cy="42" r="3"/>',
 gear:'<circle cx="38" cy="30" r="12"/><circle cx="38" cy="30" r="4"/><path d="M38 12v6M38 42v6M20 30h6M50 30h6M25 17l4 4M47 39l4 4M25 43l4-4M47 21l4-4"/><circle cx="70" cy="22" r="8"/><circle cx="70" cy="22" r="2.5"/><path d="M70 10v4M70 30v4M58 22h4M78 22h4"/>',
 press:'<path d="M30 8h40v6H30zM46 14v8h8v-8"/><path d="M38 22h24v22H38z"/><path d="M38 30h24M38 37h24M46 22v22M54 22v22" opacity=".45"/><path d="M24 44h52v5H24zM30 49v6M70 49v6"/><path d="M26 8v41M74 8v41" opacity=".6"/>',
 city:'<path d="M4 20h92M4 40h92M24 6v52M52 6v52M78 6v52"/><path d="M4 30h20M52 30h26M38 6v14M64 40v18" opacity=".5"/><circle cx="52" cy="40" r="4"/>'};
const cvMeta=b=>{for(const r of CVB)if(r[0].test(b.t))return r;return b.ty==='Luận văn'?[0,'thesis','Luận văn','',b.y]:b.ty==='Bài báo'?[0,'art','Bài báo','']:/\(tập bài giảng\)/.test(b.t)?[0,'uth','Tập bài giảng','',b.y]:[0,'ph','','']};
const cvPerson=a=>(a||'').replace(/\s*\(chủ biên\)/,'').replace(/,\s*(Pearson|NXB.*)$/,'');
const cover=(b)=>{
 const [,s,p,ill,yr,col]=cvMeta(b);const art=ill&&CVI[ill]?`<svg class="cvi" viewBox="0 0 100 60" preserveAspectRatio="xMidYMid meet">${CVI[ill]}</svg>`:'';
 const t=b.t.replace(/,\s*10th ed\./,'');const au=cvPerson(b.a);const pub=CVP[p]||p;
 const vol=(b.t.match(/tập (\d)/i)||[])[1];
 let h;
 /* chưa có ảnh bìa: bìa màu thương hiệu với logo trường, không gán cho nhà xuất bản nào */
 if(s==='ph')h=`<img class="cvlg" src="assets/img/logo.png" alt=""><div class="ct">${t}</div><div class="ca">${au}</div>`;
 else if(s==='uth')h=`<div class="cvh">Trường Đại học Giao thông vận tải TP. Hồ Chí Minh</div><div class="cvl">${p}</div><div class="ct">${t.replace(/\s*\(tập bài giảng\)/,'')}</div>${art}<div class="ca">${au}</div><div class="cvf">TP. Hồ Chí Minh, ${yr||b.y||2022}</div>`;
 else if(s==='thesis')h=`<div class="cvh">Bộ Giao thông vận tải<br>Trường Đại học Giao thông vận tải TP. Hồ Chí Minh</div><div class="ca">${/^Luận văn/.test(au)?'':au}</div><div class="cvl">${p}</div><div class="ct">${t}</div><div class="cvf">TP. Hồ Chí Minh, ${b.y||(b.a||'').match(/\d{4}/)?.[0]||2024}</div>`;
 else if(s==='art')h=`<div class="cvh">${p}</div><div class="ct">${t}</div><div class="ca">${au}</div><div class="cvx"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>`;
 else if(s==='en')h=`<div class="cvtop">${art}</div><div class="ct">${t}</div><div class="cve">${/10th/.test(b.t)?'Tenth edition':''}</div><div class="ca">${au}</div><div class="cvf">${pub}</div>`;
 else if(s==='ct')h=`<div class="cvr"></div><div class="ct">${t}</div><div class="cvr"></div><div class="cvf">${pub}</div>`;
 else h=`<div class="ca">${au}</div>${s==='gd'?'<div class="cvl">Giáo trình</div>':''}<div class="ct">${t.replace(/,\s*tập \d/,'')}</div>${vol?`<div class="cvv">Tập ${vol}</div>`:''}<div class="cvart">${art}</div><div class="cvf">${pub}</div>`;
 return `<div class="cv s-${s}"${col?` style="--cc:${col}"`:''} aria-hidden="true">${h}</div>`};
/* Gợi ý cho bạn: theo học phần đang học, theo ngành, theo sách đã mượn */
const REC=[
 {k:'Học phần kỳ này',b:[
  {t:'Bài tập Sức bền vật liệu',a:'Bùi Trọng Lựu, Nguyễn Văn Vượng',w:'Sức bền vật liệu 1, giảng viên đưa vào học liệu',s:['ok','Có sẵn']},
  {t:'Sức bền vật liệu (tập bài giảng)',a:'ThS. Trần Minh Tú',w:'Sức bền vật liệu 1, tập bài giảng của lớp',s:['on','Mượn trực tuyến'],y:2023},
  {t:'Cơ học kết cấu, tập 1',a:'Lều Thọ Trình',w:'Cơ học kết cấu 1, giáo trình chính',s:['ok','Có sẵn']},
  {t:'Thí nghiệm vật liệu xây dựng',a:'Phạm Duy Hữu',w:'Vật liệu xây dựng, dùng cho buổi thí nghiệm',s:['warn','Đã được mượn hết']},
  {t:'Strength of Materials',a:'R. K. Rajput',w:'Sức bền vật liệu 1, tham khảo tiếng Anh',s:['ok','Có sẵn']}]},
 {k:'Ngành Kỹ thuật xây dựng',b:[
  {t:'Kết cấu bê tông cốt thép',a:'Phan Quang Minh',w:'Học ở học kỳ 2 năm thứ ba',s:['ok','Có sẵn']},
  {t:'Kết cấu thép',a:'Phạm Văn Hội',w:'Học ở học kỳ 2 năm thứ ba',s:['ok','Có sẵn']},
  {t:'Mechanics of Materials, 10th ed.',a:'R. C. Hibbeler, Pearson',w:'Mới về kho ngoại văn',s:['ok','Có sẵn']},
  {t:'Đánh giá độ bền mỏi của mối hàn trong kết cấu cầu thép',a:'Nguyễn Hữu Thuấn, Phạm Văn Hệ',w:'Bài báo mới của giảng viên trong khoa',s:['on','Mượn trực tuyến']},
  {t:'Thiết kế cầu bê tông cốt thép',a:'Nguyễn Viết Trung',w:'Sinh viên trong ngành mượn nhiều tháng này',s:['ok','Có sẵn']}]},
 {k:'Từ sách bạn đã mượn',b:[
  {t:'Cơ học vật liệu',a:'Đỗ Kiến Quốc (chủ biên)',w:'Người mượn Sức bền vật liệu thường mượn kèm',s:['ok','Có sẵn']},
  {t:'Cơ học kết cấu, tập 2',a:'Lều Thọ Trình',w:'Phần tiếp theo của cuốn bạn đang mượn',s:['ok','Có sẵn']},
  {t:'Phân tích ứng suất dầm thép tổ hợp chịu tải trọng động',a:'Võ Thanh Phong',w:'Luận văn cùng chủ đề Sức bền vật liệu',s:['on','Mượn trực tuyến'],y:2024},
  {t:'Vật liệu xây dựng',a:'Phùng Văn Lự',w:'Người mượn Thí nghiệm vật liệu xây dựng thường mượn kèm',s:['ok','Có sẵn']},
  {t:'Thủy lực công trình',a:'Nguyễn Cảnh Cầm',w:'Cùng kệ với Thiết kế cầu bê tông cốt thép',s:['ok','Có sẵn']}]}];


/* ===== sách đang mượn: một bảng dùng chung cho trang chủ và trang tài khoản ===== */
/* "hôm nay" của bản mẫu, khớp với dữ liệu mẫu (đặt mượn nhận trước 17/12/2026) */
const HOM_NAY=new Date(2026,11,15);
const GH=7; /* gia hạn tối đa 7 ngày, và chỉ khi còn trong 7 ngày trước hạn trả */
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const iso=x=>`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,'0')}-${String(x.getDate()).padStart(2,'0')}`;
const fd=s=>{const x=pd(s);return `${String(x.getDate()).padStart(2,'0')}/${String(x.getMonth()+1).padStart(2,'0')}/${x.getFullYear()}`};
const plus=(s,n)=>{const x=pd(s);x.setDate(x.getDate()+n);return iso(x)};
const dleft=s=>Math.round((pd(s)-HOM_NAY)/864e5);
const L2=[{t:'Sức bền vật liệu',a:'Lê Ngọc Hồng',d:'2026-12-19',r:0},{t:'Structural Analysis',a:'R. C. Hibbeler',d:'2026-12-21',r:1},{t:'Cơ học kết cấu, tập 1',a:'Lều Thọ Trình',d:'2026-12-12',r:0},{t:'Thủy lực công trình',a:'Nguyễn Cảnh Cầm',d:'2026-12-18',r:0,lock:'Có 2 người đang đặt chỗ cuốn này nên không gia hạn được.'},{t:'Kinh tế vận tải biển',a:'Phạm Văn Cương',d:'2027-01-16',r:0}];
/* trạng thái: o là thứ tự "cần xử lý trước" */
const LST={qh:{n:'Quá hạn',c:'warn',o:0},sd:{n:'Sắp đến hạn',c:'due',o:1},ch:{n:'Còn hạn',c:'ok',o:2}};
const stOf=l=>{const n=dleft(l.d);return n<0?'qh':n<=GH?'sd':'ch'};
const stTxt=l=>{const n=dleft(l.d),k=stOf(l);return k==='qh'?`Quá hạn ${-n} ngày`:k==='sd'?(n?`Sắp đến hạn, còn ${n} ngày`:'Đến hạn hôm nay'):`Còn hạn, còn ${n} ngày`};
/* lý do không gia hạn được; chuỗi rỗng là gia hạn được */
const noRen=l=>{const n=dleft(l.d);if(n<0)return 'Đã quá hạn, không gia hạn được. Mang sách đến quầy để trả.';if(l.lock)return l.lock;if(l.r>=1)return 'Đã gia hạn 1 lần, không gia hạn thêm được.';if(n>GH)return `Chưa đến thời gian gia hạn. Gia hạn được từ ngày ${fd(plus(l.d,-GH))}.`;return ''};
const RULE='Gia hạn tối đa 7 ngày, chỉ khi còn trong 7 ngày trước hạn trả.';
const LV={};
const renF=(id,i,l)=>{const lo=plus(l.d,1),hi=plus(l.d,GH);return `<form class="rn" data-rn="${i}"><label class="rn-l" for="rn-${id}-${i}">Ngày trả mới</label><div class="rn-r"><input class="inp" type="date" id="rn-${id}-${i}" name="ngay-tra-moi" min="${lo}" max="${hi}" value="${hi}" required><button class="btn cta sm" type="submit">Xác nhận</button><button class="btn sm" type="button" data-rx="${i}">Hủy</button></div><p class="rn-rule">Chọn từ ${fd(lo)} đến ${fd(hi)}. ${RULE}</p></form>`};
const lRow=(id,{l,i,k})=>{const v=LV[id],w=noRen(l);
 const ren=v.open===i?renF(id,i,l)
  :w?`<p class="rn-why">${w}</p>`:`<div class="rn-r"><button class="btn cta sm" type="button" data-ro="${i}">${ic('refresh',16)}Gia hạn</button><span class="rn-rule">${RULE}</span></div>`;
 return `<tr><td><div class="t1">${l.t}</div><div class="t2">${l.a}</div></td><td><b class="ldue">${fd(l.d)}</b>${ren}</td><td><span class="pill2 ${LST[k].c}">${stTxt(l)}</span></td></tr>`};
const LMAX={loans:3};
/* trang chủ: 3 cuốn cần xử lý trước, gia hạn ngay tại chỗ */
const drawDash=()=>{const v=LV.loans||(LV.loans={f:'all',s:'st',open:-1});
 const rows=L2.map((l,i)=>({l,i,k:stOf(l),w:noRen(l)})).sort((a,b)=>LST[a.k].o-LST[b.k].o||a.l.d.localeCompare(b.l.d));
 $('#loans').innerHTML=rows.length?rows.slice(0,LMAX.loans).map(({l,i,k,w})=>`<li>${cover(l)}<div class="dl-b"><h4>${l.t}</h4><p class="dl-d"><span>Hạn trả</span> <b class="ldue">${fd(l.d)}</b> <span class="pill2 ${LST[k].c}">${stTxt(l)}</span></p>${w&&k!=='qh'?`<p class="rn-why">${w}</p>`:''}</div>${v.open===i?renF('loans',i,l):w?'':`<button class="btn cta sm" type="button" data-ro="${i}">${ic('refresh',16)}Gia hạn</button>`}</li>`).join(''):'<li class="dl-0">Bạn chưa mượn cuốn nào.</li>';
 const od=rows.filter(r=>r.k==='qh');
 $('#dalert').innerHTML=od.length?`<div class="dal" role="status">${ic('bell')}<div><b>Có ${od.length} cuốn quá hạn</b><p>${od.map(r=>r.l.t).join('; ')}</p><p>Mang sách đến quầy để trả. Phí trả muộn tính theo số ngày quá hạn.</p></div><a class="btn sm" href="#ho-tro" data-help="h-muon">Xem quy định trả muộn</a></div>`:''};
const drawLoans=id=>{if(id==='loans')return drawDash();const el=$('#'+id);if(!el)return;const v=LV[id]||(LV[id]={f:'all',s:'st',open:-1});
 const cnt=k=>L2.filter(l=>stOf(l)===k).length;
 const by={st:(a,b)=>LST[a.k].o-LST[b.k].o||a.l.d.localeCompare(b.l.d),st2:(a,b)=>LST[b.k].o-LST[a.k].o||a.l.d.localeCompare(b.l.d),d:(a,b)=>a.l.d.localeCompare(b.l.d)};
 const rows=L2.map((l,i)=>({l,i,k:stOf(l)})).filter(r=>v.f==='all'||r.k===v.f).sort(by[v.s]);
 el.innerHTML=`<div class="lnw-bar"><label class="fld"><span>Lọc theo trạng thái</span><select class="inp" data-lf name="loc-${id}" autocomplete="off"><option value="all">Tất cả (${L2.length})</option>${Object.entries(LST).map(([k,x])=>`<option value="${k}"${v.f===k?' selected':''}>${x.n} (${cnt(k)})</option>`).join('')}</select></label><label class="fld"><span>Sắp xếp</span><select class="inp" data-ls name="sap-xep-${id}" autocomplete="off">${[['st','Trạng thái, cần xử lý trước'],['st2','Trạng thái, còn hạn trước'],['d','Hạn trả gần nhất']].map(([k,n])=>`<option value="${k}"${v.s===k?' selected':''}>${n}</option>`).join('')}</select></label></div>
 <div class="scroll2"><table class="t stack lnt"><thead><tr><th scope="col">Tài liệu</th><th scope="col">Hạn trả</th><th scope="col">Trạng thái</th></tr></thead><tbody>${rows.length?rows.slice(0,LMAX[id]||rows.length).map(r=>lRow(id,r)).join(''):'<tr><td colspan="3" class="nol lnt-empty">Không có sách nào ở trạng thái này.</td></tr>'}</tbody></table></div>`};
const drawAllLoans=()=>{drawLoans('loans');drawLoans('loans2');const lm=$('#lnmore');if(lm)lm.innerHTML=L2.length>LMAX.loans?`<a class="lnk2" href="#tai-khoan">Xem tất cả ${L2.length} sách đang mượn</a>`:'';const b=document.querySelector('#tb-muon em');if(b)b.textContent=L2.length};
['loans','loans2'].forEach(id=>{const el=$('#'+id);if(!el)return;
 el.addEventListener('change',e=>{const v=LV[id];if(e.target.matches('[data-lf]')){v.f=e.target.value;v.open=-1;drawLoans(id);el.querySelector('[data-lf]').focus()}else if(e.target.matches('[data-ls]')){v.s=e.target.value;drawLoans(id);el.querySelector('[data-ls]').focus()}});
 el.addEventListener('click',e=>{const v=LV[id],o=e.target.closest('[data-ro]'),x=e.target.closest('[data-rx]');
  if(o){v.open=+o.dataset.ro;drawLoans(id);el.querySelector(`#rn-${id}-${v.open}`).focus()}
  else if(x){const i=+x.dataset.rx;v.open=-1;drawLoans(id);el.querySelector(`[data-ro="${i}"]`)?.focus()}});
 el.addEventListener('submit',e=>{const f=e.target.closest('[data-rn]');if(!f)return;e.preventDefault();const i=+f.dataset.rn,l=L2[i],inp=f.querySelector('input'),val=inp.value;
  const lo=plus(l.d,1),hi=plus(l.d,GH);
  if(noRen(l)||!val||val<lo||val>hi){inp.setCustomValidity(`Chọn một ngày từ ${fd(lo)} đến ${fd(hi)}.`);inp.reportValidity();inp.addEventListener('input',()=>inp.setCustomValidity(''),{once:true});return}
  l.d=val;l.r++;LV[id].open=-1;drawAllLoans();(el.querySelector('[data-lf]')||$('#lnmore a')||$('#skip')).focus();toast(`Đã gia hạn “${l.t}” đến ngày ${fd(val)}`)});
});
drawAllLoans();

/* arrivals */
const arr=[{t:'Tự động hóa quá trình sản xuất',a:'Nguyễn Duy Anh',l:'Đ',k:'Cơ sở 1, kệ C03',d:'12/12'},{t:'Kinh tế vận tải biển',a:'Phạm Văn Cương',l:'V',k:'Cơ sở 1, kệ D07',d:'11/12'},{t:'Thiết kế cầu bê tông cốt thép',a:'Nguyễn Viết Trung',l:'K',k:'Cơ sở 1, kệ B16',d:'11/12'},{t:'Logistics và quản trị chuỗi cung ứng',a:'Đoàn Thị Hồng Vân',l:'L',k:'Cơ sở 1, kệ D12',d:'10/12'},{t:'Luật Hàng hải Việt Nam và văn bản hướng dẫn',a:'NXB Chính trị quốc gia',l:'H',k:'Quận 12, phòng đọc',d:'09/12'},{t:'Machine Learning cơ bản',a:'Vũ Hữu Tiệp',l:'Đ',k:'Tài liệu số',d:'09/12'},{t:'Quy hoạch giao thông đô thị',a:'Khoa Kinh tế vận tải',l:'V',k:'Cơ sở 1, kệ D02',d:'08/12'}];
/* kệ sách mới về: tên, tác giả, ký hiệu xếp giá; mảng rỗng thì hiện khung báo chưa có sách */
const SHELF=[
 ['Thiết kế cầu bê tông cốt thép','Nguyễn Viết Trung','624.2','N573T'],
 ['Kinh tế vận tải biển','Phạm Văn Cương','387.5','P534C'],
 ['Mechanics of Materials','R. C. Hibbeler','620.112','H624M'],
 ['Tự động hóa quá trình sản xuất','Nguyễn Duy Anh','670.427','N573A'],
 ['Luật Hàng hải Việt Nam','Quốc hội','343.096','L504H'],
 ['Logistics và quản trị chuỗi cung ứng','Đoàn Thị Hồng Vân','658.7','Đ406V'],
 ['Kết cấu thép','Phạm Văn Hội','624.182','P534H'],
 ['Quy hoạch giao thông đô thị','Khoa Kinh tế vận tải','388.4','Q600H'],
 ['Bridge Engineering','W. F. Chen','624.2','C518B'],
 ['Thủy lực công trình','Nguyễn Cảnh Cầm','627','N573C'],
 ['Cơ học kết cấu, tập 1','Lều Thọ Trình','624.171','L259T'],
 ['Vật liệu xây dựng','Phùng Văn Lự','691','P513L']];
$('#shelf').innerHTML=SHELF.length?SHELF.map(([t,a,n1,n2])=>`<li><a href="#tim-kiem" data-q="${t}">${cover({t,a})}<h3>${t}</h3><p>${a}</p><p class="nb-n">${n1} ${n2}</p></a></li>`).join(''):`<li class="nb-0"><span class="cv s-ph" aria-hidden="true"><img class="cvlg" src="assets/img/logo.png" alt=""></span><div><h3>Tháng này chưa có sách mới</h3><p>Thư viện cập nhật khi sách về kệ.</p><a class="lnk2" href="#de-xuat">Đề xuất mua tài liệu</a></div></li>`;
{const s=$('#shelf'),bs=document.querySelectorAll('[data-nb]'),up=()=>{const mx=s.scrollWidth-s.clientWidth;$('#nbnav').hidden=s.clientWidth>0&&mx<=1;bs[0].disabled=s.scrollLeft<=1;bs[1].disabled=s.scrollLeft>=mx-1};
 bs.forEach(b=>b.onclick=()=>s.scrollBy({left:b.dataset.nb*s.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
 s.addEventListener('scroll',up,{passive:true});new ResizeObserver(up).observe(s)}


/* popular */
const pop=[{t:'Sức bền vật liệu',a:'Lê Ngọc Hồng',l:'K',n:2184},{t:'Kinh tế vận tải biển',a:'Phạm Văn Cương',l:'V',n:1963,v:2},{t:'Giáo trình Luật Hàng hải',a:'Khoa Hàng hải',l:'H',n:1773,v:1},{t:'Cấu trúc dữ liệu và giải thuật',a:'Đỗ Xuân Lôi',l:'Đ',n:1402},{t:'Quản trị chuỗi cung ứng',a:'Đoàn Thị Hồng Vân',l:'L',n:1188,v:2}];
const mx=pop[0].n;
if($('#pop'))$('#pop').innerHTML=pop.map((b,i)=>`<a href="#tim-kiem" data-q="${b.t}">${cover(b,i)}<div><h3>${b.t}</h3><p>${b.a}</p><span class="tg" style="--c:var(--${b.l})"><span class="lb-l"></span>${LN[b.l]}</span></div><div class="views">${b.n.toLocaleString('vi-VN')}<small>lượt</small><div class="meter"><i style="width:${b.n/mx*100}%"></i></div></div></a>`).join('');
/* ===== gợi ý tài liệu môn học (trang chủ): chọn ngành, chọn môn, xem tài liệu và số bản còn ở từng cơ sở ===== */
const CS=['Cơ sở 1','An Khánh','Quận 12','Vũng Tàu','Đồng Nai'];
/* c: số bản còn trên giá theo thứ tự CS; dig: tài liệu số */
const CG={
 K:[{m:'Sức bền vật liệu 1',d:[{t:'Sức bền vật liệu',a:'Lê Ngọc Hồng',r:'Giáo trình chính',c:[4,2,1,0,1]},{t:'Bài tập Sức bền vật liệu',a:'Bùi Trọng Lựu, Nguyễn Văn Vượng',r:'Sách bài tập',c:[0,0,0,0,0]},{t:'Sức bền vật liệu (tập bài giảng)',a:'ThS. Trần Minh Tú',r:'Bài giảng của môn',dig:'PDF, 214 trang'},{t:'Strength of Materials',a:'R. K. Rajput',r:'Tham khảo tiếng Anh',c:[2,0,0,0,0]}]},
  {m:'Cơ học kết cấu 1',d:[{t:'Cơ học kết cấu, tập 1',a:'Lều Thọ Trình',r:'Giáo trình chính',c:[5,2,2,1,0]},{t:'Structural Analysis',a:'R. C. Hibbeler',r:'Tham khảo tiếng Anh',c:[1,0,0,0,0]},{t:'Bài tập Cơ học kết cấu',a:'Bộ môn Cơ học kết cấu',r:'Sách bài tập',c:[3,0,1,0,0]}]},
  {m:'Vật liệu xây dựng',d:[{t:'Vật liệu xây dựng',a:'Phùng Văn Lự',r:'Giáo trình chính',c:[4,1,0,1,1]},{t:'Thí nghiệm vật liệu xây dựng',a:'Phạm Duy Hữu',r:'Dùng cho buổi thí nghiệm',c:[0,0,0,0,0]},{t:'Hướng dẫn thí nghiệm vật liệu xây dựng',a:'Bộ môn Vật liệu xây dựng',r:'Tài liệu thực hành',dig:'PDF, 86 trang'}]}],
 H:[{m:'Luật hàng hải',d:[{t:'Bộ luật Hàng hải Việt Nam 2015',a:'Quốc hội',r:'Văn bản luật',c:[6,3,0,2,0]},{t:'Luật hàng hải (tập bài giảng)',a:'Khoa Hàng hải',r:'Bài giảng của môn',dig:'PDF, 158 trang'},{t:'Công ước quốc tế về an toàn sinh mạng con người trên biển',a:'Tổ chức Hàng hải Quốc tế',r:'Tham khảo',c:[2,0,0,1,0]}]},
  {m:'Điều động tàu',d:[{t:'Điều động tàu biển',a:'Khoa Hàng hải',r:'Giáo trình chính',c:[3,0,0,4,0]},{t:'Ship Handling',a:'David House',r:'Tham khảo tiếng Anh',c:[0,0,0,0,0]}]},
  {m:'Máy tàu thủy',d:[{t:'Động cơ diesel tàu thủy',a:'Khoa Máy tàu thủy',r:'Giáo trình chính',c:[5,1,0,3,0]},{t:'Hệ thống động lực tàu thủy',a:'Khoa Máy tàu thủy',r:'Tham khảo',dig:'PDF, 240 trang'}]}],
 V:[{m:'Kinh tế vận tải biển',d:[{t:'Kinh tế vận tải biển',a:'Phạm Văn Cương',r:'Giáo trình chính',c:[3,1,0,2,0]},{t:'Tổ chức khai thác đội tàu',a:'Khoa Kinh tế vận tải',r:'Tham khảo',c:[0,0,0,0,0]},{t:'Maritime Economics',a:'Martin Stopford',r:'Tham khảo tiếng Anh',c:[1,0,0,0,0]}]},
  {m:'Kinh tế vận tải',d:[{t:'Kinh tế vận tải',a:'Khoa Kinh tế vận tải',r:'Giáo trình chính',c:[6,2,3,0,1]},{t:'Kinh tế vận tải (tập bài giảng)',a:'Khoa Kinh tế vận tải',r:'Bài giảng của môn',dig:'PDF, 132 trang'}]}],
 L:[{m:'Quản trị chuỗi cung ứng',d:[{t:'Supply Chain Management',a:'Sunil Chopra, Peter Meindl',r:'Giáo trình chính',c:[2,0,1,0,0]},{t:'Quản trị chuỗi cung ứng',a:'Khoa Kinh tế vận tải',r:'Tham khảo',c:[0,0,0,0,0]},{t:'Logistics số (tập bài giảng)',a:'Khoa Kinh tế vận tải',r:'Bài giảng của môn',dig:'PDF, 120 trang'}]},
  {m:'Vận tải đa phương thức',d:[{t:'Vận tải đa phương thức',a:'Khoa Kinh tế vận tải',r:'Giáo trình chính',c:[4,2,0,0,1]},{t:'Giao nhận hàng hóa quốc tế',a:'Khoa Kinh tế vận tải',r:'Tham khảo',c:[1,0,0,0,2]}]}],
 'Đ':[{m:'Mạng máy tính',d:[{t:'Mạng máy tính',a:'Khoa Công nghệ thông tin',r:'Giáo trình chính',c:[5,0,2,0,1]},{t:'Computer Networking: A Top-Down Approach',a:'James F. Kurose, Keith W. Ross',r:'Tham khảo tiếng Anh',c:[0,0,0,0,0]},{t:'Mạng máy tính (tập bài giảng)',a:'Khoa Công nghệ thông tin',r:'Bài giảng của môn',dig:'PDF, 176 trang'}]},
  {m:'Kỹ thuật điện',d:[{t:'Kỹ thuật điện',a:'Đặng Văn Đào, Lê Văn Doanh',r:'Giáo trình chính',c:[7,3,2,1,1]},{t:'Bài tập Kỹ thuật điện',a:'Đặng Văn Đào',r:'Sách bài tập',c:[2,0,0,0,0]}]}]};
const cgSt=d=>d.dig?['on','Mượn trực tuyến']:d.c.some(Boolean)?['ok','Có sẵn']:['warn','Đã được mượn hết'];
const cgMon=()=>{const k=$('#cgn').value;$('#cgm').innerHTML=CG[k].map((c,i)=>`<option value="${i}">${c.m}</option>`).join('')};
const cgDraw=()=>{const c=CG[$('#cgn').value][+$('#cgm').value];
 $('#cgs').textContent=`${c.m}: ${c.d.length} tài liệu`;
 $('#cgl').innerHTML=c.d.map(d=>{const st=cgSt(d);return `<li><div class="cg-h"><div class="cg-t"><a href="#tim-kiem" data-q="${d.t}">${d.t}</a><span>${d.a}, <em>${d.r}</em></span></div><span class="pill2 ${st[0]}">${st[1]}</span></div>${d.dig?`<p class="cg-dig">Bản điện tử, ${d.dig}. Mượn bằng tài khoản trường, không giới hạn số người.</p>`:`<ul class="cg-cs" aria-label="Số bản còn ở từng cơ sở">${CS.map((n,i)=>`<li${d.c[i]?'':' class="z"'}><span>${n}</span><b>${d.c[i]} bản</b></li>`).join('')}</ul>`}</li>`}).join('')};
$('#cgn').innerHTML=Object.entries(LN).map(([k,v])=>`<option value="${k}">${v}</option>`).join('');
$('#cgn').onchange=()=>{cgMon();cgDraw()};$('#cgm').onchange=cgDraw;
cgMon();cgDraw();

/* gợi ý cho bạn */
/* tab cuối "Mới về kệ" mở băng sách mới (#newp) thay cho lưới gợi ý */
const NT=-1,TABS=REC.map(r=>r.k);
/* tab đang chọn ghi vào ?goi-y=… để tải lại hoặc gửi link vẫn giữ đúng tab; tab đầu thì bỏ tham số */
const RS=REC.map((r,i)=>['hoc-phan','nganh','da-muon'][i]||'goi-y-'+(i+1));
let recI=Math.max(0,RS.indexOf(new URLSearchParams(location.search).get('goi-y')));
const setRec=i=>{recI=i;drawRec();const u=new URL(location.href);if(i)u.searchParams.set('goi-y',RS[i]);else u.searchParams.delete('goi-y');history.replaceState(history.state,'',u)};
const drawRec=()=>{const nw=recI===NT;
 $('#rect').innerHTML=TABS.map((k,i)=>`<button type="button" role="tab" id="rect${i}" aria-selected="${i===recI}" tabindex="${i===recI?0:-1}" aria-controls="${i===NT?'newp':'recg'}">${k}</button>`).join('');
 if(!nw){$('#recg').setAttribute('aria-labelledby','rect'+recI);
 $('#recg').innerHTML=REC[recI].b.map(b=>`<a class="rc" href="#tim-kiem" data-q="${b.t}">${cover(b)}<div><h3>${b.t.replace(/,\s*10th ed\./,'')}</h3><p class="au">${b.a.replace(/,\s*Pearson$/,'')}</p><p class="why">${b.w}</p><span class="pill2 ${b.s[0]}">${b.s[1]}</span></div></a>`).join('')}
 document.querySelectorAll('#rect button').forEach((x,i)=>x.onclick=()=>{setRec(i);$('#rect'+i).focus()})};
if($('#rect')){drawRec();
$('#rect').addEventListener('keydown',e=>{if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;setRec((recI+(e.key==='ArrowRight'?1:TABS.length-1))%TABS.length);$('#rect'+recI).focus()});}

/* news */
const news=[['18','Th 12','Hướng dẫn tra cứu tài liệu cho sinh viên năm nhất','Tại thư viện cơ sở 1. Đăng ký qua tài khoản thư viện.'],['23','Th 12','Trưng bày sách mới về học kỳ II','Danh mục xem trong mục Mới về kệ.'],['02','Th 1','Hạn nộp luận văn điện tử đợt 1/2027','Nộp qua tài khoản thư viện, mục Luận văn của tôi.']];
$('#news').innerHTML=news.map(n=>`<a class="ni" href="#trang-chu"><div class="cal"><b>${n[0]}</b><span>${n[1]}</span></div><div><h3>${n[2]}</h3><p>${n[3]}</p></div></a>`).join('');



const join=a=>a.length>1?a.slice(0,-1).join(', ')+' và '+a[a.length-1]:a[0];
/* scope buttons */
document.querySelectorAll('.scope button').forEach(b=>b.onclick=()=>{b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));});

/* results data */
const R=[
{t:'Sức bền vật liệu',a:'Lê Ngọc Hồng',p:'NXB Khoa học và Kỹ thuật, 2019',ty:'Giáo trình',l:'K',y:2019,c:[4,12],k:'Cơ sở 1, kệ B14',n:'620.112 L250H',st:'ok',lang:'vi'},
{t:'Bài tập Sức bền vật liệu',a:'Bùi Trọng Lựu, Nguyễn Văn Vượng',p:'NXB Giáo dục Việt Nam, 2017',ty:'Sách in',l:'K',y:2017,c:[0,8],k:'Cơ sở 1, kệ B14',n:'620.112 B510L',st:'no',note:'Bản sớm nhất trả lại ngày 19/12. 3 người đang chờ.',v:2,lang:'vi'},
{t:'Sức bền vật liệu (tập bài giảng)',a:'ThS. Trần Minh Tú',p:'Trường ĐH Giao thông vận tải TP.HCM, 2023',ty:'Tài liệu số',l:'K',y:2023,dig:'PDF, 214 trang',st:'dg',v:1,lang:'vi'},
{t:'Strength of Materials',a:'R. K. Rajput',p:'S. Chand Publishing, 2018',ty:'Sách in',l:'K',y:2018,c:[2,2],k:'Cơ sở 1, kho ngoại văn',n:'620.112 RAJ',st:'ok',note:'Chỉ đọc tại chỗ.',lang:'en'},
{t:'Phân tích ứng suất dầm thép tổ hợp chịu tải trọng động',a:'Võ Thanh Phong',p:'Trường ĐH Giao thông vận tải TP.HCM, 2024',ty:'Luận văn',l:'K',y:2024,dig:'Toàn văn, 96 trang',st:'dg',n:'LV-KTXD-2024-031',v:2,lang:'vi'},
{t:'Cơ học vật liệu',a:'Đỗ Kiến Quốc (chủ biên)',p:'NXB Đại học Quốc gia TP.HCM, 2015',ty:'Sách in',l:'K',y:2015,c:[6,10],k:'Cơ sở 1, kệ B13',n:'620.11 C460H',st:'ok',lang:'vi'},
{t:'Đánh giá độ bền mỏi của mối hàn trong kết cấu cầu thép',a:'Nguyễn Hữu Thuấn, Phạm Văn Hệ',p:'Tạp chí Giao thông vận tải, số 11/2025',ty:'Bài báo',l:'K',y:2025,dig:'Bài báo, 6 trang',st:'dg',v:1,lang:'vi'},
{t:'Sức bền vật liệu tàu thủy',a:'Khoa Kỹ thuật tàu thủy',p:'Trường ĐH Giao thông vận tải TP.HCM, 2021',ty:'Giáo trình',l:'H',y:2021,c:[3,6],k:'Cơ sở 1, kệ C08',n:'623.817 S552B',st:'ok',lang:'vi'}];
/* ===== kho mẫu: thêm tài liệu từ khung môn học, kệ sách mới, luận văn và bài báo ===== */
const fold=s=>[...s].map(ch=>ch==='đ'||ch==='Đ'?'d':(ch.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()||ch)[0]).join('');
const hsh=s=>[...s].reduce((x,c)=>(x*31+c.charCodeAt(0))>>>0,7);
const KCS=['Cơ sở 1','An Khánh','Quận 12','Vũng Tàu','Cơ sở 2'],CSC=['1','ak','q12','vt','dn'];
R[0].isbn='978-604-67-1288-3';
(()=>{const have=new Set(R.map(r=>r.t)),en=t=>/^[\x00-\x7F]+$/.test(t);
 const CN={K:'624',H:'623.88',V:'388',L:'658.7','Đ':'621.3'},PV={K:'NXB Xây dựng',H:'NXB Giao thông vận tải',V:'NXB Giao thông vận tải',L:'NXB Tài chính','Đ':'NXB Khoa học và Kỹ thuật'};
 const PE=[[/Hibbeler|Kurose|Chopra/,'Pearson'],[/Stopford|House/,'Routledge'],[/Chen/,'CRC Press'],[/Rajput/,'S. Chand Publishing'],[/Tổ chức Hàng hải/,'Tổ chức Hàng hải Quốc tế, London'],[/^Quốc hội/,'NXB Chính trị quốc gia Sự thật']];
 const pub=(a,l,e)=>/^(Khoa|Bộ môn)/.test(a)?'Trường ĐH Giao thông vận tải TP.HCM':(PE.find(x=>x[0].test(a))||[0,e?'Nhà xuất bản nước ngoài':PV[l]])[1];
 const cut=a=>{const w=a.split(',')[0].trim().split(' ').pop()||'X';return w[0].toUpperCase()+(100+hsh(a)%800)};
 const isbn=(t,e)=>{const x=hsh(t);return e?`978-0-${100000+x%900000}-${10+x%90}-${x%10}`:`978-604-${60+x%30}-${1000+x%9000}-${x%10}`};
 const add=o=>{if(have.has(o.t))return;have.add(o.t);R.push(o)};
 for(const l in CG)for(const c of CG[l])for(const d of c.d){const y=2012+hsh(d.t)%13,e=en(d.t),o={t:d.t,a:d.a,p:pub(d.a,l,e)+', '+y,l,y,lang:e?'en':'vi',sub:c.m,v:hsh(d.t)%9};
  if(d.dig)Object.assign(o,{ty:'Tài liệu số',dig:d.dig,st:'dg'});
  else{const av=d.c.reduce((s,n)=>s+n,0),ci=Math.max(0,d.c.findIndex(n=>n>0));Object.assign(o,{ty:/Giáo trình/.test(d.r)?'Giáo trình':'Sách in',c:[av,av+1+hsh(d.t)%4],cc:d.c,k:`${KCS[ci]}, kệ ${String.fromCharCode(65+hsh(d.t)%6)}${String(1+hsh(d.a)%20).padStart(2,'0')}`,n:`${CN[l]} ${cut(d.a)}`,st:av?'ok':'no',isbn:isbn(d.t,e)})}
  add(o)}
 for(const [t,a,n1,n2] of SHELF){const l=n1.startsWith('343')?'H':n1.startsWith('658')?'L':n1.startsWith('670')?'Đ':n1.startsWith('38')?'V':'K',y=2025+hsh(t)%2,e=en(t);
  add({t,a,p:pub(a,l,e)+', '+y,ty:'Sách in',l,y,c:[3,3],cc:[3,0,0,0,0],k:'Cơ sở 1, kệ sách mới',n:n1+' '+n2,st:'ok',lang:e?'en':'vi',v:0,fresh:1,isbn:isbn(t,e)})}
 const T='Trường ĐH Giao thông vận tải TP.HCM',TC='Tạp chí Khoa học Công nghệ Giao thông';
 [{t:'Đánh giá độ bền mỏi dầm cầu thép liên hợp dưới tải trọng xe nặng',a:'Lê Hoàng Nam',p:T+', 2024',ty:'Luận văn',l:'K',y:2024,dig:'Toàn văn, 104 trang',st:'dg',n:'LV-KTXD-2024-007',v:3},
  {t:'Ứng dụng học máy dự báo nhu cầu vận tải hành khách đô thị',a:'Nguyễn Thị Lan Anh',p:T+', 2025',ty:'Luận văn',l:'V',y:2025,dig:'Toàn văn, 112 trang',st:'dg',n:'LV-KTVT-2025-014',v:4},
  {t:'Tối ưu hóa lịch tàu tại cảng container Cát Lái',a:'Trần Quốc Bảo',p:T+', 2024',ty:'Luận văn',l:'L',y:2024,dig:'Toàn văn, 98 trang',st:'dg',n:'LV-LOG-2024-022',v:2},
  {t:'Mô phỏng dòng chảy quanh trụ cầu bằng phương pháp thể tích hữu hạn',a:'Phạm Minh Đức, Võ Thị Hạnh',p:TC+', số 52',ty:'Bài báo',l:'K',y:2025,dig:'Bài báo, 8 trang',st:'dg',v:1},
  {t:'Chuyển đổi số trong khai thác cảng biển Việt Nam',a:'Đặng Thu Trang',p:TC+', số 51',ty:'Bài báo',l:'L',y:2025,dig:'Bài báo, 10 trang',st:'dg',v:2},
  {t:'Phát hiện lỗi cách điện cáp ngầm bằng mạng học sâu',a:'Huỳnh Văn Tài',p:TC+', số 50',ty:'Bài báo',l:'Đ',y:2024,dig:'Bài báo, 7 trang',st:'dg',v:1},
  {t:'Ảnh hưởng của khí thải tàu biển đến chất lượng không khí khu vực cảng',a:'Ngô Thị Mai',p:'Tạp chí Giao thông vận tải, số 9/2025',ty:'Bài báo',l:'H',y:2025,dig:'Bài báo, 6 trang',st:'dg',v:1}
 ].forEach(o=>add({...o,lang:'vi'}))})();
const RI=new Map(R.map((r,i)=>[r.t,i]));
const SAVED=new Set(JSON.parse(localStorage.getItem('uth-saved')||'[]'));
const saveT=(t,on)=>{on?SAVED.add(t):SAVED.delete(t);localStorage.setItem('uth-saved',JSON.stringify([...SAVED]))};
const facets=[
 ['st','Tình trạng',[['ok','Có sẵn',42],['dg','Mượn trực tuyến',18],['no','Đã được mượn hết',27]]],
 ['ty','Loại tài liệu',[['Sách in','Sách in',61],['Giáo trình','Giáo trình',23],['Luận văn','Luận văn',14],['Tài liệu số','Tài liệu số',9],['Bài báo','Bài báo',7]]],
 ['l','Ngành',Object.entries(LN).map(([k,v])=>[k,v,0])],
 ['cs','Cơ sở',[['1','Cơ sở 1, Thạnh Mỹ Tây',64],['ak','Giảng đường An Khánh',17],['q12','Giảng đường Quận 12',24],['vt','Giảng đường Vũng Tàu',6],['dn','Cơ sở 2, Đồng Nai',4]]],
 ['lang','Ngôn ngữ',[['vi','Tiếng Việt',92],['en','Tiếng Anh',13]]]];
R.forEach(r=>{const k=r.k||'';r.cs=k.startsWith('Cơ sở 1')?'1':k.startsWith('An Khánh')?'ak':k.startsWith('Quận 12')?'q12':k.startsWith('Vũng Tàu')?'vt':k.startsWith('Cơ sở 2')?'dn':''});
const sel={};
const years=[2,3,2,4,3,5,4,6,5,7,6,8,7,6,9,8,7,10,8];
const drawFacets=ids=>{const S=ids.map(i=>R[i]);
 const fs=facets.map(([k,h,o])=>[k,h,o.map(([v,lab])=>[v,lab,S.filter(r=>String(r[k])===v).length]).filter(x=>x[2])]).filter(f=>f[2].length);
 const yc=Array.from({length:19},(_,x)=>S.filter(r=>r.y===2008+x).length),ym=Math.max(1,...yc),n16=S.filter(r=>r.y>=2016).length;
 $('#facets').innerHTML=fs.map(([k,h,o],fi)=>{const m=Math.max(...o.map(x=>x[2]));return `<details ${fi<4?'open':''}><summary>${h}</summary>${o.map(([v,lab,n])=>`<label class="fo"><input type="checkbox" data-k="${k}" data-v="${v}" data-lab="${lab}"><span>${k==='l'?`<span class="lb-l" style="--c:var(--${v})"></span>`:''}${lab}</span><em>${n}</em><span class="bar"><i style="width:${n/m*100}%"></i></span></label>`).join('')}</details>${k==='l'&&S.length?`<details open><summary>Năm xuất bản</summary><div class="hist" aria-hidden="true">${yc.map((n,x)=>`<i style="height:${Math.max(4,n/ym*100)}%" class="${x>=8?'on':''}"></i>`).join('')}</div><div class="hl"><span>2008</span><span>2026</span></div>${n16?`<label class="fo"><input type="checkbox" data-k="yr" data-v="2016" data-lab="Từ năm 2016"><span>Từ năm 2016 trở lại đây</span><em>${n16}</em></label>`:''}</details>`:''}`}).join('')};

const item=(r,i)=>{
 const av=r.st==='ok'?`<span class="copies" aria-hidden="true">${Array.from({length:r.c[1]},(_,j)=>`<i class="${j<r.c[0]?'on':''}"></i>`).join('')}</span><span class="avt ok">Có sẵn</span><span class="avn">còn ${r.c[0]} trong ${r.c[1]} bản</span>`:r.st==='no'?`<span class="copies" aria-hidden="true">${Array.from({length:r.c[1]},()=>'<i></i>').join('')}</span><span class="avt no">Đã được mượn hết</span>`:`<span class="avt dg">${ic('read',18)} Mượn trực tuyến</span><span class="avn">${r.dig}</span>`;
 const sign=r.k?`<span class="sign"><span>${ic('pin',14)}${r.k}</span><span>${r.n}</span></span>`:(r.n?`<span class="sign"><span>Mã luận văn</span><span>${r.n}</span></span>`:'');
 const act=r.st==='dg'?`<a class="btn pri" href="#doc">${ic('read',18)}Mượn trực tuyến</a>`:r.note==='Chỉ đọc tại chỗ.'?`<button class="btn pri" type="button" data-hold="${i}" data-seat="1">${ic('pin',18)}Giữ chỗ đọc</button>`:`<button class="btn cta" type="button" data-hold="${i}">${ic('hold',18)}${r.st==='no'?'Đặt chỗ':'Đặt mượn'}</button>`;
 return `<article class="ri" data-n="${i}">${cover(r,i)}<div><div class="meta"><span class="pill">${r.ty}</span><span class="tg" style="--c:var(--${r.l})"><span class="lb-l"></span>${LN[r.l]}</span><span>${r.y}</span>${r.lang==='en'?'<span>Tiếng Anh</span>':''}</div><h3><a href="#chi-tiet">${r.t}</a></h3><p class="by">${r.a}<span class="pub">${r.p}</span></p><div class="av2">${av}${sign}</div>${r.note?`<div class="note">${r.note}</div>`:''}</div><div class="acts">${act}<button class="btn ghost" type="button" data-save="${i}">${ic('bookmark',18)}<span>Lưu vào danh sách</span></button></div></article>`};
$('#list').innerHTML=R.map(item).join('');
document.querySelectorAll('#list [data-save]').forEach(b=>{if(SAVED.has(R[+b.dataset.save].t)){b.classList.add('saved');b.lastChild.textContent='Đã lưu'}});
let M=[];
const arrange=()=>{const s=$('#sort').selectedIndex,o=[...M],L=$('#list');
 if(s===1)o.sort((a,b)=>R[b].y-R[a].y);else if(s===2)o.sort((a,b)=>(R[b].v||0)-(R[a].v||0));else if(s===3)o.sort((a,b)=>R[a].t.localeCompare(R[b].t,'vi'));
 o.forEach(i=>L.append(L.querySelector(`.ri[data-n="${i}"]`)))};
$('#sort').addEventListener('change',arrange);

const apply=()=>{let n=0;const keys=Object.keys(sel).filter(k=>sel[k].size);
 const on=new Set(M);R.forEach((r,i)=>{const okk=on.has(i)&&keys.every(k=>k==='yr'?r.y>=2016:sel[k].has(String(r[k])));document.querySelector(`.ri[data-n="${i}"]`).classList.toggle('gone',!okk);if(okk)n++});
 $('#cnt').textContent=n;const em=$('#empty');em.textContent=M.length?'Không có tài liệu khớp với bộ lọc này. Thử bỏ bớt một điều kiện.':'Không tìm thấy tài liệu nào khớp. Thử từ khóa ngắn hơn, đổi phạm vi tìm, hoặc dùng ';if(!M.length){const a=document.createElement('a');a.href='#tim-nang-cao';a.textContent='Tìm nâng cao';em.append(a,'.')}em.style.display=n?'none':'block';
 const ch=[];document.querySelectorAll('#facets input:checked').forEach(c=>ch.push(`<button class="chip" type="button" data-k="${c.dataset.k}" data-v="${c.dataset.v}">${c.dataset.lab}${ic('x')}</button>`));
 $('#chips').innerHTML=ch.join('')+(ch.length?'<button class="clear" type="button" id="clr">Bỏ tất cả bộ lọc</button>':'');
 $('#ftog').lastChild.textContent=ch.length?`Bộ lọc (${ch.length})`:'Bộ lọc';};
$('#facets').addEventListener('change',e=>{const c=e.target;const s=sel[c.dataset.k]??=new Set();c.checked?s.add(c.dataset.v):s.delete(c.dataset.v);apply()});
$('#chips').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='clr'){document.querySelectorAll('#facets input:checked').forEach(c=>c.checked=false);for(const k in sel)sel[k].clear()}else{const c=document.querySelector(`#facets input[data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`);c.checked=false;sel[b.dataset.k].delete(b.dataset.v)}apply()});
$('#ftog').onclick=()=>$('#facets').classList.toggle('open');
$('#vl').onclick=()=>{$('#rwrap').classList.remove('grid');$('#vl').setAttribute('aria-pressed',true);$('#vg').setAttribute('aria-pressed',false)};
$('#vg').onclick=()=>{$('#rwrap').classList.add('grid');$('#vg').setAttribute('aria-pressed',true);$('#vl').setAttribute('aria-pressed',false)};

/* toast + dialog */
/* toast(m): báo ngắn. toast(m, undo, back): thêm nút "Hoàn tác", giữ 6 giây; back là nơi trả focus về */
let tt;const toast=(m,undo,back)=>{const t=$('#toast');t.innerHTML=ic('check')+m;
 if(undo){const u=document.createElement('button');u.type='button';u.textContent='Hoàn tác';u.onclick=()=>{clearTimeout(tt);t.classList.remove('on');undo();if(back)back.focus()};t.append(u);
  const a=document.activeElement;if(!a||a===document.body||!a.isConnected)u.focus()}
 t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>{if(back&&t.contains(document.activeElement))back.focus();t.classList.remove('on')},undo?6000:3200)};
/* skip link: đưa focus vào vùng nội dung đang hiện (trang tra cứu hoặc trang nghiệp vụ) */
$('#skip').onclick=e=>{e.preventDefault();const m=document.body.dataset.mode==='staff'?$('.smain'):$('main');m.tabIndex=-1;m.focus()};
let cur=null,last=null;
const dlg=$('#dlg');
const openD=(i,seat)=>{cur=R[i];last=document.activeElement;$('#dt').textContent=seat?'Giữ chỗ đọc tại chỗ':cur.st==='no'?'Đặt chỗ':'Đặt mượn';$('#dd').textContent=seat?`“${cur.t}” sẽ được để sẵn ở ${cur.k} trong 2 giờ kể từ khi bạn xác nhận.`:cur.st==='no'?`“${cur.t}” đã được mượn hết. Bạn đứng thứ 4 trong hàng chờ, thư viện sẽ báo khi có bản trả về.`:`Thủ thư lấy “${cur.t}” khỏi ${cur.k} và giữ cho bạn 3 ngày. Nếu bạn nhận ở cơ sở khác, sách được chuyển sang trong 1 đến 2 ngày.`;dlg.classList.add('on');$('#dok').focus()};
const closeD=()=>{dlg.classList.remove('on');last&&last.focus()};
$('#list').addEventListener('click',e=>{const h=e.target.closest('[data-hold]');if(h)openD(+h.dataset.hold,h.dataset.seat);const s=e.target.closest('[data-save]');if(s){const on=s.classList.toggle('saved');s.lastChild.textContent=on?'Đã lưu':'Lưu vào danh sách';saveT(R[+s.dataset.save].t,on);toast(on?'Đã lưu vào danh sách Đọc sau':'Đã bỏ khỏi danh sách')}});
$('#dc').onclick=closeD;dlg.addEventListener('click',e=>{if(e.target===dlg)closeD()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dlg.classList.contains('on'))closeD()});
$('#dok').onclick=()=>{closeD();toast(cur.st==='no'?'Đã đặt chỗ. Thư viện sẽ báo qua email trường khi có bản trả về.':'Đã đặt mượn. Thư viện sẽ báo khi sách sẵn sàng ở quầy.')};


/* ===== thêm icon ===== */
Object.assign(IC,{
move:'<path d="M16 3h5v5"/><path d="M21 3l-7 7"/><path d="M8 21H3v-5"/><path d="M3 21l7-7"/>',
audit:'<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M9 3v2h6V3"/><path d="m9 13 2 2 4-4"/>',
grad:'<path d="M2 9l10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c2 2 10 2 12 0v-5"/><path d="M22 9v6"/>',
note:'<path d="M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z"/><path d="M15 3v6h6"/>',
scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="10" r="3"/><path d="M7 18c.8-2 2.7-3 5-3s4.2 1 5 3"/>',
barcode:'<path d="M3 5v14"/><path d="M8 5v14"/><path d="M12 5v14"/><path d="M17 5v14"/><path d="M21 5v14"/>',
book:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
inbox:'<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
chart:'<path d="M3 3v18h18"/><path d="M7 16v-5"/><path d="M12 16V8"/><path d="M17 16v-9"/>',
shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
download:'<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
menu:'<path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/>',
warn:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const P=(c,t)=>`<span class="pill2 ${c}">${t}</span>`;
const tabs=(id,cb)=>{const tl=$(id);tl.addEventListener('click',e=>{const b=e.target.closest('[role=tab]');if(!b)return;tl.querySelectorAll('[role=tab]').forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);$('#'+x.getAttribute('aria-controls')).hidden=!on});cb&&cb(b.id)});
 tl.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;const a=[...tl.querySelectorAll('[role=tab]')],i=a.indexOf(document.activeElement);const n=a[(i+(e.key==='ArrowRight'?1:-1)+a.length)%a.length];n.focus();n.click()})};
const log=[['15/12 15:42','Lê Thu Hà','Lưu nháp biểu ghi “Kỹ thuật thi công cầu”'],['15/12 14:10','Phạm Quốc Việt','Đổi phí trả muộn của bạn đọc ngoài trường từ 3.000 đ lên 5.000 đ'],['15/12 09:31','Đặng Minh Khoa','Duyệt học liệu “Kết cấu thép” cho học phần Cơ học kết cấu'],['15/12 06:00','Hệ thống','Đồng bộ tài khoản trường, thêm 14 tài khoản'],['14/12 16:55','Phạm Quốc Việt','Thêm ngày nghỉ 01/01/2027']];
const now=()=>{const d=new Date();return `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`};
const addLog=(who,what)=>{log.unshift([now(),who,what]);drawLog()};
const drawLog=()=>{$('#log tbody').innerHTML=log.slice(0,8).map(r=>`<tr><td>${r[0]}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join('')};
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document.body,{childList:true,subtree:true});

/* ===== 03 chi tiết ===== */
const SB={t:'Sức bền vật liệu',a:'Lê Ngọc Hồng'};
$('#dcv').innerHTML=cover(SB);
const cps=[['Cơ sở 1','Kệ B14','01.0451','ok','Trên giá',''],['Cơ sở 1','Kệ B14','01.0452','no','Đang mượn','16/01/2027'],['Cơ sở 1','Kệ B14','01.0453','ok','Trên giá',''],['Cơ sở 1','Kho giáo trình','01.0454','ok','Trên giá',''],['An Khánh','Kệ A06','02.0119','move','Đang chuyển đến cơ sở 1',''],['Quận 12','Kệ K02','03.0077','no','Đang mượn','16/01/2027'],['Cơ sở 1','Kệ B14','01.0455','ok','Trên giá',''],['Cơ sở 1','Kệ B14','01.0456','no','Đang mượn','16/01/2027'],['An Khánh','Kệ A06','02.0118','no','Đang mượn','16/01/2027'],['An Khánh','Kệ A06','02.0120','wait','Đang sửa bìa',''],['Quận 12','Kệ K02','03.0078','no','Đang mượn','16/01/2027'],['Quận 12','Kệ K02','03.0079','no','Đang mượn','16/01/2027']];
let cpAll=false;
const drawCp=()=>{$('#copies tbody').innerHTML=(cpAll?cps:cps.slice(0,6)).map(c=>`<tr><td>${c[0]}</td><td>${c[1]}</td><td class="m">${c[2]}</td><td>${P(c[3]==='no'?'warn':c[3]==='move'?'wait':c[3],c[4])}</td><td>${c[5]}</td></tr>`).join('');$('#morecp').textContent=cpAll?'Thu gọn':`Xem cả ${cps.length} bản`;$('#morecp').hidden=cps.length<=6};
drawCp();$('#morecp').onclick=()=>{cpAll=!cpAll;drawCp()};
const ALSO=[{t:'Bài tập Sức bền vật liệu',a:'Bùi Trọng Lựu, Nguyễn Văn Vượng',s:['ok','Có sẵn']},{t:'Cơ học kết cấu, tập 1',a:'Lều Thọ Trình',s:['ok','Có sẵn']},{t:'Sức bền vật liệu (tập bài giảng)',a:'ThS. Trần Minh Tú',y:2023,s:['on','Mượn trực tuyến']},{t:'Mechanics of Materials, 10th ed.',a:'R. C. Hibbeler, Pearson',s:['ok','Có sẵn']},{t:'Thí nghiệm vật liệu xây dựng',a:'Phạm Duy Hữu',s:['warn','Đã được mượn hết']},{t:'Vật liệu xây dựng',a:'Phùng Văn Lự',s:['ok','Có sẵn']}];
$('#also').innerHTML=ALSO.map(b=>`<a href="#tim-kiem" data-q="${b.t}">${cover(b)}<h3>${b.t.replace(/,\s*10th ed\./,'')}</h3><p>${b.a.replace(/,\s*Pearson$/,'')}</p><span class="pill2 ${b.s[0]}">${b.s[1]}</span></a>`).join('');
const rel=[{t:'Cơ học vật liệu',a:'Đỗ Kiến Quốc'},{t:'Strength of Materials',a:'R. K. Rajput'},{t:'Kết cấu thép',a:'Phạm Văn Hội'},{t:'Phân tích ứng suất dầm thép tổ hợp chịu tải trọng động',a:'Võ Thanh Phong',y:2024},{t:'Đánh giá độ bền mỏi của mối hàn trong kết cấu cầu thép',a:'Nguyễn Hữu Thuấn, Phạm Văn Hệ'},{t:'Thiết kế cầu bê tông cốt thép',a:'Nguyễn Viết Trung'}];
$('#rel').innerHTML=rel.map(b=>`<a href="#tim-kiem" data-q="${b.t}">${cover(b)}<h3>${b.t}</h3><p>${b.a}</p></a>`).join('');
$('#dhold').onclick=()=>openD(DI,R[DI].note==='Chỉ đọc tại chỗ.'?1:0);
$('#dsave').onclick=e=>{const b=e.currentTarget,on=b.classList.toggle('saved');b.lastChild.textContent=on?'Đã lưu':'Lưu';saveT(R[DI].t,on);const lb=document.querySelector(`#list [data-save="${DI}"]`);if(lb){lb.classList.toggle('saved',on);lb.lastChild.textContent=on?'Đã lưu':'Lưu vào danh sách'}toast(on?'Đã lưu vào danh sách Đọc sau':'Đã bỏ khỏi danh sách')};
document.body.insertAdjacentHTML('beforeend',`<div class="dlg" id="cdlg" role="dialog" aria-modal="true" aria-labelledby="ct"><div><h2 id="ct">Trích dẫn</h2><div class="cite"><div><b>APA</b><span id="c1">Lê, N. H. (2019). <i>Sức bền vật liệu</i> (Tái bản lần thứ 5). NXB Khoa học và Kỹ thuật.</span></div><div><b>IEEE</b><span id="c2">N. H. Lê, <i>Sức bền vật liệu</i>, 5th ed. Hà Nội: NXB Khoa học và Kỹ thuật, 2019.</span></div></div><div class="row"><button class="btn ghost" type="button" id="cclose">Đóng</button><button class="btn pri" type="button" id="ccopy">Sao chép APA</button></div></div></div>`);
const cdlg=$('#cdlg');
/* ===== trang chi tiết theo từng tài liệu ===== */
let DI=0;
const D0={};['dcrumb','dmeta','ddesc','dkv','dbig','dcs','dcourse','c1','c2'].forEach(k=>D0[k]=$('#'+k).innerHTML);const CP0=cps.map(x=>[...x]);
const apaA=(a,en)=>{const p=a.split(',')[0].trim();if(/^(Khoa|Bộ môn|Quốc hội|Tổ chức)/.test(p))return p;const w=p.replace(/^(ThS|TS|PGS\.TS)\.\s*/,'').split(' ');
 if(en||/^[A-Z]\.$/.test(w[0]))return `${w.at(-1)}, ${w.slice(0,-1).map(x=>/\.$/.test(x)?x:x[0]+'.').join(' ')}`;if(0)return `${w.at(-1)}, ${w.slice(0,-1).join(' ')}`;return `${w[0]}, ${w.slice(1).map(x=>x[0]+'.').join(' ')}`};
const atCs=r=>r.cc||CSC.map(c=>r.cs===c?r.c?.[0]||0:0);
const descOf=r=>{const sub=r.sub?`học phần ${r.sub}`:`ngành ${LN[r.l]}`;
 const t={'Giáo trình':`Giáo trình dùng cho ${sub}. Sách trình bày lý thuyết, ví dụ tính toán và bài tập cuối mỗi chương.`,
  'Sách in':r.lang==='en'?`Sách tham khảo tiếng Anh cho ${sub}.`:`Sách tham khảo cho ${sub}.`,
  'Tài liệu số':`Tập bài giảng của giảng viên cho ${sub}. Đọc trực tuyến bằng tài khoản thư viện.`,
  'Luận văn':`Luận văn thạc sĩ bảo vệ tại Trường Đại học Giao thông vận tải TP. Hồ Chí Minh năm ${r.y}. Toàn văn đọc trực tuyến bằng tài khoản thư viện.`,
  'Bài báo':`Bài báo đăng trên ${r.p}. Toàn văn đọc trực tuyến bằng tài khoản thư viện.`}[r.ty]||'';
 return t+(r.fresh?' Sách mới về kệ tháng 12/2026.':'')};
function showDetail(i){DI=i;const r=R[i],x=hsh(r.t),en=r.lang==='en',z=i===0;
 $('#dcv').innerHTML=cover(r);$('#dh').textContent=r.t;$('#dby').textContent=r.a;
 if(z)['dcrumb','dmeta','dkv','dbig','dcs','dcourse','c1','c2'].forEach(k=>$('#'+k).innerHTML=D0[k]);
 else{$('#dcrumb').innerHTML=`<a href="#trang-chu">Tra cứu</a><a href="#tim-kiem" data-line="${r.l}">${LN[r.l]}</a><span>${esc(r.t)}</span>`;
  $('#dmeta').innerHTML=`<span class="pill">${r.ty}</span><span class="tg n-${r.l==='Đ'?'D':r.l}"><span class="lb-l"></span>${LN[r.l]}</span><span>${r.y}</span>${en?'<span>Tiếng Anh</span>':''}`;
  const kv=[[r.ty==='Bài báo'?'Nguồn':r.ty==='Luận văn'?'Nơi bảo vệ':'Nhà xuất bản',esc(r.p)],['Mô tả vật lý',r.dig||`${180+x%320} trang, 24 cm`]];
  if(r.isbn)kv.push(['ISBN',r.isbn,1]);if(r.n)kv.push([r.ty==='Luận văn'?'Mã luận văn':'Ký hiệu xếp giá',r.n,1]);
  kv.push(['Ngôn ngữ',en?'Tiếng Anh':'Tiếng Việt'],['Chủ đề',[r.sub&&`<a href="#tim-kiem" data-q="${esc(r.sub)}">${esc(r.sub)}</a>`,`<a href="#tim-kiem" data-line="${r.l}">${LN[r.l]}</a>`].filter(Boolean).join(', ')],['Bản điện tử',r.dig?'<a href="#doc">Đọc trực tuyến</a>':'Không có']);
  $('#dkv').innerHTML=kv.map(([k,v,mo])=>`<dt>${k}</dt><dd${mo?' class="mono"':''}>${v}</dd>`).join('');
  const seat=r.note==='Chỉ đọc tại chỗ.';
  $('#dbig').innerHTML=r.st==='dg'?`<span class="pill2 on">Mượn trực tuyến</span>${r.dig}<small>Đọc trên trình đọc của thư viện bằng tài khoản UTH</small>`:r.st==='no'?`<span class="pill2 warn">Đã được mượn hết</span>Cả ${r.c[1]} bản đang được mượn<small>${esc(r.note||'Đặt chỗ để được báo khi có bản trả về')}</small>`:`<span class="pill2 ok">Có sẵn</span>Còn ${r.c[0]} trên ${r.c[1]} bản<small>${seat?'Chỉ đọc tại chỗ, không mượn về':'Mượn về 14 ngày, gia hạn được 1 lần'}</small>`;
  const ac=atCs(r);$('#dcs').innerHTML=r.c?KCS.map((n,k)=>ac[k]?`<li><b>${n}</b><span>${ac[k]} bản trên giá</span></li>`:'').join(''):'';
  $('#dcourse').innerHTML=r.sub?`<b>${r.ty==='Giáo trình'?'Giáo trình chính':'Tài liệu của môn'}</b>Học phần ${esc(r.sub)}.`:'';
  const A=apaA(r.a,en),P=r.p.replace(/,\s*\d{4}$/,'');$('#c1').innerHTML=`${esc(A)} (${r.y}). <i>${esc(r.t)}</i>. ${esc(P)}.`;$('#c2').innerHTML=`${esc(r.a.split(',')[0])}, <i>${esc(r.t)}</i>. ${esc(P)}, ${r.y}.`}
 $('#ddesc').textContent=z?$('#ddesc').dataset.d0||($('#ddesc').dataset.d0=$('#ddesc').textContent):descOf(r);
 $('#dcs').hidden=!$('#dcs').innerHTML.trim();$('#dcourse').hidden=!$('#dcourse').innerHTML.trim();
 const hb=$('#dhold');hb.hidden=r.st==='dg';hb.innerHTML=ic(r.note==='Chỉ đọc tại chỗ.'?'pin':'hold',18)+(r.note==='Chỉ đọc tại chỗ.'?'Giữ chỗ đọc':r.st==='no'?'Đặt chỗ':'Đặt mượn');
 const rd=$('#dread');rd.hidden=!r.dig&&!z;rd.className=r.st==='dg'?'btn pri':'btn';
 const sv=$('#dsave'),on=SAVED.has(r.t);sv.classList.toggle('saved',on);sv.lastChild.textContent=on?'Đã lưu':'Lưu';
 const sec=$('#copies').closest('section');sec.hidden=!r.c;
 if(z)cps.splice(0,cps.length,...CP0.map(c=>[...c]));else if(r.c){const ac=atCs(r),rows=[];let b=0;
  ac.forEach((n,k)=>{for(let m=0;m<n;m++)rows.push([KCS[k],k===CSC.indexOf(r.cs)||(!r.cs&&k===0)?r.k.split(', ')[1]:'Kệ '+String.fromCharCode(65+(x+k)%6)+String(1+(x>>k)%20).padStart(2,'0'),`0${k+1}.${String(1000+(x+b++*37)%9000)}`,'ok','Trên giá',''])});
  for(let m=0;m<r.c[1]-r.c[0];m++)rows.push([KCS[0],r.k.split(', ')[1],`01.${String(1000+(x+b++*37)%9000)}`,'no','Đang mượn',fd(plus(iso(HOM_NAY),6+(x+m*5)%24))]);
  cps.splice(0,cps.length,...rows)}
 cpAll=false;drawCp();
 const sib=R.map((_,k)=>k).filter(k=>k!==i);
 const al=[...sib.filter(k=>r.sub&&R[k].sub===r.sub),...sib.filter(k=>R[k].l===r.l&&R[k].sub!==r.sub)].slice(0,6);
 const rl=sib.filter(k=>R[k].l===r.l&&!al.includes(k)).slice(0,6);
 const stp=k=>{const s=R[k].st;return s==='dg'?['on','Mượn trực tuyến']:s==='no'?['warn','Đã được mượn hết']:['ok','Có sẵn']};
 $('#also').innerHTML=al.map(k=>`<a href="#chi-tiet" data-d="${k}">${cover(R[k])}<h3>${esc(R[k].t)}</h3><p>${esc(R[k].a)}</p><span class="pill2 ${stp(k)[0]}">${stp(k)[1]}</span></a>`).join('');
 $('#rel').innerHTML=rl.map(k=>`<a href="#chi-tiet" data-d="${k}">${cover(R[k])}<h3>${esc(R[k].t)}</h3><p>${esc(R[k].a)}</p></a>`).join('');
 $('#also').closest('section').hidden=!al.length;$('#rel').closest('section').hidden=!rl.length;
 window.scrollTo(0,0)}
showDetail(0);$('#dcite').onclick=()=>{cdlg.classList.add('on');$('#ccopy').focus()};
$('#cclose').onclick=()=>cdlg.classList.remove('on');cdlg.onclick=e=>{if(e.target===cdlg)cdlg.classList.remove('on')};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){cdlg.classList.remove('on');$('#drawer').classList.remove('on')}});
$('#ccopy').onclick=async()=>{try{await navigator.clipboard.writeText($('#c1').textContent);toast('Đã sao chép trích dẫn APA')}catch(e){toast('Trình duyệt chặn sao chép. Bôi đen đoạn trích dẫn để chép.')}};

/* ===== 04 trình đọc ===== */
const TOC=[['Chương 1. Khái niệm cơ bản',1],['1.1 Nhiệm vụ của môn học',1,1],['1.2 Ngoại lực và nội lực',4,1],['1.3 Ứng suất',7,1],['Chương 2. Kéo nén đúng tâm',11],['2.1 Lực dọc và biểu đồ lực dọc',11,1],['2.2 Ứng suất trên mặt cắt',12,1],['2.3 Biến dạng và định luật Hooke',15,1],['Chương 3. Trạng thái ứng suất',29],['Chương 4. Đặc trưng hình học của mặt cắt',51],['Chương 5. Xoắn thuần túy',73],['Chương 6. Uốn phẳng',97],['Chương 7. Thanh chịu lực phức tạp',139],['Chương 8. Ổn định của thanh chịu nén',171],['Ôn tập và bài tập',197]];
const PG={11:`<h2>Chương 2. Kéo nén đúng tâm</h2><h3>2.1 Lực dọc và biểu đồ lực dọc</h3><p>Thanh chịu kéo hoặc nén đúng tâm khi trên mọi mặt cắt ngang chỉ có một thành phần nội lực là lực dọc N, có phương trùng với trục thanh. Quy ước lực dọc dương khi kéo, âm khi nén.</p><p>Để tìm lực dọc tại một mặt cắt, ta dùng phương pháp mặt cắt: tưởng tượng cắt thanh, giữ lại một phần và viết phương trình cân bằng hình chiếu lên trục thanh. Khi lực dọc thay đổi theo chiều dài thanh, ta vẽ biểu đồ lực dọc để thấy ngay mặt cắt nguy hiểm.</p><div class="fig">Hình 2.1 Thanh chịu ba lực tập trung và biểu đồ lực dọc tương ứng</div><p>Trên biểu đồ, tại điểm đặt lực tập trung, biểu đồ có bước nhảy bằng đúng trị số lực đó.</p>`,
12:`<h3>2.2 Ứng suất trên mặt cắt ngang</h3><p>Theo giả thuyết mặt cắt phẳng của Bernoulli, các mặt cắt ngang vẫn phẳng và vuông góc với trục thanh sau khi biến dạng. Vì vậy các thớ dọc giãn dài như nhau, và ứng suất pháp phân bố đều trên mặt cắt:</p><p class="eq">σ = N / A</p><p>trong đó N là lực dọc tại mặt cắt, A là diện tích mặt cắt ngang. Ứng suất tiếp trên mặt cắt ngang bằng không.</p><p><b>Ví dụ 2.1.</b> Một thanh thép tròn đường kính d = 20 mm chịu lực kéo N = 40 kN. Kiểm tra bền cho thanh, biết ứng suất cho phép [σ] = 160 MPa.</p><p>Diện tích mặt cắt: A = πd²/4 = π·20²/4 = 314,2 mm².</p><p>Ứng suất pháp: σ = 40 000 / 314,2 = 127,3 MPa &lt; [σ] = 160 MPa. Thanh đủ bền.</p>`,
13:`<h3>2.2.2 Ứng suất trên mặt cắt nghiêng</h3><p>Xét mặt cắt nghiêng hợp với mặt cắt ngang một góc α. Trên mặt cắt này có cả ứng suất pháp và ứng suất tiếp:</p><p class="eq">σ<sub>α</sub> = σ cos²α &nbsp;&nbsp; τ<sub>α</sub> = (σ / 2) sin 2α</p><p>Ứng suất pháp lớn nhất khi α = 0, tức trên mặt cắt ngang. Ứng suất tiếp lớn nhất khi α = 45°, bằng một nửa ứng suất pháp. Điều này giải thích vì sao vật liệu dẻo như thép khi kéo thường xuất hiện các đường trượt nghiêng 45° so với trục thanh.</p><div class="fig">Hình 2.4 Ứng suất trên mặt cắt nghiêng góc α</div>`};
const CH={1:'Môn học nghiên cứu khả năng chịu lực của các bộ phận công trình và chi tiết máy: độ bền, độ cứng và độ ổn định. Từ đó chọn kích thước và vật liệu vừa an toàn vừa tiết kiệm.',29:'Tại một điểm của vật thể chịu lực, ứng suất trên các mặt đi qua điểm đó thay đổi theo hướng của mặt. Tập hợp các ứng suất này gọi là trạng thái ứng suất tại điểm.',51:'Khả năng chịu lực của thanh không chỉ phụ thuộc diện tích mà còn vào hình dạng mặt cắt: mômen tĩnh, mômen quán tính và bán kính quán tính.',73:'Thanh chịu xoắn thuần túy khi trên mặt cắt ngang chỉ có mômen xoắn. Trục truyền động là ví dụ điển hình.',97:'Dầm chịu uốn phẳng khi tải trọng nằm trong mặt phẳng đối xứng của dầm. Trên mặt cắt có lực cắt và mômen uốn.',139:'Thanh chịu lực phức tạp khi trên mặt cắt có đồng thời nhiều thành phần nội lực, ví dụ uốn xiên hoặc uốn kèm kéo nén.',171:'Thanh mảnh chịu nén có thể mất ổn định trước khi vật liệu bị phá hủy. Lực tới hạn Euler cho biết giới hạn đó.',197:'Phần ôn tập tóm tắt công thức của từng chương và các bài tập có đáp số để sinh viên tự kiểm tra.'};
let pno=12,z=1,rq='';
const chapOf=n=>{let c=TOC[0];for(const t of TOC)if(!t[2]&&t[1]<=n)c=t;return c};
const pageHtml=n=>{if(PG[n])return PG[n];const c=chapOf(n);const k=Object.keys(CH).map(Number).filter(x=>x<=n).pop();return `<h3>${c[0]}</h3><p>${CH[k]}</p><div class="fig">Hình minh họa của trang ${n}</div><p>${CH[k]}</p>`};
const hiQ=(h,q)=>{if(!q)return h;const re=new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');return h.replace(/>([^<]+)</g,(m,t)=>'>'+t.replace(re,'<mark>$&</mark>')+'<')};
const drawPage=()=>{const p=$('#paper');p.innerHTML=hiQ('<div>'+pageHtml(pno)+'</div>',rq)+`<p class="pno">${pno}</p>`;p.style.setProperty('--z',z);$('#pno').value=pno;
 $('#toc').querySelectorAll('a').forEach(a=>a.removeAttribute('aria-current'));let cur=null;$('#toc').querySelectorAll('a').forEach(a=>{if(+a.dataset.p<=pno)cur=a});cur&&cur.setAttribute('aria-current','true');$('.stage').scrollTop=0};
$('#toc').insertAdjacentHTML('beforeend',TOC.map(t=>`<a href="#doc" data-p="${t[1]}"${t[2]?' class="sub"':''}><span>${t[0]}</span><span>${t[1]}</span></a>`).join(''));
$('#toc').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();pno=+a.dataset.p;drawPage();if(matchMedia('(max-width:1100px)').matches)setPane('toc',false)});
const goP=n=>{pno=Math.min(214,Math.max(1,n));drawPage()};
$('#pprev').onclick=()=>goP(pno-1);$('#pnext').onclick=()=>goP(pno+1);
$('#pno').addEventListener('change',e=>goP(parseInt(e.target.value)||pno));
$('#zi').onclick=()=>{z=Math.min(1.4,z+.1);drawPage()};$('#zo').onclick=()=>{z=Math.max(.8,z-.1);drawPage()};
$('#rfind').addEventListener('submit',e=>{e.preventDefault();rq=$('#rq').value.trim();drawPage();const n=$('#paper').querySelectorAll('mark').length;toast(rq?(n?`Tìm thấy ${n} chỗ trên trang ${pno}`:`Trang ${pno} không có “${rq}”`):'Đã xóa tô sáng')});
const setPane=(id,on)=>{$('#'+id).classList.toggle('on',on);$('#rbody').classList.toggle(id==='toc'?'tc0':'nt0',!on);$(id==='toc'?'#btoc':'#bnt').setAttribute('aria-pressed',on)};
$('#btoc').onclick=()=>setPane('toc',!$('#toc').classList.contains('on'));
$('#bnt').onclick=()=>setPane('notes',!$('#notes').classList.contains('on'));
const notes=[{p:12,q:'σ = N / A',t:'Ví dụ 2.1 giống dạng bài giữa kỳ năm ngoái.'},{p:4,q:'',t:'Phân biệt ngoại lực tập trung và phân bố.'}];
const drawNotes=()=>{$('#nlist').innerHTML=notes.map((n,i)=>`<div class="nt"><b><button class="lnk" type="button" data-np="${n.p}">Trang ${n.p}</button></b>${n.q?`<q>${esc(n.q)}</q>`:''}${esc(n.t)}</div>`).join('')};
drawNotes();
$('#nlist').addEventListener('click',e=>{const b=e.target.closest('[data-np]');if(b)goP(+b.dataset.np)});
$('#nadd').onclick=()=>{const t=$('#ntxt').value.trim();if(!t){$('#ntxt').focus();return}const s=String(getSelection?getSelection():'').trim().slice(0,80);notes.unshift({p:pno,q:s,t});$('#ntxt').value='';drawNotes();toast(`Đã lưu ghi chú ở trang ${pno}`)};
drawPage();

/* ===== 05 tài khoản ===== */
let H2=[{t:'Thiết kế cầu bê tông cốt thép',a:'Nguyễn Viết Trung',s:'ok',lab:'Đặt mượn, sẵn sàng nhận',p:'Tại quầy thư viện cơ sở 1. Nhận trước 17/12/2026.',code:'UTH-48 213'},{t:'Thủy lực công trình',a:'Nguyễn Cảnh Cầm',s:'wait',lab:'Đặt mượn, đang chuyển đến',p:'Sách ở An Khánh, đang trên đường đến cơ sở 1. Thư viện nhắn khi sách đến.'},{t:'Bài tập Sức bền vật liệu',a:'Bùi Trọng Lựu, Nguyễn Văn Vượng',s:'wait',lab:'Đặt chỗ, đang chờ',p:'Cả 8 bản đang có người mượn. Bạn đứng thứ 4 trong hàng chờ.'}];
const drawH=()=>{$('#holds').innerHTML=H2.length?H2.map((h,i)=>`<div class="hold">${cover(h)}<div>${P(h.s,h.lab)}<h3>${h.t}</h3><p>${h.p}</p>${h.code?`<div class="t2 muted" style="font-size:13px">Mã nhận sách</div><div class="code">${h.code}</div>`:''}<div class="row2" style="margin-top:12px"><button class="btn sm dan" type="button" data-hc="${i}">Hủy</button></div></div></div>`).join(''):'<div class="empty2">Bạn chưa đặt trước tài liệu nào.</div>';$('#tb-giu em').textContent=H2.length;drawPick()};
/* trang chủ: sách đặt mượn đã về, bấm để hiện mã nhận */
const drawPick=()=>{const h=H2.find(x=>x.code),w=H2.filter(x=>!x.code).length;
 $('#dpick').innerHTML=(h?`<h3 id="dp-h">Sách đặt mượn đã về quầy</h3><div class="dp-b">${cover(h)}<div><h4>${h.t}</h4><p>${h.p}</p></div></div><button class="btn pri dp-go" type="button" id="pick" aria-expanded="false" aria-controls="dcode">Xem mã nhận</button><div class="dp-c" id="dcode" hidden><b class="code">${h.code}</b><span>Đưa mã này cho thủ thư ở quầy.</span></div>`:'<h3 id="dp-h">Sách đặt mượn</h3><p class="muted">Chưa có cuốn nào về quầy.</p>')+(w?`<a class="lnk2 dp-w" href="#tai-khoan">${w} cuốn khác đang chờ</a>`:'');
 if(h)$('#pick').onclick=e=>{const o=$('#dcode').hidden;$('#dcode').hidden=!o;e.currentTarget.setAttribute('aria-expanded',o);e.currentTarget.textContent=o?'Ẩn mã nhận':'Xem mã nhận'}};
drawH();
$('#holds').addEventListener('click',e=>{const b=e.target.closest('[data-hc]');if(!b)return;const h=H2.splice(+b.dataset.hc,1)[0];drawH();toast(`Đã hủy “${h.t}”`)});
$('#hist tbody').innerHTML=[['Cơ học lý thuyết','Nguyễn Văn Đạo','14/04/2026','16/05/2026','Trả muộn 2 ngày'],['Hình học họa hình','Nguyễn Đình Điện','02/03/2026','28/03/2026',''],['Giải tích 2','Nguyễn Đình Trí','10/02/2026','03/03/2026',''],['Vật lý đại cương, tập 1','Lương Duyên Bình','12/10/2025','02/11/2025',''],['Tiếng Anh chuyên ngành xây dựng','Khoa Ngoại ngữ','15/09/2025','30/09/2025','']].map(r=>`<tr><td><b>${r[0]}</b><div class="t2 muted" style="font-size:14px">${r[1]}</div></td><td>${r[2]}</td><td>${r[3]}</td><td>${r[4]?P('warn',r[4]):''}</td></tr>`).join('');
const DS=[{n:'Đọc sau',b:[{t:'Cơ học vật liệu',a:'Đỗ Kiến Quốc'},{t:'Strength of Materials',a:'R. K. Rajput'},{t:'Kết cấu bê tông cốt thép',a:'Phan Quang Minh'}]},{n:'Ôn thi Sức bền vật liệu',b:[{t:'Sức bền vật liệu',a:'Lê Ngọc Hồng'},{t:'Bài tập Sức bền vật liệu',a:'Bùi Trọng Lựu'},{t:'Sức bền vật liệu (tập bài giảng)',a:'ThS. Trần Minh Tú'}]}];
let dsi=0;
const drawDS=()=>{$('#dsnav').innerHTML=DS.map((d,i)=>`<a href="#tai-khoan" data-ds="${i}"${i===dsi?' aria-current="true"':''}>${esc(d.n)}<span>${d.b.length}</span></a>`).join('')+'<button class="lnk" type="button" id="dsnew" style="margin:10px 12px">Tạo danh sách mới</button>';
 const d=DS[dsi];$('#dsbody').innerHTML=d.b.length?d.b.map((b,i)=>`<div class="mi" style="grid-template-columns:44px minmax(0,1fr) auto">${cover(b)}<div><a class="t1" href="#tim-kiem" data-q="${esc(b.t)}" style="text-decoration:none">${esc(b.t)}</a><div class="t2">${esc(b.a)}</div></div><button class="btn sm" type="button" data-dr="${i}">Bỏ khỏi danh sách</button></div>`).join(''):'<div class="empty2">Danh sách này chưa có tài liệu. Bấm Lưu ở trang tài liệu để thêm.</div>'};
drawDS();
$('#tp-ds').addEventListener('click',e=>{const a=e.target.closest('[data-ds]');if(a){e.preventDefault();dsi=+a.dataset.ds;drawDS();return}const r=e.target.closest('[data-dr]');if(r){DS[dsi].b.splice(+r.dataset.dr,1);drawDS();toast('Đã bỏ khỏi danh sách')}if(e.target.id==='dsnew'){DS.push({n:'Danh sách '+(DS.length+1),b:[]});dsi=DS.length-1;drawDS()}});
tabs('#atabs');tabs('#restabs');

/* ===== 06 giảng viên ===== */
const CAT=[{t:'Sức bền vật liệu',a:'Lê Ngọc Hồng',c:12},{t:'Bài tập Sức bền vật liệu',a:'Bùi Trọng Lựu, Nguyễn Văn Vượng',c:8},{t:'Cơ học vật liệu',a:'Đỗ Kiến Quốc',c:10},{t:'Strength of Materials',a:'R. K. Rajput',c:2},{t:'Cơ học kết cấu, tập 1',a:'Lều Thọ Trình',c:15},{t:'Cơ học kết cấu, tập 2',a:'Lều Thọ Trình',c:9},{t:'Kết cấu thép',a:'Phạm Văn Hội',c:11},{t:'Vật liệu xây dựng',a:'Phùng Văn Lự',c:20},{t:'Thí nghiệm vật liệu xây dựng',a:'Bộ môn Vật liệu',c:6},{t:'Mechanics of Materials',a:'R. C. Hibbeler',c:0}];
const CRS=[{n:'Sức bền vật liệu 1',k:'CD24A, CD24B',s:186,st:['ok','Đã công bố cho sinh viên'],m:[{t:'Sức bền vật liệu',a:'Lê Ngọc Hồng',c:'12 bản',ty:'b',s:['ok','Đã duyệt']},{t:'Bài tập Sức bền vật liệu',a:'Bùi Trọng Lựu, Nguyễn Văn Vượng',c:'8 bản',ty:'t',s:['ok','Đã duyệt']},{t:'Sức bền vật liệu (tập bài giảng)',a:'ThS. Trần Minh Tú',c:'Bản điện tử',ty:'t',s:['ok','Đã duyệt']},{t:'Strength of Materials',a:'R. K. Rajput',c:'2 bản, đọc tại chỗ',ty:'t',s:['wait','Chờ thư viện duyệt']}],w:'Giáo trình bắt buộc có 12 bản cho 186 sinh viên, mỗi bản phải xoay vòng cho khoảng 16 người.'},
{n:'Cơ học kết cấu',k:'CD23A',s:64,st:['ok','Đã công bố cho sinh viên'],m:[{t:'Cơ học kết cấu, tập 1',a:'Lều Thọ Trình',c:'15 bản',ty:'b',s:['ok','Đã duyệt']},{t:'Cơ học kết cấu, tập 2',a:'Lều Thọ Trình',c:'9 bản',ty:'b',s:['ok','Đã duyệt']},{t:'Kết cấu thép',a:'Phạm Văn Hội',c:'11 bản',ty:'t',s:['ok','Đã duyệt']}]},
{n:'Thí nghiệm vật liệu xây dựng',k:'TN24',s:40,st:['wait','Chưa công bố'],m:[]}];
let ci=0;
const drawCrs=()=>{$('#crs').innerHTML='<h2>Học phần bạn phụ trách</h2>'+CRS.map((c,i)=>`<a href="#giang-vien" data-ci="${i}"${i===ci?' aria-current="true"':''}><b>${c.n}</b><span>Lớp ${c.k}, ${c.s} sinh viên</span></a>`).join('');
 const c=CRS[ci];$('#cname').textContent=c.n;$('#cmeta').textContent=`Lớp ${c.k}, ${c.s} sinh viên`;$('#cstat').className='pill2 '+c.st[0];$('#cstat').textContent=c.st[1];
 $('#cwarn').innerHTML=c.w?`<div class="warnbox">${ic('warn')}<div><p>${c.w}</p><p style="margin-top:6px"><button class="lnk" type="button" id="wbuy">Đề xuất mua thêm bản</button></p></div></div>`:'';
 const grp=(ty,h)=>{const a=c.m.map((m,i)=>[m,i]).filter(x=>x[0].ty===ty);return `<h3>${h}</h3>`+(a.length?a.map(([m,i])=>`<div class="mi m5">${cover(m)}<div><div class="t1">${esc(m.t)}</div><div class="t2">${esc(m.a)}</div></div><div class="cp">${m.c}</div>${P(m.s[0],m.s[1])}<button class="ib" type="button" data-mr="${i}" aria-label="Bỏ ${esc(m.t)} khỏi học phần" style="width:38px;height:38px">${ic('x')}</button></div>`).join(''):`<p class="muted" style="font-size:14.5px;margin:6px 0 0">Chưa có tài liệu nào.</p>`)};
 $('#mat').innerHTML=grp('b','Giáo trình bắt buộc')+grp('t','Tài liệu tham khảo');
 $('#pc').innerHTML=CRS.map((x,i)=>`<option${i===ci?' selected':''}>${x.n}</option>`).join('')};
drawCrs();
$('#crs').addEventListener('click',e=>{const a=e.target.closest('[data-ci]');if(!a)return;e.preventDefault();ci=+a.dataset.ci;drawCrs()});
$('#mat').tabIndex=-1;
$('#mat').addEventListener('click',e=>{const b=e.target.closest('[data-mr]');if(!b)return;const c=ci,k=+b.dataset.mr,m=CRS[c].m.splice(k,1)[0];drawCrs();toast(`Đã bỏ “${esc(m.t)}” khỏi học phần`,()=>{CRS[c].m.splice(k,0,m);drawCrs()},$('#mat'))});
const sug=$('#sug');
$('#addq').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();if(q.length<2){sug.hidden=true;return}const have=new Set(CRS[ci].m.map(m=>m.t));const r=CAT.filter(b=>(b.t+' '+b.a).toLowerCase().includes(q));sug.innerHTML=r.length?r.map(b=>`<button type="button" data-add="${esc(b.t)}"${have.has(b.t)?' disabled':''}><span>${esc(b.t)}<small>${esc(b.a)}</small></span><span class="muted" style="font-size:13px">${have.has(b.t)?'Đã có':b.c?b.c+' bản':'Thư viện chưa có'}</span></button>`).join(''):'<p class="muted" style="padding:14px;margin:0;font-size:14.5px">Thư viện chưa có tài liệu này. Bạn có thể đề xuất mua ở bên dưới.</p>';sug.hidden=false});
sug.addEventListener('click',e=>{const b=e.target.closest('[data-add]');if(!b)return;const x=CAT.find(c=>c.t===b.dataset.add);CRS[ci].m.push({t:x.t,a:x.a,c:x.c?x.c+' bản':'Chưa có bản',ty:'t',s:['wait','Chờ thư viện duyệt']});sug.hidden=true;$('#addq').value='';drawCrs();toast(`Đã thêm “${x.t}”, chờ thư viện duyệt`)});
document.addEventListener('click',e=>{if(!e.target.closest('.adder'))sug.hidden=true});
const PR=[{t:'Mechanics of Materials, 10th ed.',c:'Sức bền vật liệu 1',n:5,d:'02/12/2026',s:['wait','Đang đặt mua']},{t:'Kết cấu thép',c:'Cơ học kết cấu',n:10,d:'18/11/2026',s:['ok','Đã về, đang biên mục']}];
const drawPR=()=>{$('#ptab tbody').innerHTML=PR.map(p=>`<tr><td><b>${esc(p.t)}</b></td><td>${esc(p.c)}</td><td class="num">${p.n}</td><td>${p.d}</td><td>${P(p.s[0],p.s[1])}</td></tr>`).join('')};
drawPR();
const toPro=()=>{$('#prosec').scrollIntoView({behavior:'smooth'});$('#pt').focus()};
$('#gopro').onclick=e=>{e.preventDefault();toPro()};
$('#cwarn').addEventListener('click',e=>{if(e.target.id==='wbuy'){$('#pt').value='Sức bền vật liệu';$('#pa').value='Lê Ngọc Hồng';$('#pp').value='NXB Khoa học và Kỹ thuật, 2019';$('#pn').value=8;$('#pr').value='Giáo trình bắt buộc của học phần, hiện 12 bản cho 186 sinh viên.';toPro()}});
$('#pform').addEventListener('submit',e=>{e.preventDefault();const d=new Date();PR.unshift({t:$('#pt').value.trim(),c:$('#pc').value,n:+$('#pn').value||1,d:`${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}/${d.getFullYear()}`,s:['wait','Chờ thư viện duyệt']});drawPR();e.target.reset();$('#pn').value=10;drawCrs();toast('Đã gửi đề xuất. Thư viện sẽ trả lời qua email trường.')});

/* ===== điện thoại: giao diện ứng dụng di động ===== */
const MI={card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',stack:'<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/>',scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8v8M10.5 8v8M14 8v8M17 8v8"/>',share:'<path d="M12 3v12"/><path d="m7 8 5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17.5h.01"/>',out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',send:'<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4 20-7Z"/>',door:'<path d="M3 21h18"/><path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17"/><path d="M14 12h.01"/>',file:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14h6M9 17h4"/>',lib:'<path d="M4 21V9l8-5 8 5v12"/><path d="M9 21v-6h6v6"/>',shelf:'<path d="M4 4v16M20 4v16M4 12h16M4 20h16"/><path d="M8 12V7M11 12V8M15 20v-5"/>'};
const mi=(n,s)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${s?` style="width:${s}px;height:${s}px"`:''}>${MI[n]||IC[n]}</svg>`;
const mStatus=`<div class="msb" aria-hidden="true"><b>9:41</b><span><svg viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg><svg viewBox="0 0 16 12"><path d="M8 2.5c2.3 0 4.4.9 6 2.4l1.1-1.2A10.3 10.3 0 0 0 8 .9 10.3 10.3 0 0 0 .9 3.7L2 4.9a8.6 8.6 0 0 1 6-2.4Zm0 3.3c1.4 0 2.7.5 3.7 1.4l1.1-1.2A7 7 0 0 0 8 4.1a7 7 0 0 0-4.8 1.9l1.1 1.2c1-.9 2.3-1.4 3.7-1.4Zm0 3.3c.6 0 1.2.2 1.6.6L8 11.5 6.4 9.7c.4-.4 1-.6 1.6-.6Z"/></svg><svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="23" height="11" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="17" height="8" rx="1.6"/><path d="M25 4v4c.8-.3 1.3-1.1 1.3-2S25.8 4.3 25 4Z" opacity=".4"/></svg></span></div>`;
const mTabs=a=>`<nav class="mtab" aria-label="Điều hướng chính">${[['search','Tra cứu'],['stack','Bộ sưu tập'],['read','Mượn của tôi'],['user','Tài khoản']].map((t,i)=>`<a href="#dien-thoai"${i===a?' aria-current="page"':''}>${mi(t[0])}${t[1]}</a>`).join('')}</nav>`;
const mLogo=()=>{const l=document.querySelector('img.logo');return l?`<img class="logo" src="${l.src}" alt="UTH">`:''};
const mBars=s=>{let x=0,o='';const w=[];for(const ch of s+s.split('').reverse().join('')){const n=+ch;w.push(1+n%3,1+(n*7)%2)}w.forEach((v,i)=>{if(i%2===0)o+=`<rect x="${x}" y="0" width="${v}" height="46"/>`;x+=v});return `<svg viewBox="0 0 ${x} 46" preserveAspectRatio="none" aria-hidden="true">${o}</svg>`};
const mScreens=()=>{
 const home=`${mStatus}<div class="mbody">
  <div class="mhd">${mLogo()}<span class="ttl">Thư viện</span><span class="sp"></span><button type="button" class="mib" aria-label="Thông báo, có tin mới">${mi('bell')}<span class="dot"></span></button><span class="mav" aria-label="Tài khoản Minh Anh">MA</span></div>
  <div class="mpad">
   <div class="msr">${mi('search')}<b>Tìm sách, tác giả, chủ đề</b><span class="sep"></span><button type="button" class="mib" aria-label="Quét mã sách">${mi('scan')}</button></div>
   <div class="malert"><div><b>Sách đặt mượn đã về quầy</b><span>Thiết kế cầu bê tông cốt thép, nhận trước 17/12</span></div><button type="button" class="mbtn p">Mã nhận</button></div>
   <div class="msh"><h2>Gợi ý cho bạn</h2><a href="#dien-thoai">Xem tất cả</a></div>
   <div class="mrow">${REC[0].b.slice(0,4).map(b=>`<figure>${cover(b)}<h3>${b.t}</h3><p>${b.w.split(',')[0]}</p></figure>`).join('')}</div>
   <div class="msh"><h2>Tra theo ngành</h2></div>
   <div class="mtopics">${Object.entries(LN).map(([k,v])=>`<a href="#dien-thoai"><i style="background:var(--${k})"></i>${v}</a>`).join('')}</div>
  </div></div>${mTabs(0)}`;

 const avail=b=>b.st==='ok'?`<div class="mav2"><i></i>Có sẵn, ${b.c[0]} bản ở ${b.k.replace('Cơ sở 1, ','cơ sở 1, ')}</div>`:b.st==='no'?`<div class="mav2 no"><i></i>Đã được mượn hết, đặt chỗ được</div>`:`<div class="mav2 dg"><i></i>Mượn trực tuyến, ${b.dig.replace(/^PDF, |^Toàn văn, |^Bài báo, /,'')}</div>`;
 const resList=n=>`<ul class="mres">${R.slice(0,n).map(b=>`<li>${cover(b)}<div><div class="ty">${b.ty}, ${b.y}</div><h3>${b.t}</h3><div class="au">${b.a}</div>${avail(b)}</div></li>`).join('')}</ul>`;
 const resTop=`<div class="mtop"><button type="button" class="mib" aria-label="Quay lại">${mi('left')}</button><div class="msr">${mi('search',20)}<b class="v">Sức bền vật liệu</b><button type="button" class="mib" aria-label="Xóa từ khóa">${mi('x',18)}</button></div></div>`;
 const results=`${mStatus}<div class="mbody">${resTop}
  <div class="mchips"><span class="mchip">${mi('sliders')}Bộ lọc<em>1</em></span><span class="mchip on">Cơ sở 1${mi('x')}</span><span class="mchip">Có sẵn</span><span class="mchip">Tài liệu số</span></div>
  <div class="mmeta"><span><b>105</b> kết quả</span><span>Phù hợp nhất ${mi('right',14).replace('class="i"','class="i" style="transform:rotate(90deg);width:14px;height:14px;vertical-align:-2px"')}</span></div>
  ${resList(5)}</div>${mTabs(0)}`;
 const filt=`${mStatus}<div class="mbody">${resTop}
  <div class="mchips"><span class="mchip">${mi('sliders')}Bộ lọc<em>1</em></span><span class="mchip on">Cơ sở 1${mi('x')}</span><span class="mchip">Có sẵn</span></div>
  ${resList(3)}</div>${mTabs(0)}
  <div class="mdim"></div>
  <div class="msheet" role="dialog" aria-label="Bộ lọc"><div class="grab"></div>
   <header><h2>Bộ lọc</h2><button type="button">Đặt lại</button></header>
   <div class="mfs"><h3>Loại tài liệu</h3><div class="mtopics"><a class="on" href="#dien-thoai">Tất cả</a><a href="#dien-thoai">Sách in</a><a href="#dien-thoai">Giáo trình</a><a href="#dien-thoai">Tài liệu số</a><a href="#dien-thoai">Luận văn</a><a href="#dien-thoai">Bài báo</a></div></div>
   <div class="mfs"><h3>Cơ sở thư viện</h3><div class="mradio"><label>Cả năm cơ sở<input type="radio" name="mcs" disabled></label><label>Cơ sở 1, Thạnh Mỹ Tây<input type="radio" name="mcs" checked disabled></label><label>Giảng đường An Khánh<input type="radio" name="mcs" disabled></label><label>Giảng đường Quận 12<input type="radio" name="mcs" disabled></label><label>Giảng đường Vũng Tàu<input type="radio" name="mcs" disabled></label><label>Cơ sở 2, Đồng Nai<input type="radio" name="mcs" disabled></label></div></div>
   <div class="mfs"><div class="mtog"><span>Chỉ tài liệu có sẵn<small>Ẩn sách đã được mượn hết</small></span><i aria-hidden="true"></i></div></div>
   <div class="mfoot"><button type="button" class="mbtn p">Xem 38 kết quả</button></div>
  </div>`;
 const b=R[0]||{t:'Sức bền vật liệu',a:'Lê Ngọc Hồng',ty:'Giáo trình',y:2019,p:'',c:[4,12],k:'Cơ sở 1, kệ B14',n:''};
 const detail=`${mStatus}<div class="mbody">
  <div class="mtop" style="padding-right:8px"><button type="button" class="mib" aria-label="Quay lại">${mi('left')}</button><span style="flex:1"></span><button type="button" class="mib" aria-label="Chia sẻ">${mi('share')}</button><button type="button" class="mib" aria-label="Lưu vào bộ sưu tập">${mi('bookmark')}</button></div>
  <div class="mdt"><div class="cvw">${cover(b)}</div>
   <div class="ty">${b.ty}, tái bản lần thứ 5</div>
   <h1>${b.t}</h1><div class="au">${b.a}</div>
   <div class="mbox"><div>${mi('shelf')}<span><b>Còn ${b.c[0]} trong ${b.c[1]} bản</b><small>${b.k}, ký hiệu ${b.n}</small></span></div><div>${mi('read')}<span><b>Có bản số tập bài giảng</b><small>Mượn trực tuyến bằng tài khoản trường</small></span></div></div>
   <dl class="mkv"><dt>Nhà xuất bản</dt><dd>${b.p}</dd><dt>Ngôn ngữ</dt><dd>Tiếng Việt</dd><dt>Học phần</dt><dd>Sức bền vật liệu 1</dd></dl>
  </div></div>
  <div class="mact"><button type="button" class="mbtn s" aria-label="Lưu vào bộ sưu tập">${mi('bookmark')}Lưu</button><button type="button" class="mbtn p cta">Đặt mượn</button></div>`;
 const L=(typeof L2!=='undefined'?L2:[]);
 const loans=`${mStatus}<div class="mbody"><h1 class="mh1">Mượn của tôi</h1>
  <div class="mseg"><span aria-current="true">Đang mượn</span><span>Đặt trước</span><span>Lịch sử</span></div>
  <div class="mready"><p><b>Thiết kế cầu bê tông cốt thép đã về</b>Nhận tại quầy cơ sở 1 trước 20:30 ngày 17/12.</p><button type="button" class="mbtn p">Xem mã nhận sách</button></div>
  <ul class="mloans">${L.map(l=>`<li>${cover(l)}<div><h3>${l.t}</h3><p>Hạn trả ${fd(l.d)}</p></div>${noRen(l)?`<span class="lock">${stOf(l)==='qh'?'Quá hạn':l.lock?'Có người đặt chỗ':l.r?'Đã gia hạn':'Chưa đến hạn gia hạn'}</span>`:`<button type="button" class="mbtn s">Gia hạn</button>`}</li>`).join('')}</ul>
  </div>${mTabs(2)}`;
 const me=`${mStatus}<div class="mbody">
  <div class="mme"><span class="mav">MA</span><div><b>${RD.n}</b><span>Lớp CD24A, khoa Kỹ thuật xây dựng</span></div></div>
  <div class="mcard"><div class="top"><span>Thẻ thư viện</span><span>Còn hạn đến ${RD.ex}</span></div><b class="nm">${RD.n}</b><div class="bc">${mBars(RD.id)}<span>${RD.id}</span></div><small>Đưa mã này cho thủ thư khi mượn, trả sách hoặc vào phòng đọc.</small></div>
  <ul class="mlist">${[['bell','Thông báo'],['send','Đề xuất mua tài liệu'],['door','Đặt phòng học nhóm'],['file','Nộp luận văn điện tử'],['card','Phí thư viện','0 đ'],['clock','Giờ mở cửa năm cơ sở'],['globe','Ngôn ngữ','Tiếng Việt'],['help','Hỏi thủ thư']].map(r=>`<li><a href="#dien-thoai">${mi(r[0])}<span>${r[1]}</span>${r[2]?`<em>${r[2]}</em>`:''}${mi('right').replace('class="i"','class="i chev"')}</a></li>`).join('')}</ul>
  </div>${mTabs(3)}`;
 return [[home,'Tra cứu','Ô tìm luôn ở trên cùng, sách đặt mượn đã về báo ngay dưới'],[results,'Kết quả tìm kiếm','Mỗi kết quả cho biết còn sách ở kệ nào'],[filt,'Bộ lọc','Mở từ dưới lên, xem trước số kết quả'],[detail,'Chi tiết tài liệu','Nút đặt mượn luôn nằm ở đáy màn hình'],[loans,'Mượn của tôi','Hạn trả theo học kỳ và sách đặt mượn đã về'],[me,'Tài khoản','Thẻ thư viện có mã vạch để mượn tại quầy']];
};
const phones=()=>{if($('#phones').children.length)return;$('#phones').innerHTML=mScreens().map(s=>`<figure><div class="ms">${s[0]}</div><figcaption>${s[1]}</figcaption></figure>`).join('')};

if(window.frameElement)document.body.classList.add('framed');

/* ===== khu nghiệp vụ: chung ===== */
$('#smenu').onclick=()=>$('#snav').classList.toggle('on');
$('#snav').addEventListener('click',e=>{if(e.target.closest('a'))$('#snav').classList.remove('on')});
$('#gsf').addEventListener('submit',e=>{e.preventDefault();const q=$('#gsq').value.trim();if(!q)return;location.hash='ban-doc';$('#rf').value=q;drawR()});

/* ===== T1 lưu thông ===== */
const RD={n:'Nguyễn Minh Anh',id:'2351160482',k:'Sinh viên, lớp CD24A, khoa Kỹ thuật xây dựng',ex:'30/09/2027',has:4,max:5};
$('#lcbc').innerHTML=mBars(RD.id)+`<span>${RD.id}</span>`;
const LTI=[
 {c:'01.0612',t:'Cơ học vật liệu',a:'Lê Ngọc Hồng',k:'Cơ sở 1, tiếng Việt',r:'ok',p:'Mượn về nhà',m:'Hạn trả 16/01/2027',q:'v'},
 {c:'01.0733',t:'Thí nghiệm vật liệu xây dựng',a:'Phạm Duy Hữu',k:'Cơ sở 1, tiếng Việt',r:'ok',p:'Mượn về nhà',m:'Hạn trả 16/01/2027',q:'v'},
 {c:'LV.0214',t:'Đánh giá độ bền mỏi dầm cầu thép',a:'Luận văn thạc sĩ, 2023',k:'Kho luận văn',r:'read',p:'Chỉ đọc tại chỗ',m:'Luận văn không cho mượn về nhà',act:'Cho đọc tại chỗ'},
 {c:'01.1880',t:'Bridge Engineering Handbook',a:'Wai-Fah Chen',k:'Cơ sở 1, tiếng Anh',r:'stop',p:'Không cho mượn',m:'Bản cuối trên giá đang giữ cho bạn đọc Lê Văn Hùng'}
];
const ltq={v:3,r:0};
const drawCirc=()=>{const st={ok:'ok',read:'wait',stop:'warn',done:'ok'};
 $('#litems tbody').innerHTML=LTI.map((b,i)=>`<tr class="lt-${b.r}"><td class="m">${b.c}</td><td><b>${b.t}</b><div class="muted">${b.a}</div></td><td class="lt-k">${b.k}</td><td>${P(st[b.r],b.p)}<div class="lt-why">${b.m}</div>${b.act?`<button class="btn sm lt-act" type="button" data-la="${i}">${b.act}</button>`:''}</td><td><button class="ib" type="button" data-lx="${i}" aria-label="Bỏ ${b.t}" style="width:38px;height:38px">${ic('x')}</button></td></tr>`).join('')||'<tr><td colspan="5" class="muted nol" style="text-align:center">Quét mã vạch trên sách để thêm vào phiên</td></tr>';
 const home=LTI.filter(b=>b.r==='ok'&&b.q==='v').length,rd2=LTI.filter(b=>b.r==='done').length;
 $('#qv').textContent=`${ltq.v+home} / 5`;$('#qvn').style.width=(home*20)+'%';$('#qr').textContent=`${rd2} / 3`;$('#qrn').style.width=(rd2*33.3)+'%';
 const parts=[];if(home)parts.push(`${home} cuốn mượn về`);if(rd2)parts.push(`${rd2} cuốn đọc tại chỗ`);
 $('#ldo').disabled=!parts.length;$('#ldo').textContent=parts.length?'Ghi mượn '+parts.join(', '):'Ghi mượn'};
drawCirc();
$('#litems').addEventListener('click',e=>{const a=e.target.closest('[data-la]'),x=e.target.closest('[data-lx]');
 if(a){const b=LTI[+a.dataset.la];b.r='done';b.p='Đọc tại chỗ';b.m='Trả lại quầy trước khi rời phòng đọc';delete b.act;drawCirc()}
 if(x){LTI.splice(+x.dataset.lx,1);drawCirc()}});
$('#lscan').addEventListener('submit',e=>{e.preventDefault();$('#lin').value='';toast('Đã thêm vào phiên cho mượn')});
$('#ldo').onclick=()=>toast(`Đã ${$('#ldo').textContent.toLowerCase()} cho Nguyễn Minh Anh. Biên nhận đã gửi vào email trường.`);
$('#lend').onclick=()=>toast('Đã kết thúc phiên. Quét thẻ tiếp theo để bắt đầu.');
/* ===== T2 biên mục ===== */
const QU=[['Kỹ thuật thi công cầu','Đang biên mục'],['Giáo trình Kinh tế vận tải đa phương thức','Chờ gắn tệp PDF'],['Luận văn: Tối ưu tuyến xe buýt nhanh','Chờ duyệt toàn văn'],['Mechanics of Materials, 10th ed.','Đã đặt mua, chưa về'],['Kết cấu thép','Chờ dán nhãn']];
$('#queue').innerHTML='<h2 style="font-size:13px;color:var(--mut);font-weight:600;margin:0 12px 8px">Đang biên mục</h2>'+QU.map((q,i)=>`<a href="#bien-muc"${i===0?' aria-current="true"':''}><b>${q[0]}</b><span>${q[1]}</span></a>`).join('');
const F=[['tt','Nhan đề','w'],['au','Tác giả'],['pb','Nhà xuất bản'],['pl','Nơi xuất bản'],['yr','Năm'],['pg','Số trang'],['sz','Khổ'],['dd','Phân loại DDC'],['cn','Ký hiệu xếp giá'],['su','Chủ đề','w']];
const FV={tt:'Kỹ thuật thi công cầu',au:'Nguyễn Viết Trung',pb:'Xây dựng',pl:'Hà Nội',yr:'2024',pg:'312',sz:'27 cm',dd:'624.2',cn:'624.2 NG527T',su:'Cầu; Thi công; Kỹ thuật xây dựng'};
$('#cform').innerHTML=F.map(f=>`<label class="fld${f[2]?' w':''}"><span>${f[1]}</span><input id="f-${f[0]}" name="${f[0]}" autocomplete="off"${f[0]==='cn'||f[0]==='dd'?' class="mono"':''}></label>`).join('');
const fv=k=>$('#f-'+k).value.trim();
const drawMarc=()=>{const au=fv('au').split(' ');const inv=au.length>1?au[0]+', '+au.slice(1).join(' '):fv('au');
 const rows=[['020','##','$a '+$('#isbn').value],['041','0#','$a vie'],['082','04','$a '+fv('dd')+' $b '+fv('cn').split(' ').pop()],['100','1#','$a '+inv],['245','10','$a '+fv('tt')+' / $c '+fv('au')],['260','##','$a '+fv('pl')+' : $b '+fv('pb')+', $c '+fv('yr')],['300','##','$a '+fv('pg')+' tr. ; $c '+fv('sz')],...fv('su').split(';').map(s=>['650','#7','$a '+s.trim()])];
 $('#marc').innerHTML=rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${esc(r[2])}</td></tr>`).join('')};
$('#isbnf').addEventListener('submit',e=>{e.preventDefault();for(const k in FV)$('#f-'+k).value=FV[k];drawMarc();$('#isbnmsg').innerHTML=`${ic('check',16)} Đã lấy biểu ghi từ thư viện liên thông. Kiểm tra lại ký hiệu xếp giá trước khi đưa lên.`;$('#isbnmsg').style.color='var(--acc)'});
$('#cview').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;$('#cview').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));drawMarc();$('#cform').hidden=b.dataset.c!=='form';$('#cmarc').hidden=b.dataset.c!=='marc'});
const CP=[];
const drawCP=()=>{$('#cptab tbody').innerHTML=CP.length?CP.map(c=>`<tr><td class="m">${c[0]}</td><td>${c[1]}</td><td>${c[2]}</td><td class="m">${fv('cn')||'Chưa có'}</td><td>${P('wait','Đang xử lý')}</td></tr>`).join(''):'<tr><td colspan="5" class="muted nol" style="text-align:center">Chưa có bản nào. Bấm Thêm bản để đăng ký từng cuốn.</td></tr>'};
drawCP();
$('#addcp').onclick=()=>{CP.push(['01.'+(4471+CP.length),'Cơ sở 1',CP.length%3===2?'Kho giáo trình':'Kho mở']);drawCP()};
$('#file').onchange=e=>{const f=e.target.files[0];$('#fname').textContent=f?`Đã chọn: ${f.name}`:''};
$('#cdraft').onclick=()=>{$('#savest').textContent='Lưu nháp lúc '+now().slice(6);toast('Đã lưu nháp')};
$('#cpub').onclick=()=>{if(!fv('tt')){toast('Cần có nhan đề trước khi đưa lên danh mục');$('#f-tt').focus();return}addLog('Lê Thu Hà',`Đưa “${fv('tt')}” lên danh mục với ${CP.length} bản`);toast(`Đã đưa “${fv('tt')}” lên danh mục. Bạn đọc tìm thấy ngay.`)};
$('#newrec').onclick=()=>{F.forEach(f=>$('#f-'+f[0]).value='');$('#isbn').value='';CP.length=0;drawCP();$('#isbn').focus()};

/* ===== T3 bạn đọc ===== */
const RDS=[['Nguyễn Minh Anh','2351160482','Sinh viên',4,0,'ok','Còn hạn'],['Trần Quốc Bảo','2251140217','Sinh viên',3,1,'ok','Còn hạn'],['Huỳnh Gia Hân','2151120933','Sinh viên',2,2,'warn','Đang khóa'],['ThS. Trần Minh Tú','GV0412','Giảng viên',6,0,'ok','Còn hạn'],['Lê Văn Hùng','2451170058','Sinh viên',1,0,'ok','Còn hạn'],['Đỗ Thanh Tâm','CH25-0311','Học viên cao học',3,0,'wait','Hết hạn 31/12'],['Phạm Ngọc Lan','NT-00128','Ngoài trường',1,0,'wait','Hết hạn 20/12'],['Võ Hoàng Phúc','2351150760','Sinh viên',0,0,'ok','Còn hạn'],['TS. Nguyễn Thị Hoa','GV0157','Giảng viên',9,0,'ok','Còn hạn'],['Bùi Khánh Linh','2251160344','Sinh viên',5,0,'ok','Còn hạn']];
const drawR=()=>{const q=$('#rf').value.trim().toLowerCase(),t=$('#rt').value,s=$('#rs2').value;const r=RDS.map((x,i)=>[x,i]).filter(([x])=>(!q||(x[0]+x[1]).toLowerCase().includes(q))&&(!t||x[2]===t)&&(!s||x[5]===s));
 $('#rtab tbody').innerHTML=r.map(([x,i])=>`<tr class="click" data-rd="${i}" tabindex="0"><td><b>${x[0]}</b></td><td class="m">${x[1]}</td><td>${x[2]}</td><td class="num">${x[3]}</td><td>${x[4]?P('warn',x[4]+' cuốn'):''}</td><td>${P(x[5],x[6])}</td></tr>`).join('')||'<tr><td colspan="6" class="muted nol" style="text-align:center">Không có bạn đọc khớp.</td></tr>';$('#rcount').textContent=r.length===RDS.length?`${r.length} bạn đọc`:`${r.length} trong ${RDS.length} bạn đọc`};
['#rf','#rt','#rs2'].forEach(s=>$(s).addEventListener('input',drawR));drawR();
const dr=$('#drawer');let drLast=null;
const openR=i=>{const x=RDS[i];drLast=document.activeElement;dr.innerHTML=`<button class="ib x" type="button" id="drx" aria-label="Đóng">${ic('x')}</button><div class="av" aria-hidden="true" style="width:56px;height:56px;font-size:20px">${x[0].replace(/^(ThS\.|TS\.) /,'').split(' ').slice(-2).map(w=>w[0]).join('')}</div><h2 id="drn" style="margin-top:12px">${x[0]}</h2><p class="muted" style="margin:4px 0 0">${x[2]}, mã ${x[1]}</p><div class="flags">${P(x[5],'Thẻ '+x[6].toLowerCase())}${x[4]?P('warn',x[4]+' cuốn quá hạn'):''}</div>
 <section><h3>Đang mượn ${x[3]} cuốn</h3>${x[3]?`<table class="t"><tbody>${['Sức bền vật liệu','Kinh tế vận tải biển','Vẽ kỹ thuật xây dựng','Cơ học kết cấu, tập 1','Giải tích 2','Mạng máy tính','Kết cấu thép','Vật liệu xây dựng','Hình học họa hình'].slice(0,Math.min(x[3],4)).map((b,j)=>`<tr><td>${b}</td><td class="num${j<x[4]?' st-due':''}">${j<x[4]?'Quá hạn':'Hạn 16/01/2027'}</td></tr>`).join('')}</tbody></table>${x[3]>4?`<p class="muted" style="font-size:14px">và ${x[3]-4} cuốn khác</p>`:''}`:'<p class="muted">Không mượn cuốn nào.</p>'}</section>
 <section><h3>Thao tác</h3><div class="row2"><button class="btn sm" type="button" data-da="renew">Gia hạn thẻ 1 năm</button>${x[4]?'<button class="btn sm" type="button" data-da="remind">Gửi nhắc trả sách</button>':''}${x[5]==='warn'?'<button class="btn sm pri" type="button" data-da="unlock">Mở khóa thẻ</button>':'<button class="btn sm dan" type="button" data-da="lock">Khóa thẻ</button>'}</div><div id="lockr" hidden style="margin-top:12px"><label class="fld"><span>Lý do khóa</span><select><option>Quá hạn trả sách nhiều lần</option><option>Làm mất tài liệu chưa bồi thường</option><option>Theo đề nghị của khoa</option></select></label><div class="row2" style="margin-top:10px"><button class="btn sm dan" type="button" data-da="lockok">Xác nhận khóa thẻ</button></div></div></section>`;
 dr.dataset.i=i;dr.classList.add('on');dr.focus()};
const closeR=()=>{dr.classList.remove('on');drLast&&drLast.focus()};
$('#rtab').addEventListener('click',e=>{const r=e.target.closest('[data-rd]');if(r)openR(+r.dataset.rd)});
$('#rtab').addEventListener('keydown',e=>{const r=e.target.closest('[data-rd]');if(r&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openR(+r.dataset.rd)}});
dr.addEventListener('click',e=>{if(e.target.closest('#drx'))return closeR();const b=e.target.closest('[data-da]');if(!b)return;const x=RDS[dr.dataset.i],a=b.dataset.da;
 if(a==='lock'){$('#lockr').hidden=false;return}
 if(a==='lockok'){x[5]='warn';x[6]='Đang khóa';addLog('Lê Thu Hà',`Khóa thẻ bạn đọc ${x[0]}`);toast(`Đã khóa thẻ ${x[0]}`)}
 if(a==='unlock'){x[5]='ok';x[6]='Còn hạn';addLog('Lê Thu Hà',`Mở khóa thẻ bạn đọc ${x[0]}`);toast(`Đã mở khóa thẻ ${x[0]}`)}
 if(a==='renew'){x[5]=x[5]==='warn'?'warn':'ok';if(x[5]!=='warn')x[6]='Còn hạn';toast(`Đã gia hạn thẻ ${x[0]} thêm 1 năm`)}
 if(a==='remind'){toast(`Đã gửi email nhắc trả sách cho ${x[0]}`);return}
 drawR();openR(+dr.dataset.i)});

/* ===== T4 duyệt ===== */
const DP=[{t:'Mechanics of Materials, 10th ed.',a:'R. C. Hibbeler, Pearson',who:'ThS. Trần Minh Tú, khoa Kỹ thuật xây dựng',c:'Sức bền vật liệu 1, 186 sinh viên',n:5,why:'Bản tiếng Anh dùng cho lớp chất lượng cao. Thư viện chưa có bản nào.',s:null},{t:'Bộ luật Hàng hải Việt Nam và văn bản hướng dẫn',a:'NXB Chính trị quốc gia Sự thật',who:'TS. Nguyễn Thị Hoa, khoa Hàng hải',c:'Luật Hàng hải, 120 sinh viên',n:10,why:'Bản đang có là năm 2016, chưa cập nhật các nghị định mới.',s:null},{t:'Supply Chain Management: Strategy, Planning and Operation',a:'S. Chopra, Pearson',who:'Bùi Khánh Linh, sinh viên ngành Logistics',c:'Không gắn học phần',n:1,why:'Cần cho đề tài nghiên cứu khoa học sinh viên năm nay.',s:null}];
const HL=[{t:'Strength of Materials',a:'R. K. Rajput',who:'ThS. Trần Minh Tú',c:'Sức bền vật liệu 1',ty:'Tham khảo',have:'2 bản, đang để kho ngoại văn',s:null},{t:'Thí nghiệm vật liệu xây dựng',a:'Bộ môn Vật liệu',who:'ThS. Trần Minh Tú',c:'Thí nghiệm vật liệu xây dựng',ty:'Bắt buộc',have:'6 bản cho 40 sinh viên',s:null}];
const drawDP=()=>{$('#dp-mua').innerHTML=DP.map((p,i)=>`<div class="prop"><div>${p.s?P(p.s[0],p.s[1]):P('wait','Chờ duyệt')}<h3>${esc(p.t)}</h3><p>${esc(p.a)}. ${p.n} bản</p><p>Đề xuất bởi ${esc(p.who)}. ${esc(p.c)}</p><p class="why2">${esc(p.why)}</p></div><div class="acts2">${p.s?'':`<button class="btn sm" type="button" data-dno="${i}">Từ chối</button><button class="btn sm pri" type="button" data-dok="${i}">Duyệt mua</button>`}</div></div>`).join('');
 $('#dp-hl').innerHTML=HL.map((p,i)=>`<div class="prop"><div>${p.s?P(p.s[0],p.s[1]):P('wait','Chờ duyệt')}<h3>${esc(p.t)}</h3><p>${esc(p.a)}. ${p.ty} cho học phần ${esc(p.c)}</p><p>Giảng viên ${esc(p.who)}. Thư viện có ${esc(p.have)}</p></div><div class="acts2">${p.s?'':`<button class="btn sm pri" type="button" data-hok="${i}">Duyệt và chuyển sang kho giáo trình</button>`}</div></div>`).join('');
 $('#db-mua em').textContent=DP.filter(p=>!p.s).length;$('#db-hl em').textContent=HL.filter(p=>!p.s).length;const n=DP.filter(p=>!p.s).length+HL.filter(p=>!p.s).length;const b=$('#snav a[data-v=duyet] em');if(b){b.textContent=n;b.hidden=!n}};
drawDP();tabs('#dtabs');
$('#v-duyet').addEventListener('click',e=>{const b=e.target.closest('[data-dok],[data-dno],[data-hok]');if(!b)return;
 if(b.dataset.dok){const p=DP[b.dataset.dok];p.s=['ok','Đã duyệt mua'];addLog('Lê Thu Hà',`Duyệt mua “${p.t}”`);toast('Đã duyệt. Người đề xuất nhận email báo kết quả.')}
 if(b.dataset.dno){const p=DP[b.dataset.dno];p.s=['warn','Đã từ chối'];addLog('Lê Thu Hà',`Từ chối đề xuất “${p.t}”`);toast('Đã từ chối và báo cho người đề xuất')}
 if(b.dataset.hok){const p=HL[b.dataset.hok];p.s=['ok','Đã duyệt, chuyển kho giáo trình'];addLog('Lê Thu Hà',`Duyệt học liệu “${p.t}” cho học phần ${p.c}`);toast('Đã duyệt học liệu')}
 drawDP()});

/* ===== A1 thống kê ===== */
$('#kpi').innerHTML=[['Lượt mượn','18.426','+12% so với học kỳ trước','up'],['Lượt đọc tài liệu số','9.870','+31%','up'],['Lượt vào thư viện','41.205','+4%','up'],['Trả đúng hạn','91%','giảm 2 điểm','dn']].map(k=>`<div><span>${k[0]}</span><b>${k[1]}</b><small class="${k[3]}">${k[2]}</small></div>`).join('');
const WK=[612,880,1104,1236,1190,1302,1275,1340,1410,1388,1452,1220,1396,1480,1562,978];
const drawWk=()=>{const s=$('#wks'),W=s.clientWidth||600,Hh=s.clientHeight||260,pl=40,pb=26,pt=8,mx=1600,bw=(W-pl)/WK.length;
 let g='';for(const v of [0,400,800,1200,1600]){const y=pt+(Hh-pt-pb)*(1-v/mx);g+=`<line class="gl" x1="${pl}" x2="${W}" y1="${y}" y2="${y}"/><text class="ax" x="${pl-8}" y="${y+4}" text-anchor="end">${v.toLocaleString('vi-VN')}</text>`}
 WK.forEach((v,i)=>{const h=(Hh-pt-pb)*v/mx,x=pl+i*bw+bw*.18,w=bw*.64,y=Hh-pb-h;g+=`<rect class="b${i===WK.length-1?' cur':''}" data-w="${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><rect class="hit" data-w="${i}" x="${pl+i*bw}" y="${pt}" width="${bw}" height="${Hh-pt-pb}"/>`;if(i%3===0||i===WK.length-1)g+=`<text class="ax" x="${x+w/2}" y="${Hh-6}" text-anchor="middle">T${i+1}</text>`});
 s.setAttribute('viewBox',`0 0 ${W} ${Hh}`);s.innerHTML=g};
const wtip=$('#wtip');
/* tooltip tuần: rê chuột, hoặc focus biểu đồ rồi dùng ← → Home End */
const hideWk=()=>{wtip.classList.remove('on');$('#wks').querySelectorAll('.hov').forEach(x=>x.classList.remove('hov'))};
const showWk=(i,cx,cy)=>{const s=$('#wks');s.querySelectorAll('.hov').forEach(x=>x.classList.remove('hov'));const bar=s.querySelector(`rect.b[data-w="${i}"]`);if(!bar)return;bar.classList.add('hov');
 wtip.innerHTML=`<b>${WK[i].toLocaleString('vi-VN')} lượt</b>Tuần ${i+1}${i===WK.length-1?', chưa hết tuần':''}`;const b=$('#wk').getBoundingClientRect();
 if(cx==null){const r=bar.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top}let x=cx-b.left+12;if(x>b.width-150)x-=170;wtip.style.left=x+'px';wtip.style.top=(cy-b.top-40)+'px';wtip.classList.add('on')};
$('#wks').addEventListener('mousemove',e=>{const r=e.target.closest('[data-w]');if(r)showWk(+r.dataset.w,e.clientX,e.clientY);else hideWk()});
$('#wks').addEventListener('mouseleave',()=>{if(document.activeElement!==$('#wks'))hideWk()});
let wi=WK.length-1;const wks=$('#wks');wks.tabIndex=0;wks.setAttribute('aria-label','Biểu đồ cột lượt mượn theo tuần. Dùng phím mũi tên trái, phải để xem từng tuần');
wks.addEventListener('focus',()=>showWk(wi));wks.addEventListener('blur',hideWk);
wks.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k)wi=Math.min(WK.length-1,Math.max(0,wi+k));else if(e.key==='Home')wi=0;else if(e.key==='End')wi=WK.length-1;else return;e.preventDefault();showWk(wi)});
const wro=window.ResizeObserver?new ResizeObserver(drawWk):null;if(wro)wro.observe($('#wks'));
const HB=[['Kỹ thuật công trình',6120],['Kinh tế vận tải',3840],['Hàng hải',3215],['Điện – điện tử và CNTT',2860],['Logistics',2391]];
$('#hb').innerHTML=HB.map(h=>`<div><span>${h[0]}</span><span>${h[1].toLocaleString('vi-VN')}</span><i style="width:${h[1]/HB[0][1]*100}%"></i></div>`).join('');
$('#topt tbody').innerHTML=[['Sức bền vật liệu',2184],['Kinh tế vận tải biển',1963],['Giáo trình Luật Hàng hải',1773],['Cấu trúc dữ liệu và giải thuật',1402],['Quản trị chuỗi cung ứng',1188]].map(r=>`<tr><td>${r[0]}</td><td class="num">${r[1].toLocaleString('vi-VN')}</td></tr>`).join('');
$('#exp').onclick=()=>toast('Đang tạo tệp Excel. Thư viện sẽ gửi đường tải về email của bạn.');

/* ===== A2 người dùng ===== */
const RL=['Thủ thư','Thủ thư biên mục','Trưởng bộ phận','Quản trị hệ thống'];
const US=[['Lê Thu Hà','Lưu thông, cơ sở 1',0,'Hôm nay 07:28'],['Đặng Minh Khoa','Biên mục',1,'Hôm nay 08:02'],['Ngô Bảo Ngọc','Lưu thông, An Khánh',0,'Hôm qua 16:40'],['Trịnh Văn Lộc','Lưu thông, Quận 12',0,'12/12/2026'],['Hồ Thị Mai','Bổ sung tài liệu',2,'Hôm nay 09:15'],['Phạm Quốc Việt','Phòng Công nghệ thông tin',3,'Hôm nay 14:10']];
$('#utab tbody').innerHTML=US.map((u,i)=>`<tr><td><b>${u[0]}</b></td><td>${u[1]}</td><td><label class="sr" for="ur${i}">Vai trò của ${u[0]}</label><select class="inp sel-sm" id="ur${i}" data-u="${i}">${RL.map((r,j)=>`<option value="${j}"${j===u[2]?' selected':''}>${r}</option>`).join('')}</select></td><td>${u[3]}</td><td><button class="btn sm" type="button" data-uoff="${i}">Tạm khóa</button></td></tr>`).join('');
$('#utab').addEventListener('change',e=>{const s=e.target.closest('[data-u]');if(!s)return;const u=US[s.dataset.u];addLog('Phạm Quốc Việt',`Đổi vai trò của ${u[0]} từ ${RL[u[2]]} sang ${RL[s.value]}`);u[2]=+s.value;toast(`Đã đổi vai trò của ${u[0]}`)});
$('#utab').addEventListener('click',e=>{const b=e.target.closest('[data-uoff]');if(!b)return;const u=US[b.dataset.uoff];const off=b.textContent==='Tạm khóa';b.textContent=off?'Mở lại':'Tạm khóa';b.classList.toggle('pri',off);addLog('Phạm Quốc Việt',`${off?'Tạm khóa':'Mở lại'} tài khoản ${u[0]}`);toast(`${off?'Đã tạm khóa':'Đã mở lại'} tài khoản ${u[0]}`)});
const PRL=['Sinh viên','Giảng viên','Thủ thư','Quản trị'];
const PM=[['Tra cứu và mượn'],['Mượn, gia hạn, đặt trước',1,1,1,0],['Đọc toàn văn tài liệu số',1,1,1,1],['Đề xuất mua tài liệu',1,1,0,0],['Học liệu'],['Gắn tài liệu vào học phần',0,1,0,0],['Duyệt học liệu và đề xuất mua',0,0,1,1],['Nghiệp vụ'],['Biên mục và tải tệp số',0,0,1,1],['Ghi mượn, nhận trả, thu phí',0,0,1,0],['Khóa và mở thẻ bạn đọc',0,0,1,1],['Quản trị'],['Đổi vai trò người dùng',0,0,0,1],['Sửa chính sách mượn',0,0,0,1],['Xem nhật ký hệ thống',0,0,1,1]];
const PM0=JSON.stringify(PM);let pch=0;
const drawPM=()=>{$('#perm').innerHTML=`<thead><tr><th>Quyền</th>${PRL.map(r=>`<th>${r}</th>`).join('')}</tr></thead><tbody>${PM.map((r,i)=>r.length===1?`<tr class="grp"><td colspan="5">${r[0]}</td></tr>`:`<tr><td>${r[0]}</td>${r.slice(1).map((v,j)=>`<td><input type="checkbox" class="chk" data-p="${i},${j+1}"${v?' checked':''} aria-label="${PRL[j]}: ${r[0]}"></td>`).join('')}</tr>`).join('')}</tbody>`;
 $('#pbar').hidden=!pch;$('#pmsg').textContent=`${pch} thay đổi chưa lưu`};
drawPM();
$('#perm').addEventListener('change',e=>{const [i,j]=e.target.dataset.p.split(',').map(Number);PM[i][j]=e.target.checked?1:0;pch=JSON.parse(PM0).reduce((n,r,k)=>n+r.slice(1).filter((v,m)=>v!==PM[k][m+1]).length,0);$('#pbar').hidden=!pch;$('#pmsg').textContent=`${pch} thay đổi chưa lưu`});
$('#pundo').onclick=()=>{JSON.parse(PM0).forEach((r,i)=>PM[i]=r);pch=0;drawPM()};
$('#psave').onclick=()=>{addLog('Phạm Quốc Việt',`Sửa ${pch} quyền trong bảng phân quyền`);toast('Đã lưu bảng phân quyền');pch=0;$('#pbar').hidden=true};
$('#sync').onclick=()=>{$('#synced').textContent=`Vừa đồng bộ lúc ${now().slice(6)}, không có tài khoản mới.`;addLog('Phạm Quốc Việt','Đồng bộ tài khoản trường');toast('Đã đồng bộ tài khoản trường')};
tabs('#utabs');

/* ===== A3 cấu hình ===== */
const POL=[['Sinh viên',8,3,3,'Hết học kỳ',1,1000,'Không'],['Cao học, nghiên cứu sinh',8,3,3,'Hết học kỳ',1,1000,'2 lần giá sách'],['Vừa làm vừa học',8,3,3,'Hết học kỳ',1,1000,'2 lần giá sách'],['Cán bộ, giảng viên',10,10,3,'Hết học kỳ',1,1000,'Không']];
const POLN=['','tổng mượn về','số sách tiếng Anh','số đọc tại chỗ','hạn trả','số lần gia hạn','phí mỗi ngày','đặt cọc'];
$('#pol tbody').innerHTML=POL.map((p,i)=>`<tr><td><b>${p[0]}</b></td>${p.slice(1).map((v,j)=>j===3?`<td><select class="inp" data-pol="${i},${j+1}" aria-label="${p[0]}: hạn trả">${['Hết học kỳ','45 ngày','30 ngày'].map(o=>`<option${o===v?' selected':''}>${o}</option>`).join('')}</select></td>`:j===6?`<td><select class="inp" data-pol="${i},${j+1}" aria-label="${p[0]}: đặt cọc">${['Không','2 lần giá sách'].map(o=>`<option${o===v?' selected':''}>${o}</option>`).join('')}</select></td>`:`<td class="num"><input type="number" name="pol-${i}-${j+1}" autocomplete="off" min="0" step="${j===5?500:1}" value="${v}" data-pol="${i},${j+1}" aria-label="${p[0]}: ${POLN[j+1]}"></td>`).join('')}</tr>`).join('');
$('#rro').innerHTML=['Luận án','Luận văn','Khóa luận','CD-ROM','Tạp chí','Giáo trình tiếng Anh chuyên ngành'].map(x=>`<span class="chip2">${x}</span>`).join('')+'<button class="lnk" type="button">Thêm loại</button>';
$('#pol').addEventListener('change',()=>$('#pol').dispatchEvent(new Event('input')));
$('#pol').addEventListener('input',()=>{$('#polsave').disabled=false;$('#polmsg').textContent='Có thay đổi chưa lưu. Áp dụng cho lượt mượn mới, không đổi hạn của sách đang mượn.'});
$('#polsave').onclick=()=>{document.querySelectorAll('[data-pol]').forEach(inp=>{const [i,j]=inp.dataset.pol.split(',').map(Number);const nv=typeof POL[i][j]==='number'?+inp.value:inp.value;if(POL[i][j]!==nv){addLog('Phạm Quốc Việt',`Đổi quy định ${POL[i][0]}: ${POLN[j]} từ ${POL[i][j].toLocaleString('vi-VN')} thành ${nv.toLocaleString('vi-VN')}`);POL[i][j]=nv}});$('#polsave').disabled=true;$('#polmsg').textContent='Đã lưu lúc '+now().slice(6);toast('Đã lưu quy định mượn')};
const HOL=[['2027-01-01','Tết Dương lịch'],['2027-02-04','Nghỉ Tết Nguyên đán, đến 12/02'],['2027-04-30','Ngày Giải phóng miền Nam'],['2027-05-01','Quốc tế Lao động']];
/* ngày ISO (yyyy-mm-dd) sang dạng Việt Nam; dựng Date theo giờ địa phương để không lệch ngày */
const VDF=new Intl.DateTimeFormat('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'});
const vd=s=>{const [y,m,d]=s.split('-').map(Number);return VDF.format(new Date(y,m-1,d))};
const drawHol=()=>{HOL.sort((a,b)=>a[0]<b[0]?-1:1);$('#hol').innerHTML=HOL.map((h,i)=>`<li><span><b>${vd(h[0])}</b> ${esc(h[1])}</span><button class="lnk" type="button" data-hx="${i}">Bỏ</button></li>`).join('')};
drawHol();
$('#hol').tabIndex=-1;
$('#hol').addEventListener('click',e=>{const b=e.target.closest('[data-hx]');if(!b)return;const h=HOL.splice(+b.dataset.hx,1)[0];drawHol();addLog('Phạm Quốc Việt',`Bỏ ngày nghỉ ${vd(h[0])}`);
 toast(`Đã bỏ ngày nghỉ ${vd(h[0])}`,()=>{HOL.push(h);drawHol();addLog('Phạm Quốc Việt',`Hoàn tác, giữ lại ngày nghỉ ${vd(h[0])}`)},$('#hol'))});
$('#holf').addEventListener('submit',e=>{e.preventDefault();const d=$('#hd').value;if(!d){$('#hd').focus();return}HOL.push([d,$('#hn').value.trim()||'Nghỉ']);drawHol();addLog('Phạm Quốc Việt',`Thêm ngày nghỉ ${vd(d)}`);e.target.reset()});
drawLog();


/* ===== T5 luân chuyển ===== */
const CSN={'2':'An Khánh','3':'Quận 12','4':'Vũng Tàu','5':'cơ sở 2, Đồng Nai'};
const MVO=[{c:'03.0177',t:'Kinh tế vận tải biển',to:'3',w:'Sách của kho Quận 12, vừa nhận trả ở cơ sở 1'},{c:'01.0453',t:'Sức bền vật liệu',to:'3',w:'Đặt mượn của Trần Quốc Bảo, nhận ở Quận 12'},{c:'01.2215',t:'Kết cấu thép',to:'3',w:'Đặt mượn của Võ Hoàng Phúc, nhận ở Quận 12'},{c:'03.0512',t:'Giáo trình Luật Hàng hải',to:'3',w:'Sách của kho Quận 12, vừa nhận trả ở cơ sở 1'},{c:'02.0091',t:'Quản trị chuỗi cung ứng',to:'2',w:'Sách của kho An Khánh, vừa nhận trả ở cơ sở 1'}];
const MVW=[{b:'Thùng 14/12-02',r:'An Khánh đến cơ sở 1',n:'3 cuốn',s:'Xe đi lúc 14:05 hôm qua'},{b:'Thùng 15/12-01',r:'Cơ sở 1 đến An Khánh',n:'6 cuốn',s:'Xe đi lúc 09:10 hôm nay'}];
const MVR=[{c:'02.0118',t:'Sức bền vật liệu',w:'Đặt mượn của Nguyễn Minh Anh',to:'Kệ giữ chỗ',k:'hold',got:0},{c:'02.0344',t:'Thủy lực công trình',w:'Đặt mượn của TS. Nguyễn Thị Hoa',to:'Kệ giữ chỗ',k:'hold',got:0},{c:'02.0720',t:'Tiếng Anh chuyên ngành hàng hải',w:'Trả lại kho cơ sở 1',to:'Xếp về kệ D02',k:'ok',got:0}];
let mvBox=1;
const drawMv=()=>{const to=$('#mvto').value;const o=MVO.filter(x=>x.to===to);
 $('#mvout').innerHTML=o.length?o.map(x=>`<li><span class="mono">${x.c}</span><div><b>${esc(x.t)}</b><p>${esc(x.w)}</p></div></li>`).join(''):'<li class="mvempty">Thùng này đang trống.</li>';
 $('#mvseal').disabled=!o.length;$('#mvseal').textContent=o.length?`Đóng thùng ${o.length} cuốn và giao xe`:'Đóng thùng và giao xe';
 $('#mvway').innerHTML=MVW.map(x=>`<li><span class="mvb">${x.b}</span><div><b>${x.r}, ${x.n}</b><p>${x.s}</p></div></li>`).join('');
 $('#mvrecv').innerHTML=MVR.map(x=>`<li class="${x.got?'got':''}"><span class="mono">${x.c}</span><div><b>${esc(x.t)}</b><p>${esc(x.w)}</p></div>${x.got?`<span class="lt-to ${x.k}">${x.to}</span>`:'<span class="pill2 wait">Chưa nhận</span>'}</li>`).join('')};
drawMv();
$('#mvto').onchange=drawMv;
$('#mvseal').onclick=()=>{const to=$('#mvto').value;const n=MVO.filter(x=>x.to===to).length;for(let i=MVO.length-1;i>=0;i--)if(MVO[i].to===to)MVO.splice(i,1);const id=`Thùng 15/12-0${++mvBox}`;MVW.push({b:id,r:`Cơ sở 1 đến ${CSN[to]}`,n:`${n} cuốn`,s:'Vừa giao xe lúc '+now().slice(6)});drawMv();addLog('Lê Thu Hà',`Đóng ${id} gửi ${CSN[to]}`);toast(`Đã đóng ${id}. ${CSN[to]} thấy thùng này trong mục Đang trên đường.`)};
$('#mvin').addEventListener('submit',e=>{e.preventDefault();const v=$('#mvq').value.trim();const x=MVR.find(r=>!r.got&&(!v||r.c===v))||MVR.find(r=>!r.got);if(!x){toast('Đã nhận đủ sách của các thùng đến');return}x.got=1;$('#mvq').value='';drawMv();toast(x.k==='hold'?`Đã nhận “${x.t}”. Đặt lên kệ giữ chỗ, bạn đọc được nhắn tin.`:`Đã nhận “${x.t}”. Xếp về kệ D02.`)});
$('#mvprint').onclick=()=>toast('Đang mở phiếu luân chuyển để in');
const ILLS=['Chờ duyệt','Đã gửi yêu cầu','Sách đã đến','Đang mượn','Đã trả Bách khoa'];
const ILO=[{t:'Phương pháp phần tử hữu hạn trong kết cấu',r:'Đỗ Thanh Tâm, cao học',s:0,d:''},{t:'Kỹ thuật nền móng công trình giao thông',r:'Trần Quốc Bảo, sinh viên',s:2,d:'',h:'Đến cơ sở 1 hôm nay'},{t:'Cảng biển và công trình bến',r:'TS. Nguyễn Thị Hoa, giảng viên',s:3,d:'09/01/2027'}];
const ILI=[{t:'Kinh tế vận tải biển',c:'01.0412, cơ sở 1',d:'14/12/2026',s:['wait','Chờ lấy sách khỏi kệ']},{t:'Giáo trình Luật Hàng hải',c:'03.0510, Quận 12',d:'11/12/2026',s:['ok','Đã gửi, hạn trả 10/01/2027']}];
const illAct=['Duyệt và gửi yêu cầu','Ghi đã gửi','Báo bạn đọc đến nhận','Ghi đã trả',''];
const drawIll=()=>{$('#illout tbody').innerHTML=ILO.map((x,i)=>`<tr><td><b>${esc(x.t)}</b></td><td>${esc(x.r)}</td><td><div class="ill-st" aria-label="${ILLS[x.s]}">${ILLS.map((_,j)=>`<i class="${j<=x.s?'on':''}"></i>`).join('')}</div><span class="ill-l">${ILLS[x.s]}${x.h?', '+x.h.toLowerCase():''}</span></td><td>${x.d||'<span class="muted">Chưa có</span>'}</td><td>${illAct[x.s]?`<button class="btn sm${x.s===0||x.s===2?' pri':''}" type="button" data-ill="${i}">${illAct[x.s]}</button>`:''}</td></tr>`).join('');
 $('#illin tbody').innerHTML=ILI.map((x,i)=>`<tr><td><b>${esc(x.t)}</b></td><td class="m">${x.c}</td><td>${x.d}</td><td>${P(x.s[0],x.s[1])}</td><td>${x.s[0]==='wait'?`<button class="btn sm pri" type="button" data-illi="${i}">Ghi đã gửi Bách khoa</button>`:''}</td></tr>`).join('')};
drawIll();tabs('#mtabs');
$('#mp-lt').addEventListener('click',e=>{const b=e.target.closest('[data-ill],[data-illi]');if(!b)return;
 if(b.dataset.ill){const x=ILO[b.dataset.ill];x.s++;if(x.s===2)x.h='Đến cơ sở 1 hôm nay';else x.h='';if(x.s===3)x.d='14/01/2027';addLog('Lê Thu Hà',`Liên thư viện: “${x.t}” chuyển sang ${ILLS[x.s].toLowerCase()}`);toast(x.s===1?'Đã gửi yêu cầu sang Thư viện Bách khoa':x.s===2?'Đã ghi nhận sách đến':x.s===3?`Đã báo ${x.r.split(',')[0]} đến nhận sách`:'Đã ghi trả sách cho Bách khoa')}
 if(b.dataset.illi){const x=ILI[b.dataset.illi];x.s=['ok','Đã gửi, hạn trả 14/01/2027'];toast(`Đã ghi gửi “${x.t}” cho Thư viện Bách khoa`)}
 drawIll()});

/* ===== T6 kiểm kê ===== */
const KS=[['B12','620.0 đến 620.09',196,196,0],['B13','620.1 đến 620.11',204,204,2],['B14','620.11 đến 620.19',188,0,0],['B15','620.2 đến 620.9',172,0,0],['C01','623.8, kỹ thuật tàu thủy',150,0,0]];
let ksi=2;
const KB={ok:131,mis:[{c:'01.1907',t:'Cơ học kết cấu, tập 2',w:'Đúng ra ở kệ B13, ký hiệu 624.171'},{c:'01.2633',t:'Vật liệu xây dựng',w:'Đúng ra ở kệ C11, ký hiệu 691'}],miss:[{c:'01.0456',t:'Sức bền vật liệu',w:'Hệ thống ghi là trên giá. Lần cuối được trả ngày 02/10/2026.'},{c:'01.0773',t:'Cơ học vật liệu',w:'Hệ thống ghi là trên giá. Chưa từng được mượn từ 2023.'}],odd:[{c:'01.0452',t:'Sức bền vật liệu',w:'Hệ thống ghi đang cho Huỳnh Gia Hân mượn, nhưng sách đang nằm trên kệ.'}]};
const kkGrp=(k,h,cls,btns)=>KB[k].length?`<section class="kki ${cls}"><h3>${h}</h3><ul>${KB[k].map((x,i)=>`<li><span class="mono">${x.c}</span><div><b>${esc(x.t)}</b><p>${esc(x.w)}</p></div><div class="row2">${btns.map(b=>`<button class="btn sm${b[2]?' pri':''}" type="button" data-kk="${k},${i},${b[0]}">${b[1]}</button>`).join('')}</div></li>`).join('')}</ul></section>`:'';
const drawKK=()=>{const s=KS[ksi];
 $('#kkshelves').innerHTML='<h2>Dãy kệ</h2>'+KS.map((x,i)=>`<a href="#kiem-ke" data-ks="${i}"${i===ksi?' aria-current="true"':''}><b>Kệ ${x[0]}</b><span>${x[3]>=x[2]?(x[4]?`Xong, ${x[4]} việc cần xử lý`:'Xong'):i===2?'Đang quét':'Chưa quét'}</span></a>`).join('');
 $('#kkt').textContent='Kệ '+s[0];$('#kks').textContent='Phân loại '+s[1];
 if(ksi!==2){$('#kkp').style.width=(s[3]/s[2]*100)+'%';$('#kkst').textContent=s[3]?`Đã quét đủ ${s[2]} cuốn của kệ này.`:'Chưa quét kệ này.';$('#kkg').innerHTML='';return}
 const done=KB.ok+KB.mis.length+KB.odd.length;$('#kkp').style.width=(done/s[2]*100)+'%';
 $('#kkst').innerHTML=`Đã quét <b>${done}</b> trong ${s[2]} cuốn hệ thống ghi ở kệ này. ${KB.ok} cuốn đúng chỗ.`;
 $('#kkg').innerHTML=kkGrp('mis','Xếp nhầm kệ','mis',[['fix','Đã chuyển về đúng kệ',1]])+kkGrp('odd','Trên kệ nhưng hệ thống ghi đang mượn','odd',[['ret','Ghi nhận trả',1]])+kkGrp('miss','Chưa thấy trên kệ','miss',[['later','Tìm lại sau'],['lost','Ghi là thất lạc']])||'<p class="muted">Không còn việc nào cần xử lý ở kệ này.</p>'};
drawKK();
$('#kkshelves').addEventListener('click',e=>{const a=e.target.closest('[data-ks]');if(!a)return;e.preventDefault();ksi=+a.dataset.ks;drawKK()});
$('#kkg').addEventListener('click',e=>{const b=e.target.closest('[data-kk]');if(!b)return;const [k,i,a]=b.dataset.kk.split(',');const x=KB[k].splice(+i,1)[0];
 if(a==='fix'){KB.ok++;toast(`Đã ghi “${x.t}” về đúng kệ`)}
 if(a==='ret'){KB.ok++;addLog('Lê Thu Hà',`Kiểm kê: ghi nhận trả bản ${x.c}`);toast(`Đã ghi nhận trả bản ${x.c}. Bạn đọc không bị tính quá hạn.`)}
 if(a==='lost'){addLog('Lê Thu Hà',`Kiểm kê: ghi bản ${x.c} là thất lạc`);toast(`Đã ghi bản ${x.c} là thất lạc. Bản này hiện ở mục Đề nghị thanh lý của biên bản.`)}
 if(a==='later'){toast(`Đã đưa “${x.t}” vào danh sách tìm lại cuối đợt`)}
 drawKK()});
$('#kkf').addEventListener('submit',e=>{e.preventDefault();if(ksi!==2){toast('Chọn kệ đang quét để tiếp tục');return}KB.ok=Math.min(KB.ok+1,KS[2][2]-KB.mis.length-KB.odd.length);$('#kkq').value='';drawKK()});
$('#kkrep').onclick=()=>toast('Đang tạo biên bản kiểm kê kho sách tiếng Việt cơ sở 1');

/* ===== T7 xác nhận ra trường ===== */
const RT=[['Phan Thị Ngọc Ánh','2151160127','CD21A',1,0,'Đã nộp'],['Lý Minh Đức','2151140388','KT21B',0,15000,'Đã nộp'],['Trương Gia Bảo','2151120405','HH21A',0,0,'Đã nộp'],['Nguyễn Hoàng Long','2151170033','LG21A',2,0,'Chưa nộp'],['Đặng Thùy Trang','2151160219','CD21B',0,0,'Đã nộp'],['Mai Quốc Khánh','2151150561','DT21A',0,0,'Không làm khóa luận'],['Huỳnh Gia Hân','2151120933','HH21B',2,24000,'Đã nộp'],['Cao Thị Mỹ Linh','2151140172','KT21A',0,0,'Đã nộp']];
const rtDone=new Set();let rtf='no';
const rtOk=x=>!x[3]&&!x[4]&&x[5]!=='Chưa nộp';
const drawRT=()=>{const r=RT.map((x,i)=>[x,i]).filter(([x])=>rtf==='all'||(rtf==='ok'?rtOk(x):!rtOk(x)));
 $('#rtn1').textContent=RT.filter(x=>!rtOk(x)).length;$('#rtn2').textContent=RT.filter(rtOk).length;
 $('#rttab tbody').innerHTML=r.map(([x,i])=>`<tr><td><b>${x[0]}</b><div class="t2 mono">${x[1]}</div></td><td>${x[2]}</td><td>${x[3]?P('warn',x[3]+' cuốn'):'<span class="muted">Không</span>'}</td><td>${x[4]?P('warn',x[4].toLocaleString('vi-VN')+' đ'):'<span class="muted">Không</span>'}</td><td>${x[5]==='Chưa nộp'?P('warn','Chưa nộp'):x[5]==='Đã nộp'?P('ok','Đã nộp'):'<span class="muted">Không làm khóa luận</span>'}</td><td>${rtOk(x)?(rtDone.has(i)?P('ok','Đã xác nhận'):`<button class="btn sm pri" type="button" data-rtok="${i}">Xác nhận</button>`):`<button class="btn sm" type="button" data-rtrm="${i}">Gửi nhắc</button>`}</td></tr>`).join('')||'<tr><td colspan="6" class="muted nol" style="text-align:center">Không có sinh viên nào.</td></tr>'};
drawRT();
$('#rttabs').addEventListener('click',e=>{const b=e.target.closest('[data-rt]');if(!b)return;rtf=b.dataset.rt;$('#rttabs').querySelectorAll('[role=tab]').forEach(t=>t.setAttribute('aria-selected',t===b));$('#rt-p').setAttribute('aria-labelledby',b.id);drawRT()});
$('#rttab').addEventListener('click',e=>{const a=e.target.closest('[data-rtok]'),m=e.target.closest('[data-rtrm]');
 if(a){const x=RT[a.dataset.rtok];rtDone.add(+a.dataset.rtok);addLog('Lê Thu Hà',`Xác nhận hoàn tất nghĩa vụ thư viện cho ${x[0]}`);toast(`Đã xác nhận cho ${x[0]}`);drawRT()}
 if(m){const x=RT[m.dataset.rtrm];toast(`Đã gửi email nhắc ${x[0]} trả sách, nộp phí hoặc nộp khóa luận`)}});
$('#rtsend').onclick=()=>{addLog('Lê Thu Hà','Gửi kết quả xác nhận nghĩa vụ thư viện cho Phòng Đào tạo');toast('Đã gửi kết quả cho Phòng Đào tạo, kèm danh sách sinh viên còn nợ')};

/* ===== T4b bổ sung: đơn đặt mua, sách tặng ===== */
const OD=[{id:'ĐH-2026-031',v:'NXB Xây dựng',n:'12 đầu sách, 86 bản',d:'18/11/2026',s:['ok','Đã nhận đủ, đang biên mục'],r:0},{id:'ĐH-2026-034',v:'NXB Giao thông vận tải',n:'7 đầu sách, 40 bản',d:'02/12/2026',s:['wait','Đã giao 25 trong 40 bản'],r:1},{id:'ĐH-2026-036',v:'Pearson, qua đại lý',n:'3 đầu sách, 9 bản',d:'09/12/2026',s:['wait','Đã gửi đơn'],r:0}];
const DN=[{w:'Cựu sinh viên khóa 2015, ngành Kỹ thuật xây dựng',n:'34 cuốn',d:'10/12/2026',s:null},{w:'Khoa Hàng hải, sách của giảng viên nghỉ hưu',n:'61 cuốn',d:'03/12/2026',s:['ok','Nhận 48 cuốn vào kho, 13 cuốn trùng']}];
const drawOD=()=>{$('#dp-dh').innerHTML=`<div class="scroll2"><table class="t stack"><thead><tr><th>Số đơn</th><th>Nhà cung cấp</th><th>Số lượng</th><th>Ngày đặt</th><th>Tình trạng</th><th><span class="sr">Thao tác</span></th></tr></thead><tbody>${OD.map((o,i)=>`<tr><td class="m">${o.id}</td><td>${o.v}</td><td>${o.n}</td><td>${o.d}</td><td>${P(o.s[0],o.s[1])}</td><td>${o.r?`<button class="btn sm pri" type="button" data-odr="${i}">Nhận 15 bản còn lại</button>`:''}</td></tr>`).join('')}</tbody></table></div>`;
 $('#dp-tang').innerHTML=DN.map((x,i)=>`<div class="prop"><div>${x.s?P(x.s[0],x.s[1]):P('wait','Chờ xem xét')}<h3>${esc(x.w)}</h3><p>${x.n}, nhận ngày ${x.d}</p>${x.s?'':'<p class="why2">Đối chiếu với kho trước khi nhận để tránh trùng bản đã đủ.</p>'}</div><div class="acts2">${x.s?'':`<button class="btn sm" type="button" data-dnx="${i}">Đối chiếu với kho</button><button class="btn sm pri" type="button" data-dnk="${i}">Nhận vào kho</button>`}</div></div>`).join('');
 $('#db-dh em').textContent=OD.filter(o=>o.r).length;$('#db-tang em').textContent=DN.filter(x=>!x.s).length};
drawOD();
$('#v-duyet').addEventListener('click',e=>{const r=e.target.closest('[data-odr]'),x=e.target.closest('[data-dnx]'),k=e.target.closest('[data-dnk]');
 if(r){const o=OD[r.dataset.odr];o.r=0;o.s=['ok','Đã nhận đủ, chuyển biên mục'];addLog('Hồ Thị Mai',`Nhận đủ hàng đơn ${o.id}`);toast(`Đã nhận đủ đơn ${o.id}. Sách chuyển sang hàng đợi biên mục.`)}
 if(x){toast('34 cuốn: 22 cuốn kho chưa có, 9 cuốn kho đã đủ bản, 3 cuốn quá cũ')}
 if(k){const d=DN[k.dataset.dnk];d.s=['ok','Đã nhận 22 cuốn vào kho'];addLog('Hồ Thị Mai',`Nhận sách tặng của ${d.w}`);toast('Đã nhận 22 cuốn vào kho và gửi thư cảm ơn người tặng')}
 if(r||k)drawOD()});

const ACC=[['Kiến thức giáo dục đại cương',18,18,18,12],['Cơ sở ngành',22,22,19,15],['Chuyên ngành',26,24,17,11],['Thực tập và tốt nghiệp',4,0,0,0]];
$('#acct tbody').innerHTML=ACC.map(r=>`<tr><td>${r[0]}</td><td class="num">${r[1]}</td><td class="num">${r[2]}</td><td class="num">${r[3]<r[2]?`<b class="st-due">${r[3]}</b>`:r[3]}</td><td class="num">${r[4]}</td></tr>`).join('');
$('#accx').onclick=()=>toast('Đang tạo tệp số liệu theo mẫu báo cáo kiểm định');
$('#newod').onclick=()=>{document.querySelector('#db-dh').click();toast('Chọn các đề xuất đã duyệt để đưa vào đơn mới')};
document.addEventListener('click',e=>{const a=e.target.closest('[data-tab="lt"]');if(a)setTimeout(()=>$('#mb-lt').click(),0)});

/* ===== nối màn hình bạn đọc ===== */
$('#list').addEventListener('click',e=>{const a=e.target.closest('.ri h3 a');if(a){e.preventDefault();showDetail(+a.closest('.ri').dataset.n);location.hash='chi-tiet'}});
$('#menu').onclick=()=>{const n=$('nav.main');const o=n.classList.toggle('open');$('#menu').setAttribute('aria-expanded',o)};
$('nav.main').addEventListener('click',()=>$('nav.main').classList.remove('open'));
{const tb=[...document.querySelectorAll('.lg-tabs [role=tab]')];const sel=x=>tb.forEach(b=>{const on=b===x;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$('#'+b.getAttribute('aria-controls')).hidden=!on});tb.forEach((b,i)=>{b.onclick=()=>sel(b);b.onkeydown=e=>{if(e.key=='ArrowRight'||e.key=='ArrowLeft'){const n=tb[(i+(e.key=='ArrowRight'?1:tb.length-1))%tb.length];sel(n);n.focus()}}})}
$('#cardf').addEventListener('submit',e=>{e.preventDefault();location.hash='tai-khoan';toast('Đã đăng nhập')});
const onView={'dien-thoai':phones,'thong-ke':drawWk,'doc':()=>{if(matchMedia('(max-width:1100px)').matches){setPane('toc',false);setPane('notes',false)}}};

/* ===== trang bổ sung ===== */
/* bộ sưu tập */
const COLS=[['Giáo trình UTH','Giáo trình và bài giảng do giảng viên của trường biên soạn.',1237,'Giáo trình'],
['Luận văn và luận án','Khóa luận, luận văn thạc sĩ, luận án tiến sĩ đã bảo vệ tại trường.',3864,'Luận văn'],
['Học liệu theo môn','Tài liệu giảng viên gắn cho từng học phần trong học kỳ này.',412,'Học liệu'],
['Tài liệu ngoại văn','Sách tiếng Anh về kỹ thuật, hàng hải, kinh tế và logistics.',5118,'Ngoại văn'],
['Tạp chí chuyên ngành','Tạp chí in và bài báo khoa học về giao thông vận tải.',96,'Tạp chí'],
['Sách mới về','Tài liệu thư viện nhập trong 30 ngày gần nhất.',23,'Sách mới']];
$('#cols').innerHTML=COLS.map(c=>`<a class="col" href="#tim-kiem" data-q="${c[3]}"><h3>${c[0]}<small>${c[2].toLocaleString('vi-VN')}</small></h3><p>${c[1]}</p></a>`).join('');
const DBS=[['ProQuest Central','Bài báo, luận án và tạp chí quốc tế nhiều ngành','Chỉ trong mạng trường'],
['Sách điện tử NXB Xây dựng','Sách chuyên ngành xây dựng và giao thông','Tài khoản UTH'],
['Giant ebook','Sách điện tử tiếng Anh về kỹ thuật và kinh tế','Tài khoản UTH'],
['STINET','Cơ sở dữ liệu của Cục Thông tin khoa học và công nghệ quốc gia','Tài khoản UTH'],
['Vietnam Journals Online','Bài báo tạp chí khoa học Việt Nam','Truy cập mở'],
['Tạp chí Khoa học Công nghệ Giao thông','Tạp chí của trường, bản điện tử từng số','Truy cập mở']];
$('#dbs').innerHTML=DBS.map(d=>`<tr><td><b>${d[0]}</b></td><td>${d[1]}</td><td>${d[2]}</td><td><a class="lnk" href="#bo-suu-tap">Truy cập</a></td></tr>`).join('');
/* trang chủ: cơ sở dữ liệu điện tử và ấn phẩm của trường */
const DBACC={'Chỉ trong mạng trường':'net','Tài khoản UTH':'acc','Truy cập mở':'open'};
if($('#hdbs'))$('#hdbs').innerHTML=DBS.map(d=>`<li><a href="#bo-suu-tap"><b>${d[0]}</b><span>${d[1]}</span><em class="acc-${DBACC[d[2]]||'acc'}">${d[2]}</em></a></li>`).join('');
const PUBS=[[{t:'Đánh giá độ bền mỏi dầm cầu thép liên hợp dưới tải trọng xe nặng',a:'Luận văn thạc sĩ',y:2024},'Luận văn thạc sĩ, 2024','Luận văn và luận án',3864,'Luận văn'],
 [{t:'Đánh giá độ bền mỏi của mối hàn trong kết cấu cầu thép',a:'Nguyễn Văn Bình, Trần Thu Hà'},'Bài báo, Tạp chí Khoa học Công nghệ Giao thông, số 52','Bài báo trên tạp chí của trường',96,'Tạp chí'],
 [{t:'Sức bền vật liệu tàu thủy',a:'Khoa Kỹ thuật tàu thủy'},'Giáo trình UTH, 2021','Giáo trình UTH',1237,'Giáo trình']];
if($('#pubs'))$('#pubs').innerHTML=PUBS.map(([b,m,g,n,q])=>`<li><a href="#tim-kiem" data-q="${b.t}">${cover(b)}<div><h3>${b.t}</h3><p>${m}</p></div></a><a class="lnk2" href="#tim-kiem" data-q="${q}">${g}: ${n.toLocaleString('vi-VN')} tài liệu</a></li>`).join('');

/* tìm nâng cao */
const FLD=['Mọi trường','Nhan đề','Tác giả','Chủ đề','ISBN','Ký hiệu xếp giá','Nhà xuất bản'];
const crow=(f=0,v='')=>`<div class="crow"><select class="op" aria-label="Cách ghép"><option>Và</option><option>Hoặc</option><option>Không có</option></select><select class="fsel" aria-label="Tìm trong">${FLD.map((x,i)=>`<option${i===f?' selected':''}>${x}</option>`).join('')}</select><input aria-label="Từ khóa" name="tu-khoa" autocomplete="off" value="${v}" placeholder="Từ khóa…"><button class="rm" type="button" aria-label="Bỏ điều kiện này">${ic('x')}</button></div>`;
const advInit=()=>{$('#rows').innerHTML=crow(1,'Sức bền vật liệu')+crow(2,'')+crow(3,'');advSum()};
$('#advty').innerHTML=['Sách in','Giáo trình','Tài liệu số','Luận văn','Bài báo'].map((x,i)=>`<label class="tchip"><input type="checkbox"${i<2?' checked':''}>${x}</label>`).join('');
const advSum=()=>{const c=[...$('#rows').querySelectorAll('.crow')].filter(r=>r.querySelector('input').value.trim());
 $('#advsum').innerHTML=c.length?c.map((r,i)=>`${i?`<b>${r.querySelector('.op').value.toLowerCase()}</b> `:''}${r.querySelector('.fsel').value.toLowerCase()} “${r.querySelector('input').value.trim()}”`).join(' '):'Chưa có điều kiện nào.'};
$('#addrow').onclick=()=>{if($('#rows').children.length>=6)return;$('#rows').insertAdjacentHTML('beforeend',crow());$('#rows').lastElementChild.querySelector('input').focus();advSum()};
$('#rows').addEventListener('click',e=>{const b=e.target.closest('.rm');if(!b)return;if($('#rows').children.length>1)b.parentNode.remove();else b.parentNode.querySelector('input').value='';advSum()});
$('#rows').addEventListener('input',advSum);$('#rows').addEventListener('change',advSum);
$('#advf').addEventListener('reset',()=>setTimeout(()=>{$('#rows').innerHTML=crow();advSum()}));
$('#advf').addEventListener('submit',e=>{e.preventDefault();const all=R.map((_,i)=>i);
 const rows=[...$('#rows').querySelectorAll('.crow')].map(r=>({op:r.querySelector('.op').selectedIndex,f:FK[r.querySelector('.fsel').value]||'all',v:r.querySelector('input').value.trim()})).filter(c=>c.v);
 let ids=null;rows.forEach(c=>{const s=new Set(all.filter(i=>hit(i,c.v,c.f)));
  if(ids===null)ids=c.op===2?all.filter(i=>!s.has(i)):[...s];else ids=c.op===0?ids.filter(i=>s.has(i)):c.op===1?[...new Set([...ids,...s])]:ids.filter(i=>!s.has(i))});
 ids=ids||all;
 const tys=[...$('#advty').querySelectorAll('input:checked')].map(x=>x.parentNode.textContent.trim());if(tys.length)ids=ids.filter(i=>tys.includes(R[i].ty));
 const [ls,cs]=$('#advf .fg2').querySelectorAll('select');
 if(ls.selectedIndex)ids=ids.filter(i=>R[i].lang===(ls.selectedIndex===1?'vi':'en'));
 if(cs.selectedIndex)ids=ids.filter(i=>atCs(R[i])[cs.selectedIndex-1]>0);
 let y1=+$('#advf [name=tu-nam]').value||0,y2=+$('#advf [name=den-nam]').value||9999;if(y1>y2)[y1,y2]=[y2,y1];ids=ids.filter(i=>R[i].y>=y1&&R[i].y<=y2);
 const [o1,o2]=$('#advf .fset:not(.w)').querySelectorAll('input');if(o1.checked||o2.checked)ids=ids.filter(i=>(o1.checked&&R[i].st==='ok')||(o2.checked&&R[i].st==='dg'));
 const lim=[tys.length&&tys.join(', ').toLowerCase(),ls.selectedIndex&&ls.value.toLowerCase(),cs.selectedIndex&&cs.value,(y1||y2<9999)&&`năm ${y1||'…'} đến ${y2<9999?y2:'nay'}`].filter(Boolean);
 search(rows.map(c=>c.v).join(' '),null,{ids:ids.sort((a,b)=>a-b),label:[rows.length?$('#advsum').textContent:'mọi tài liệu',...lim].join('; ')})});
$('#advbtn').addEventListener('click',()=>{const v=$('#q1').value.trim();if(v){$('#rows').innerHTML=crow(1,esc(v))+crow(2,'');advSum()}});
advInit();

/* thông báo */
const NOTE=[['m',1,'Sắp đến hạn trả “Cơ học kết cấu tập 1”','Hạn trả 18/12. Bạn còn gia hạn được 1 lần.','Hôm nay','Gia hạn','#tai-khoan'],
['g',1,'Sách đặt mượn đã sẵn sàng','“Thiết kế cầu bê tông cốt thép” đang chờ bạn ở quầy cơ sở 1 đến hết 17/12.','Hôm qua','Xem mã nhận sách','#tai-khoan'],
['t',0,'Thư viện nghỉ Tết Dương lịch','Cả năm cơ sở nghỉ ngày 01/01/2027, mở lại 02/01.','12/12',''],
['m',0,'Đã ghi trả “Vật liệu xây dựng”','Trả tại quầy cơ sở 1 lúc 16:42.','10/12',''],
['t',0,'Đề xuất mua của bạn đã được duyệt','“Introduction to Logistics Systems Management” sẽ về trong tháng 1.','08/12','Xem đề xuất','#de-xuat']];
let nf='';const drawN=()=>{$('#ntlist').innerHTML=NOTE.filter(n=>!nf||n[0]===nf).map(n=>`<li class="${n[1]?'new':''}"><div><h3>${n[2]}</h3><p>${n[3]}</p>${n[5]?`<a class="lnk" href="${n[6]}">${n[5]}</a>`:''}</div><time>${n[4]}</time></li>`).join('')||'<li><div><p>Không có thông báo nào.</p></div></li>';
 const k=NOTE.filter(n=>n[1]).length;const b=$('.bell');if(b){b.querySelector('i').hidden=!k;b.setAttribute('aria-label',k?`Thông báo, ${k} mới`:'Thông báo')}};
$('#ntabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;nf=b.dataset.f;$('#ntabs').querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));drawN()});
$('#nall').onclick=()=>{NOTE.forEach(n=>n[1]=0);drawN();toast('Đã đánh dấu đọc tất cả')};
drawN();

/* đề xuất mua */
const RQ=[['Introduction to Logistics Systems Management','08/12/2026','ok','Đã duyệt, về trong tháng 1'],['Bê tông cốt thép, phần cấu kiện cơ bản (bản mới)','02/12/2026','wait','Đang xem xét'],['Maritime Economics','20/11/2026','plain','Thư viện đã có bản điện tử']];
const drawRq=()=>$('#rqtab').innerHTML=RQ.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td><span class="pill2 ${r[2]}">${r[3]}</span></td></tr>`).join('');
$('#rqf').addEventListener('submit',e=>{e.preventDefault();RQ.unshift([$('#rqt').value.trim(),'15/12/2026','wait','Đang xem xét']);drawRq();e.target.reset();toast('Đã gửi đề xuất. Thư viện báo kết quả qua email trường.')});
/* mượn liên thư viện */
const IRSRC=['Chưa biết, nhờ thư viện tìm','Cơ sở 1, Thạnh Mỹ Tây','Giảng đường An Khánh','Giảng đường Quận 12','Giảng đường Vũng Tàu','Cơ sở 2, Đồng Nai','Thư viện Trường Đại học Bách khoa (liên thông)'];
const ILR=[['Bridge Engineering Handbook, tập 3','Thư viện Trường Đại học Bách khoa','08/12/2026','ok','Sách đã về quầy cơ sở 1'],
 ['Cảng biển và khai thác cảng','Cơ sở 2, Đồng Nai','11/12/2026','on','Đang chuyển đến cơ sở 1'],
 ['Fatigue of welded steel structures, chương 4','Thư viện Trường Đại học Bách khoa','13/12/2026','wait','Đang tìm nơi có tài liệu']];
const drawIlr=()=>{$('#illtab').innerHTML=ILR.map(r=>`<tr><td>${esc(r[0])}</td><td>${r[1]}</td><td>${r[2]}</td><td><span class="pill2 ${r[3]}">${r[4]}</span></td></tr>`).join('')};
const illKind=()=>document.querySelector('#illf [name=loai]:checked').value;
const illSrc=()=>{const k=illKind();const opts=k==='cs'?IRSRC.slice(1,6):k==='tk'?[IRSRC[0],IRSRC[6]]:[IRSRC[0],...IRSRC.slice(1,6),IRSRC[6]];$('#illsrc').innerHTML=opts.map(o=>`<option>${o}</option>`).join('')};
$('#illd').min=plus(iso(HOM_NAY),2);$('#illd').value=plus(iso(HOM_NAY),14);
document.querySelectorAll('#illf [name=loai]').forEach(r=>r.onchange=illSrc);
$('#illf').addEventListener('submit',e=>{e.preventDefault();const f=e.target,t=$('#illt'),d=$('#illd'),ok=$('#illok');
 t.setCustomValidity(t.value.trim()?'':'Nhập tên tài liệu cần mượn.');
 d.setCustomValidity(!d.value?'Chọn ngày bạn cần có tài liệu.':d.value<d.min?'Chọn từ ngày '+fd(d.min)+' trở đi, thư viện cần ít nhất 2 ngày để chuyển sách.':'');
 ok.setCustomValidity(ok.checked?'':'Đánh dấu ô này để xác nhận bạn đồng ý quy định.');
 for(const x of [t,d,ok])if(!x.checkValidity()){x.reportValidity();return}
 if(ILR.filter(r=>r[3]!=='ok').length>=3){toast('Bạn đã có 3 yêu cầu đang xử lý. Chờ một yêu cầu xong rồi gửi tiếp.');return}
 const k=illKind();ILR.unshift([t.value.trim(),$('#illsrc').value,fd(iso(HOM_NAY)),'wait',k==='cs'?'Đang chuẩn bị chuyển sách':'Đang tìm nơi có tài liệu']);drawIlr();f.reset();$('#illd').value=plus(iso(HOM_NAY),14);illSrc();
 toast('Đã gửi yêu cầu mượn liên thư viện. Thư viện báo kết quả qua email trường trong 1 ngày làm việc.')});
for(const x of ['#illt','#illd','#illok'])$(x).addEventListener('input',e=>e.target.setCustomValidity(''));
illSrc();drawIlr();
drawRq();

/* phòng học nhóm */
const ROOMS=[['Phòng 1','4 chỗ, bảng trắng'],['Phòng 2','4 chỗ, màn hình'],['Phòng 3','8 chỗ, màn hình'],['Phòng 4','8 chỗ, bảng trắng']];
const HRS=['8:00','9:00','10:00','13:00','14:00','15:00','16:00','17:00'];
const DAYS=[['Thứ tư','16/12'],['Thứ năm','17/12'],['Thứ sáu','18/12'],['Thứ bảy','19/12'],['Thứ hai','21/12']];
let bd=0,bsel=[];
const busy=(d,r,h)=>((d*7+r*3+h*5)%7)<2;
const fits=r=>$('#bppl').selectedIndex===0||r>=2;
const drawB=()=>{$('#bdays').innerHTML=DAYS.map((x,i)=>`<button type="button" role="radio" aria-checked="${i===bd}" data-d="${i}">${x[0]}<b>${x[1]}</b></button>`).join('');
 $('#slots').innerHTML=`<thead><tr><th><span class="sr">Phòng</span></th>${HRS.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${ROOMS.map((r,ri)=>fits(ri)?`<tr><th scope="row">${r[0]}<small>${r[1]}</small></th>${HRS.map((h,hi)=>{const s=bsel.some(x=>x[0]===ri&&x[1]===hi),b=busy(bd,ri,hi);return `<td><button type="button" data-r="${ri}" data-h="${hi}" aria-pressed="${s}"${b?' disabled':''} aria-label="${r[0]}, ${h}, ${b?'đã có người đặt':s?'đang chọn':'còn trống'}"></button></td>`}).join('')}</tr>`:'').join('')}</tbody>`;
 const s=[...bsel].sort((a,b)=>a[1]-b[1]);
 $('#bsum').innerHTML=s.length?`<h2>Lượt đặt của bạn</h2><dl><dt>Cơ sở</dt><dd>${$('#bcs').value}</dd><dt>Ngày</dt><dd>${DAYS[bd][0]}, ${DAYS[bd][1]}</dd><dt>Phòng</dt><dd>${ROOMS[s[0][0]][0]}</dd><dt>Giờ</dt><dd>${HRS[s[0][1]]} đến ${(+HRS[s[s.length-1][1]].split(':')[0]+1)}:00</dd></dl><button class="btn pri" type="button" id="bok">Đặt phòng</button>`:`<h2>Chọn giờ</h2><p class="muted" style="margin:0">Bấm một ô trống trong bảng. Bấm thêm ô liền kề cùng phòng để đặt 2 giờ.</p>`;
 const ok=$('#bok');if(ok)ok.onclick=()=>{toast(`Đã đặt ${ROOMS[s[0][0]][0]}, ${DAYS[bd][1]}. Nhận phòng tại quầy trước 15 phút.`);bsel=[];drawB()}};
$('#bdays').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;bd=+b.dataset.d;bsel=[];drawB()});
$('#bcs').onchange=$('#bppl').onchange=()=>{bsel=[];drawB()};
$('#slots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const r=+b.dataset.r,h=+b.dataset.h;
 const i=bsel.findIndex(x=>x[0]===r&&x[1]===h);
 if(i>-1)bsel.splice(i,1);
 else if(bsel.length===1&&bsel[0][0]===r&&Math.abs(bsel[0][1]-h)===1)bsel.push([r,h]);
 else bsel=[[r,h]];
 drawB()});
drawB();

/* nộp luận văn */
let ts=0;const stSet=n=>{ts=n;document.querySelectorAll('#thf [data-s]').forEach(p=>p.hidden=+p.dataset.s!==n);
 $('#stp').querySelectorAll('li').forEach((l,i)=>{l.classList.toggle('done',i<n);l.toggleAttribute('aria-current',i===n);if(i===n)l.setAttribute('aria-current','step')});
 $('#thb').hidden=n===0;$('#thn').textContent=n===2?'Nộp luận văn':'Tiếp tục'};
$('#thn').onclick=()=>{const p=$(`#thf [data-s="${ts}"]`);const bad=[...p.querySelectorAll('[required]')].find(x=>!x.checkValidity());if(bad){bad.reportValidity&&bad.reportValidity();bad.focus();return}
 if(ts===1&&!$('#thfiles').children.length){toast('Chọn tệp PDF toàn văn trước khi tiếp tục');return}
 if(ts<2){stSet(ts+1);return}
 $('#stp').querySelectorAll('li').forEach(l=>{l.classList.add('done');l.removeAttribute('aria-current')});
 $('#thf').innerHTML=`<div class="panel donebox"><h2>Đã nộp luận văn</h2><p class="muted">Bạn dùng mã này khi liên hệ thư viện.</p><span class="code">LV-2026-0418</span><ol class="thtl"><li class="done"><b>Nhận tệp</b><span>Hôm nay</span></li><li aria-current="step"><b>Thư viện kiểm tra trùng lặp</b><span>Kết quả gửi qua email trường</span></li><li><b>Biên mục và đưa vào kho luận văn</b><span>Chỉ đọc tại thư viện hoặc trong mạng trường</span></li><li><b>Xác nhận nộp cho Phòng Đào tạo</b><span>Tính vào nghĩa vụ thư viện khi xét tốt nghiệp</span></li></ol></div>`};
$('#thb').onclick=()=>stSet(Math.max(0,ts-1));
const thAdd=f=>{$('#thfiles').innerHTML=`<div class="fitem"><span><b>${f}</b><br><span class="muted">PDF, 4,8 MB</span></span><button class="btn sm" type="button" id="thrm">Bỏ</button></div>`;$('#thrm').onclick=()=>$('#thfiles').innerHTML=''};
$('#thfile').onchange=e=>{const f=e.target.files[0];if(f)thAdd(f.name)};
$('#thdrop').addEventListener('click',e=>{if(e.target.id!=='thfile'){e.preventDefault();thAdd('Khoaluan_NguyenMinhAnh_2026.pdf')}});
$('#thdrop').addEventListener('dragover',e=>e.preventDefault());$('#thdrop').addEventListener('drop',e=>{e.preventDefault();const f=e.dataTransfer.files[0];thAdd(f?f.name:'Khoaluan.pdf')});

/* hỗ trợ */
const hGo=id=>{const s=document.getElementById(id);if(s)s.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});$('#hnav').querySelectorAll('a').forEach(a=>a.toggleAttribute('aria-current',a.dataset.h===id))};
$('#hnav').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();hGo(a.dataset.h)});
document.addEventListener('click',e=>{const a=e.target.closest('a[data-help]');if(!a)return;e.preventDefault();const id=a.dataset.help;if(location.hash!=='#ho-tro')location.hash='ho-tro';setTimeout(()=>hGo(id),30)});
$('#askf').addEventListener('submit',e=>{e.preventDefault();e.target.reset();toast('Đã gửi câu hỏi. Thủ thư trả lời qua email trường.')});
const onView3={'phong-hoc':()=>{},'ho-tro':()=>{$('#hnav').querySelector('a').setAttribute('aria-current','')}};
/* ===== hỗ trợ nghiên cứu ===== */
const FSRC=[['all','Mọi nguồn',9],['uth','Kho UTH',3],['pq','ProQuest',3],['vj','Tạp chí trong nước',2],['eb','Sách điện tử',1]];
const FED=[
 {s:'uth',src:'Kho UTH',ty:'Luận văn thạc sĩ',t:'Đánh giá độ bền mỏi dầm cầu thép theo tiêu chuẩn TCVN 11823',a:'Trần Văn Khải, 2023',acc:['on','Mượn trực tuyến','Toàn văn'],act:'Đọc'},
 {s:'vj',src:'Tạp chí Khoa học Công nghệ Giao thông',ty:'Bài báo',t:'Đánh giá độ bền mỏi của mối hàn trong kết cấu cầu thép',a:'Nguyễn Hữu Thuấn, Phạm Văn Hệ, số 11/2025',acc:['on','Mượn trực tuyến','Toàn văn, truy cập mở'],act:'Đọc'},
 {s:'pq',src:'ProQuest',ty:'Luận án tiến sĩ',t:'Fatigue assessment of welded steel bridge details under variable amplitude loading',a:'Lehigh University, 2019',acc:['on','Mượn trực tuyến','Toàn văn trong mạng trường'],act:'Mở'},
 {s:'pq',src:'ProQuest',ty:'Bài báo',t:'Fatigue crack growth in orthotropic steel bridge decks',a:'Journal of Bridge Engineering, 2021',acc:[0,'','Chỉ có tóm tắt'],act:'Xin bản sao'},
 {s:'eb',src:'Sách điện tử NXB Xây dựng',ty:'Sách điện tử',t:'Kết cấu cầu thép',a:'Nguyễn Viết Trung, 2020',acc:['on','Mượn trực tuyến','Tài khoản UTH'],act:'Đọc'},
 {s:'uth',src:'Kho UTH',ty:'Sách in',t:'Bridge Engineering Handbook',a:'Wai-Fah Chen, CRC Press, 2014',acc:['ok','Có sẵn','1 bản ở cơ sở 1'],act:'Đặt mượn'},
 {s:'vj',src:'Vietnam Journals Online',ty:'Bài báo',t:'Ứng dụng cơ học phá hủy dự báo tuổi thọ mỏi kết cấu thép',a:'Tạp chí Xây dựng, 2022',acc:['on','Mượn trực tuyến','Toàn văn, truy cập mở'],act:'Đọc'},
 {s:'pq',src:'ProQuest',ty:'Bài báo',t:'Remaining fatigue life of riveted railway bridges',a:'Engineering Structures, 2020',acc:['on','Mượn trực tuyến','Toàn văn trong mạng trường'],act:'Mở'},
 {s:'uth',src:'Kho UTH',ty:'Khóa luận',t:'Tính toán mỏi cho dầm thép liên hợp cầu đường bộ',a:'Lê Hoàng Phúc, 2024',acc:['on','Mượn trực tuyến','Toàn văn'],act:'Đọc'}];
let fs='all',fall=false;
const drawFed=()=>{$('#fsrc').innerHTML=FSRC.map(x=>`<button type="button" aria-pressed="${x[0]===fs}" data-fs="${x[0]}">${x[1]}<em>${x[2]}</em></button>`).join('');
 const fl=FED.filter(r=>fs==='all'||r.s===fs);$('#fedmore').hidden=fall||fl.length<=5;$('#fedmore').textContent='Xem thêm '+(fl.length-5)+' kết quả';$('#fedr').innerHTML=(fall?fl:fl.slice(0,5)).map(r=>`<li><div class="fsrcn">${r.src}<span>${r.ty}</span></div><h3><a href="#nghien-cuu">${r.t}</a></h3><p>${r.a}</p><div class="row2">${r.acc[0]?P(r.acc[0],r.acc[1]):''}${r.acc[2]?`<span class="muted fs-2">${r.acc[2]}</span>`:''}<button class="lnk" type="button" data-fa="${esc(r.act)}">${r.act}</button><button class="lnk" type="button" data-fl="1">Lưu vào danh sách</button></div></li>`).join('');
 document.querySelectorAll('#fsrc button').forEach(b=>b.onclick=()=>{fs=b.dataset.fs;fall=false;drawFed()})};
$('#fedmore').onclick=()=>{fall=true;drawFed()};
drawFed();
$('#fedf').onsubmit=e=>{e.preventDefault();toast('Đã tìm trong 5 nguồn')};
$('#fedr').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.fl){toast('Đã lưu vào danh sách Đồ án Kết cấu thép');return}const a=b.dataset.fa;toast(a==='Xin bản sao'?'Đã gửi yêu cầu bản sao cho thủ thư':a==='Đặt mượn'?'Đã đặt mượn, nhận tại cơ sở 1':'Đang mở toàn văn')});
const PLH=[{f:'Do-an-ket-cau-thep_ban-2.docx',d:'14/12/2026',st:'run'},{f:'Do-an-ket-cau-thep_ban-1.docx',d:'02/12/2026',st:'done',p:18}];
const drawPl=()=>{$('#plhist').innerHTML=PLH.map(h=>`<li><div><b>${esc(h.f)}</b><span>Gửi ngày ${h.d}</span></div>${h.st==='run'?P('wait','Đang kiểm tra'):`<div class="plv"><span class="plbar"><i style="width:${h.p}%"></i></span><b>${h.p}% trùng</b></div><button class="lnk" type="button">Xem báo cáo</button>`}</li>`).join('')};
drawPl();
$('#plfile').onchange=e=>{const f=e.target.files[0];if(f)$('#plf .drop b').textContent=f.name};
$('#plf').onsubmit=e=>{e.preventDefault();const n=$('#plfile').files[0]?.name||'Do-an-ket-cau-thep_ban-3.docx';PLH.unshift({f:n,d:'16/12/2026',st:'run'});drawPl();toast('Đã gửi. Kết quả gửi về email trường của bạn.')};
const REFS=[
 {apa:'Phạm, V. H. (2018). <i>Kết cấu thép</i> (Tái bản lần thứ 4). NXB Khoa học và Kỹ thuật.',ieee:'V. H. Phạm, <i>Kết cấu thép</i>, 4th ed. Hà Nội: NXB Khoa học và Kỹ thuật, 2018.'},
 {apa:'Hibbeler, R. C. (2017). <i>Mechanics of materials</i> (10th ed.). Pearson.',ieee:'R. C. Hibbeler, <i>Mechanics of Materials</i>, 10th ed. Hoboken, NJ: Pearson, 2017.'},
 {apa:'Nguyễn, H. T., &amp; Phạm, V. H. (2025). Đánh giá độ bền mỏi của mối hàn trong kết cấu cầu thép. <i>Tạp chí Khoa học Công nghệ Giao thông</i>, (11).',ieee:'H. T. Nguyễn và V. H. Phạm, “Đánh giá độ bền mỏi của mối hàn trong kết cấu cầu thép,” <i>Tạp chí Khoa học Công nghệ Giao thông</i>, số 11, 2025.'},
 {apa:'Chen, W.-F., &amp; Duan, L. (Eds.). (2014). <i>Bridge engineering handbook</i> (2nd ed.). CRC Press.',ieee:'W.-F. Chen và L. Duan, Eds., <i>Bridge Engineering Handbook</i>, 2nd ed. Boca Raton, FL: CRC Press, 2014.'}];
const drawRefs=()=>{const s=$('#cts').value;$('#refs').className='refs '+s;$('#refs').innerHTML=REFS.map(r=>`<li>${r[s]}</li>`).join('')};
drawRefs();$('#cts').onchange=drawRefs;
$('#ctcopy').onclick=()=>toast('Đã sao chép 4 tài liệu theo kiểu '+($('#cts').value==='apa'?'APA 7':'IEEE'));
document.querySelectorAll('[data-ex]').forEach(b=>b.onclick=()=>toast('Đã tải tệp '+b.dataset.ex+' gồm 4 tài liệu'));

Object.assign(onView,onView3);
/* routing + search */
const SW=[['Bạn đọc',[['trang-chu','Trang chủ'],['tim-kiem','Kết quả tìm kiếm'],['chi-tiet','Chi tiết tài liệu'],['doc','Trình đọc tài liệu số'],['tai-khoan','Tài khoản bạn đọc'],['dang-nhap','Đăng nhập'],['bo-suu-tap','Bộ sưu tập'],['tim-nang-cao','Tìm nâng cao'],['thong-bao','Thông báo'],['de-xuat','Đề xuất mua tài liệu'],['lien-thu-vien','Mượn liên thư viện'],['phong-hoc','Đặt phòng học nhóm'],['nop-luan-van','Nộp luận văn điện tử'],['nghien-cuu','Hỗ trợ nghiên cứu'],['ho-tro','Hỗ trợ'],['dien-thoai','Trên điện thoại']]],['Giảng viên',[['giang-vien','Học liệu môn học']]],['Thủ thư',[['luu-thong','Bàn lưu thông'],['luan-chuyen','Luân chuyển và liên thư viện'],['kiem-ke','Kiểm kê kho'],['bien-muc','Biên mục và kho số'],['ban-doc','Bạn đọc'],['ra-truong','Xác nhận ra trường'],['duyet','Bổ sung tài liệu']]],['Quản trị',[['thong-ke','Thống kê và báo cáo'],['nguoi-dung','Người dùng và phân quyền'],['cau-hinh','Cấu hình và nhật ký']]]];
const views=SW.flatMap(g=>g[1].map(x=>x[0]));const VT=Object.fromEntries(SW.flatMap(g=>g[1]));
const STAFF=new Set(['luu-thong','luan-chuyen','kiem-ke','ra-truong','bien-muc','ban-doc','duyet','thong-ke','nguoi-dung','cau-hinh']),BARE=new Set(['doc','dang-nhap']),ADM=new Set(['thong-ke','nguoi-dung','cau-hinh']);
$('#swsel').innerHTML=SW.map(g=>`<optgroup label="${g[0]}">${g[1].map(x=>`<option value="${x[0]}">${x[1]}</option>`).join('')}</optgroup>`).join('');
$('#swt').onclick=()=>{const o=$('#swt').getAttribute('aria-expanded')!=='true';$('#swt').setAttribute('aria-expanded',o);$('#swbox').hidden=!o};
$('#swsel').onchange=e=>location.hash=e.target.value;
const swStep=d=>{const i=views.indexOf($('#swsel').value);location.hash=views[(i+d+views.length)%views.length]};
$('#swp').onclick=()=>swStep(-1);$('#swn').onclick=()=>swStep(1);
/* hàng mục con dưới header: các màn cùng nhóm với mục chính đang mở */
const SUB=[['trang-chu',[['trang-chu','Tìm nhanh'],['tim-kiem','Kết quả tìm kiếm'],['tim-nang-cao','Tìm nâng cao']],['chi-tiet']],
 ['tai-khoan',[['tai-khoan','Sách của tôi'],['lien-thu-vien','Mượn liên thư viện'],['phong-hoc','Đặt phòng học nhóm'],['de-xuat','Đề xuất mua tài liệu']],[]],
 ['nghien-cuu',[['nghien-cuu','Công cụ nghiên cứu'],['nop-luan-van','Nộp luận văn điện tử']],[]]];
const drawSub=v=>{const g=v==='trang-chu'?null:SUB.find(s=>s[1].some(x=>x[0]===v)||s[2].includes(v));$('#subnav').hidden=!g;
 if(g){$('#subnav .wrap').innerHTML=g[1].map(([h,n])=>`<a href="#${h}"${h===v?' aria-current="page"':''}>${n}</a>`).join('');document.querySelector(`nav.main [data-v="${g[0]}"]`).setAttribute('aria-current','true')}
 $('nav.main').classList.remove('open');$('#menu').setAttribute('aria-expanded',false)};
const route=()=>{const h=location.hash.slice(1);const v=views.includes(h)?h:'trang-chu';views.forEach(x=>$('#v-'+x).hidden=x!==v);
 document.body.dataset.mode=STAFF.has(v)?'staff':BARE.has(v)?'bare':'pub';
 document.querySelectorAll('[data-v]').forEach(a=>a.dataset.v===v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));drawSub(v);
 const gv=v==='giang-vien';$('#mav').textContent=gv?'MT':'MA';$('#mnm').textContent=gv?'Trần Minh Tú':'Minh Anh';document.querySelector('header.top .me').setAttribute('aria-label','Tài khoản của '+(gv?'Trần Minh Tú':'Minh Anh'));
 const ad=ADM.has(v);$('#sav').textContent=ad?'QV':'TH';$('#sname').textContent=ad?'Phạm Quốc Việt':'Lê Thu Hà';$('#srole').textContent=ad?'Quản trị hệ thống':'Thủ thư, cơ sở 1';
 $('#swsel').value=v;document.title=(v==='trang-chu'?'':VT[v]+', ')+'Thư viện UTH';onView[v]&&onView[v]()};
let pendingTop=false;
const ML={"K": ["Vật liệu xây dựng", "Sức bền vật liệu", "Cơ học kết cấu", "Cầu và hầm", "Đường sắt đô thị", "Quy hoạch giao thông", "Cảng và công trình thủy"], "V": ["Kinh tế vận tải", "Quản trị kinh doanh", "Tài chính – kế toán", "Kinh tế học", "Quy hoạch giao thông", "Vận tải đa phương thức"], "L": ["Thương mại quốc tế", "Chuỗi cung ứng", "Kho bãi", "Hải quan", "Vận tải đa phương thức", "Logistics số"], "Đ": ["Khoa học máy tính", "Trí tuệ nhân tạo", "Tự động hóa", "Điện tử viễn thông", "Logistics số"], "H": ["Điều khiển tàu biển", "Máy tàu thủy", "Luật hàng hải", "Bảo hiểm hàng hải", "Cảng và công trình thủy", "Vận tải đa phương thức"]};
const hubs=new Set(Object.values(ML).flat().filter((s,i,a)=>a.indexOf(s)!==i));
const SH={"Quy hoạch giao thông": ["K", "V"], "Cảng và công trình thủy": ["K", "H"], "Vận tải đa phương thức": ["H", "V", "L"], "Logistics số": ["L", "Đ"]};const gr=x=>{const c=SH[x],n=c.length;return 'conic-gradient('+c.map((k,i)=>`var(--${k}) ${i/n*100}% ${(i+1)/n*100}%`).join(',')+')'};
const setRoute=(q,l)=>{let line=l,idx=-1;
 const fq=fold(q);if(!line)for(const c in ML){const i=ML[c].findIndex(x=>fold(x)===fq);if(i>-1){line=c;idx=i;q=ML[c][i];break}}
 let msg='Chủ đề thuộc ngành';
 if(!line){const b=[...R,...arr,...pop].find(x=>fold(x.t)===fq);line=b?b.l:'K';msg=b?'Tài liệu thuộc ngành':'Gần nhất với các chủ đề của ngành';if(!b)idx=1}
 if(l)msg='Bạn đang xem ngành';
 const s=ML[line],st=idx<0?0:Math.max(0,Math.min(idx-1,s.length-4));
 $('#route').style.setProperty('--c',`var(--${line})`);
 $('#rl').innerHTML=SH[q]?`<span class="soma x" style="--g:${gr(q)}"></span><span>Chủ đề chung của ${join(SH[q].map(c=>`<b>${LN[c]}</b>`))}</span>`:`<span class="soma" style="--c:var(--${line})"></span><span>${msg} <b>${LN[line]}</b></span>`;
 $('#rtrack').innerHTML=s.slice(st,st+4).map((x,j)=>`<a href="#tim-kiem" data-q="${x}"${st+j===idx?' class="cur" aria-current="true"':''}${hubs.has(x)&&st+j!==idx?` class="x" style="--g:${gr(x)}"`:''}>${x}</a>`).join('')};
const FK={'Mọi trường':'all','Nhan đề':'t','Tác giả':'a','Chủ đề':'s','ISBN':'isbn','Ký hiệu xếp giá':'n','Nhà xuất bản':'p'};
let HAY=null;const hay=()=>HAY||=R.map(r=>({all:fold([r.t,r.a,r.ty,LN[r.l],r.p,r.n||'',r.sub||'',r.isbn||''].join(' ')),t:fold(r.t),a:fold(r.a),s:fold([r.sub||'',LN[r.l],r.t].join(' ')),isbn:(r.isbn||'').replace(/-/g,''),n:fold(r.n||''),p:fold(r.p||'')}));
const SCT={book:['Sách in','Giáo trình','Tài liệu số'],thesis:['Luận văn'],article:['Bài báo']};
const words=(q,f)=>fold(f==='isbn'?q.replace(/-/g,''):q).split(/\s+/).filter(Boolean);
const hit=(i,q,f='all')=>{const H=hay()[i][f]||'',ws=words(q,f);return ws.length>0&&ws.every(w=>H.includes(w))};
const find=(q,l,sc='all',f='all')=>{let ids=R.map((_,i)=>i);
 if(l)ids=ids.filter(i=>R[i].l===l);else if(words(q,f).length)ids=ids.filter(i=>hit(i,q,f));
 if(SCT[sc])ids=ids.filter(i=>SCT[sc].includes(R[i].ty));
 const fq=fold(q.trim()),rk=i=>{const t=hay()[i].t;return !fq?0:t.startsWith(fq)?0:t.includes(fq)?1:words(q).every(w=>t.includes(w))?2:3};
 return ids.sort((a,b)=>rk(a)-rk(b)||a-b)};
const SCL={book:'sách và giáo trình',thesis:'luận văn',article:'bài báo'};
function search(q,l,o={}){q=(q||'').trim();if(!q&&l)q='Ngành '+LN[l];$('#q2').value=o.label?q:q;
 if(!o.f)$('#fld').selectedIndex=0;
 M=o.ids||find(q,l,o.sc,o.f);drawFacets(M);arrange();
 $('#qfor').hidden=!q&&!o.label&&!SCL[o.sc];$('#qfor').innerHTML=o.label?'theo điều kiện: <span id="qt"></span>':q?`cho “<span id="qt"></span>”${SCL[o.sc]?' trong '+SCL[o.sc]:''}`:`trong ${SCL[o.sc]||''}<span id="qt" hidden></span>`;$('#route').hidden=!M.length||(!q&&!l)||!!o.ids;if(o.ids)$('#q2').value='';$('#qt').textContent=o.label||q;
 document.querySelectorAll('#facets input:checked').forEach(c=>c.checked=false);for(const k in sel)sel[k].clear();
 if(q||l)setRoute(q||'Sức bền vật liệu',l);apply();if(location.hash!=='#tim-kiem')location.hash='tim-kiem';else route();window.scrollTo(0,0)}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-q],a[data-line],a[data-d]');const di=a&&(a.dataset.d?+a.dataset.d:a.closest('#shelf,#pubs,.cg')&&RI.get(a.dataset.q));if(di!=null&&a){e.preventDefault();showDetail(di);if(location.hash!=='#chi-tiet')location.hash='chi-tiet'}else if(a){e.preventDefault();search(a.dataset.q||'',a.dataset.line)}else{const b=e.target.closest('a[href^="#"]');if(b&&b.getAttribute('href')===location.hash)window.scrollTo(0,0)}});
/* ===== gợi ý tìm kiếm ở trang chủ: gõ có dấu hay không dấu đều được ===== */
const SGST={ok:['ok','Có sẵn'],no:['warn','Đã được mượn hết'],dg:['on','Mượn trực tuyến'],on:['on','Mượn trực tuyến']};
const SGD=(()=>{const m=new Map();const add=(t,a,ty,st)=>{if(!m.has(t))m.set(t,{t,a:(a||'').replace(/\s*\(chủ biên\)/,''),ty,st})};
 R.forEach(b=>add(b.t,b.a,b.ty,b.st));
 Object.values(CG).flat().forEach(c=>c.d.forEach(d=>add(d.t,d.a,d.dig?'Tài liệu số':'Sách in',d.dig?'dg':d.c.some(n=>n)?'ok':'no')));
 CAT.forEach(b=>add(b.t,b.a,'Sách in',b.c?'ok':'no'));
 SHELF.forEach(s=>add(s[0],s[1],'Sách in','ok'));
 PUBS.forEach(p=>add(p[0].t,p[4]==='Luận văn'?'':p[0].a,p[4]==='Luận văn'?'Luận văn':p[4]==='Tạp chí'?'Bài báo':'Giáo trình',p[4]==='Giáo trình'?'ok':'dg'));
 return [...m.values()]})();
const SGA=[...new Set(SGD.flatMap(d=>d.a.split(/,\s*/)).filter(a=>a&&!/^(Bộ môn|Khoa|Quốc hội|ThS\.)/.test(a)))];
const SGS=['Sức bền vật liệu','Cơ học kết cấu','Kết cấu thép','Cầu bê tông cốt thép','Thủy lực công trình','Vật liệu xây dựng','Kinh tế vận tải biển','Logistics và chuỗi cung ứng','Luật hàng hải','Quy hoạch giao thông đô thị','Tự động hóa','Học máy'];
const SGTY={book:['Sách in','Giáo trình','Tài liệu số'],thesis:['Luận văn'],article:['Bài báo']};
const hl=(s,fq)=>{const ch=[...s],i=fold(s).indexOf(fq),n=fq.length;return i<0?esc(s):esc(ch.slice(0,i).join(''))+'<mark>'+esc(ch.slice(i,i+n).join(''))+'</mark>'+esc(ch.slice(i+n).join(''))};
const rank=(s,fq)=>{const f=fold(s),i=f.indexOf(fq);return i<0?-1:i===0?0:f[i-1]===' '?1:2};
const pick=(list,key,fq,n)=>list.map(x=>[x,rank(key(x),fq)]).filter(x=>x[1]>=0).sort((a,b)=>a[1]-b[1]).slice(0,n).map(x=>x[0]);
const q1=$('#q1'),hsug=$('#hsug');let hsI=-1;
const hsOpts=()=>[...hsug.querySelectorAll('[role=option]')];
const hsClose=()=>{hsug.hidden=true;q1.setAttribute('aria-expanded','false');q1.removeAttribute('aria-activedescendant');hsI=-1};
const hsSet=i=>{const o=hsOpts();if(!o.length)return;hsI=(i+o.length)%o.length;o.forEach((x,k)=>{x.classList.toggle('on',k===hsI);x.setAttribute('aria-selected',k===hsI)});q1.setAttribute('aria-activedescendant',o[hsI].id);o[hsI].scrollIntoView({block:'nearest'})};
const hsDraw=()=>{const q=q1.value.trim(),fq=fold(q);if([...fq].length<2){hsClose();return}
 const sc=document.querySelector('#hs .scope [aria-pressed=true]')?.dataset.sc||'all';let id=0,h='';
 const opt=(k,v,inner,cls='')=>`<div class="hs-o ${cls}" role="option" id="hso-${id++}" aria-selected="false" data-k="${k}" data-v="${esc(v)}">${inner}</div>`;
 const grp=(t,body)=>body?`<div class="hs-g" role="group" aria-label="${t}"><p class="hs-h" aria-hidden="true">${t}</p>${body}</div>`:'';
 if(sc==='db'){h+=grp('Cơ sở dữ liệu',pick(DBS,d=>d[0]+' '+d[1],fq,6).map(d=>opt('db',d[0],`<span class="hs-t">${hl(d[0],fq)}</span><span class="hs-m">${esc(d[1])}</span><span class="hs-acc">${d[2]}</span>`)).join(''))}
 else{const docs=pick(SGD.filter(d=>sc==='all'||SGTY[sc].includes(d.ty)),d=>d.t+' '+d.a,fq,5);
  h+=grp('Tài liệu',docs.map(d=>{const s=SGST[d.st]||SGST.ok;return opt(RI.has(d.t)?'d':'q',RI.has(d.t)?RI.get(d.t):d.t,`<span class="hs-t">${hl(d.t,fq)}</span><span class="hs-m">${d.a?hl(d.a,fq)+', ':''}${d.ty}</span><span class="pill2 ${s[0]}">${s[1]}</span>`)}).join(''));
  if(sc==='all'){h+=grp('Tác giả',pick(SGA,a=>a,fq,3).map(a=>opt('q',a,`${ic('user',16)}<span class="hs-t">${hl(a,fq)}</span>`,'hs-1')).join(''));
   h+=grp('Chủ đề',pick(SGS,s=>s,fq,3).map(s=>opt('q',s,`${ic('list',16)}<span class="hs-t">${hl(s,fq)}</span>`,'hs-1')).join(''))}}
 if(!h)h='<p class="hs-none">Chưa có gợi ý khớp. Bấm Tìm để tìm trong toàn bộ kho.</p>';
 h+=opt('all',q,`${ic('search',16)}<span class="hs-t">Tìm tất cả kết quả cho “${esc(q)}”</span>`,'hs-1 hs-all');
 hsug.innerHTML=h;hsug.hidden=false;q1.setAttribute('aria-expanded','true');hsI=-1;q1.removeAttribute('aria-activedescendant')};
const hsGo=o=>{const k=o.dataset.k,v=o.dataset.v;hsClose();if(k==='db'){location.hash='bo-suu-tap';return}if(k==='d'){showDetail(+v);location.hash='chi-tiet';return}q1.value=v;search(v)};
q1.addEventListener('input',hsDraw);
q1.addEventListener('focus',()=>{if(q1.value.trim())hsDraw()});
q1.addEventListener('keydown',e=>{if(hsug.hidden){if(e.key==='ArrowDown'&&q1.value.trim()){hsDraw();hsSet(0);e.preventDefault()}return}
 if(e.key==='ArrowDown'){e.preventDefault();hsSet(hsI+1)}else if(e.key==='ArrowUp'){e.preventDefault();hsSet(hsI-1)}
 else if(e.key==='Enter'&&hsI>=0){e.preventDefault();hsGo(hsOpts()[hsI])}else if(e.key==='Escape'){e.preventDefault();hsClose()}});
hsug.addEventListener('mousedown',e=>e.preventDefault());
hsug.addEventListener('mousemove',e=>{const o=e.target.closest('[role=option]');if(o){const i=hsOpts().indexOf(o);if(i!==hsI)hsSet(i)}});
hsug.addEventListener('click',e=>{const o=e.target.closest('[role=option]');if(o)hsGo(o)});
document.addEventListener('click',e=>{if(!e.target.closest('#hs .sfield'))hsClose()});
document.querySelectorAll('#hs .scope button').forEach(b=>b.addEventListener('click',()=>{if(q1.value.trim()){q1.focus();hsDraw()}}));
$('#hs').addEventListener('submit',e=>{e.preventDefault();hsClose();const sc=document.querySelector('#hs .scope [aria-pressed=true]')?.dataset.sc||'all';if(sc==='db'){location.hash='bo-suu-tap';return}search($('#q1').value,null,{sc})});
$('#rs').addEventListener('submit',e=>{e.preventDefault();search($('#q2').value,null,{f:FK[$('#fld').value]})});
M=find($('#q2').value);drawFacets(M);arrange();apply();
addEventListener('hashchange',()=>{route();window.scrollTo(0,0)});
paint(document);route();apply();
/* ===== VN / EN: nút ở góc phải header =====
   Bản mẫu dịch phần khung (header, chân trang), trang chủ và bảng sách đang mượn.
   Tên sách, tác giả, tên môn và các màn nghiệp vụ giữ tiếng Việt. */
const RULE_EN='Renew for up to 7 days, only within the 7 days before the due date.';
const EN={'Tìm sách, giáo trình, luận văn…':'Search books, textbooks, theses…','Tài nguyên của thư viện':'Library resources','Trong mục này':'In this section','Tìm nhanh':'Quick search','Kết quả tìm kiếm':'Search results','Sách của tôi':'My books','Công cụ nghiên cứu':'Research tools','Ẩn mã nhận':'Hide pickup code','Đưa mã này cho thủ thư ở quầy.':'Show this code to the librarian at the desk.','Tại quầy thư viện cơ sở 1. Nhận trước 17/12/2026.':'At the Campus 1 library desk. Collect before 17/12/2026.','Sách đặt mượn':'Reserved books','Chưa có cuốn nào về quầy.':'Nothing is ready to collect yet.','Bạn chưa mượn cuốn nào.':'You have no books on loan.','Mang sách đến quầy để trả. Phí trả muộn tính theo số ngày quá hạn.':'Return it to the desk. The late fee depends on the number of days overdue.','Xem quy định trả muộn':'Late return rules','Tháng này chưa có sách mới':'No new books this month','Thư viện cập nhật khi sách về kệ.':'The library updates this list when books reach the shelves.',
 'Bỏ qua, tới nội dung chính':'Skip to main content','Thư viện':'Library','Tra cứu và mượn tài liệu':'Search and borrow','Tra cứu':'Search','Bộ sưu tập':'Collections','Học liệu môn học':'Course materials','Nghiên cứu':'Research','Tài khoản':'Account','Chính':'Main','Thông báo, 2 mới':'Notifications, 2 new','Thư viện UTH, về trang chủ':'UTH Library, home','Ngôn ngữ':'Language',
 'Tra cứu tài liệu thư viện':'Search the library','Phạm vi tìm':'Search scope','Tất cả':'All','Sách in':'Print books','Tài liệu số':'Digital','Luận văn':'Theses','Bài báo':'Articles','Từ khóa':'Keywords','Tên sách, tác giả, chủ đề hoặc ISBN…':'Title, author, subject or ISBN…','Tìm':'Search',
 'Gợi ý tài liệu môn học':'Course reading suggestions','Ngành':'Programme','Môn':'Course','Kỹ thuật công trình':'Civil Engineering','Hàng hải':'Maritime Studies','Kinh tế vận tải':'Transport Economics','Điện – điện tử và CNTT':'Electrical, Electronics and IT','Cơ sở 1':'Campus 1','Số bản còn ở từng cơ sở':'Copies available at each campus',
 'Giáo trình chính':'Main textbook','Sách bài tập':'Exercise book','Bài giảng của môn':'Course lecture notes','Tham khảo tiếng Anh':'English reference','Tham khảo':'Reference','Dùng cho buổi thí nghiệm':'For lab sessions','Tài liệu thực hành':'Practical guide','Văn bản luật':'Legal text',
 'Có sẵn':'Available','Đã được mượn hết':'All copies on loan','Mượn trực tuyến':'Borrow online',
 'Chào Minh Anh':'Hello Minh Anh','Sách đặt mượn đã về quầy':'Your reserved book is ready','Thiết kế cầu bê tông cốt thép. Nhận tại quầy cơ sở 1 trước ngày 17/12/2026.':'Thiết kế cầu bê tông cốt thép. Pick it up at the Campus 1 desk by 17/12/2026.','Xem mã nhận':'Show pickup code',
 'Sách đang mượn':'Books on loan','Lọc theo trạng thái':'Filter by status','Sắp xếp':'Sort','Trạng thái, cần xử lý trước':'Status, most urgent first','Trạng thái, còn hạn trước':'Status, not yet due first','Hạn trả gần nhất':'Earliest due date','Tài liệu':'Item','Hạn trả':'Due date','Trạng thái':'Status','Gia hạn':'Renew','Ngày trả mới':'New due date','Xác nhận':'Confirm','Hủy':'Cancel','Đã gia hạn 1 lần':'Renewed once','Đến hạn hôm nay':'Due today','Không có sách nào ở trạng thái này.':'No books with this status.',
 [RULE]:RULE_EN,'Đã quá hạn, không gia hạn được. Mang sách đến quầy để trả.':'Overdue, so it cannot be renewed. Please return it to the desk.','Có 2 người đang đặt chỗ cuốn này nên không gia hạn được.':'Two people have reserved this book, so it cannot be renewed.','Đã gia hạn 1 lần, không gia hạn thêm được.':'Already renewed once, no further renewals.',
 'Dịch vụ':'Services','Gia hạn sách':'Renew books','Sách đặt trước':'Reservations','Kiểm tra trùng lặp, trích dẫn':'Plagiarism check and citations','Đề xuất mua tài liệu':'Suggest a purchase','Đặt phòng học nhóm':'Book a group study room','Hỏi thủ thư':'Ask a librarian',
 'Gợi ý cho bạn':'Recommended for you','Chỉnh gợi ý':'Adjust suggestions','Loại gợi ý':'Suggestion type','Học phần kỳ này':'This semester’s courses','Ngành Kỹ thuật xây dựng':'Civil Engineering programme','Từ sách bạn đã mượn':'Based on your loans','Mới về kệ':'New arrivals','Sách mới về kệ tháng 12/2026':'New on the shelf, December 2026','Trường Đại học Giao thông vận tải TP. Hồ Chí Minh':'University of Transport Ho Chi Minh City','Hướng dẫn sử dụng':'Library guide','Liên hệ thư viện':'Contact the library','Thông tin – Thư viện':'Library','Trung tâm':'UTH','Học liệu':'Course materials','Trung tâm Thông tin – Thư viện':'Information and Library Centre','Tài nguyên số':'Digital resources','Hướng dẫn':'Guides','Sách và giáo trình':'Books and textbooks','Cơ sở dữ liệu':'Databases','Tìm nâng cao':'Advanced search','Tra cứu theo môn học':'Search by course','Cơ sở dữ liệu điện tử':'Online databases','Bài báo, sách điện tử, tiêu chuẩn':'Articles, e-books, standards','Kho luận văn và đề tài':'Theses and research projects','Luận văn, luận án đã bảo vệ tại trường':'Theses defended at the university','Học liệu theo môn':'Course materials','Tài liệu giảng viên giao cho từng học phần':'Readings set by lecturers for each course','Mượn liên thư viện':'Interlibrary loan','Mượn sách từ cơ sở khác hoặc trường khác':'Borrow from another campus or university','Đặt phòng học nhóm':'Book a group study room','Phòng 4 đến 8 người ở các cơ sở':'Rooms for 4 to 8 people on each campus','Hỏi thủ thư':'Ask a librarian','Trả lời trong giờ làm việc':'Answered during opening hours','Xem tất cả tài nguyên số':'All digital resources','Danh sách minh họa. Thư viện cập nhật theo các cơ sở dữ liệu trường đã mua quyền truy cập.':'Sample list. The library updates it to match the databases the university subscribes to.','Chỉ trong mạng trường':'On campus network only','Tài khoản UTH':'UTH account','Truy cập mở':'Open access','Ấn phẩm của trường':'University publications','Xem bộ sưu tập của trường':'University collections','Tin tức và sự kiện':'News and events','Hướng dẫn sử dụng thư viện':'Using the library','Nội quy thư viện':'Library rules','Mượn, trả và gia hạn sách':'Borrowing, returns and renewals','Cách tra cứu tài liệu':'How to search','Truy cập cơ sở dữ liệu từ xa':'Off-campus database access','Trích dẫn tài liệu':'Citing sources','Kiểm tra trùng lặp':'Similarity check','Bản thử':'Prototype','Tác giả':'Authors','Chủ đề':'Subjects','Chưa có gợi ý khớp. Bấm Tìm để tìm trong toàn bộ kho.':'No matching suggestions. Press Search to search the whole collection.','Giáo trình':'Textbook','Xem trước':'Previous','Xem tiếp':'Next','Đọc nhiều tuần này':'Most read this week','Lịch và thông báo':'Events and notices',
 'Liên hệ':'Contact','Trung tâm Thông tin – Thư viện':'Information and Library Centre','Giờ mở cửa cơ sở 1':'Campus 1 opening hours','Thứ hai – thứ sáu':'Monday – Friday','Thứ bảy':'Saturday','Chủ nhật, ngày lễ':'Sunday and public holidays','Nghỉ':'Closed','Địa chỉ năm cơ sở':'Addresses of the five campuses','Mượn và gia hạn':'Borrowing and renewal','Nộp luận văn điện tử':'Submit an electronic thesis','Tìm nâng cao':'Advanced search','Hỗ trợ nghiên cứu':'Research support','Cơ sở dữ liệu điện tử':'Electronic databases','Học liệu theo môn':'Materials by course','Hướng dẫn trích dẫn':'Citation guide','Chính sách sử dụng':'Terms of use','Quyền riêng tư':'Privacy','Dành cho cán bộ thư viện':'For library staff','© 2026 Trung tâm Thông tin – Thư viện, Trường Đại học Giao thông vận tải TP.HCM':'© 2026 Information and Library Centre, University of Transport Ho Chi Minh City'};
const STEN={'Tất cả':'All','Quá hạn':'Overdue','Sắp đến hạn':'Due soon','Còn hạn':'Not yet due'};
const ENR=[[/^Có (\d+) cuốn quá hạn$/,(m,n)=>n==='1'?'1 book is overdue':`${n} books are overdue`],[/^(\d+) cuốn khác đang chờ$/,(m,n)=>`${n} more waiting`],[/^Tìm tất cả kết quả cho “(.+)”$/,'See all results for “$1”'],[/^Xem tất cả (\d+) sách đang mượn$/,'See all $1 loans'],[/^Quá hạn (\d+) ngày$/,'Overdue by $1 days'],[/^Sắp đến hạn, còn (\d+) ngày$/,'Due soon, $1 days left'],[/^Còn hạn, còn (\d+) ngày$/,'Not yet due, $1 days left'],
 [/^Chưa đến thời gian gia hạn\. Gia hạn được từ ngày (\S+)\.$/,'Not renewable yet. You can renew from $1.'],[/^Chọn từ (\S+) đến (\S+)\. .+$/,`Choose a date from $1 to $2. ${RULE_EN}`],
 [/^(Tất cả|Quá hạn|Sắp đến hạn|Còn hạn) \((\d+)\)$/,(m,a,n)=>`${STEN[a]} (${n})`],[/^Tài khoản của (.+)$/,'$1’s account'],[/^(\d+) bản$/,(m,n)=>n==='1'?'1 copy':`${n} copies`],[/^(.+): (\d+) tài liệu$/,'$1: $2 items'],
 [/^Bản điện tử, (.+), (\d+) trang\. Mượn bằng tài khoản trường, không giới hạn số người\.$/,'E-copy, $1, $2 pages. Borrow with your university account, no limit on readers.']];
const trS=t=>{const k=t.trim();if(!k)return null;let e=EN[k];if(e===undefined)for(const [r,v] of ENR)if(r.test(k)){e=k.replace(r,v);break}return e===undefined?null:t.replace(k,e)};
const T0=new WeakMap(),A0=new WeakMap(),I18A=['placeholder','aria-label','title'];
const SKIPI='script,style,svg,.cv,.lang';
const I18N_IN='#skip,.ustrip,header.top,#v-trang-chu,#loans2,#tb-muon,footer';
const inI=n=>{const e=n.nodeType===1?n:n.parentElement;return !!e&&!!e.closest(I18N_IN)};
const trTree=root=>{if(root===document.body){document.querySelectorAll(I18N_IN).forEach(trTree);return}if(!inI(root)&&!(root.nodeType===1&&root.querySelector(I18N_IN)))return;if(root.nodeType===1&&!inI(root)){root.querySelectorAll(I18N_IN).forEach(trTree);return}if(root.nodeType===3){const p=root.parentElement;if(p&&!p.closest(SKIPI)){const e=trS(root.data);if(e!==null){T0.set(root,root.data);root.data=e}}return}
 if(root.nodeType!==1||root.closest(SKIPI))return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest(SKIPI)?2:1});let n;
 while(n=w.nextNode()){const o=T0.has(n)?T0.get(n):n.data,e=trS(o);if(e!==null){T0.set(n,o);n.data=e}}
 [root,...root.querySelectorAll(I18A.map(a=>`[${a}]`).join(','))].forEach(el=>{if(el.closest(SKIPI))return;const m=A0.get(el)||{};I18A.forEach(a=>{const v=el.getAttribute(a);if(v===null)return;const o=a in m?m[a]:v,e=trS(o);if(e!==null){m[a]=o;el.setAttribute(a,e)}});A0.set(el,m)})};
const unTree=()=>{const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())if(T0.has(n)){n.data=T0.get(n);T0.delete(n)}
 document.body.querySelectorAll(I18A.map(a=>`[${a}]`).join(',')).forEach(el=>{const m=A0.get(el);if(m){for(const a in m)el.setAttribute(a,m[a]);A0.delete(el)}})};
let LANG='vi';
const i18nMO=new MutationObserver(ms=>{if(LANG!=='en')return;ms.forEach(m=>m.addedNodes.forEach(trTree))});
const setLang=l=>{LANG=l;document.documentElement.lang=l;document.querySelectorAll('.lang [data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
 if(l==='en'){trTree(document.body);i18nMO.observe(document.body,{childList:true,subtree:true})}else{i18nMO.disconnect();unTree()}
 try{localStorage.setItem('uth-lang',l)}catch(e){}};
document.querySelectorAll('.lang [data-lang]').forEach(b=>b.onclick=()=>{if(b.dataset.lang!==LANG)setLang(b.dataset.lang)});
try{if(localStorage.getItem('uth-lang')==='en')setLang('en')}catch(e){}
}
}
