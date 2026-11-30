const seed = {
 cars:[
  {id:1,brand:'Toyota',model:'Avanza Veloz',year:2023,plate:'AB 1234 CD',price:350000,status:'Tersedia'},
  {id:2,brand:'Honda',model:'Brio Satya',year:2022,plate:'AB 2345 EF',price:275000,status:'Disewa'},
  {id:3,brand:'Mitsubishi',model:'Xpander Ultimate',year:2023,plate:'AB 3456 GH',price:450000,status:'Tersedia'},
  {id:4,brand:'Toyota',model:'Innova Zenix',year:2024,plate:'AB 4567 IJ',price:650000,status:'Tersedia'},
  {id:5,brand:'Daihatsu',model:'Terios R',year:2022,plate:'AB 5678 KL',price:375000,status:'Perawatan'},
  {id:6,brand:'Suzuki',model:'XL7 Alpha',year:2023,plate:'AB 6789 MN',price:400000,status:'Disewa'}
 ],
 users:[
  {id:1,name:'Andi Pratama',email:'andi.demo@email.com',phone:'0812-3456-7890',joined:'12 Nov 2026',role:'Pelanggan'},
  {id:2,name:'Siti Rahma',email:'siti.demo@email.com',phone:'0813-4567-8901',joined:'14 Nov 2026',role:'Pelanggan'},
  {id:3,name:'Budi Santoso',email:'budi.demo@email.com',phone:'0812-9876-5432',joined:'18 Nov 2026',role:'Pelanggan'},
  {id:4,name:'Admin Demo',email:'admin@rentalku.demo',phone:'-',joined:'01 Nov 2026',role:'Admin'}
 ],
 transactions:[
  {id:'TRX-2026-001',user:'Andi Pratama',car:'Honda Brio Satya',plate:'AB 2345 EF',start:'2026-11-26',end:'2026-11-28',total:825000,status:'Berlangsung'},
  {id:'TRX-2026-002',user:'Siti Rahma',car:'Toyota Avanza Veloz',plate:'AB 1234 CD',start:'2026-11-20',end:'2026-11-22',total:1050000,status:'Selesai'},
  {id:'TRX-2026-003',user:'Budi Santoso',car:'Suzuki XL7 Alpha',plate:'AB 6789 MN',start:'2026-11-29',end:'2026-12-01',total:1200000,status:'Menunggu'},
  {id:'TRX-2026-004',user:'Andi Pratama',car:'Mitsubishi Xpander',plate:'AB 3456 GH',start:'2026-11-10',end:'2026-11-11',total:900000,status:'Selesai'},
  {id:'TRX-2026-005',user:'Siti Rahma',car:'Daihatsu Terios R',plate:'AB 5678 KL',start:'2026-11-15',end:'2026-11-16',total:750000,status:'Dibatalkan'}
 ]
};
let data=load(), page='dashboard';
function load(){try{return JSON.parse(localStorage.getItem('rentalku-demo'))||structuredClone(seed)}catch{return structuredClone(seed)}}
function save(){localStorage.setItem('rentalku-demo',JSON.stringify(data))}
const rupiah=n=>'Rp '+Number(n).toLocaleString('id-ID');
const date=s=>new Date(s+'T00:00:00').toLocaleDateString('id-ID',{day:'2-digit',month:'short',year:'numeric'});
const statusClass=s=>({'Tersedia':'available','Disewa':'rented','Perawatan':'maintenance','Selesai':'done','Berlangsung':'pending','Menunggu':'pending','Dibatalkan':'cancelled'}[s]||'pending');
const badge=s=>`<span class="status ${statusClass(s)}">${s}</span>`;
const carIcon='🚘';
function go(p){page=p;document.querySelectorAll('.nav[data-page]').forEach(x=>x.classList.toggle('active',x.dataset.page===p));document.getElementById('crumb').textContent=({dashboard:'Dashboard',cars:'Kelola Mobil',transactions:'Transaksi',users:'Pengguna'})[p];document.getElementById('page-title').textContent=({dashboard:'Dashboard',cars:'Kelola Mobil',transactions:'Data Transaksi',users:'Data Pengguna'})[p];document.getElementById('page-desc').textContent=({dashboard:'Ringkasan aktivitas penyewaan mobil.',cars:'Kelola armada dan informasi kendaraan rental.',transactions:'Pantau status dan riwayat penyewaan pelanggan.',users:'Daftar akun yang terdaftar di RentalKu.'})[p];render();document.getElementById('sidebar').classList.remove('open')}
function render(){document.getElementById('nav-count').textContent=data.transactions.length;document.getElementById('view').innerHTML=({dashboard:dashboard,cars:cars,transactions:transactions,users:users})[page]()}
function dashboard(){
 const income=data.transactions.filter(t=>t.status==='Selesai').reduce((a,t)=>a+t.total,0);
 const stats=[['Total Mobil',data.cars.length,'Armada terdaftar','🚘','purple'],['Pengguna',data.users.length,'Akun terdaftar','♙','blue'],['Transaksi',data.transactions.length,'Seluruh pemesanan','▤','green'],['Pendapatan',rupiah(income),'Dari transaksi selesai','↗','orange']];
 const months=['Jun','Jul','Agu','Sep','Okt','Nov'], values=[3,5,4,7,6,9];
 return `<div class="stats">${stats.map(s=>`<div class="stat"><div><div class="stat-label">${s[0]}</div><div class="stat-value">${s[1]}</div><div class="stat-sub">${s[2]}</div></div><div class="stat-icon ${s[4]}">${s[3]}</div></div>`).join('')}</div>
 <div class="grid2"><div class="panel"><div class="panel-head"><div><h3>Aktivitas Transaksi</h3><div class="subhead">Ilustrasi jumlah transaksi per bulan</div></div><span class="status available">2026</span></div><div class="bar-chart">${values.map((v,i)=>`<div class="bar-col"><div class="bar" style="height:${v*13}%"></div><div class="bar-label">${months[i]}</div></div>`).join('')}</div></div>
 <div class="panel"><div class="panel-head"><div><h3>Aktivitas Terbaru</h3><div class="subhead">Ringkasan data demo</div></div></div>${data.transactions.slice(0,4).map(t=>`<div class="activity"><div class="activity-dot"></div><div><b>${t.user}</b><p>${t.id} · ${t.car} · ${badge(t.status)}</p></div></div>`).join('')}</div></div>
 <div class="panel"><div class="panel-head"><div><h3>Transaksi Terbaru</h3><div class="subhead">Daftar pemesanan terakhir</div></div><button class="link-btn" onclick="go('transactions')">Lihat semua →</button></div>${transactionTable(data.transactions.slice(0,4))}</div>`;
}
function transactionTable(rows){return `<div class="table-wrap"><table class="table"><thead><tr><th>ID TRANSAKSI</th><th>PELANGGAN</th><th>MOBIL</th><th>TANGGAL SEWA</th><th>TOTAL</th><th>STATUS</th></tr></thead><tbody>${rows.map(t=>`<tr><td><b>${t.id}</b></td><td>${t.user}</td><td>${t.car}</td><td>${date(t.start)} – ${date(t.end)}</td><td><b>${rupiah(t.total)}</b></td><td>${badge(t.status)}</td></tr>`).join('')||'<tr><td colspan="6" class="empty">Belum ada transaksi.</td></tr>'}</tbody></table></div>`}
function cars(){return `<div class="panel"><div class="toolbar"><input class="search" id="search" placeholder="Cari nama mobil atau plat nomor..." oninput="filterRows()"><button class="primary" onclick="addCar()">＋ Tambah mobil</button></div><div id="car-table">${carTable(data.cars)}</div></div>`}
function carTable(rows){return `<div class="table-wrap"><table class="table"><thead><tr><th>KENDARAAN</th><th>TAHUN</th><th>PLAT NOMOR</th><th>HARGA / HARI</th><th>STATUS</th><th>AKSI</th></tr></thead><tbody>${rows.map(c=>`<tr><td><div class="car-cell"><div class="car-thumb">${carIcon}</div><div><b>${c.brand} ${c.model}</b><small>Unit #${c.id}</small></div></div></td><td>${c.year}</td><td>${c.plate}</td><td><b>${rupiah(c.price)}</b></td><td>${badge(c.status)}</td><td><div class="actions"><button class="secondary" onclick="cycleCar(${c.id})">Ubah status</button></div></td></tr>`).join('')||'<tr><td colspan="6" class="empty">Mobil tidak ditemukan.</td></tr>'}</tbody></table></div>`}
function transactions(){return `<div class="panel"><div class="toolbar"><input class="search" id="search" placeholder="Cari ID, pelanggan, atau mobil..." oninput="filterRows()"><button class="secondary" onclick="exportCSV()">↓ Ekspor CSV</button></div><div id="transaction-table">${transactionTable(data.transactions)}</div></div>`}
function users(){return `<div class="panel"><div class="toolbar"><input class="search" id="search" placeholder="Cari nama atau email pengguna..." oninput="filterRows()"><span class="subhead">${data.users.length} akun terdaftar</span></div><div id="user-table">${userTable(data.users)}</div></div>`}
function userTable(rows){return `<div class="table-wrap"><table class="table"><thead><tr><th>PENGGUNA</th><th>NO. TELEPON</th><th>TANGGAL DAFTAR</th><th>PERAN</th></tr></thead><tbody>${rows.map(u=>`<tr><td><div class="user-cell"><b>${u.name}</b><small>${u.email}</small></div></td><td>${u.phone}</td><td>${u.joined}</td><td>${badge(u.role)}</td></tr>`).join('')||'<tr><td colspan="4" class="empty">Pengguna tidak ditemukan.</td></tr>'}</tbody></table></div>`}
function filterRows(){let q=document.getElementById('search').value.toLowerCase();if(page==='cars')document.getElementById('car-table').innerHTML=carTable(data.cars.filter(c=>(c.brand+' '+c.model+' '+c.plate).toLowerCase().includes(q)));if(page==='transactions')document.getElementById('transaction-table').innerHTML=transactionTable(data.transactions.filter(t=>(t.id+t.user+t.car).toLowerCase().includes(q)));if(page==='users')document.getElementById('user-table').innerHTML=userTable(data.users.filter(u=>(u.name+u.email).toLowerCase().includes(q)))}
function cycleCar(id){let c=data.cars.find(x=>x.id===id);let states=['Tersedia','Disewa','Perawatan'];c.status=states[(states.indexOf(c.status)+1)%states.length];save();render();toast('Status mobil diperbarui (demo).')}
function addCar(){let brand=prompt('Merek mobil:');if(!brand)return;let model=prompt('Model mobil:');if(!model)return;let plate=prompt('Plat nomor:','AB 0000 XX')||'AB 0000 XX';let price=Number(prompt('Harga sewa per hari (angka):','300000'))||300000;data.cars.push({id:Math.max(0,...data.cars.map(c=>c.id))+1,brand,model,year:2024,plate,price,status:'Tersedia'});save();render();toast('Mobil dummy berhasil ditambahkan.')}
function exportCSV(){let rows=[['ID','Pelanggan','Mobil','Mulai','Selesai','Total','Status'],...data.transactions.map(t=>[t.id,t.user,t.car,t.start,t.end,t.total,t.status])];let csv=rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n');let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='transaksi-rentalku-demo.csv';a.click();URL.revokeObjectURL(a.href);toast('File CSV berhasil dibuat.')}
function toast(msg){let el=document.getElementById('toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2400)}
document.querySelectorAll('.nav[data-page]').forEach(b=>b.addEventListener('click',()=>go(b.dataset.page)));
document.getElementById('reset-data').addEventListener('click',()=>{if(confirm('Kembalikan seluruh data demo ke kondisi awal?')){data=structuredClone(seed);save();render();toast('Data demo direset.')}});
document.getElementById('mobile-menu').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
document.getElementById('today').textContent=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
go('dashboard');
