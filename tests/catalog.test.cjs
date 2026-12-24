/* chạy: node --test tests/ */
const test=require('node:test'),A=require('node:assert'),fs=require('node:fs'),path=require('node:path');
const O=require('../assets/js/catalog.js');const w={};new Function('window',fs.readFileSync(path.join(__dirname,'../data/catalog.js'),'utf8'))(w);
const W=O.works(w.UTH_CATALOG.b),E=O.engine(W),T=(q,o)=>E.search(q,o).ids.map(i=>W[i].t);
test('tách nhan đề, tập, xuất bản',()=>{
 A.deepEqual(O.title('Bài tập cơ học kết cấu . Tập 2 , Hệ siêu tĩnh'),['Bài tập cơ học kết cấu, tập 2','Hệ siêu tĩnh']);
 A.deepEqual(O.imprint('H.: Xây dựng , 2008'),{y:2008,pl:'Hà Nội',pb:'Xây dựng'});
 A.equal(O.imprint('NXB. Trẻ').pb,'Trẻ')});
test('gom các lần xuất bản, không gộp tác giả khác nhau',()=>{
 const b=W.filter(x=>x.t==='Bài tập sức bền vật liệu');
 A.ok(b.find(x=>/Bùi Trọng Lựu/.test(x.a)).ed.length>=4);
 A.ok(b.length>=4);
 A.equal(W.reduce((s,x)=>s+x.ed.reduce((n,e)=>n+e.ids.length,0),0),w.UTH_CATALOG.b.length)});
test('kết quả khớp nhan đề đứng trước',()=>{A.match(T('logistics')[0],/logistics/i);A.match(T('sức bền vật liệu')[0],/sức bền vật liệu/i)});
test('không dấu vẫn tìm được; có dấu thì không lẫn từ khác dấu',()=>{
 A.ok(T('suc ben vat lieu').length>=T('sức bền vật liệu').length);
 A.ok(T('cầu').every(t=>!/^500 câu/.test(t)))});
test('tìm theo tác giả, ĐKCB, năm',()=>{A.ok(T('Lều Thọ Trình',{f:'a'}).length>0);A.equal(T('KS1V065251').length,1);A.ok(T('2026').length>5)});
test('chính xác, bắt đầu bằng, kết thúc bằng',()=>{
 A.ok(E.match('giáo trình','t','bd').every(i=>W[i].ed.some(e=>/^giáo trình/i.test(e.t))));
 A.ok(E.match('vật liệu','t','kt').every(i=>W[i].ed.some(e=>/vật liệu$/i.test(e.t))));
 A.equal(E.match('liệu vật','t','cx').length,0)});
test('ghép điều kiện',()=>{const a=E.advanced([{op:0,f:'t',v:'sức bền'},{op:2,f:'t',v:'bài tập'}]);A.ok(a.length&&a.every(i=>!/bài tập sức/i.test(W[i].t)))});
test('bộ lọc: đếm khớp số kết quả',()=>{const ids=E.search('kinh tế').ids;for(const [v,n] of E.facet(ids,{},'ty'))A.equal(E.filter(ids,{ty:[v]}).length,n)});
test('không khớp đủ từ thì gợi ý gần khớp',()=>{const r=E.search('logistics xyzabc');A.ok(r.near&&r.ids.length)});
test('22.000 biểu ghi: tìm dưới 300 ms',()=>{const big=[];for(let k=0;k<200;k++)for(const r of w.UTH_CATALOG.b){big.push([r[0]+k*1e5,r[1]+' '+k,...r.slice(2)]);if(big.length>=22232)break}
 const B=O.engine(O.works(big)),t=performance.now();const r=B.search('sức bền vật liệu');B.facet(r.ids,{},'au');const d=performance.now()-t;console.log('tìm',big.length,'biểu ghi:',d.toFixed(0),'ms,',r.ids.length,'kết quả');A.ok(d<300)});
