// 1. Live Search Bar Filtering
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.campus-card');

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    cards.forEach(card => {
      const match = card.textContent.toLowerCase().includes(query);
      card.style.display = match ? '' : 'none';
    });
  });
}

// 2. Category & "Saved" Filter Buttons
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => {
      b.classList.remove('btn-dark', 'active');
      b.classList.add('btn-outline-dark');
    });
    btn.classList.replace('btn-outline-dark', 'btn-dark');
    btn.classList.add('active');

    const category = btn.getAttribute('data-filter');
    cards.forEach(card => {
      if (category === 'all') {
        card.style.display = '';
      } else if (category === 'saved') {
        card.style.display = card.getAttribute('data-saved') === 'true' ? '' : 'none';
      } else {
        card.style.display = card.getAttribute('data-category') === category ? '' : 'none';
      }
    });
  });
});

// 3. Save Event Button Toggle
const saveBtns = document.querySelectorAll('.rsvp-btn, .save-btn');

saveBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.campus-card');
    if (!card) return;

    const isSaved = card.getAttribute('data-saved') === 'true';
    if (!isSaved) {
      card.setAttribute('data-saved', 'true');
      btn.textContent = '★ Saved';
      btn.classList.replace('btn-outline-dark', 'btn-warning');
    } else {
      card.setAttribute('data-saved', 'false');
      btn.textContent = 'Save';
      btn.classList.replace('btn-warning', 'btn-outline-dark');
    }
  });
});

// 4. Dining Hall Switcher (Ritchie Marketplace vs. Caine Student Center)
const ritchieBtn = document.getElementById('ritchieBtn');
const caineBtn = document.getElementById('caineBtn');
const diningTitle = document.getElementById('diningTitle');
const diningHours = document.getElementById('diningHours');
const diningDirectionsBtn = document.getElementById('diningDirectionsBtn');

if (ritchieBtn && caineBtn) {
  caineBtn.addEventListener('click', () => {
    caineBtn.classList.replace('btn-outline-dark', 'btn-dark');
    caineBtn.classList.add('active');
    ritchieBtn.classList.replace('btn-dark', 'btn-outline-dark');
    ritchieBtn.classList.remove('active');

    if (diningTitle) diningTitle.textContent = 'Caine Student Center Hours';
    if (diningHours) {
      diningHours.innerHTML = `
        <li><strong>Mon - Fri:</strong> 11:00 AM - 11:00 PM (Bulldog Bistro, Beanz & Grill)</li>
        <li><strong>Sat - Sun:</strong> 3:00 PM - 10:00 PM</li>
        <li><strong>Paws 'N Go Market:</strong> Open 24/7</li>
      `;
    }
    if (diningDirectionsBtn) {
      diningDirectionsBtn.textContent = 'Caine Student Center on Map';
    }

    cards.forEach(card => {
      card.style.display = card.getAttribute('data-hall') === 'caine' ? '' : 'none';
    });
  });

  ritchieBtn.addEventListener('click', () => {
    ritchieBtn.classList.replace('btn-outline-dark', 'btn-dark');
    ritchieBtn.classList.add('active');
    caineBtn.classList.replace('btn-dark', 'btn-outline-dark');
    caineBtn.classList.remove('active');

    if (diningTitle) diningTitle.textContent = 'Ritchie Marketplace Hours';
    if (diningHours) {
      diningHours.innerHTML = `
        <li><strong>Breakfast:</strong> 7:30 AM - 9:00 AM</li>
        <li><strong>Lunch:</strong> 11:00 AM - 2:00 PM</li>
        <li><strong>Dinner:</strong> 5:00 PM - 7:00 PM</li>
      `;
    }
    if (diningDirectionsBtn) {
      diningDirectionsBtn.textContent = 'Ritchie Marketplace on Map';
    }

    cards.forEach(card => {
      card.style.display = card.getAttribute('data-hall') === 'caine' ? 'none' : '';
    });
  });
}

// 5. Live Adrian Campus Weather API Integration (Map Page)
async function loadCampusData() {
  const weatherEl = document.getElementById('campus-weather');
  try {
    const response = await fetch(
      'https://api.open-meteo.com/v1/forecast?latitude=41.8984&longitude=-84.0627&current_weather=true&temperature_unit=fahrenheit'
    );
    if (!response.ok) {
      throw new Error('Weather API request failed');
    }
    const data = await response.json();
    const temp = Math.round(data.current_weather.temperature);
    const wind = Math.round(data.current_weather.windspeed);

    if (weatherEl) {
      weatherEl.textContent = `Adrian Campus Weather: ${temp}°F • Wind ${wind} mph`;
    }
    console.log('Adrian Campus Weather API connected:', data.current_weather);
  } catch (error) {
    if (weatherEl) {
      weatherEl.textContent = 'Campus weather currently unavailable.';
    }
    console.error('Campus weather API error:', error);
  }
}
loadCampusData();

// 6. Live Building Hours Status Checker (Map Page)
const currentHour = new Date().getHours();

cards.forEach(card => {
  const openHour = parseInt(card.getAttribute('data-open'), 10);
  const closeHour = parseInt(card.getAttribute('data-close'), 10);
  const statusBadge = card.querySelector('.status-badge');

  if (statusBadge && !isNaN(openHour) && !isNaN(closeHour)) {
    if (currentHour >= openHour && currentHour < closeHour) {
      statusBadge.textContent = '● Open Now';
      statusBadge.className = 'badge bg-success status-badge';
    } else {
      statusBadge.textContent = '● Closed';
      statusBadge.className = 'badge bg-danger status-badge';
    }
  }
});

// 7. Toggle Building Hours Details on Map Page
const hoursBtns = document.querySelectorAll('.hours-btn');

hoursBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const cardBody = btn.closest('.card-body');
    const hoursText = cardBody ? cardBody.querySelector('.hours-text') : null;

    if (hoursText) {
      const isHidden = hoursText.style.display === 'none';
      hoursText.style.display = isHidden ? 'block' : 'none';
      btn.textContent = isHidden ? 'Hide Hours' : 'View Hours';
    }
  });
});

// 8. Directions Button Handler for Campus Building Cards
cards.forEach(card => {
  const directionsBtn = card.querySelector('.btn-primary');
  const buildingTitle = card.querySelector('.card-title')?.textContent.trim();

  if (directionsBtn && buildingTitle) {
    directionsBtn.addEventListener('click', () => {
      const selectedLabel = document.getElementById('selected-building-label');
      if (selectedLabel) {
        selectedLabel.textContent = `Showing directions for ${buildingTitle} (Adrian College)`;
      }

      const mapQuery = encodeURIComponent(`${buildingTitle}, Adrian College, Adrian, MI`);
      window.open(`https://www.google.com/maps/search/?api=1&query=${mapQuery}`, '_blank', 'noopener,noreferrer');
    });
  }
});
// Dining Hall Directions Button Handler
if (diningDirectionsBtn) {
  diningDirectionsBtn.addEventListener('click', () => {
    const isCaine =
      caineBtn?.classList.contains('active') ||
      diningDirectionsBtn.textContent.toLowerCase().includes('caine');

    const hallName = isCaine
      ? 'Caine Student Center'
      : 'Ritchie Marketplace';

    const query = encodeURIComponent(`${hallName}, Adrian College, Adrian, MI`);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      '_blank',
      'noopener,noreferrer'
    );
  });
}