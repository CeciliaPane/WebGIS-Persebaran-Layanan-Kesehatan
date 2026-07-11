// ===== MAP.JS – WebGIS Layanan Kesehatan Desa Klirong =====

(function () {
  'use strict';

  const data = Array.isArray(window.fasilitasKesehatanData)
    ? window.fasilitasKesehatanData
    : (typeof fasilitasKesehatanData !== 'undefined' ? fasilitasKesehatanData : []);

  const typeColors = {
    Posyandu: '#F59E0B',
    Apotek: '#0891B2',
    Bidan: '#EC4899',
    Puskesmas: '#16A34A',
    Klinik: '#3B82F6',
    PKD: '#10B981',
    PusatInformasiKesehatan: '#7C3AED'
  };

  const typeIcons = {
    Posyandu: 'fa-baby',
    Apotek: 'fa-pills',
    Bidan: 'fa-user-nurse',
    Puskesmas: 'fa-hospital',
    Klinik: 'fa-briefcase-medical',
    PKD: 'fa-house-medical',
    PusatInformasiKesehatan: 'fa-building'
  };

  const defaultCenter = [-7.73995, 109.62535];

  const map = L.map('map', {
    center: defaultCenter,
    zoom: 15,
    zoomControl: false,
    attributionControl: true
  });

  window.map = map;

  const basemaps = {
    street: L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 20,
      attribution: '&copy; OpenStreetMap contributors'
    }),
    satellite: L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        maxZoom: 20,
        attribution: 'Tiles &copy; Esri'
      }
    )
  };

  basemaps.street.addTo(map);

  const markerLayer = L.layerGroup().addTo(map);
  const radiusLayer = L.layerGroup().addTo(map);
  const supportingLayerGroup = {
    admin: L.layerGroup().addTo(map),
    road: L.layerGroup().addTo(map),
    river: L.layerGroup().addTo(map)
  };

  let activeBasemap = 'street';
  let activeTypes = new Set(getAllTypes());
  let globalRadius = 500;
  let showRadius = true;

  initTabs();
  initSidebarCollapse();
  initDashboard();
  initFilters();
  initBasemap();
  initSearch();
  initRadiusControls();
  initMapTools();
  renderFacilities();
  loadSupportingLayers();

  setTimeout(() => fitToData(), 300);

  // ===== INIT =====
  function getAllTypes() {
    return [...new Set(data.map(item => item.type))];
  }

  function initTabs() {
    document.querySelectorAll('.tab-rail-btn[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tabId = btn.dataset.tab;

        document.querySelectorAll('.tab-rail-btn[data-tab]').forEach(item => {
          item.classList.toggle('active', item.dataset.tab === tabId);
        });

        document.querySelectorAll('.tab-panel').forEach(panel => {
          panel.classList.toggle('active', panel.id === `tab-${tabId}`);
        });

        openSidebar();
        setTimeout(() => map.invalidateSize(), 250);
      });
    });

    document.querySelectorAll('[data-jump-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.jumpTab;
        const tabBtn = document.querySelector(`.tab-rail-btn[data-tab="${target}"]`);
        if (tabBtn) tabBtn.click();
      });
    });
  }

  function initSidebarCollapse() {
    const sidebar = document.getElementById('sidebar');
    const closeBtn = document.getElementById('dashboardPanelToggle');
    const openBtn = document.getElementById('sidebarOpenBtn');

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        sidebar.classList.add('dashboard-panel-collapsed');
        document.body.classList.add('sidebar-is-collapsed');
        setTimeout(() => map.invalidateSize(), 250);
      });
    }

    if (openBtn) {
      openBtn.addEventListener('click', () => openSidebar());
    }
  }

  function openSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.remove('dashboard-panel-collapsed');
    document.body.classList.remove('sidebar-is-collapsed');
    setTimeout(() => map.invalidateSize(), 250);
  }

  function initDashboard() {
    const facilityCount = data.length;
    const typeCount = getAllTypes().length;
    const activeCount = data.filter(item => String(item.status).toLowerCase() === 'aktif').length;
    const priorityCount = Math.max(0, getAllTypes().length - 1);

    setText('dashFacilityCount', facilityCount);
    setText('dashTypeCount', typeCount);
    setText('dashPriorityCount', priorityCount);
    setText('dashActiveCount', activeCount);

    updateServiceSummary();
  }

  function initFilters() {
    const container = document.getElementById('facilityFilters');
    if (!container) return;

    container.innerHTML = '';

    getAllTypes().forEach(type => {
      const color = typeColors[type] || '#22c55e';
      const label = document.createElement('label');
      label.className = 'filter-item is-checked';
      label.style.color = color;
      label.innerHTML = `
        <input type="checkbox" class="filter-cb" value="${escapeHtml(type)}" checked />
        <span class="filter-dot"></span>
        ${escapeHtml(type)}
      `;

      const input = label.querySelector('input');
      input.addEventListener('change', () => {
        if (input.checked) {
          activeTypes.add(type);
          label.classList.add('is-checked');
        } else {
          activeTypes.delete(type);
          label.classList.remove('is-checked');
        }

        renderFacilities();
      });

      container.appendChild(label);
    });
  }

  function initBasemap() {
    document.querySelectorAll('.basemap-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.basemap;
        if (!basemaps[next] || next === activeBasemap) return;

        map.removeLayer(basemaps[activeBasemap]);
        basemaps[next].addTo(map);
        activeBasemap = next;

        document.querySelectorAll('.basemap-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
  }

  function initSearch() {
    const input = document.getElementById('searchInput');
    const btn = document.getElementById('searchBtn');
    const results = document.getElementById('searchResults');

    if (!input || !btn || !results) return;

    function runSearch() {
      const keyword = input.value.trim().toLowerCase();
      results.innerHTML = '';

      if (!keyword) return;

      const found = data.filter(item =>
        item.name.toLowerCase().includes(keyword) ||
        item.type.toLowerCase().includes(keyword) ||
        item.alamat.toLowerCase().includes(keyword)
      );

      if (found.length === 0) {
        results.innerHTML = `<li class="search-result-item muted">Tidak ada hasil.</li>`;
        return;
      }

      found.forEach(item => {
        const li = document.createElement('li');
        li.className = 'search-result-item';
        li.innerHTML = `<i class="fas fa-location-dot"></i> ${escapeHtml(item.name)}`;
        li.addEventListener('click', () => focusFacility(item.id));
        results.appendChild(li);
      });
    }

    btn.addEventListener('click', runSearch);
    input.addEventListener('keydown', event => {
      if (event.key === 'Enter') runSearch();
    });
  }

  function initRadiusControls() {
    const range = document.getElementById('radiusRange');
    const value = document.getElementById('radiusValue');
    const toggle = document.getElementById('toggleRadius');

    if (range && value) {
      range.addEventListener('input', () => {
        globalRadius = Number(range.value);
        value.textContent = `${globalRadius} m`;
        renderFacilities();
        updateServiceSummary();
      });
    }

    if (toggle) {
      toggle.addEventListener('change', () => {
        showRadius = toggle.checked;
        renderFacilities();
      });
    }
  }

  function initMapTools() {
    const zoomIn = document.getElementById('btnZoomIn');
    const zoomOut = document.getElementById('btnZoomOut');
    const locate = document.getElementById('btnLocate');
    const fit = document.getElementById('btnFitData');

    if (zoomIn) zoomIn.addEventListener('click', () => map.zoomIn());
    if (zoomOut) zoomOut.addEventListener('click', () => map.zoomOut());
    if (fit) fit.addEventListener('click', () => fitToData());

    if (locate) {
      locate.addEventListener('click', () => {
        map.locate({ setView: true, maxZoom: 17 });
      });

      map.on('locationfound', event => {
        L.circleMarker(event.latlng, {
          radius: 8,
          color: '#2563eb',
          fillColor: '#60a5fa',
          fillOpacity: 0.9,
          weight: 3
        }).addTo(map).bindPopup('Lokasi Anda').openPopup();
      });

      map.on('locationerror', () => {
        alert('Lokasi tidak dapat dibaca. Periksa izin lokasi browser.');
      });
    }
  }

  // ===== RENDER =====
  function renderFacilities() {
    markerLayer.clearLayers();
    radiusLayer.clearLayers();

    const visible = data.filter(item => activeTypes.has(item.type));

    visible.forEach(item => {
      const color = typeColors[item.type] || '#22c55e';
      const iconName = typeIcons[item.type] || 'fa-location-dot';
      const radius = globalRadius || item.radius || 500;

      const marker = L.marker([item.lat, item.lng], {
        icon: createMarkerIcon(color, iconName)
      });

      marker.bindPopup(createPopup(item, color), {
        className: 'health-popup',
        maxWidth: 320
      });

      marker.on('click', () => {
        marker.openPopup();
      });

      marker._facilityId = item.id;
      markerLayer.addLayer(marker);

      if (showRadius) {
        const circle = L.circle([item.lat, item.lng], {
          radius,
          color,
          weight: 2,
          opacity: 0.75,
          fillColor: color,
          fillOpacity: 0.13
        });

        radiusLayer.addLayer(circle);
      }
    });

    updateDashboardVisible(visible);
  }

  function createMarkerIcon(color, iconName) {
    return L.divIcon({
      className: 'custom-health-marker',
      html: `
        <div class="marker-pin" style="--marker-color:${color}">
          <i class="fas ${iconName}"></i>
        </div>
      `,
      iconSize: [42, 54],
      iconAnchor: [21, 48],
      popupAnchor: [0, -46]
    });
  }

function createPopup(item, color) {

    let pengurusHTML = '';

    if (item.pengurus) {
      pengurusHTML = `
        <div class="popup-pengurus">
          <hr>
          <p><strong>👥 Pengurus Posyandu</strong></p>
          <p><strong>Ketua:</strong> ${escapeHtml(item.pengurus.ketua)}</p>
          <p><strong>Bendahara:</strong> ${escapeHtml(item.pengurus.bendahara)}</p>
          <p><strong>Sekretaris:</strong> ${escapeHtml(item.pengurus.sekretaris)}</p>
          <p><strong>Anggota:</strong><br>
          ${item.pengurus?.anggota 
             ? item.pengurus.anggota.map(nama => escapeHtml(nama)).join('<br>')
             : '-'}
          </p>
        </div>
      `;
    }

    return `
      <div class="popup-card">
        <div class="popup-badge" style="background:${color}22;color:${color};border-color:${color}55">
          ${escapeHtml(item.type)}
        </div>

        <h3>${escapeHtml(item.name)}</h3>

        <p><strong>Status:</strong> ${escapeHtml(item.status)}</p>

        <p><strong>Alamat:</strong> ${escapeHtml(item.alamat)}</p>

        <p><strong>Radius:</strong> ${globalRadius || item.radius || 500} meter</p>

        <p>${escapeHtml(item.desc)}</p>

        ${pengurusHTML}

      </div>
    `;
}

  function updateDashboardVisible(visible) {
    setText('dashFacilityCount', visible.length);
    setText('dashTypeCount', new Set(visible.map(item => item.type)).size);
    setText('dashActiveCount', visible.filter(item => String(item.status).toLowerCase() === 'aktif').length);
  }

  function updateServiceSummary() {
    const summary = document.getElementById('serviceSummary');
    if (!summary) return;

    const radiusKm = (globalRadius / 1000).toFixed(2);
    const totalArea = data.length * Math.PI * Math.pow(globalRadius / 1000, 2);

    summary.innerHTML = `
      <div class="summary-row">
        <span>Jumlah fasilitas</span>
        <strong>${data.length} titik</strong>
      </div>
      <div class="summary-row">
        <span>Radius aktif</span>
        <strong>${globalRadius} meter</strong>
      </div>
      <div class="summary-row">
        <span>Radius dalam km</span>
        <strong>${radiusKm} km</strong>
      </div>
      <div class="summary-row">
        <span>Estimasi cakupan total</span>
        <strong>${totalArea.toFixed(2)} km²</strong>
      </div>
    `;
  }

  function focusFacility(id) {
    const item = data.find(row => row.id === id);
    if (!item) return;

    map.setView([item.lat, item.lng], 18, { animate: true });

    markerLayer.eachLayer(layer => {
      if (layer._facilityId === id) {
        setTimeout(() => layer.openPopup(), 250);
      }
    });
  }

  function fitToData() {
    if (!data.length) {
      map.setView(defaultCenter, 15);
      return;
    }

    const bounds = L.latLngBounds(data.map(item => [item.lat, item.lng]));
    map.fitBounds(bounds, { padding: [70, 70], maxZoom: 16 });
  }

  // ===== SUPPORTING LAYERS =====
  function loadSupportingLayers() {
    loadGeoJsonLayer('data/administrasi_klirong.geojson', supportingLayerGroup.admin, {
      style: {
        color: '#22c55e',
        weight: 2,
        dashArray: '5,5',
        fillColor: '#22c55e',
        fillOpacity: 0.04
      }
    });

    loadGeoJsonLayer('data/jalan_klirong.geojson', supportingLayerGroup.road, {
      style: {
        color: '#facc15',
        weight: 2,
        opacity: 0.75
      }
    });

    loadGeoJsonLayer('data/sungai_klirong.geojson', supportingLayerGroup.river, {
      style: {
        color: '#38bdf8',
        weight: 3,
        opacity: 0.85
      }
    });

    bindLayerToggle('layerAdmin', supportingLayerGroup.admin);
    bindLayerToggle('layerRoad', supportingLayerGroup.road);
    bindLayerToggle('layerRiver', supportingLayerGroup.river);
  }

  function loadGeoJsonLayer(url, targetGroup, options) {
    fetch(url)
      .then(response => {
        if (!response.ok) throw new Error(`Tidak bisa membaca ${url}`);
        return response.json();
      })
      .then(geojson => {
        L.geoJSON(geojson, options).addTo(targetGroup);
      })
      .catch(error => {
        console.warn(error.message);
      });
  }

  function bindLayerToggle(inputId, layerGroup) {
    const input = document.getElementById(inputId);
    if (!input) return;

    input.addEventListener('change', () => {
      if (input.checked) {
        layerGroup.addTo(map);
      } else {
        map.removeLayer(layerGroup);
      }
    });
  }

  // ===== HELPERS =====
  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }
})();
const dashboard = document.getElementById("dashboard");
const toggleDashboard = document.getElementById("toggleDashboard");


toggleDashboard.addEventListener("click", function(){

    dashboard.classList.toggle("closed");


    if(dashboard.classList.contains("closed")){
        toggleDashboard.innerHTML = "❯";
    }
    else{
        toggleDashboard.innerHTML = "❮";
    }

});