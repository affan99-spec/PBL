// Sample property dataset (client-side). Replace with API calls in production.
    function animateCards() {
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    setTimeout(() => {
      card.style.transition = '0.4s ease';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 120);
  });
}

document.getElementById('q').addEventListener('input', applyFilters);
document.getElementById('type').addEventListener('change', applyFilters);
document.getElementById('beds').addEventListener('change', applyFilters);
document.getElementById('price').addEventListener('change', applyFilters);
document.getElementById('sort').addEventListener('change', applyFilters);

    const properties = [
      {
        id:'P-101',
        title:'Modern 2 BHK apartment with balcony',
        type:'apartment',
        beds:2,
        price:6500000,
        city:'Mumbai',
        img:'apartment3bhk.jpg',
        area:'95 sqft',
        posted: '2025-11-02',
        desc:'Bright apartment near metro and schools.'
      },
      {
        id:'P-102',
        title:'Luxury 4 BHK villa with pool',
        type:'villa',
        beds:4,
        price:22000000,
        city:'Goa',
        img:'villa4bhk.jpg',
        area:'4200 sqft',
        posted: '2025-09-12',
        desc:'Private villa with sea view and landscaped garden.'
      },
      {
        id:'P-103',
        title:'Prime office space — open plan',
        type:'commercial',
        beds:0,
        price:15000000,
        city:'Bengaluru',
        img:'commercial.jpg',
        area:'2200 sqft',
        posted: '2025-10-05',
        desc:'Central business district, ideal for startups.'
      },
      {
        id:'P-104',
        title:'Cozy 1 BHK near university',
        type:'apartment',
        beds:1,
        price:3200000,
        city:'Lucknow',
        img:'apartment1bhk.jpg',
        area:'48 sqft',
        posted: '2025-11-15',
        desc:'Affordable and well-connected to transport.'
      },
      {
        id:'P-105',
        title:'Spacious 3 BHK with garden',
        type:'villa',
        beds:3,
        price:12000000,
        city:'Pune',
        img:'villa3bhk.jpg',
        area:'1800 sqft',
        posted: '2025-10-20',
        desc:'Family-friendly locality with park access.'
      }
    ];

    // Utility: format INR
    function fmtINR(n){
      return '₹'+n.toLocaleString('en-IN');
    }

    // Calculate how many days ago property was posted
    function daysAgo(date){
     const diff = Math.floor(
     (new Date() - new Date(date)) / (1000 * 60 * 60 * 24)
     );
        return diff === 0 ? 'Today' : diff + ' days ago';
}


    // Render cards
    const listingsEl = document.getElementById('listings');
    const countEl = document.getElementById('count');
    const emptyEl = document.getElementById('empty');

    function renderList(list){
      listingsEl.innerHTML = '<p class="muted">Loading properties...</p>';
      setTimeout(() => {
      renderList(result);
      }, 600);

      listingsEl.innerHTML = '';
      if(list.length===0){
        emptyEl.style.display='block';
        countEl.textContent = 0;
        return;
      }
      emptyEl.style.display='none';
      countEl.textContent = list.length;

      list.forEach(p=>{
        const card = document.createElement('article');
        card.className='card';
        card.innerHTML = `
          <img src="${p.img}" alt="${p.title}" loading="lazy"/>
          <div class="card-body">
            <div class="price-row">
              <div>
                <div class="price">${fmtINR(p.price)}</div>
                <div class="muted">${p.city} • ${p.area}</div>
              </div>
              <div class="tags"><span class="tag">${p.type}</span><span class="tag">${p.beds} BHK</span></div>
            </div>
            <h4 style="margin:0">${p.title}</h4>
            <div class="meta">${p.desc}</div>
          </div>
          <div class="card-footer">
            <div class="small">ID: ${p.id}</div>
            <div style="margin-left:auto;display:flex;gap:8px">
              <button class="ghost" onclick="toggleFav('${p.id}')">❤️</button>
              <button class="ghost" data-id="${p.id}" onclick="viewDetails('${p.id}')">View</button>
              <button class="btn" data-id="${p.id}" onclick="openInquiryWithId('${p.id}')">Enquire</button>
            </div>
          </div>
        `;
        listingsEl.appendChild(card);
      });
      animateCards();
    }

    // Initial render
    renderList(properties);

    // Filtering behaviour
    document.getElementById('apply').addEventListener('click',applyFilters);
    document.getElementById('reset').addEventListener('click',resetFilters);

    function applyFilters(){
      const q = (document.getElementById('q').value||'').toLowerCase().trim();
      const type = document.getElementById('type').value;
      const beds = document.getElementById('beds').value;
      const price = document.getElementById('price').value;
      const sort = document.getElementById('sort').value;

      let result = properties.filter(p=>{
        if(type!=='any' && p.type!==type) return false;
        if(beds!=='any'){
          if(beds==='4'){
            if(p.beds<4) return false;
          } else if(p.beds !== Number(beds)) return false;
        }
        if(price!=='any' && p.price>Number(price)) return false;
        if(q){
          const hay = (p.title+' '+p.city+' '+p.desc+' '+p.id).toLowerCase();
          if(!hay.includes(q)) return false;
        }
        return true;
      });

      if(sort==='price-asc') result.sort((a,b)=>a.price-b.price);
      if(sort==='price-desc') result.sort((a,b)=>b.price-a.price);
      if(sort==='newest') result.sort((a,b)=> new Date(b.posted) - new Date(a.posted));

      renderList(result);
    }

    let favs = JSON.parse(localStorage.getItem('favs')) || [];

function toggleFav(id){
  if(favs.includes(id)){
    favs = favs.filter(f => f !== id);
    alert('Removed from wishlist');
  } else {
    favs.push(id);
    alert('Added to wishlist');
  }
  localStorage.setItem('favs', JSON.stringify(favs));
}

    function resetFilters(){
      document.getElementById('q').value='';
      document.getElementById('type').value='any';
      document.getElementById('beds').value='any';
      document.getElementById('price').value='any';
      document.getElementById('sort').value='newest';
      renderList(properties);
    }

    // Simple view detail (toast-like)
    function viewDetails(id){
      const p = properties.find(x=>x.id===id);
      if(!p) return;
      alert(`${p.title}\n${p.city} • ${p.area}\n${fmtINR(p.price)}\n\n${p.desc}`);
    }

    // Inquiry modal logic
    const backdrop = document.getElementById('backdrop');
    const openBtn = document.getElementById('open-inquiry');
    const closeBtn = document.getElementById('close-modal');
    const cancelBtn = document.getElementById('cancel');
    const propIdInput = document.getElementById('property-id');

    openBtn.addEventListener('click',()=>{ backdrop.style.display='flex'; propIdInput.value=''; });
    closeBtn.addEventListener('click',()=>{ backdrop.style.display='none'; });
    cancelBtn.addEventListener('click',()=>{ backdrop.style.display='none'; });
    backdrop.addEventListener('click',(e)=>{ if(e.target===backdrop) backdrop.style.display='none'; });

    function openInquiryWithId(id){ backdrop.style.display='flex'; propIdInput.value=id; window.scrollTo({top:0,behavior:'smooth'}); }

    document.getElementById('inquiry-form').addEventListener('submit',function(e){
      e.preventDefault();
      // This demo doesn't submit to a server. In production, send via fetch/AJAX to your backend.
      const payload = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        propertyId: document.getElementById('property-id').value,
        message: document.getElementById('message').value,
      };
      console.log('Inquiry payload', payload);
      alert('Thanks! Your inquiry has been recorded. We will contact you soon.');
      backdrop.style.display='none';
      this.reset();
    });

    // helpers
    document.getElementById('year').textContent = new Date().getFullYear();

    // Save search (mock)
    document.getElementById('save-search').addEventListener('click',()=>{
      alert('This demo saves searches locally only. In a real app you would persist this to your user account.');
    });

    // Expose some small functions to global for inline onclick handlers
    window.openInquiryWithId = openInquiryWithId;
    window.viewDetails = viewDetails;