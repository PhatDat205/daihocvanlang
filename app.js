const USER={id:'2673201042655',pass:'05112008',name:'Lại Võ Hà My'}, PRICE=1550000, START=2026;
// code|tên|TC  ; dấu ~ = môn tự đặt thêm do ảnh bị thiếu
const RAW={
'Học kỳ 1':'DIGI20012|Kỹ năng số|2;ECON10212|Kinh tế học đại cương|2;ENG010000|Kiểm tra tiếng Anh đầu khóa|0;ENG010012|Anh văn dự bị (AV0)|2;INMU30263|Nhập môn Truyền thông đa phương tiện|3;LAWG10012|Pháp luật đại cương|2;POLP10013|Triết học Mác-Lênin|3;PUBL20182|Thẩm mỹ truyền thông|2',
'Học kỳ 2':'CMSK30283|Kỹ năng truyền thông|3;CULT20222|Cơ sở văn hóa Việt Nam|2;DGPH40013|Nhiếp ảnh số|3;ENG110013|Anh văn 1 (AV1)|3;NAD110013|GDQP1: Đường lối QP và AN của ĐCSVN|3;NAD210022|GDQP2: Công tác quốc phòng và an ninh|2;NAD310032|GDQP3: Quân sự chung|2;NAD410044|GDQP4: Kỹ thuật chiến đấu bộ binh và chiến thuật|4;PHIL20013|Tư duy phản biện và đọc hiểu truyền thông|3;USBH40082|Hành vi người dùng|2',
'Học kỳ hè năm 1':'ENG210023|Anh văn 2 (AV2)|3;PUBL20023|Lý thuyết truyền thông|3;WRME40553|Viết cho truyền thông|3',
'Học kỳ 3':'AIEX20012|Khám phá AI: Từ nguyên lý đến ứng dụng|2;ENG310033|Anh văn 3 (AV3)|3;FILT40433|Kỹ thuật quay và dựng phim|3;POLE10022|Kinh tế chính trị Mác-Lênin|2;PSYC30323|Tâm lý học truyền thông|3;GRDE30333~|Thiết kế đồ họa căn bản|3',
'Học kỳ 4':'ENG410043|Anh văn 4 (AV4)|3;SOSC10032~|Chủ nghĩa xã hội khoa học|2;AUDI40343~|Sản xuất âm thanh và podcast|3;WEBD40353~|Thiết kế web đa phương tiện|3;ANIM40363~|Hoạt hình 2D|3',
'Học kỳ hè năm 2':'DCST40123|Chiến lược và kế hoạch truyền thông|3;VPRO40063|Sản xuất video và kể chuyện bằng hình ảnh|3',
'Học kỳ 5':'ENG610063|Anh văn 6 (AV6)|3;LAPR40333|Pháp luật và đạo đức truyền thông|3;MDAN40143|Đo lường và phân tích truyền thông số|3;POLC10052|Lịch sử Đảng Cộng sản Việt Nam|2;SOCM40153|Truyền thông mạng xã hội|3;UIDE40623|Thiết kế giao diện và trải nghiệm người dùng|3',
'Học kỳ 6':'AICC40693|Ứng dụng AI trong sáng tạo nội dung|3;DMPA40763|Nền tảng và thuật toán truyền thông số|3;ENG710073|Anh văn 7 (AV7)|3;MOGD40733|Thiết kế đồ họa chuyển động|3;PROM40653|Dự án đa phương tiện|3;SMDA40773|Phân tích dữ liệu mạng xã hội|3;TMST40703|Kể chuyện xuyên nền tảng|3',
'Học kỳ hè năm 3':'ACAO40793|Ứng dụng AI trong tối ưu hóa truyền thông|3;BAFP40723|Sản xuất phim thương hiệu và quảng cáo|3;DVST40783|Trực quan hóa và kể chuyện bằng dữ liệu|3;IIED40743|Thiết kế trải nghiệm tương tác và nhập vai|3;POLH10042|Tư tưởng Hồ Chí Minh|2',
'Học kỳ 7':'DDCS40803|Studio truyền thông dựa trên dữ liệu|3;INTE40664|Thực tập|4;MICS40753|Studio nội dung tương tác đa nền tảng|3',
'Học kỳ 8':''};
// tự chọn: [học kỳ, tên nhóm, số TC cần, môn]
const EL=[['Học kỳ hè năm 1','TC102TC',2,'PEBA10052|Cầu lông|2;PEBB10032|Bóng rổ|2;PEDA10102|Khiêu vũ|2;PEFU10082|Futsal|2;PEKC10172|Cờ vua nâng cao|2;PEMA10132|Võ thuật|2;PEMT10152|Marathon|2;PESC10112|Leo núi thể thao|2;PESS10162|Bắn súng thể thao|2;PETE10122|Tennis|2;PETT10012|Bóng bàn|2;PEVB10022|Bóng chuyền|2'],
['Học kỳ hè năm 1','TC002TC',2,'PEKC10062|Cờ vua|2;PEPB10112|Pickleball (*)|2;PESW10042|Bơi lội|2;PEYO10142|Hatha yoga|2'],
['Học kỳ 8','TC206',6,'ACMA40833|Quản trị khách hàng và đàm phán|3;BATH40676|Khóa luận tốt nghiệp|6;BRMA40853|Xây dựng và quản trị thương hiệu|3']];
const parse=s=>s?s.split(';').map(x=>{const[c,n,t]=x.split('|');return{c:'71'+c.replace('~',''),n,t:+t}}):[];
const SEM=Object.keys(RAW).map((name,i)=>({name,req:parse(RAW[name]),el:EL.filter(e=>e[0]===name).map(e=>({g:e[1],need:e[2],list:parse(e[3])}))}));
const ALL=SEM.flatMap(s=>[...s.req,...s.el.flatMap(e=>e.list)]), find=c=>ALL.find(x=>x.c===c);
const GV=['ThS. Nguyễn Hoàng Khánh Vy','TS. Lê Quang Minh Triết','ThS. Phạm Thụy Bảo Ngọc','TS. Trần Đức Anh Khoa','ThS. Đặng Mai Phương Thảo','ThS. Võ Thành Nhân','TS. Bùi Ngọc Thanh Trúc','ThS. Huỳnh Gia Bảo'];
const gv=c=>GV[ALL.findIndex(x=>x.c===c)%GV.length];
let db={reg:{},done:[]};try{db=JSON.parse(localStorage.demo)||db}catch(e){}
const save=()=>{try{localStorage.demo=JSON.stringify(db)}catch(e){}};
let page='home',logged=false,sem=0,pick=null,lichSem=0;
const passed=c=>db.done.includes(c)||!!(db.reg[c]&&db.reg[c].again);
const complete=s=>s.req.every(x=>passed(x.c))&&s.el.every(e=>e.list.filter(x=>passed(x.c)).reduce((a,x)=>a+x.t,0)>=e.need);
const unlocked=i=>SEM.slice(0,i).every(complete);
const year=i=>{const y=START+[0,0,0,1,1,1,2,2,2,3,3][i];return y+'-'+(y+1)};
const $=s=>document.querySelector(s), money=n=>n.toLocaleString('vi-VN'), iso=d=>d.toLocaleDateString('vi-VN');
const table=(h,r)=>`<div class="scroll"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${r||`<tr><td colspan="${h.length}">Chưa có dữ liệu</td></tr>`}</table></div>`;
const tr=a=>`<tr>${a.map(x=>`<td>${x}</td>`).join('')}</tr>`;
const MENU=[['Trang cá nhân',[['info','Thông tin cá nhân']]],['Tra cứu thông tin',[['ctdt','Chương trình đào tạo'],['lich','Lịch học'],['ketqua','Kết quả học tập'],['phi','Tài chính sinh viên'],['kqdk','Xem kết quả đăng ký học phần']]],['Chức năng trực tuyến',[['dk','Đăng ký học phần'],['ht','Hỗ trợ sinh viên']]]];
function sessions(r){const out=[],d=new Date(r.start+'T00:00');for(let i=0;i<r.weeks*7;i++){if(r.days.includes(d.getDay()))out.push(new Date(d));d.setDate(d.getDate()+1)}return out}
const VIEW={
home:()=>'',
info:()=>`<h2>Thông tin sinh viên</h2><div class="pad"><p>Họ tên: <b>${USER.name}</b></p><p>Mã SV: <b>${USER.id}</b></p><p>Ngành: <b>Truyền thông đa phương tiện</b></p><p>Niên khóa: <b>2026 - 2030</b></p></div>`,
ctdt:()=>'<h2>Chương trình đào tạo</h2>'+table(['Mã học phần','Tên học phần','Số TC'],SEM.map(s=>`<tr class="grp"><td colspan="3">${s.name}</td></tr>`+s.req.map(x=>tr([x.c,x.n,x.t])).join('')+s.el.map(e=>`<tr><th colspan="3">${e.g} (chọn ${e.need} tín chỉ)</th></tr>`+e.list.map(x=>tr([x.c,x.n,x.t])).join('')).join('')).join('')),
dk:()=>{const s=SEM[sem],ok=unlocked(sem);const row=x=>tr([x.c,x.n,x.t,db.done.includes(x.c)?'Đã học xong':db.reg[x.c]?`<button data-del="${x.c}">Hủy</button>`:ok?`<button data-pick="${x.c}">Đăng ký</button>`:'Khóa']);
let h=`<h2>Đăng ký học phần</h2><div class="pad"><select id="sem">${SEM.map((s,i)=>`<option value="${i}" ${i==sem?'selected':''}>${s.name} (${year(i)})</option>`).join('')}</select>${ok?'':'<p class="warn">Phải học xong các học kỳ trước mới đăng ký được học kỳ này.</p>'}</div>`+table(['Mã','Tên môn','TC',''],s.req.map(row).join('')+s.el.map(e=>`<tr class="grp"><td colspan="4">${e.g}: chọn ${e.need} tín chỉ</td></tr>`+e.list.map(row).join('')).join(''));
if(pick){const x=find(pick);h+=`<div class="pad" id="form"><h2>${x.c} - ${x.n}</h2><label>Ca học<select id="ca">${[1,2,3,4].map(i=>`<option value="${i}">Ca ${i} (tiết ${i*3-2}-${i*3})</option>`).join('')}</select></label><label>Ngày bắt đầu<input type="date" id="start"></label><label>Số buổi một tuần<input type="number" id="num" min="1" max="7" value="3"></label><div class="days">${['CN','T2','T3','T4','T5','T6','T7'].map((d,i)=>`<label><input type="checkbox" name="d" value="${i}">${d}</label>`).join('')}</div><label>Số tuần<select id="weeks"><option>6</option><option>10</option></select></label><button id="ok">Xác nhận đăng ký</button></div>`}return h},
lich:()=>{const list=Object.entries(db.reg).filter(([c])=>!db.done.includes(c)).flatMap(([c,r])=>sessions(r).map(d=>({d,c,r}))).sort((a,b)=>a.d-b.d||a.r.ca-b.r.ca);
return '<h2>Lịch học</h2>'+table(['Ngày','Thứ','Ca / Tiết','Môn học','Giảng viên'],list.map(({d,c,r})=>tr([iso(d),d.getDay()?'Thứ '+(d.getDay()+1):'Chủ nhật',`Ca ${r.ca} (${r.ca*3-2}-${r.ca*3})`,c+'<br>'+find(c).n,gv(c)])).join(''))},
kqdk:()=>'<h2>Kết quả đăng ký học phần</h2>'+table(['Mã','Tên môn','TC','Ca','Trạng thái'],Object.entries(db.reg).map(([c,r])=>tr([c,find(c).n,find(c).t,r.ca,db.done.includes(c)?'Đã học xong':'Đang học'])).join('')),
ketqua:()=>'<h2>Kết quả học tập</h2>'+table(['Mã','Tên môn','TC','Kết quả'],db.done.map(c=>tr([c,find(c).n,find(c).t,'✔ Đã hoàn thành'])).join('')),
phi:()=>{const k=Object.keys(db.reg);return '<h2>Tài chính sinh viên </h2>'+table(['Mã phí','Tên phí','Phải đóng','Đã đóng'],k.map(c=>tr([c,`${find(c).n} [${find(c).t} tc]`,money(find(c).t*PRICE),0])).join('')+(k.length?tr(['','<b>Tổng</b>',money(k.reduce((a,c)=>a+find(c).t*PRICE,0)),0]):''))},
ht:()=>'<h2>Hỗ trợ sinh viên: xác nhận đã học xong</h2>'+table(['Đã học xong','Môn đã đăng ký'],Object.keys(db.reg).filter(c=>!db.done.includes(c)).map(c=>tr([`<input type="checkbox" data-done="${c}">`,c+' - '+find(c).n])).join(''))};
function render(){if(!logged){$('#app').innerHTML=`<div class="demo">Bản dựng để học tập, không phải cổng thật của trường nào</div><div class="login"><div class="logo-slot"><img class="logo" src="images/logo-truong.png" alt="Logo trường" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="logo-ph">Đặt ảnh logo-truong.png<br>vào thư mục images</div></div><h3>TRƯỜNG ĐẠI HỌC (DEMO)</h3><p>Cổng thông tin đào tạo</p><form autocomplete="off"><input id="u" name="sv_id_demo" autocomplete="new-password" placeholder="Mã sinh viên"><input id="p" name="sv_pw_demo" type="password" autocomplete="new-password" placeholder="Ngày tháng năm sinh"><button type="submit" id="in">Đăng nhập</button></form><p class="warn" id="err"></p></div>`;return}
$('#app').innerHTML=`<main><div class="bar"><button data-go="home">☰ Chức năng</button><span class="who">${USER.id} | ${USER.name}</span><button id="out" title="Đăng xuất">⏻</button></div>${page=='home'?'<nav>'+MENU.map(([g,l])=>`<b>› ${g}</b>`+l.map(([k,n])=>`<a data-go="${k}">${n}</a>`).join('')).join('')+'</nav>':VIEW[page]()}${FOOT()}</main>`}
document.addEventListener('click',e=>{const t=e.target,d=t.dataset;
if(t.id=='in'){e.preventDefault();if($('#u').value.trim()==USER.id&&$('#p').value==USER.pass){logged=true;render()}else $('#err').textContent='Sai mã sinh viên hoặc ngày sinh.';return}
if(t.id=='out'){logged=false;page='home'}
else if(d.go){page=d.go;pick=null}
else if(d.pick){pick=d.pick;render();$('#form').scrollIntoView();return}
else if(d.del){if(db.reg[d.del].again)db.done.push(d.del);delete db.reg[d.del];save()}
else if(d.done){if(!confirm('Xác nhận đã học xong môn này?')){t.checked=false;return}db.done.push(d.done);save()}
else if(t.id=='ok'){const days=[...document.querySelectorAll('[name=d]:checked')].map(x=>+x.value),n=+$('#num').value,r={ca:CLS.ca,start:$('#start').value,days,weeks:+$('#weeks').value};
if(!r.start)return alert('Chọn ngày bắt đầu.');if(days.length!==n)return alert(`Hãy chọn đúng ${n} thứ trong tuần.`);
const mine=sessions(r).map(Number),clash=Object.entries(db.reg).find(([c,o])=>!db.done.includes(c)&&o.ca===r.ca&&sessions(o).some(x=>mine.includes(+x)));
if(clash)return alert('Trùng lịch với môn '+find(clash[0]).n);
const x=find(pick),g=SEM.flatMap(s=>s.el).find(e=>e.list.some(y=>y.c===pick));
if(g&&g.list.filter(y=>y.c!==pick&&db.reg[y.c]).reduce((a,y)=>a+y.t,0)+x.t>g.need)return alert('Vượt số tín chỉ tự chọn của nhóm.');
if(CLS.mode!='new')r.again=true;db.reg[pick]=r;if(CLS.mode!='new')db.done=db.done.filter(c=>c!==pick);save();pick=null;alert('Đăng ký thành công!')}
else return;render()});
document.addEventListener('change',e=>{if(e.target.id=='sem'){sem=+e.target.value;pick=null;render()}});
const CLS={mode:'new',ca:1};let week=null;
const ADDR=['Cơ sở 1: 45 Nguyễn Khắc Nhu, P. Cầu Ông Lãnh, TP.HCM','Cơ sở 2: 233A Phan Văn Trị, P. Bình Lợi Trung, TP.HCM','cơ sở 3: 69/68 Đặng Thùy Trâm, P. Bình Lợi Trung, TP.HCM'];
const card=(t,b)=>`<section class="card"><h3>${t}</h3>${b}</section>`;
const lhp=(c,ca)=>`261_${c}_0${ca}`, room=c=>'F.'+(3+ALL.findIndex(x=>x.c===c)%9)+'.0'+(1+ALL.findIndex(x=>x.c===c)%5);
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const monday=d=>{d=new Date(d);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return d};
const active=()=>Object.entries(db.reg).filter(([c])=>!db.done.includes(c));
VIEW.info=()=>'<h2>Thông tin sinh viên</h2><div class="pad"><div class="img-slot avatar-slot"><img class="avatar" src="images/anh-sinh-vien.jpg" alt="Ảnh sinh viên" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'"><div class="img-ph">Đặt ảnh anh-sinh-vien.jpg<br>vào thư mục images</div></div>'+[
['Thông tin khóa học',{'Niên khóa':'2026 - 2030','Khóa học':'K32','Chức vụ':'','Đối tượng':'','THPT lớp 12':'','Đoàn':'Đoàn viên'}],
['Thông tin liên lạc',{'Dân tộc':'Kinh','Tôn giáo':'Không','Quốc gia':'Việt Nam','Tỉnh thành':'Thành phố Hồ Chí Minh','Quận huyện':'','Di động':'0962800257','Mã SV':USER.id,'Ngày vào đoàn':'','ĐT bàn':'0962800257','Họ tên':USER.name,'Đảng':'','Giới tính':'Nữ','Ngày vào đảng':'','Ngày sinh':'05/11/2008','Loại hình đào tạo':'Đại Học CQ Tín Chỉ','Nơi sinh':'Tỉnh Quảng Nam','Cố vấn học tập':'Hoàng Văn Công','CMND/CCCD':'049308013142','Liên hệ cố vấn học tập':'0972125465','Tình trạng học':'Còn học','Lớp sinh viên':'Khóa 6 Truyền thông đa phương tiện-71K32TDPT11','Quốc tịch':'','Email trường':'my.2673201042655@vanlanguni.vn','Email cá nhân':'hmyysadboiz@gmail.com','Địa chỉ SV':'134/32 đường Lê Lợi, ấp 16, xã Hóc Môn, TPHCM 134/32 đường Lê Lợi, ấp 16, Xã Hóc Môn, Thành phố Hồ Chí Minh'}],
['Thông tin bảo hiểm',{'Mã bảo hiểm':'7939186106','Mã tỉnh/thành bệnh viện':'Thành phố Hồ Chí Minh'}],
['Thông tin ngân hàng',{'Số tài khoản':'0962800257','Tên ngân hàng':'Ví điện tử MoMo','Người thụ hưởng':'LAI VO HA MY'}],
['Thông tin người liên hệ',{'Họ tên người liên hệ':'VÕ THỊ LAN','Điện thoại người liên hệ':'0986646257','Địa chỉ người liên hệ':'134/32 đường Lê Lợi, ấp 16, xã Hóc Môn, TPHCM 134/32 đường Lê Lợi, ấp 16, Thành phố Hồ Chí Minh'}]].map(([t,o])=>`<h4>${t}</h4>`+Object.entries(o).map(([k,v])=>`<p class="line">${k}: <b>${v||''}</b></p>`).join('')).join('')+'</div>';
VIEW.dk=()=>{const s=SEM[sem],ok=CLS.mode!='new'||unlocked(sem),all=[...s.req,...s.el.flatMap(e=>e.list)],list=CLS.mode=='new'?all.filter(x=>!db.reg[x.c]&&!db.done.includes(x.c)):ALL.filter(x=>db.done.includes(x.c));
const mine=ALL.filter(x=>db.reg[x.c]);const x=pick&&find(pick);
let h=`<div class="reg"><section class="card"><select id="sem">${SEM.map((s,i)=>`<option value="${i}" ${i==sem?'selected':''}>${s.name} năm học ${year(i)}</option>`).join('')}</select>${[['new','Học mới'],['imp','Học cải thiện'],['re','Học lại']].map(([v,n])=>`<label class="radio"><input type="radio" name="mode" value="${v}" ${CLS.mode==v?'checked':''}>${n}</label>`).join('')}${ok?'':'<p class="warn">Phải học xong các học kỳ trước mới đăng ký được.</p>'}${s.el.map(e=>`<p>${e.g}: chọn ${e.need} tín chỉ</p>`).join('')}</section>`;
h+=card('Học phần đang chờ đăng ký',table(['','STT','Mã học phần','Tên học phần','TC'],list.map((x,i)=>tr([`<input type="radio" name="hp" value="${x.c}" ${pick==x.c?'checked':''} ${ok?'':'disabled'}>`,i+1,x.c,x.n,x.t])).join('')));
h+=card('Lớp học phần đang chờ đăng ký',table(['STT','Tên lớp học phần','Chọn'],x?[1,2,3,4].map(i=>tr([i,`<b>${x.n}</b><br>Ca ${i} (tiết ${i*3-2}-${i*3})<br>Mã lớp: ${lhp(x.c,i)}`,`<input type="radio" name="cls" value="${i}" ${CLS.ca==i?'checked':''}>`])).join(''):''));
h+=card('Chi tiết lớp học phần',x?`<p>Giảng viên: <b>${gv(x.c)}</b> · Phòng ${room(x.c)}</p><label>Ngày bắt đầu<input type="date" id="start"></label><label>Số buổi một tuần<input type="number" id="num" min="1" max="7" value="3"></label><div class="days">${['CN','T2','T3','T4','T5','T6','T7'].map((d,i)=>`<label><input type="checkbox" name="d" value="${i}">${d}</label>`).join('')}</div><label>Số tuần<select id="weeks"><option>6</option><option>10</option></select></label>`:'<p><i>Chọn lớp học phần để xem chi tiết</i></p>');
h+=`<p class="center"><button id="ok" ${x?'':'disabled'}>ĐĂNG KÝ</button></p>`;
return h+card('Học phần đã đăng ký',table(['Thao tác','STT','Mã lớp','Tên học phần','TC'],mine.map((x,i)=>tr([`<button data-see="${x.c}">XEM LỊCH</button> ${db.done.includes(x.c)?'Đã học xong':`<button class="red" data-del="${x.c}">HỦY ĐĂNG KÝ</button>`}`,i+1,lhp(x.c,db.reg[x.c].ca),x.n,x.t])).join('')+(mine.length?tr(['<b>Tổng</b>','','','',mine.reduce((a,x)=>a+x.t,0)]):'')))+'</div>'};
const semAnchor=i=>monday(new Date(START+[0,0,0,1,1,1,2,2,2,3,3][i],[7,0,5,7,0,5,7,0,5,7,0][i],1));
VIEW.lich=()=>{if(!week){const f=active().flatMap(([c,r])=>sessions(r)).sort((a,b)=>a-b)[0];week=monday(f||new Date())}
const wk=Math.max(1,Math.round((week-semAnchor(lichSem))/6048e5)+1);
const days=[...Array(7)].map((_,i)=>{const d=new Date(week);d.setDate(d.getDate()+i);return d});
const at=(d,ca)=>active().find(([c,r])=>r.ca==ca&&sessions(r).some(s=>key(s)==key(d)));
const busy=days.map(d=>[1,2,3,4].some(ca=>at(d,ca)));const w=[36,...busy.map(b=>b?170:38),36];
let rows='';for(let t=1;t<=16;t++){rows+=`<tr><th>${t}</th>`;for(const d of days){const ca=Math.ceil(t/3),m=ca<=4&&at(d,ca);if(!m)rows+='<td></td>';else if(t%3==1){const[c]=m;rows+=`<td rowspan="3"><div class="slot">-Môn: ${find(c).n} (${c})<br>-Mã LHP: ${lhp(c,ca)}<br>-Phòng: ${room(c)}<br>-Tiết: ${t}-${t+2}<br>-GV: ${gv(c)}</div></td>`}}rows+=`<th>${t}</th></tr>`}
return `<h2>Thời khóa biểu</h2><div class="pad"><label>Năm học:<select id="lyear">${SEM.map((s,i)=>`<option value="${i}" ${i==lichSem?'selected':''}>${year(i)}</option>`).join('')}</select></label><label>Học kỳ:<select id="lsem">${SEM.map((s,i)=>`<option value="${i}" ${i==lichSem?'selected':''}>${s.name}</option>`).join('')}</select></label><label>Tuần:<select id="lweek">${[...Array(15)].map((_,i)=>`<option value="${i+1}" ${i+1==wk?'selected':''}>${i+1}</option>`).join('')}</select></label><button data-week="-7">‹ Tuần trước</button> <button data-week="7">Tuần sau ›</button><p class="note">Tuần ${wk}: từ ngày ${iso(days[0])} đến ngày ${iso(days[6])}</p></div><div class="scroll"><table class="tkb" style="width:${w.reduce((a,b)=>a+b)}px"><colgroup>${w.map(x=>`<col style="width:${x}px">`).join('')}</colgroup><tr><th>Tiết</th>${['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật'].map(x=>`<th>${x}</th>`).join('')}<th>Tiết</th></tr>${rows}</table></div>`};
const EMPTY={tb:'Thông báo',thi:'Lịch thi',qd:'Quyết định sinh viên',rl:'Kết quả rèn luyện',hd:'Xem chi tiết hóa đơn',th:'Tổng hợp học phí',ktx:'Xem phí Ký túc xá',hb:'Học bổng, miễn giảm và trợ cấp',kqkh:'Xem kết quả đăng ký kế hoạch',hs:'Hồ sơ sinh viên',kh:'Đăng ký kế hoạch học tập theo năm học',thi2:'Đăng ký thi lần 2',dgrl:'Đánh giá điểm rèn luyện',giay:'Xin giấy xác nhận',tt:'Thanh toán học phí',khen:'In giấy khen'};
for(const[k,n]of Object.entries(EMPTY)){VIEW[k]=()=>`<h2>${n}</h2>`+table(['STT','Nội dung','Ngày'],'');MENU[k=='tb'?0:['kh','thi2','dgrl','giay','tt','khen'].includes(k)?2:1][1].push([k,n])}
const FOOT=()=>`<footer><b>LIÊN KẾT</b><hr>Trang chủ<br>Thư viện<br>Sau đại học<hr>${ADDR.map(a=>'📍 '+a).join('<br>')}<div class="img-slot foot-slot"><img src="images/co-so.jpg" alt="Ảnh cơ sở" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><div class="img-ph">Đặt ảnh co-so.jpg<br>vào thư mục images</div></div><iframe title="Bản đồ" src="https://maps.google.com/maps?q=Ho+Chi+Minh+City&output=embed"></iframe></footer>`;
document.addEventListener('change',e=>{const t=e.target;if(t.name=='hp'){pick=t.value;render()}else if(t.name=='cls')CLS.ca=+t.value;else if(t.name=='mode'){CLS.mode=t.value;pick=null;render()}else if(t.id=='week'&&t.value){week=monday(t.value+'T00:00');render()}
else if(t.id=='lyear'||t.id=='lsem'){lichSem=+t.value;week=semAnchor(lichSem);render()}else if(t.id=='lweek'){week=semAnchor(lichSem);week.setDate(week.getDate()+(+t.value-1)*7);render()}});
document.addEventListener('click',e=>{const d=e.target.dataset;if(d.week){week.setDate(week.getDate()+ +d.week);render()}if(d.see){week=monday(db.reg[d.see].start+'T00:00');page='lich';render()}});
render();
