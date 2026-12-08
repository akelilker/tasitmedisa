/* =========================================
   TAŞITLAR MODÜLÜ - SABİT HEADER / DİNAMİK TOOLBAR
   =========================================
   Ana bloklar (tek dosya; loadAppModule tek giriş):
   • Lazy script — veri okuma (şube/taşıt/kullanıcı) — DOM/bind
   • Liste / ara / şube kartları — detay modal doldurma
   • Taşıt tarihçesi
   • Olay menüsü + dinamik formlar (kaydet / güncelle)
   ========================================= */

(function () {
  function hydrateMedisaVehiclesMarkup() {
    if (document.getElementById('vehicles-modal')) return;
    var host = document.createElement('div');
    host.setAttribute('data-medisa-surface', 'vehicles');
    host.innerHTML = `<div id="vehicles-modal" class="modal-overlay tasitlar-modal-overlay" onclick="if(event.target === this) { event.stopPropagation(); }">
          <div class="modal-container" onclick="event.stopPropagation();">
            <div class="modal-header">
              <button type="button" class="modal-home" onclick="closeAllModals()" aria-label="Ana sayfaya dön" title="Ana sayfa">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>
              </button>
              <h2 class="premium-title">TAŞITLAR</h2>
              <button class="modal-close" onclick="event.stopPropagation(); event.preventDefault(); closeVehiclesModal(event); return false;"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
            </div>
            <div class="modal-body"><div id="vehicles-modal-content"></div></div>
          </div>
        </div>

<div id="vehicle-detail-modal" class="modal-overlay tasitlar-modal-overlay" onclick="if(event.target === this) { event.stopPropagation(); event.preventDefault(); return false; }">
          <div class="modal-container" onclick="event.stopPropagation();">
            <div class="modal-header">
              <button type="button" class="modal-home" onclick="closeAllModals()" aria-label="Ana sayfaya dön" title="Ana sayfa">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>
              </button>
              <h2 class="premium-title">TAŞIT DETAYI</h2>
              <button class="modal-close" onclick="typeof backFromVehicleDetailModal==='function'?backFromVehicleDetailModal():closeAllModals();">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
            <div class="modal-body">
              <div id="vehicle-detail-content">
                <div class="detail-plate-row">
                  <div class="detail-plate"></div>
                </div>
                <div class="detail-brand-year-row">
                  <div class="detail-brand-year"></div>
                </div>
                <div class="vehicle-detail-scroll-wrap">
                  <div class="vehicle-detail-columns">
                    <div class="vehicle-detail-left"></div>
                    <div class="vehicle-detail-right"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

<div id="event-menu-modal" class="modal-overlay tasitlar-modal-overlay ayarlar-modal-overlay olay-ekle-modal" onclick="if(event.target === this) { event.stopPropagation(); event.preventDefault(); return false; }">
            <div class="modal-container" onclick="event.stopPropagation();">
                <div class="modal-header">
                    <button type="button" class="modal-home" onclick="closeAllModals()" aria-label="Ana sayfaya dön" title="Ana sayfa">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>
                    </button>
                    <h2>OLAY EKLE</h2>
                    <button class="modal-close" onclick="event.stopPropagation(); backToVehicleDetail();">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                <div class="universal-back-bar universal-back-bar--context">
                    <button type="button" class="universal-back-btn" onclick="event.stopPropagation(); backToVehicleDetail();" title="Taşıt Detay'a dön">
                        <svg class="back-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                        <span class="universal-back-label">Taşıt Detay</span>
                    </button>
                </div>
                <div class="modal-body" onclick="event.stopPropagation();">
                    <div id="event-menu-list" class="event-menu-list"></div>
                </div>
            </div>
        </div>

<div id="dinamik-olay-modal" class="modal-overlay tasitlar-modal-overlay ayarlar-modal-overlay olay-ekle-modal" onclick="if(event.target === this) { event.stopPropagation(); event.preventDefault(); return false; }">
            <div class="modal-container" onclick="event.stopPropagation();">
                <div class="modal-header">
                    <button type="button" class="modal-home" onclick="closeAllModals()" aria-label="Ana sayfaya dön" title="Ana sayfa">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>
                    </button>
                    <h2 id="dinamik-olay-baslik">OLAY EKLE</h2>
                    <button class="modal-close" onclick="event.stopPropagation(); backToVehicleDetail();">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                <div class="universal-back-bar universal-back-bar--context">
                    <button type="button" class="universal-back-btn" aria-label="Olay menüsüne dön">
                        <svg class="back-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                        <span class="universal-back-label">Olay Ekle</span>
                    </button>
                </div>
                <div class="modal-body" onclick="event.stopPropagation();">

                    <div id="dinamik-olay-form-icerik"></div>

                    <div class="universal-btn-group" id="ruhsat-btn-group" style="margin-top: 16px;">
                        <button type="button" class="universal-btn-save" id="dinamik-olay-kaydet-btn">Kaydet</button>
                        <button type="button" class="universal-btn-cancel">Vazgeç</button>
                    </div>
                </div>
            </div>
        </div>

<div id="vehicle-history-modal" class="modal-overlay tasitlar-modal-overlay ayarlar-modal-overlay" onclick="if(event.target === this) { event.stopPropagation(); }">
            <div class="modal-container" role="dialog" aria-modal="true" aria-labelledby="vehicle-history-title" onclick="event.stopPropagation();">
                <div class="modal-header">
                    <button type="button" class="modal-home" onclick="closeAllModals()" aria-label="Ana sayfaya dön" title="Ana sayfa">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>
                    </button>
                    <h2 id="vehicle-history-title">TAŞIT TARİHÇESİ</h2>
                    <button type="button" class="modal-close" onclick="closeVehicleHistoryModal();" aria-label="Tarihçeyi Kapat">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                <div class="universal-back-bar history-back-nav" aria-label="Geri navigasyon">
                    <button type="button" class="universal-back-btn" onclick="if(window.backFromHistoryToVehicleDetail) window.backFromHistoryToVehicleDetail(); event.stopPropagation();" title="Taşıt detayına dön" aria-label="Taşıt detayına dön">
                        <svg class="back-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                        <span class="universal-back-label">Taşıt Detay</span>
                    </button>
                </div>
                <div class="history-vehicle-identity vehicle-context-row" aria-label="İşlem yapılan taşıt">
                    <span class="vehicle-context-plate"></span>
                    <span class="vehicle-context-separator" aria-hidden="true">•</span>
                    <span class="vehicle-context-model"></span>
                </div>
                <div class="modal-body">
                    <div id="history-tabs">
                        <button type="button" class="history-tab active" data-tab="bakim" onclick="switchHistoryTab('bakim')" aria-label="Bakım geçmişi">
                            <span class="history-tab-label">Bakım</span>
                            <span class="history-tab-count" aria-hidden="true">0</span>
                        </button>
                        <button type="button" class="history-tab" data-tab="kaza" onclick="switchHistoryTab('kaza')" aria-label="Kaza geçmişi">
                            <span class="history-tab-label">Kaza</span>
                            <span class="history-tab-count" aria-hidden="true">0</span>
                        </button>
                        <button type="button" class="history-tab" data-tab="km" onclick="switchHistoryTab('km')" aria-label="Km güncelleme geçmişi">
                            <span class="history-tab-label">KM</span>
                            <span class="history-tab-count" aria-hidden="true">0</span>
                        </button>
                        <button type="button" class="history-tab" data-tab="diger" onclick="switchHistoryTab('diger')" aria-label="Diğer geçmiş kayıtları">
                            <span class="history-tab-label">Diğer</span>
                            <span class="history-tab-count" aria-hidden="true">0</span>
                        </button>
                    </div>
                    <div id="history-content"></div>
                </div>
            </div>
        </div>

<div id="satis-sozlesmesi-confirm-modal" class="modal-overlay ayarlar-modal-overlay compact-confirm-modal" style="display: none;" role="dialog" aria-modal="true" aria-labelledby="satis-sozlesmesi-confirm-title" aria-describedby="satis-sozlesmesi-confirm-message">
            <div class="modal-container" onclick="event.stopPropagation();">
                <div class="modal-header">
                    <h2 id="satis-sozlesmesi-confirm-title">SATIŞ SÖZLEŞMESİ</h2>
                    <button type="button" class="modal-close" id="satis-sozlesmesi-confirm-close" aria-label="Kapat">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
                <div class="modal-body" onclick="event.stopPropagation();">
                    <p id="satis-sozlesmesi-confirm-message" class="compact-confirm-message"></p>
                    <div class="universal-btn-group">
                        <button type="button" class="universal-btn-save" id="satis-sozlesmesi-confirm-yes">Evet</button>
                        <button type="button" class="universal-btn-cancel" id="satis-sozlesmesi-confirm-no">Hayır</button>
                    </div>
                </div>
            </div>
        </div>`;
    var fragment = document.createDocumentFragment();
    while (host.firstChild) fragment.appendChild(host.firstChild);
    document.body.appendChild(fragment);
  }
  window.__medisaMainSurfaceHydrators = window.__medisaMainSurfaceHydrators || {};
  window.__medisaMainSurfaceHydrators['vehicles'] = hydrateMedisaVehiclesMarkup;
  hydrateMedisaVehiclesMarkup();
})();


(function() {
  const MEDISA_TASITLAR_MODULE_VERSION = '20261208.2';
  window.__medisaTasitlarModuleReady = false;
  window.__medisaTasitlarModuleVersion = MEDISA_TASITLAR_MODULE_VERSION;

  var requiredVehicleDomainApi = [
    'vehicleNeedsK2Belgesi',
    'vehicleNeedsTakograf',
    'vehicleNeedsTrafikSigortasi',
    'vehicleNeedsEgzozMuayene',
    'getK2BelgeGroups',
    'getK2BelgeGroupForBranch',
    'getK2BelgeGroupForVehicle',
    'getK2BelgesiExpiryDateForVehicle',
    'getK2BelgesiDocumentPathForVehicle',
    'isVehicleOperationallyInactive',
    'getEgzozMuayeneState',
    'isEgzozMuayeneCritical'
  ];
  for (var vehicleDomainApiIndex = 0; vehicleDomainApiIndex < requiredVehicleDomainApi.length; vehicleDomainApiIndex++) {
    var vehicleDomainApiKey = requiredVehicleDomainApi[vehicleDomainApiIndex];
    if (!window.MedisaVehicleNotificationDomain
      || typeof window.MedisaVehicleNotificationDomain !== 'object'
      || Array.isArray(window.MedisaVehicleNotificationDomain)
      || typeof window.MedisaVehicleNotificationDomain[vehicleDomainApiKey] !== 'function') {
      throw new Error('MedisaVehicleNotificationDomain hazir degil veya gecersiz');
    }
  }

  // --- DİNAMİK DOSYA YÜKLEYİCİ: ortak kural script-core (__medisaLoadScriptOnce) ---
  function loadScript(src) {
    if (typeof window.__medisaLoadScriptOnce === 'function') {
      return window.__medisaLoadScriptOnce(src);
    }
    return new Promise(function(resolve, reject) {
      var script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  function getTasitlarYaziciScriptSrc() {
    var v = (window.MEDISA_MODULE_VERSIONS && window.MEDISA_MODULE_VERSIONS.tasitlarYazici) || '20260517.5';
    return 'tasitlar-yazici.js?v=' + v;
  }

  function readBranches() { return (typeof window.getMedisaBranches === 'function' ? window.getMedisaBranches() : null) || []; }
  function readVehicles() { return (typeof window.getMedisaVehicles === 'function' ? window.getMedisaVehicles() : null) || []; }
  function readUsers() { return (typeof window.getMedisaUsers === 'function' ? window.getMedisaUsers() : null) || []; }
  function getAssignableUsersForVehicle(vehicle) {
    const users = readUsers();
    const candidateFn = typeof window.isAssignableVehicleUserCandidate === 'function'
      ? window.isAssignableVehicleUserCandidate
      : null;

    return users.filter(function(user) {
      if (candidateFn) {
        return candidateFn(user);
      }
      // Fallback: tahsis rol bağımsızdır; yalnız kimlikli aktif kullanıcılar gösterilir.
      if (!user || !String(user.id || '').trim()) return false;
      if (user && user.aktif === false) return false;
      return true;
    });
  }

  /** Taşıt detayından "+ Yeni Kullanıcı" ile eklenen bekleyen userSaved dinleyicisini kaldırır (iptal / ayarlar akışı). */
  function dismissVehicleAssignUserSavedListener() {
    const fn = window._medisaVehicleAssignOnUserSaved;
    if (typeof fn === 'function') {
      window.removeEventListener('userSaved', fn);
      window._medisaVehicleAssignOnUserSaved = null;
    }
  }
  window.medisaDismissVehicleAssignUserSavedListener = dismissVehicleAssignUserSavedListener;

  function normalizeUserDisplayName(rawName) {
    const plain = String(rawName || '').trim();
    if (!plain) return '';
    return (typeof window.formatAdSoyad === 'function')
      ? formatAdSoyad(plain)
      : plain;
  }

  /**
   * Ceza / olay kullanıcı seçimi: aktif normal kullanıcı + taşıt şubesi üyeliği.
   * Assignment aramasından ayrıdır; cross-branch assignment genişlemesi buraya sızmaz.
   */
  function getSelectableUsersForVehicleEvent(vehicle) {
    const users = readUsers();
    const vehicleBranchId = vehicle && vehicle.branchId !== undefined && vehicle.branchId !== null
      ? String(vehicle.branchId).trim()
      : '';
    const candidateFn = typeof window.isAssignableNormalUserCandidate === 'function'
      ? window.isAssignableNormalUserCandidate
      : null;
    const getBranchIds = typeof window.getUserBranchIds === 'function'
      ? window.getUserBranchIds
      : null;

    return users.filter(function(user) {
      if (candidateFn) {
        if (!candidateFn(user)) return false;
      } else {
        const roleRaw = user && (user.role || user.rol || user.tip);
        const role = typeof window.medisaMapUiRoleToRol === 'function'
          ? window.medisaMapUiRoleToRol(roleRaw)
          : String(roleRaw || 'kullanici');
        if (role !== 'kullanici') return false;
        if (user && user.aktif === false) return false;
      }
      if (!vehicleBranchId) return true;
      if (getBranchIds) {
        const ids = getBranchIds(user) || [];
        return ids.indexOf(vehicleBranchId) !== -1;
      }
      const userBranchId = user && user.branchId != null ? String(user.branchId).trim() : '';
      return !userBranchId || userBranchId === vehicleBranchId;
    });
  }

  function getAssignableUserDisplayNamesForVehicle(vehicle) {
    const users = getSelectableUsersForVehicleEvent(vehicle);
    const names = [];
    const seen = Object.create(null);
    users.forEach(function(user) {
      const raw = user && (user.name || user.isim || user.fullName || '');
      const displayName = normalizeUserDisplayName(raw);
      if (!displayName) return;
      const key = displayName.toLocaleLowerCase('tr-TR');
      if (seen[key]) return;
      seen[key] = true;
      names.push(displayName);
    });
    names.sort(function(a, b) { return a.localeCompare(b, 'tr', { sensitivity: 'base' }); });
    return names;
  }

  function bindCezaUserDropdown(modal, vehicle) {
    if (!modal) return;
    const hiddenInput = modal.querySelector('#ceza-surucu');
    const wrap = modal.querySelector('#ceza-user-wrap');
    const trigger = modal.querySelector('#ceza-user-trigger');
    const triggerText = modal.querySelector('#ceza-user-trigger-text');
    const dropdown = modal.querySelector('#ceza-user-dropdown');
    const searchInput = modal.querySelector('#ceza-user-search');
    const listEl = modal.querySelector('#ceza-user-list');
    const addBtn = modal.querySelector('#ceza-user-add-btn');
    if (!hiddenInput || !wrap || !trigger || !triggerText || !dropdown || !searchInput || !listEl || !addBtn) return;

    if (modal._cezaUserOutsideHandler) {
      document.removeEventListener('click', modal._cezaUserOutsideHandler, true);
      modal._cezaUserOutsideHandler = null;
    }

    const escapeHtmlLocal = function(text) {
      return String(text || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    };
    const normalizeForSearch = function(value) {
      return String(value || '')
        .toLocaleLowerCase('tr-TR')
        .replace(/ı/g, 'i')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    };

    let userNames = getAssignableUserDisplayNamesForVehicle(vehicle);
    const defaultUserName = normalizeUserDisplayName(vehicle && vehicle.tahsisKisi ? vehicle.tahsisKisi : '');
    if (defaultUserName && userNames.indexOf(defaultUserName) === -1) {
      userNames = [defaultUserName].concat(userNames);
    }

    let selectedUserName = '';
    let lastTouchToggleAt = 0;
    let lastTouchOptionAt = 0;
    const isTouchDevice = window.matchMedia && window.matchMedia('(hover: none)').matches;

    const closeDropdown = function() {
      dropdown.classList.remove('open');
      dropdown.setAttribute('aria-hidden', 'true');
      trigger.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    };

    const openDropdown = function() {
      dropdown.classList.add('open');
      dropdown.setAttribute('aria-hidden', 'false');
      trigger.classList.add('is-open');
      trigger.setAttribute('aria-expanded', 'true');
      if (!isTouchDevice) {
        searchInput.focus();
        searchInput.select();
      }
    };

    const updateTrigger = function() {
      triggerText.textContent = selectedUserName || '';
      trigger.classList.toggle('placeholder', !selectedUserName);
      hiddenInput.value = selectedUserName;
    };

    const renderUserList = function() {
      const rawQuery = String(searchInput.value || '').trim();
      const query = normalizeForSearch(searchInput.value || '');
      const filtered = userNames.filter(function(name) {
        return normalizeForSearch(name).indexOf(query) !== -1;
      });

      let html = '';
      if (!filtered.length) {
        html += '<div class="ceza-user-empty">Kullanıcı bulunamadı</div>';
      } else {
        html += filtered.map(function(name) {
          const isSelected = selectedUserName === name;
          return '<button type="button" class="ceza-user-option' + (isSelected ? ' selected' : '') + '" data-user-name="' + escapeHtmlLocal(name) + '" role="option" aria-selected="' + (isSelected ? 'true' : 'false') + '">' + escapeHtmlLocal(name) + '</button>';
        }).join('');
      }
      listEl.innerHTML = html;
      addBtn.textContent = rawQuery
        ? ('+ "' + rawQuery + '" kullan')
        : '+ Yeni Kullanıcı Ekle (şirket dışı)';
    };

    const handleAddUser = function(e) {
      if (e && e.type === 'touchend') {
        lastTouchOptionAt = Date.now();
        if (e.cancelable) e.preventDefault();
      } else if (e && e.type === 'click' && Date.now() - lastTouchOptionAt < 500) {
        return;
      }
      if (e) e.stopPropagation();
      let name = String(searchInput.value || '').trim();
      if (!name) name = String(window.prompt('Kullanıcı adı girin (şirket dışı kişi):', '') || '').trim();
      if (!name) return;
      if (userNames.indexOf(name) === -1) userNames = userNames.concat(name);
      setSelectedUser(name);
      closeDropdown();
      trigger.focus();
    };

    const setSelectedUser = function(name) {
      selectedUserName = String(name || '').trim();
      updateTrigger();
      renderUserList();
    };

    const handleTriggerActivate = function(e) {
      if (e.type === 'touchend') {
        lastTouchToggleAt = Date.now();
        if (e.cancelable) e.preventDefault();
      } else if (e.type === 'click' && Date.now() - lastTouchToggleAt < 500) {
        return;
      }
      e.stopPropagation();
      if (dropdown.classList.contains('open')) closeDropdown();
      else openDropdown();
    };

    trigger.addEventListener('click', handleTriggerActivate);
    trigger.addEventListener('touchend', handleTriggerActivate, { passive: false });

    trigger.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (dropdown.classList.contains('open')) closeDropdown();
        else openDropdown();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!dropdown.classList.contains('open')) openDropdown();
      } else if (e.key === 'Escape') {
        closeDropdown();
      }
    });

    searchInput.addEventListener('input', renderUserList);
    searchInput.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDropdown();
        trigger.focus();
      }
    });

    const handleOptionSelect = function(e) {
      if (e.type === 'touchend') {
        lastTouchOptionAt = Date.now();
        if (e.cancelable) e.preventDefault();
      } else if (e.type === 'click' && Date.now() - lastTouchOptionAt < 500) {
        return;
      }
      const addBtnTarget = e.target.closest('[data-add-user]');
      if (addBtnTarget) {
        handleAddUser(e);
        return;
      }
      const option = e.target.closest('.ceza-user-option');
      if (!option) return;
      const userName = option.getAttribute('data-user-name') || '';
      setSelectedUser(userName);
      closeDropdown();
      trigger.focus();
    };

    listEl.addEventListener('click', handleOptionSelect);
    listEl.addEventListener('touchend', handleOptionSelect, { passive: false });
    addBtn.addEventListener('click', handleAddUser);
    addBtn.addEventListener('touchend', handleAddUser, { passive: false });

    modal._cezaUserOutsideHandler = function(e) {
      if (!wrap.contains(e.target)) closeDropdown();
    };
    document.addEventListener('click', modal._cezaUserOutsideHandler, true);

    renderUserList();
    setSelectedUser(defaultUserName);
  }

  function closeDynamicModalCustomSelect(options) {
    if (window.MedisaOwnerSelect) window.MedisaOwnerSelect.close(options);
  }

  function ensureDynamicModalCustomSelect(select, options) {
    return window.MedisaOwnerSelect ? window.MedisaOwnerSelect.ensure(select, options) : null;
  }

  function isMainAppSessionGenelYonetici() {
    try {
      var sess = typeof window.medisaSession === 'object' && window.medisaSession ? window.medisaSession : null;
      var sr = sess && (sess.role || (sess.user && sess.user.role));
      return !!(sess && sess.authenticated && String(sr || '').trim() === 'genel_yonetici');
    } catch (e) {
      return false;
    }
  }

  function getEventSurucuFromVehicleAssignment(vehicle) {
    const safeVehicle = vehicle || {};
    const users = readUsers();
    const assignedId = safeVehicle.assignedUserId || '';
    const user = assignedId ? users.find(function(u) { return String(u.id) === String(assignedId); }) : null;
    if (user && (user.name || user.isim)) return formatAdSoyad(String(user.name || user.isim));

    const tahsisliKisi = String(safeVehicle.tahsisKisi || '').trim();
    if (tahsisliKisi) return formatAdSoyad(tahsisliKisi);

    return getRecorderDisplayName();
  }

  function resolveMainAppEventSurucuName(vehicle) {
    if (isMainAppSessionGenelYonetici()) return getRecorderDisplayName();
    return getEventSurucuFromVehicleAssignment(vehicle);
  }

  function getEventPerformerName(vehicle) {
    return resolveMainAppEventSurucuName(vehicle);
  }

  /** Ana panelde kayıt yapan görünen ad (ceza/satış tarihçesi); owner: window.getRecorderDisplayName (script-core.js), son çare Yönetim */
  function getRecorderDisplayName() {
    if (
      typeof window.getRecorderDisplayName === 'function' &&
      window.getRecorderDisplayName !== getRecorderDisplayName
    ) {
      var globalRecorderName = window.getRecorderDisplayName();
      if (typeof globalRecorderName === 'string' && globalRecorderName.trim()) {
        return globalRecorderName;
      }
    }
    return 'Y\u00F6netim';
  }

  function formatHistoryPerformerUpper(raw) {
    var s = (raw || '').trim();
    if (!s) return 'B\u0130L\u0130NM\u0130YOR';
    var out = formatAdSoyad(s);
    return out != null && String(out).trim() !== '' ? String(out).trim() : 'B\u0130L\u0130NM\u0130YOR';
  }

  function historyDetailPartsHtml(parts) {
    if (!parts || !parts.length) return '';
    return parts.map(function(p, i) {
      var lbl = String(p.label || '').replace(/:\s*$/, '');
      var sep = i > 0 ? '<span class="history-detail-sep">|</span> ' : '';
      return '<span class="history-detail-part">' + sep +
        '<span class="history-label">' + escapeHtml(lbl) + ':</span> ' + escapeHtml(p.value) +
        '</span>';
    }).join('');
  }

  var parsedKaportaSvgCache = null;
  function getKaportaSvg() {
    return window.getKaportaSvg();
  }
  function getParsedKaportaSvg() {
    if (parsedKaportaSvgCache) {
      return Promise.resolve(parsedKaportaSvgCache.cloneNode(true));
    }
    return getKaportaSvg().then(function(svgText) {
      var parser = new DOMParser();
      var svgDoc = parser.parseFromString(svgText, 'image/svg+xml');
      parsedKaportaSvgCache = svgDoc.querySelector('svg');
      return parsedKaportaSvgCache ? parsedKaportaSvgCache.cloneNode(true) : null;
    });
  }

  function writeVehicles(arr) {
    if (typeof window.writeVehicles === 'function') {
      return window.writeVehicles(arr);
    }
    if (window.dataApi && typeof window.dataApi.saveVehiclesList === 'function') {
      return window.dataApi.saveVehiclesList(arr);
    }
    if (typeof window.replaceMedisaCollection === 'function') {
      window.replaceMedisaCollection('vehicles', Array.isArray(arr) ? arr : [], { reason: 'tasitlar-fallback' });
      return Promise.resolve();
    }
    if (window.appData) window.appData.tasitlar = Array.isArray(arr) ? arr : [];
    return Promise.resolve();
  }

  // Global State
  let currentView = 'dashboard'; // 'dashboard' | 'list'
  let activeBranchId = null; // null = dashboard, 'all' = tümü, 'id' = şube
  let viewMode = 'list';
  let sortColumn = null; // 'year', 'brand', 'plate', 'km', 'type', 'transmission', 'user', 'branch', ...
  let sortDirection = 'asc'; // 'asc' | 'desc'
  let currentFilter = 'az'; // 'az' | 'newest' | 'oldest' | 'type' (liste filtre dropdown)
  let transmissionFilter = ''; // '' | 'otomatik' | 'manuel' (şanzıman filtresi)
  let lastListContext = null; // Son açılan liste bağlamı (geri dönüş hedefi)
  let returnToMonthlyTodoAfterVehicleDetail = false;
  let isAutoSingleBranchVehiclesView = false;
  /** Taşıt detay aç/kapa async yarışını geçersiz kılan monoton owner sayaç */
  var vehicleDetailRequestGeneration = 0;

  let lastVehiclesRenderSignature = '';
  let lastDashboardRenderSignature = '';
  let vehicleLookupCache = {
    branchesRev: -1,
    usersRev: -1,
    branchMap: null,
    userMap: null
  };
  let vehicleRenderMetrics = null;
  let vehicleRenderMetricsDisabled = false;
  let lastVehicleFitSignature = '';
  let vehicleFitRaf = 0;

  function isVehicleRenderPerfEnabled() {
    try {
      if (typeof localStorage !== 'undefined' && localStorage.getItem('medisa_perf_debug') === '1') return true;
    } catch (e0) {}
    try {
      var search = (window.location && window.location.search) || '';
      return /(?:^|[?&])medisaPerf=1(?:&|$)/.test(search);
    } catch (e1) {
      return false;
    }
  }

  function ensureVehicleRenderMetrics() {
    if (vehicleRenderMetricsDisabled) return null;
    if (vehicleRenderMetrics) return vehicleRenderMetrics;
    if (!isVehicleRenderPerfEnabled()) {
      vehicleRenderMetricsDisabled = true;
      try { delete window.__medisaVehicleRenderMetrics; } catch (eDel) { window.__medisaVehicleRenderMetrics = undefined; }
      return null;
    }
    vehicleRenderMetrics = {
      renderCalls: 0,
      renderSkips: 0,
      domWrites: 0,
      lookupBuilds: 0,
      viewModelBuilds: 0,
      filterRuns: 0,
      sortRuns: 0,
      textFitCalls: 0,
      layoutReads: 0,
      layoutWrites: 0,
      lastSignature: '',
      lastReason: ''
    };
    window.__medisaVehicleRenderMetrics = vehicleRenderMetrics;
    return vehicleRenderMetrics;
  }

  function bumpVehicleRenderMetric(key, n) {
    var m = ensureVehicleRenderMetrics();
    if (!m || !Object.prototype.hasOwnProperty.call(m, key)) return;
    m[key] = (Number(m[key]) || 0) + (n == null ? 1 : n);
  }

  function getVehicleCollectionRevisions() {
    if (typeof window.getMedisaCollectionRevisions === 'function') {
      return window.getMedisaCollectionRevisions();
    }
    return { vehicles: 0, branches: 0, users: 0, session: 0 };
  }

  function getCachedVehicleLookupMaps() {
    var revs = getVehicleCollectionRevisions();
    if (
      vehicleLookupCache.branchMap &&
      vehicleLookupCache.userMap &&
      vehicleLookupCache.branchesRev === revs.branches &&
      vehicleLookupCache.usersRev === revs.users
    ) {
      return vehicleLookupCache;
    }
    bumpVehicleRenderMetric('lookupBuilds');
    var branches = (typeof window.getMedisaBranches === 'function' ? window.getMedisaBranches() : null)
      || window.appData?.branches || [];
    var users = (typeof window.getMedisaUsers === 'function' ? window.getMedisaUsers() : null)
      || window.appData?.users || [];
    var branchMap = {};
    for (var i = 0; i < branches.length; i++) {
      var b = branches[i];
      branchMap[String(b.id)] = b;
    }
    var userMap = {};
    for (var u = 0; u < users.length; u++) {
      var user = users[u];
      userMap[String(user.id)] = user;
    }
    vehicleLookupCache = {
      branchesRev: revs.branches,
      usersRev: revs.users,
      branchMap: branchMap,
      userMap: userMap
    };
    return vehicleLookupCache;
  }

  function getVehicleLayoutBucket() {
    var w = window.innerWidth || 0;
    if (w <= 360) return 'w360';
    if (w <= 390) return 'w390';
    if (w <= 430) return 'w430';
    if (w <= 640) return 'w640';
    if (w <= 768) return 'w768';
    if (w <= 1024) return 'w1024';
    return 'w1280';
  }

  function getVehicleDateWarningDayBucket() {
    try {
      return new Date().toISOString().slice(0, 10);
    } catch (e) {
      return 'day0';
    }
  }

  window.medisaSetVehicleDetailReturnToMonthlyTodo = function(active) {
    returnToMonthlyTodoAfterVehicleDetail = active === true;
  };

  function syncVehiclesListModeClass(forceHasList) {
    const modal = DOM && DOM.vehiclesModal;
    const content = DOM && DOM.vehiclesModalContent;
    if (!modal || !content) return;

    const hasListScroll = (typeof forceHasList === 'boolean')
      ? forceHasList
      : !!content.querySelector('.vehicles-list-scroll');

    modal.classList.toggle('has-vehicles-list-scroll', hasListScroll);
    content.classList.toggle('has-vehicles-list-scroll', hasListScroll);
  }

  function invalidateVehicleListRenderCache() {
    lastVehiclesRenderSignature = '';
    lastDashboardRenderSignature = '';
    lastVehicleFitSignature = '';
    vehicleLookupCache.branchesRev = -1;
    vehicleLookupCache.usersRev = -1;
    vehicleLookupCache.branchMap = null;
    vehicleLookupCache.userMap = null;
    if (DOM && DOM.vehiclesModalContent) {
      delete DOM.vehiclesModalContent.dataset.renderScope;
      delete DOM.vehiclesModalContent.dataset.renderSignature;
      DOM.vehiclesModalContent.classList.remove('has-vehicles-list-scroll');
    }
    if (DOM && DOM.vehiclesModal) {
      DOM.vehiclesModal.classList.remove('has-vehicles-list-scroll');
    }
  }

  function buildVehicleRenderSignature(query, listDisplayOrder) {
    const revs = getVehicleCollectionRevisions();
    return [
      'v' + String(revs.vehicles || 0),
      'b' + String(revs.branches || 0),
      'u' + String(revs.users || 0),
      's' + String(revs.session || 0),
      String(currentView),
      String(viewMode),
      String(activeBranchId),
      String(query || ''),
      String(transmissionFilter || ''),
      String(sortColumn || ''),
      String(sortDirection || ''),
      String(currentFilter || ''),
      getVehicleLayoutBucket(),
      getVehicleDateWarningDayBucket(),
      Array.isArray(listDisplayOrder) ? listDisplayOrder.join(',') : ''
    ].join('__');
  }

  // Sütun Sıralaması State
  let vehicleColumnOrder = ['year', 'plate', 'brand', 'km', 'type', 'transmission', 'user', 'branch']; // Varsayılan sıralama

  var defaultVehicleColumnOrder = ['year', 'plate', 'brand', 'km', 'type', 'transmission', 'user', 'branch'];
  function normalizeVehicleColumnOrder(order) {
    var validOrder = Array.isArray(order)
      ? order.filter(function(col) { return defaultVehicleColumnOrder.indexOf(col) !== -1; })
      : [];
    defaultVehicleColumnOrder.forEach(function(col) {
      if (validOrder.indexOf(col) !== -1) return;
      var inserted = false;
      for (var i = defaultVehicleColumnOrder.indexOf(col) + 1; i < defaultVehicleColumnOrder.length; i++) {
        var nextCol = defaultVehicleColumnOrder[i];
        var nextIndex = validOrder.indexOf(nextCol);
        if (nextIndex !== -1) {
          validOrder.splice(nextIndex, 0, col);
          inserted = true;
          break;
        }
      }
      if (!inserted) validOrder.push(col);
    });
    return validOrder;
  }
  function loadVehicleColumnOrder() {
    if (typeof window.loadColumnState === 'function') {
      var saved = window.loadColumnState('vehicle_column_order', defaultVehicleColumnOrder);
      if (Array.isArray(saved)) {
        vehicleColumnOrder = normalizeVehicleColumnOrder(saved);
      } else { vehicleColumnOrder = defaultVehicleColumnOrder.slice(); }
    } else {
      try {
        var raw = localStorage.getItem('vehicle_column_order');
        if (raw) {
          var p = JSON.parse(raw);
          if (Array.isArray(p)) vehicleColumnOrder = normalizeVehicleColumnOrder(p);
        }
      } catch (e) { vehicleColumnOrder = defaultVehicleColumnOrder.slice(); }
    }
  }
  function saveVehicleColumnOrder() {
    if (typeof window.saveColumnState === 'function') window.saveColumnState('vehicle_column_order', vehicleColumnOrder);
    else try { localStorage.setItem('vehicle_column_order', JSON.stringify(vehicleColumnOrder)); } catch (e) {}
  }

  /** Arama/toolbar elementleri (tek getElementById ile tutarlı kullanım) */
  function getVSearchInput() { return document.getElementById('v-search-input'); }
  function getVSearchContainer() { return document.getElementById('v-search-container'); }
  function getVTransmissionDropdown() { return document.getElementById('v-transmission-dropdown'); }
  /** Liste bağlamına geri dönüşte arama kutusunu önceki metinle açar (closeSearchBox'ın tersi). */
  function restoreVehicleSearchBoxValue(query) {
    const q = (typeof query === 'string') ? query : '';
    const input = getVSearchInput();
    // Kullanıcı kutuda aktif yazıyorsa değeri biz yazmayalım: imleç sona kaçar, büyük/küçük harf ezilir.
    if (input && document.activeElement !== input) input.value = q;
    const box = getVSearchContainer();
    if (box && q) box.classList.add('open');
    syncVehicleSearchClear();
  }
  function syncVehicleSearchClear() {
    const input = getVSearchInput();
    const field = input && input.closest ? input.closest('.v-search-field') : null;
    if (!field) return;
    field.classList.toggle('has-value', !!(input.value && String(input.value).length));
  }
  window.syncVehicleSearchClear = syncVehicleSearchClear;
  function getVehiclesListViewportWidth() {
    var modalBody = document.querySelector('#vehicles-modal .modal-body');
    var scrollWrap = document.querySelector('#vehicles-modal .vehicles-list-scroll');
    return (modalBody && modalBody.clientWidth) || (scrollWrap && scrollWrap.clientWidth) || 0;
  }
  function shouldUseCompactVehicleHeader() {
    var listWidth = getVehiclesListViewportWidth();
    return listWidth > 0 && listWidth <= 760;
  }

  // Grid genişlikleri sütun kimliğine göre (sürükle-bırak sonrası genişlik doğru sütunla kalsın)
  function getVehicleColumnWidths(columnOrder) {
    // Masaüstü: minmax px tabanı kullanma (dar modalda Marka ezilir). Oran: Marka > Şube > Kull.
    // Plaka: ! + metin hücrede kalsın (76 taşırıyordu); 80px + overflow:hidden Marka kaymasını keser.
    const defaultCols = '44px 80px minmax(0, 1.55fr) 56px minmax(0, 0.65fr) minmax(0, 0.45fr) minmax(0, 0.95fr) minmax(0, 1.35fr)';
    try {
      if (!columnOrder || !Array.isArray(columnOrder) || columnOrder.length === 0) return defaultCols;
      const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
      const isCompactDesktop = !isMobile && shouldUseCompactVehicleHeader();
      const widthMap = isMobile
        ? {
            'year': '36px',
            'plate': '80px',
            'brand': '2.65fr',
            'km': '52px',
            'transmission': '60px',
            'user': '1.95fr',
            'branch': '1.68fr'
          }
        : isCompactDesktop
          ? {
              'year': '34px',
              'plate': '80px',
              'brand': 'minmax(0, 1.35fr)',
              'km': '49px',
              'type': 'minmax(0, 0.78fr)',
              'transmission': 'minmax(0, 0.6fr)',
              'user': 'minmax(0, 0.9fr)',
              'branch': 'minmax(0, 1.05fr)'
            }
        : {
            'year': '44px',
            'plate': '80px',
            'brand': 'minmax(0, 1.55fr)',
            'km': '56px',
            'type': 'minmax(0, 0.65fr)',
            'transmission': 'minmax(0, 0.45fr)',
            'user': 'minmax(0, 0.95fr)',
            'branch': 'minmax(0, 1.35fr)'
          };
      return columnOrder.map(key => widthMap[key] || '1fr').join(' ');
    } catch (e) {
      return defaultCols;
    }
  }

  function getVehicleListColumnDefs(isCompactHeader) {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    return {
      'year': { label: 'Yıl', class: 'list-year' },
      'plate': { label: 'Plaka', class: 'list-plate' },
      'brand': { label: ['Marka /', 'Model'], class: 'list-brand' },
      'km': { label: 'Km', class: 'list-km' },
      'type': { label: ['Taşıt', 'Tipi'], class: 'list-type' },
      'transmission': { label: 'Şanz.', class: 'list-transmission' },
      'user': { label: (!isMobile || isCompactHeader) ? 'Kull.' : 'Kullanıcı', class: 'list-user' },
      'branch': { label: 'Şube', class: 'list-branch' }
    };
  }

  /** En fazla iki satır: iki kelimede ikinci kelime ikinci satıra iner; tek kelime tek satır görünür */
  function buildVehicleHeaderLabelStackHtml(rawLabel) {
    var firstLine = '';
    var secondLine = '';
    var stackClass = 'header-label-stack';

    if (Array.isArray(rawLabel)) {
      firstLine = String(rawLabel[0] == null ? '' : rawLabel[0]).trim();
      secondLine = String(rawLabel[1] == null ? '' : rawLabel[1]).trim();
    } else {
      var t = (rawLabel == null ? '' : String(rawLabel)).trim();
      if (!t) {
        return '<span class="header-label-stack"><span class="header-r1"></span><span class="header-r2">-</span></span>';
      }
      var parts = t.split(/\s+/).filter(Boolean);
      if (parts.length <= 1) {
        firstLine = t;
        stackClass += ' header-label-single';
      } else {
        firstLine = parts[0];
        secondLine = parts.slice(1).join(' ');
      }
    }

    if (!firstLine && !secondLine) {
      return '<span class="header-label-stack"><span class="header-r1"></span><span class="header-r2">-</span></span>';
    }
    return '<span class="' + stackClass + '"><span class="header-r1">' + escapeHtml(firstLine) + '</span><span class="header-r2">' + escapeHtml(secondLine) + '</span></span>';
  }

  /**
   * Mobil taşıt listesi: başlıklar tek punto, en fazla 1pt küçülebilir (biri sığmazsa hepsi küçülür).
   * listContainer içindeki .list-header-row üzerinde --list-header-font-size ayarlar.
   */
  function applyMobileListHeaderFontSize(listContainer) {
    const headerRow = listContainer && listContainer.querySelector('.list-header-row');
    if (!headerRow) return;
    requestAnimationFrame(function() {
      const baseSize = 15;
      const minSize = 14;
      let size = baseSize;
      headerRow.style.setProperty('--list-header-font-size', size + 'px');
      const cells = headerRow.querySelectorAll('.list-cell');
      function hasOverflow() {
        return Array.prototype.some.call(cells, function (cell) {
          return cell.scrollWidth > cell.clientWidth || cell.scrollHeight > cell.clientHeight;
        });
      }
      while (hasOverflow() && size > minSize) {
        size -= 0.5;
        headerRow.style.setProperty('--list-header-font-size', size + 'px');
      }
    });
  }

  function fitVehicleTextBoxes(root, options) {
    if (typeof window.medisaFitTextWithinBox !== 'function') return;
    const opts = options || {};
    const scope = root || document;
    const fitSignature = [
      getVehicleLayoutBucket(),
      String(viewMode || ''),
      String(activeBranchId || ''),
      scope && scope.id ? String(scope.id) : 'root',
      String(opts.force === true ? Date.now() : (lastVehiclesRenderSignature || ''))
    ].join('|');
    if (opts.force !== true && fitSignature === lastVehicleFitSignature) {
      return;
    }
    lastVehicleFitSignature = fitSignature;
    bumpVehicleRenderMetric('textFitCalls');

    const runFit = function() {
      vehicleFitRaf = 0;
      // Liste marka/plaka/şube CSS ownerında kalır; yalnız kullanıcı adı taşarsa küçülür.
      // Card + şube adı + detay value için conditional fit.
      const selectors = [];
      const hasListUserNames = scope.querySelector && scope.querySelector([
        '.view-list .list-cell.list-user .user-name-line1',
        '.view-list .list-cell.list-user .user-name-line2'
      ].join(', '));
      if (scope.querySelector && scope.querySelector('.branch-name')) {
        selectors.push('.branch-name');
      }
      if (scope.querySelector && scope.querySelector('.view-card')) {
        selectors.push('.view-card .card-brand-model', '.view-card .card-third-line');
      }
      if (scope.querySelector && scope.querySelector('#vehicle-detail-modal .detail-row-value, .detail-row-value')) {
        selectors.push('.detail-row-value');
      }
      if (!selectors.length && !hasListUserNames) return;
      if (selectors.length) {
        window.medisaFitTextWithinBox(scope, selectors.join(', '), {
          minFontSize: window.innerWidth <= 640 ? 8.5 : 9,
          maxReduction: 7,
          step: window.innerWidth <= 640 ? 0.5 : 1
        });
      }
      if (hasListUserNames) {
        window.medisaFitTextWithinBox(scope, [
          '.view-list .list-cell.list-user .user-name-line1',
          '.view-list .list-cell.list-user .user-name-line2'
        ].join(', '), {
          minFontSize: 8.5,
          maxReduction: 4,
          step: 0.5,
          tolerance: 0
        });
      }
    };

    if (vehicleFitRaf) {
      try { cancelAnimationFrame(vehicleFitRaf); } catch (eCancel) {}
    }
    vehicleFitRaf = requestAnimationFrame(runFit);
  }

  let vehicleFitResizeTimer = null;
  window.addEventListener('resize', function() {
    clearTimeout(vehicleFitResizeTimer);
    vehicleFitResizeTimer = setTimeout(function() {
      fitVehicleTextBoxes(document.getElementById('vehicles-modal'));
      fitVehicleTextBoxes(document.getElementById('vehicle-detail-modal'));
    }, 120);
  });

  function toTitleCase(str) { return (typeof window.toTitleCase === 'function' ? window.toTitleCase(str) : str); }
  function formatBrandModel(str) { return (typeof window.formatBrandModel === 'function' ? window.formatBrandModel(str) : toTitleCase(str)); }
  function formatPlaka(str) { return (typeof window.formatPlaka === 'function' ? window.formatPlaka(str) : (str == null ? '-' : String(str))); }
  function formatAdSoyad(str) { return (typeof window.formatAdSoyad === 'function' ? window.formatAdSoyad(str) : str); }

  function renderVehicleContextRow(modal, vehicle) {
    if (!modal || !vehicle) return;

    if (modal.id === 'vehicle-history-modal') {
      const row = modal.querySelector('.history-vehicle-identity.vehicle-context-row');
      if (!row) return;
      const plateEl = row.querySelector('.vehicle-context-plate');
      const modelEl = row.querySelector('.vehicle-context-model');
      const plate = formatPlaka(vehicle.plate || '-');
      const model = formatBrandModel(vehicle.brandModel || '-');
      if (plateEl) plateEl.textContent = plate;
      if (modelEl) modelEl.textContent = model;
      row.title = plate + ' • ' + model;
      return;
    }

    const container = modal.querySelector('.modal-container');
    if (!container) return;

    const backBar = Array.from(container.children).find(function(child) {
      return child.classList && child.classList.contains('universal-back-bar');
    });
    if (!backBar) return;
    backBar.classList.add('universal-back-bar--context');

    const existingRows = Array.from(container.querySelectorAll('.vehicle-context-row'));
    let row = existingRows[0] || null;
    existingRows.slice(1).forEach(function(extraRow) {
      if (extraRow && extraRow.parentNode) extraRow.parentNode.removeChild(extraRow);
    });
    if (!row) {
      row = document.createElement('div');
      row.className = 'vehicle-context-row';
      row.setAttribute('aria-label', 'İşlem yapılan taşıt');
      row.innerHTML = '<span class="vehicle-context-plate"></span><span class="vehicle-context-separator" aria-hidden="true">•</span><span class="vehicle-context-model"></span>';
    }
    const backBtn = backBar.querySelector('.universal-back-btn');
    if (backBtn && row.previousElementSibling !== backBtn) {
      backBtn.insertAdjacentElement('afterend', row);
    } else if (!backBtn && row.parentElement !== backBar) {
      backBar.appendChild(row);
    }

    const plateEl = row.querySelector('.vehicle-context-plate');
    const modelEl = row.querySelector('.vehicle-context-model');
    const plate = formatPlaka(vehicle.plate || '-');
    const model = formatBrandModel(vehicle.brandModel || '-');
    if (plateEl) plateEl.textContent = plate;
    if (modelEl) modelEl.textContent = model;
    row.title = plate + ' • ' + model;
  }

  function openVehicleDocumentsFromDetailButton(e, vehicleId) {
    if (e) {
      if (e.cancelable) e.preventDefault();
      if (typeof e.stopPropagation === 'function') e.stopPropagation();
    }
    const now = Date.now();
    if (now - vehicleDocumentsOpenHandledAt < 700) return;
    vehicleDocumentsOpenHandledAt = now;
    if (typeof window.openVehicleDocumentsModal === 'function') {
      window.openVehicleDocumentsModal(vehicleId || window.currentDetailVehicleId);
    }
  }

  function openVehicleHistoryFromDetailButton(e, vehicleId, initialTab) {
    var isPointerTouch = e && (e.type === 'pointerdown' || e.type === 'touchstart');
    if (e && isPointerTouch) {
      if (e.cancelable) e.preventDefault();
      if (typeof e.stopPropagation === 'function') e.stopPropagation();
    }
    const now = Date.now();
    if (now - vehicleHistoryOpenHandledAt < 700) return;
    vehicleHistoryOpenHandledAt = now;
    if (typeof window.showVehicleHistory === 'function') {
      window.showVehicleHistory(vehicleId || window.currentDetailVehicleId || null, initialTab);
    }
  }

  function buildVehicleUserNameHtml(rawName) {
    const userName = formatAdSoyad(rawName || '-');
    const cleanName = String(userName || '-').trim();
    if (!cleanName || cleanName === '-') return escapeHtml(cleanName || '-');

    const parts = cleanName.split(/\s+/);
    if (parts.length <= 1) {
      return '<span class="user-name-line1 user-name-single" title="' + escapeHtml(cleanName) + '">' + escapeHtml(cleanName) + '</span>';
    }

    const surname = parts.pop();
    const givenNames = parts.join(' ');
    return '<span class="user-name-line1" title="' + escapeHtml(givenNames) + '">' + escapeHtml(givenNames) + '</span>' +
      '<span class="user-name-line2" title="' + escapeHtml(surname) + '">' + escapeHtml(surname) + '</span>';
  }
  function normalizeVehicleSearchText(value) {
    return String(value == null ? '' : value).toLocaleLowerCase('tr-TR').trim();
  }
  function normalizePlateSearchText(value) {
    return normalizeVehicleSearchText(value).replace(/[\s-]+/g, '');
  }
  function vehicleMatchesSearchQuery(vehicle, query) {
    const q = normalizeVehicleSearchText(query);
    if (!q) return true;

    const source = vehicle || {};
    const plate = String(source.plate != null ? source.plate : '');
    const compactQuery = normalizePlateSearchText(q);
    const rawPlate = normalizeVehicleSearchText(plate);
    const compactPlate = normalizePlateSearchText(plate);
    const formattedPlate = normalizePlateSearchText(formatPlaka(plate));

    return (rawPlate && rawPlate.includes(q)) ||
      (compactQuery && (compactPlate.includes(compactQuery) || formattedPlate.includes(compactQuery))) ||
      (source.brandModel && normalizeVehicleSearchText(source.brandModel).includes(q)) ||
      (source.year && String(source.year).includes(q)) ||
      (source.tahsisKisi && normalizeVehicleSearchText(source.tahsisKisi).includes(q));
  }

  /** vehicleMatchesSearchQuery ile aynı kriterler — hangi sütunun eşleştiğini boyamak için */
  function getVehicleSearchFieldHits(vehicle, query) {
    const q = normalizeVehicleSearchText(query);
    const empty = { plate: false, brand: false, year: false, user: false };
    if (!q) return empty;

    const source = vehicle || {};
    const plate = String(source.plate != null ? source.plate : '');
    const compactQuery = normalizePlateSearchText(q);
    const rawPlate = normalizeVehicleSearchText(plate);
    const compactPlate = normalizePlateSearchText(plate);
    const formattedPlate = normalizePlateSearchText(formatPlaka(plate));

    const plateHit =
      !!(rawPlate && rawPlate.includes(q)) ||
      !!(compactQuery && (compactPlate.includes(compactQuery) || formattedPlate.includes(compactQuery)));

    const brandHit = !!(source.brandModel && normalizeVehicleSearchText(source.brandModel).includes(q));
    const yearHit = !!(source.year && String(source.year).includes(q));
    const userHit = !!(source.tahsisKisi && normalizeVehicleSearchText(source.tahsisKisi).includes(q));

    return { plate: plateHit, brand: brandHit, year: yearHit, user: userHit };
  }

  /** Türkçe büyük/küçük harf duyarlı alt dizgi vurgusu — güvenli HTML */
  function highlightVehicleSearchText(text, query, hitKind) {
    const t = String(text == null ? '' : text);
    const q = normalizeVehicleSearchText(query);
    if (!q) return escapeHtml(t);
    const tl = t.toLocaleLowerCase('tr-TR');
    const ql = q.toLocaleLowerCase('tr-TR');
    let out = '';
    let last = 0;
    let i = tl.indexOf(ql);
    while (i !== -1) {
      out += escapeHtml(t.slice(last, i));
      out +=
        '<mark class="vehicle-search-hit vehicle-search-hit--' +
        hitKind +
        '">' +
        escapeHtml(t.slice(i, i + ql.length)) +
        '</mark>';
      last = i + ql.length;
      i = tl.indexOf(ql, last);
    }
    out += escapeHtml(t.slice(last));
    return out;
  }

  function maybeHighlightCell(displayText, query, hit, hitKind) {
    const q = normalizeVehicleSearchText(query);
    if (!hit || !q) return escapeHtml(String(displayText == null ? '' : displayText));
    const hi = highlightVehicleSearchText(String(displayText), query, hitKind);
    if (hi.indexOf('<mark') === -1) return escapeHtml(String(displayText));
    return hi;
  }

  /** Plaka araması: harf boyaması yok — arka plan/çerçeve yok, yalnızca sol şerit. */
  function wrapPlateSearchHighlight(displayText, query, plateHit) {
    const text = String(displayText == null ? '' : displayText);
    const escaped = escapeHtml(text);
    if (!plateHit || !normalizeVehicleSearchText(query)) return escaped;
    return (
      '<span class="vehicle-search-plate-cell">' +
      '<span class="vehicle-search-plate-accent" aria-hidden="true"></span>' +
      '<span class="vehicle-search-plate-text">' +
      escaped +
      '</span>' +
      '</span>'
    );
  }

  /** Tarih uyarısı (sigorta/muayene vb.): plaka yanında ! — kırmızı veya turuncu. */
  function buildPlateCellHtml(plate, query, plateHit, vehicleDateSeverityClass) {
    const inner = wrapPlateSearchHighlight(formatPlaka(plate), query, plateHit);
    const cls = vehicleDateSeverityClass || '';
    if (cls.indexOf('vehicle-date-warning-red') !== -1) {
      return (
        '<span class="vehicle-plate-row-inner">' +
        '<span class="vehicle-plate-date-warn vehicle-plate-date-warn--red" title="Tarih uyarısı" aria-label="Tarih uyarısı">!</span>' +
        '<span class="vehicle-plate-row-text">' + inner + '</span>' +
        '</span>'
      );
    }
    if (cls.indexOf('vehicle-date-warning-orange') !== -1) {
      return (
        '<span class="vehicle-plate-row-inner">' +
        '<span class="vehicle-plate-date-warn vehicle-plate-date-warn--orange" title="Tarih uyarısı" aria-label="Tarih uyarısı">!</span>' +
        '<span class="vehicle-plate-row-text">' + inner + '</span>' +
        '</span>'
      );
    }
    return inner;
  }

  function buildVehicleUserNameHtmlWithSearch(rawName, query, userHit) {
    const q = normalizeVehicleSearchText(query);
    if (!userHit || !q) return buildVehicleUserNameHtml(rawName);

    const userName = formatAdSoyad(rawName || '-');
    const cleanName = String(userName || '-').trim();
    if (!cleanName || cleanName === '-') return escapeHtml(cleanName || '-');

    const parts = cleanName.split(/\s+/);
    if (parts.length <= 1) {
      return (
        '<span class="user-name-line1 user-name-single" title="' +
        escapeHtml(cleanName) +
        '">' +
        highlightVehicleSearchText(cleanName, query, 'user') +
        '</span>'
      );
    }

    const surname = parts.pop();
    const givenNames = parts.join(' ');
    return (
      '<span class="user-name-line1" title="' +
      escapeHtml(givenNames) +
      '">' +
      highlightVehicleSearchText(givenNames, query, 'user') +
      '</span>' +
      '<span class="user-name-line2" title="' +
      escapeHtml(surname) +
      '">' +
      highlightVehicleSearchText(surname, query, 'user') +
      '</span>'
    );
  }
  function getTransmissionLabel(transmission) {
    var value = String(transmission || '').trim().toLowerCase();
    if (value === 'otomatik') return 'Otomatik';
    if (value === 'manuel') return 'Manuel';
    return '-';
  }
  function getTransmissionShortLabel(transmission) {
    var value = String(transmission || '').trim().toLowerCase();
    if (value === 'otomatik') return 'Otm.';
    if (value === 'manuel' || value === 'düz' || value === 'duz') return 'Düz';
    return '-';
  }

  // Global Detail Vehicle ID (HTML onclick erişimi için)
  window.currentDetailVehicleId = null;
  let vehicleDocumentsOpenHandledAt = 0;
  let vehicleHistoryOpenHandledAt = 0;

  // DOM Cache (statik elementler - init aşamasında bir kere bağlanır)
  const DOM = {};
  function bindDOM() {
    DOM.vehiclesModal = document.getElementById('vehicles-modal');
    DOM.vehiclesModalContent = document.getElementById('vehicles-modal-content');
    DOM.vehiclesModalContainer = document.querySelector('#vehicles-modal .modal-container');
    DOM.vehiclesModalHeader = document.querySelector('#vehicles-modal .modal-header');
    DOM.vehicleDetailModal = document.getElementById('vehicle-detail-modal');
    DOM.vehicleDetailContent = document.getElementById('vehicle-detail-content');
    DOM.vehicleDetailLeft = document.querySelector('#vehicle-detail-content .vehicle-detail-left');
    DOM.vehicleDetailRight = document.querySelector('#vehicle-detail-content .vehicle-detail-right');
    DOM.eventMenuModal = document.getElementById('event-menu-modal');
    DOM.eventMenuList = document.getElementById('event-menu-list');
    DOM.vehicleHistoryModal = document.getElementById('vehicle-history-modal');
    DOM.historyContent = document.getElementById('history-content');
    DOM.dinamikOlayModal = document.getElementById('dinamik-olay-modal');
    DOM.dinamikOlayBaslik = document.getElementById('dinamik-olay-baslik');
    DOM.dinamikOlayFormIcerik = document.getElementById('dinamik-olay-form-icerik');
    DOM.dinamikOlayKaydetBtn = document.getElementById('dinamik-olay-kaydet-btn');
  }
  bindDOM();

  const DINAMIK_OLAY_MODAL_ID = 'dinamik-olay-modal';
  function setVehiclesDetailUnderlay(active) {
    var isActive = !!active;
    const vehiclesModal = DOM.vehiclesModal || document.getElementById('vehicles-modal');
    if (!vehiclesModal) return;
    vehiclesModal.classList.toggle('detail-underlay', isActive);
  }

  function getEventModalId(type) {
    return DINAMIK_OLAY_MODAL_ID;
  }

  function refreshModalRadioButtons(modal) {
    if (!modal) return [];
    modal.querySelectorAll('.radio-btn').forEach(function(btn) {
      var fresh = btn.cloneNode(true);
      btn.parentNode.replaceChild(fresh, btn);
    });
    return modal.querySelectorAll('.radio-btn');
  }

  function resetModalState(modal) {
    if (!modal) return;
    if (modal._cezaUserOutsideHandler) {
      document.removeEventListener('click', modal._cezaUserOutsideHandler, true);
      modal._cezaUserOutsideHandler = null;
    }
    if (typeof window.resetModalInputs === 'function') {
      window.resetModalInputs(modal);
    }
    clearPendingVehicleDocumentDrop();
    var stagedDocumentInput = modal.querySelector('#ruhsat-file-input');
    if (stagedDocumentInput) stagedDocumentInput.value = '';
    modal.querySelectorAll('.date-placeholder').forEach(function(el) { el.remove(); });
    modal.querySelectorAll('.dynamic-event-save-message').forEach(function(el) { el.remove(); });
    modal.querySelectorAll('.universal-btn-save').forEach(function(btn) { btn.disabled = false; });
    ['lastik-adres-wrapper-event', 'anahtar-detay-wrapper', 'kredi-detay-wrapper-event'].forEach(function(id) {
      var wrap = modal.querySelector('#' + id);
      if (wrap) wrap.style.display = 'none';
    });
    var kazaKaporta = modal.querySelector('#kaza-kaporta-container');
    if (kazaKaporta) kazaKaporta.innerHTML = '';
  }

  function showDynamicEventSaveMessage(modal, text) {
    if (!modal) return null;
    const modalBody = modal.querySelector('.modal-body');
    if (!modalBody) return null;

    let messageEl = modalBody.querySelector('.dynamic-event-save-message');
    if (!messageEl) {
      messageEl = document.createElement('div');
      messageEl.className = 'dynamic-event-save-message';
      modalBody.insertBefore(messageEl, modalBody.firstChild);
    }
    messageEl.textContent = String(text || 'İşlem başarıyla kaydedildi.');
    return messageEl;
  }

  function completeDynamicEventSave(options) {
    const opts = options || {};
    const modalType = String(opts.modalType || '');
    const vehicleId = String(opts.vehicleId || window.currentDetailVehicleId || '');
    const message = String(opts.message || 'İşlem başarıyla kaydedildi.');
    const waitMs = typeof opts.waitMs === 'number' ? opts.waitMs : 800;
    const afterSuccess = typeof opts.afterSuccess === 'function' ? opts.afterSuccess : null;
    const modal = document.getElementById(getEventModalId(modalType)) || DOM.dinamikOlayModal;

    showDynamicEventSaveMessage(modal, message);

    return new Promise(function(resolve) {
      setTimeout(function() {
        if (modalType) closeEventModal(modalType);
        try {
          if (afterSuccess) {
            afterSuccess(vehicleId);
          } else if (vehicleId && typeof window.showVehicleDetail === 'function') {
            window.showVehicleDetail(vehicleId);
          }
        } catch (err) {
          console.error('Dinamik olay başarı kapanışı sırasında hata:', err);
        }
        resolve();
      }, waitMs);
    });
  }

  const modalContent = DOM.vehiclesModalContent;

  // Taşıt listesi tıklama delegasyonu (card/list-item tıklanınca detay aç) - tek seferlik
  if (modalContent && !modalContent._vehicleClickBound) {
    modalContent._vehicleClickBound = true;
    function handleVehicleRowClick(e) {
      const branchCard = e.target.closest('.branch-card');
      if (branchCard && branchCard.dataset.branchId !== undefined) {
        e.stopPropagation();
        e.preventDefault();
        if (typeof window.openBranchList === 'function') {
          window.openBranchList(branchCard.dataset.branchId, branchCard.dataset.branchName || '');
        }
        return;
      }
      const card = e.target.closest('.card');
      const listItem = e.target.closest('.list-item');
      if (listItem && listItem.classList.contains('list-item-empty')) return;
      const row = card || listItem;
      if (row && row.dataset && row.dataset.vehicleId) {
        e.stopPropagation();
        e.preventDefault();
        if (typeof window.showVehicleDetail === 'function') {
          window.showVehicleDetail(row.dataset.vehicleId);
        }
      }
    }
    // Mobilde yalnızca click: touchend kaydırmada hayalet tıklama üretiyordu.
    modalContent.addEventListener('click', handleVehicleRowClick);
  }

  /** Olay menüsü render state (gruplar, etiketler, aktif taşıt, aktif kategori). */
  var eventMenuRenderState = {
    groups: [],
    labels: {},
    vehicleId: '',
    vehicle: null,
    currentCategoryId: '',
    backGuardUntil: 0
  };

  var EVENT_MENU_SHIELD_CHECK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m8.5 12 2.2 2.2 4.8-4.8"/></svg>';
  var EVENT_MENU_CATEGORY_ICONS = {
    sureli: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5A8.5 8.5 0 0 1 12 7v14a8.5 8.5 0 0 0-9-1.5z"/><path d="M21 5.5A8.5 8.5 0 0 0 12 7v14a8.5 8.5 0 0 1 9-1.5z"/><path d="M7 10h2M7 13h2M15 10h2M15 13h2"/></svg>',
    police: EVENT_MENU_SHIELD_CHECK_SVG,
    donanim: '<svg viewBox="0 0 28 24" aria-hidden="true"><path d="M8 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M7 21h13M10.5 6h6v5h-6z"/><path d="M19 7h2l2 2v8.5a1.5 1.5 0 0 0 3 0V10l-2-2M11 15h.01M14 15h.01M17 15h.01"/><path d="M5.5 8.5a5 5 0 0 0 0 7M3 6a8.5 8.5 0 0 0 0 12"/></svg>',
    kullanim: '<svg viewBox="0 0 24 24" aria-hidden="true"><path style="fill:currentColor;stroke:none" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2m0 2a8 8 0 0 1 7.94 7H16a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1H4.06A8 8 0 0 1 12 4m2 8v1a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1zm-9.94 1H8a3 3 0 0 0 3 3v3.94A8 8 0 0 1 4.06 13m8.94 6.94V16a3 3 0 0 0 3-3h3.94A8 8 0 0 1 13 19.94"/></svg>',
    yonetim: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18M10 12v2h4v-2"/></svg>'
  };
  var EVENT_MENU_EVENT_ICONS = {
    muayene: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 2h8l6 6v8l-6 6H8l-6-6V8z"/><path d="M9 5h6l4 4v6l-4 4H9l-4-4V9z"/><text x="12" y="11" style="fill:currentColor;stroke:none;font-family:Arial,sans-serif;font-size:3.8px;font-weight:800;text-anchor:middle">TÜV</text><text x="12" y="15" style="fill:currentColor;stroke:none;font-family:Arial,sans-serif;font-size:3.8px;font-weight:800;text-anchor:middle">TÜRK</text></svg>',
    takograf: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 12l4-4M7 17h10M6.5 9h.01M12 6.5h.01M17.5 9h.01"/></svg>',
    tasitkarti: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="11" r="2.2"/><path d="M5 16c.8-1.7 1.8-2.5 3-2.5s2.2.8 3 2.5M14 9h4M14 12h4M14 15h3"/></svg>',
    kaskokodu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h8l4 4v16H6zM14 2v5h5"/><path d="M9 11h6M9 15h6M9 19h6M11 9v12M14 9v12"/></svg>',
    takip: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg>',
    utts: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M6 6h6v5H6z"/><path d="m16 6 3 3v8.5a1.5 1.5 0 0 0 3 0V10l-2-2M7 15h4"/></svg>',
    km: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 17a8 8 0 1 1 14 0"/><path d="M12 14l4-4M8 17h8"/></svg>',
    ceza: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2h9l5 5v15H5zM14 2v6h6M8 12h5M8 16h5"/><path d="M17 13v4M17 20h.01"/></svg>',
    bakim: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    sigorta: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M7.6 11.3 10.3 14 16.4 7.9"/><text x="12" y="18.1" style="fill:currentColor;stroke:none;font-family:Arial,sans-serif;font-size:3.8px;font-weight:800;text-anchor:middle">S</text></svg>',
    kasko: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M7.6 11.3 10.3 14 16.4 7.9"/><text x="12" y="18.1" style="fill:currentColor;stroke:none;font-family:Arial,sans-serif;font-size:3.8px;font-weight:800;text-anchor:middle">K</text></svg>',
    lastik: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.7"/><path d="m12 7 1.5 3.5L17 12l-3.5 1.5L12 17l-1.5-3.5L7 12l3.5-1.5zM8 3.9l1 2M16 3.9l-1 2M20.1 8l-2 1M20.1 16l-2-1M16 20.1l-1-2M8 20.1l1-2M3.9 16l2-1M3.9 8l2 1"/></svg>',
    anahtar: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7.5" cy="12" r="4.5"/><circle cx="7.5" cy="12" r="1.4"/><path d="M12 12h8"/><path d="M16.5 12v3"/><path d="M20 12v4"/></svg>',
    kaza: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 22 20H2z"/><path d="M12 9v5M12 17h.01"/></svg>',
    kredi: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="9" width="14" height="12" rx="2"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1.5"/></svg>',
    sube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 21V8l6-4 6 4v13M6 21v-6h5v6M6 10h.01M10 10h.01"/><path style="fill:currentColor;stroke:none" d="M16 7h4V5l3 3-3 3V9h-4zm6 8h-4v2l-3-3 3-3v2h4z"/></svg>',
    kullanici: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="7" r="3"/><path d="M2.5 19a5.5 5.5 0 0 1 11 0"/><path style="fill:currentColor;stroke:none" d="M16 7h4V5l3 3-3 3V9h-4zm6 8h-4v2l-3-3 3-3v2h4z"/></svg>',
    satis: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 17v-5l2-4h10l2 4v5M4 12h10M4.5 18.5h.01M13.5 18.5h.01"/><path style="fill:currentColor;stroke:none" d="M16 6h4V4l4 4-4 4v-2h-4z"/></svg>',
    vehicle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17v-5l2-5h14l2 5v5M5 12h14"/><circle cx="6.5" cy="17" r="1.5"/><circle cx="17.5" cy="17" r="1.5"/></svg>'
  };

  // Olay Ekle menüsünün etiket, grup ve varsayılan olay metadata owner'ı.
  var EVENT_DEFINITIONS = {
    muayene: { menuLabel: 'Muayene', modalTitle: 'MUAYENE BİLGİSİ GÜNCELLE', saveHandlerName: 'updateMuayeneInfo' },
    takograf: { menuLabel: 'Takograf Kalibrasyonu', modalTitle: 'TAKOGRAF KALİBRASYON GÜNCELLE', saveHandlerName: 'updateTakografKalibrasyonInfo' },
    tasitkarti: { menuLabel: 'Taşıt Kartı', modalTitle: 'TAŞIT KARTI GÜNCELLE', saveHandlerName: 'updateTasitKartiInfo' },
    sigorta: { menuLabel: 'Sigorta', modalTitle: 'SİGORTA BİLGİSİ GÜNCELLE', saveHandlerName: 'updateSigortaInfo' },
    kasko: { menuLabel: 'Kasko', modalTitle: 'KASKO BİLGİSİ GÜNCELLE', saveHandlerName: 'updateKaskoInfo' },
    kaskokodu: { menuLabel: 'Kasko Kodu', modalTitle: 'KASKO KODU GÜNCELLEME', saveHandlerName: 'updateKaskoKoduInfo' },
    takip: { menuLabel: 'Arvento', modalTitle: 'ARVENTO BİLGİSİ GÜNCELLE', saveHandlerName: 'updateTakipCihazInfo' },
    utts: { menuLabel: 'UTTS', modalTitle: 'UTTS BİLGİSİ GÜNCELLE', saveHandlerName: 'updateUTTSInfo' },
    km: { menuLabel: 'Kilometre', modalTitle: 'KM GÜNCELLE', saveHandlerName: 'updateKmInfo' },
    ceza: { menuLabel: 'Trafik Cezası', modalTitle: 'TRAFİK CEZASI EKLE', saveHandlerName: 'saveCezaEvent' },
    bakim: { menuLabel: 'Bakım', modalTitle: 'BAKIM BİLGİSİ EKLE', saveHandlerName: 'saveBakimEvent' },
    lastik: { menuLabel: 'Lastik Durumu', modalTitle: 'LASTİK DURUMU GÜNCELLE', saveHandlerName: 'updateLastikInfo' },
    anahtar: { menuLabel: 'Yedek Anahtar', modalTitle: 'YEDEK ANAHTAR BİLGİSİ GÜNCELLE', saveHandlerName: 'updateAnahtarInfo' },
    kaza: { menuLabel: 'Kaza', modalTitle: 'KAZA BİLGİSİ EKLE', saveHandlerName: 'saveKazaEvent' },
    kredi: { menuLabel: 'Hak Mahrumiyeti', modalTitle: 'HAK MAHRUMİYETİ BİLGİSİ GÜNCELLE', saveHandlerName: 'updateKrediInfo' },
    sube: { menuLabel: 'Şube Değişikliği', modalTitle: 'ŞUBE DEĞİŞİKLİĞİ', saveHandlerName: 'updateSubeDegisiklik' },
    kullanici: { menuLabel: 'Kullanıcı Atama / Değişikliği', modalTitle: 'KULLANICI ATAMA/DEĞİŞİKLİĞİ', saveHandlerName: 'updateKullaniciAtama' },
    satis: { menuLabel: 'Satış / Pert', modalTitle: 'SATIŞ/PERT BİLDİRİMİ', saveHandlerName: 'saveSatisPert' }
  };
  var EVENT_MENU_LABELS = {};
  Object.keys(EVENT_DEFINITIONS).forEach(function(eventId) {
    EVENT_MENU_LABELS[eventId] = EVENT_DEFINITIONS[eventId].menuLabel;
  });

  var EVENT_MENU_GROUPS = [
    { id: 'sureli', title: 'Yasal Zorunluluklar', ids: ['muayene', 'takograf', 'tasitkarti'] },
    { id: 'police', title: 'Sigorta İşlemleri', ids: ['sigorta', 'kasko', 'kaskokodu'] },
    { id: 'donanim', title: 'Kurumsal Eklentiler', ids: ['takip', 'utts'] },
    { id: 'kullanim', title: 'Kullanım ve Olaylar', ids: ['km', 'ceza', 'bakim', 'lastik', 'anahtar', 'kaza'] },
    { id: 'yonetim', title: 'Yönetim İşlemleri', ids: ['kullanici', 'sube', 'kredi', 'satis'] }
  ];

  /** Bir olay tipinin ait olduğu kategori id'si (geri dönüşte ara ekranı restore için). */
  function getCategoryIdForEventType(type) {
    for (var i = 0; i < EVENT_MENU_GROUPS.length; i++) {
      if (EVENT_MENU_GROUPS[i].ids.indexOf(type) !== -1) return EVENT_MENU_GROUPS[i].id;
    }
    return '';
  }

  function getEventMenuCategoryTitle(categoryId) {
    for (var i = 0; i < EVENT_MENU_GROUPS.length; i++) {
      if (EVENT_MENU_GROUPS[i].id === categoryId) return EVENT_MENU_GROUPS[i].title;
    }
    return '';
  }

  var EVENT_MENU_DEFAULT_EVENT_IDS = [
    'muayene',
    'sigorta',
    'kasko',
    'takip',
    'utts',
    'anahtar',
    'lastik',
    'kredi',
    'kaskokodu',
    'ceza',
    'km',
    'bakim',
    'kaza',
    'satis'
  ];

  function mergeEventMenuStatusLevels(currentLevel, nextLevel) {
    var rank = { empty: 0, ok: 1, orange: 2, red: 3 };
    var currentRank = rank[currentLevel] != null ? rank[currentLevel] : 0;
    var nextRank = rank[nextLevel] != null ? rank[nextLevel] : 0;
    return nextRank > currentRank ? nextLevel : currentLevel;
  }

  function getEventMenuTimedEventDateRaw(vehicle, eventId) {
    if (!vehicle) return '';
    if (eventId === 'sigorta') return vehicle.sigortaDate;
    if (eventId === 'kasko') return vehicle.kaskoDate;
    if (eventId === 'muayene') return vehicle.muayeneDate;
    if (eventId === 'takograf') return vehicle.takografExpiryDate;
    if (eventId === 'tasitkarti') return getTasitKartiExpiryDate(vehicle);
    return '';
  }

  function getEventMenuItemStatusLevel(vehicle, eventId) {
    if (!vehicle || typeof vehicle !== 'object') return 'empty';
    if (window.MedisaVehicleNotificationDomain.isVehicleOperationallyInactive(vehicle)) return 'empty';
    if (eventId === 'kaza' || eventId === 'ceza' || eventId === 'satis') return 'empty';

    if (eventId === 'kaskokodu') {
      return vehicle.kaskoKodu != null && String(vehicle.kaskoKodu).trim() !== '' ? 'ok' : 'empty';
    }

    var timedEventIds = ['sigorta', 'kasko', 'muayene', 'takograf', 'tasitkarti'];
    if (timedEventIds.indexOf(eventId) === -1) return 'ok';

    if (eventId === 'takograf' && !window.MedisaVehicleNotificationDomain.vehicleNeedsTakograf(vehicle)) return 'empty';
    if (eventId === 'tasitkarti' && !window.MedisaVehicleNotificationDomain.vehicleNeedsK2Belgesi(vehicle)) return 'empty';
    if (eventId === 'sigorta' && !window.MedisaVehicleNotificationDomain.vehicleNeedsTrafikSigortasi(vehicle)) return 'empty';

    var rawDate = getEventMenuTimedEventDateRaw(vehicle, eventId);
    if (rawDate == null || String(rawDate).trim() === '') return 'empty';

    var warningClass = '';
    if (eventId === 'muayene') {
      var muayeneWarning = checkDateWarnings(rawDate);
      warningClass = window.MedisaVehicleNotificationDomain.isEgzozMuayeneCritical(vehicle) ? 'date-warning-red' : muayeneWarning.class;
    } else {
      warningClass = checkDateWarnings(rawDate).class;
    }

    if (warningClass === 'date-warning-red') return 'red';
    if (warningClass === 'date-warning-orange') return 'orange';
    return 'ok';
  }

  function getEventMenuCategoryStatusLevel(vehicle, visibleEventIds) {
    if (!vehicle || !Array.isArray(visibleEventIds) || !visibleEventIds.length) return 'empty';
    var merged = 'empty';
    visibleEventIds.forEach(function(eventId) {
      merged = mergeEventMenuStatusLevels(merged, getEventMenuItemStatusLevel(vehicle, eventId));
    });
    return merged;
  }

  function getEventMenuCardStatusClass(statusLevel) {
    if (!statusLevel || statusLevel === 'empty') return '';
    return ' event-menu-item--status-' + statusLevel;
  }

  function getEventMenuCategoryIconHtml(categoryId) {
    var isPrimary = Object.prototype.hasOwnProperty.call(EVENT_MENU_CATEGORY_ICONS, categoryId);
    var svgHtml = EVENT_MENU_CATEGORY_ICONS[categoryId] || EVENT_MENU_EVENT_ICONS[categoryId] || EVENT_MENU_EVENT_ICONS.vehicle;
    var primaryClass = isPrimary ? ' event-menu-category-icon--primary' : '';
    return '<span class="event-menu-category-icon event-menu-category-icon--inline' + primaryClass + '" aria-hidden="true">' + svgHtml + '</span>';
  }

  function syncEventMenuBackButton(mode) {
    var modal = DOM.eventMenuModal;
    var backBtn = modal ? modal.querySelector('.universal-back-btn') : null;
    if (!backBtn) return;
    var labelSpan = backBtn.querySelector('.universal-back-label');
    if (mode === 'items') {
      if (labelSpan) labelSpan.textContent = 'Olay Ekle';
      backBtn.title = 'Olay Ekle kategorilerine dön';
      backBtn.onclick = function(e) {
        e.stopPropagation();
        e.preventDefault();
        if (Date.now() < eventMenuRenderState.backGuardUntil) return;
        renderEventMenuCategoryRoot();
      };
      return;
    }
    if (labelSpan) labelSpan.textContent = 'Taşıt Detay';
    backBtn.title = "Taşıt Detay'a dön";
    backBtn.onclick = function(e) {
      e.stopPropagation();
      if (typeof window.backToVehicleDetail === 'function') window.backToVehicleDetail();
    };
  }

  function syncEventMenuHeaderTitle(title) {
    var modal = DOM.eventMenuModal;
    var titleEl = modal ? modal.querySelector('.modal-header h2') : null;
    var nextTitle = title || 'OLAY EKLE';
    try {
      nextTitle = String(nextTitle).toLocaleUpperCase('tr-TR');
    } catch (e) {
      nextTitle = String(nextTitle).toUpperCase();
    }
    if (titleEl) titleEl.textContent = nextTitle;
  }

  function getEventMenuRowSizes(count) {
    if (count <= 0) return [];
    if (count === 1) return [1];
    if (count === 2) return [2];
    if (count === 3) return [1, 2];
    if (count === 5) return [1, 2, 2];
    var rows = [];
    var remaining = count;
    while (remaining > 0) {
      if (remaining === 3) {
        rows.push(1, 2);
        break;
      }
      if (remaining === 1) {
        rows.push(1);
        break;
      }
      rows.push(2);
      remaining -= 2;
    }
    return rows;
  }

  function buildEventMenuPickerHtml(cardHtmlList) {
    var rowSizes = getEventMenuRowSizes(cardHtmlList.length);
    var html = '<div class="event-menu-picker">';
    var index = 0;
    rowSizes.forEach(function(size) {
      var rowCards = cardHtmlList.slice(index, index + size);
      index += size;
      if (!rowCards.length) return;
      var rowClass = 'event-menu-row';
      if (size === 1) {
        rowClass += ' event-menu-row-single event-menu-row-one';
      } else {
        rowClass += ' event-menu-row-pair';
      }
      html += '<div class="' + rowClass + '">' + rowCards.join('') + '</div>';
    });
    html += '</div>';
    return html;
  }

  function renderEventMenuCategoryRoot() {
    var menuList = DOM.eventMenuList;
    if (!menuList) return;
    eventMenuRenderState.currentCategoryId = '';
    syncEventMenuBackButton('root');
    syncEventMenuHeaderTitle('OLAY EKLE');
    menuList.classList.add('event-menu-list--categories');
    menuList.classList.remove('event-menu-list--items');
    var vehicle = eventMenuRenderState.vehicle;
    var cardsHtml = eventMenuRenderState.groups.map(function(group) {
      var statusClass = getEventMenuCardStatusClass(getEventMenuCategoryStatusLevel(vehicle, group.ids));
      return '<button type="button" class="event-menu-category-card' + statusClass + '" data-event-category="' + escapeAttr(group.id) + '">' +
        getEventMenuCategoryIconHtml(group.id) +
        '<span class="event-menu-category-title">' + escapeHtml(group.title) + '</span>' +
        '</button>';
    });
    menuList.innerHTML = buildEventMenuPickerHtml(cardsHtml);
  }

  function renderEventMenuCategoryItems(categoryId) {
    var menuList = DOM.eventMenuList;
    if (!menuList) return;
    var group = eventMenuRenderState.groups.find(function(item) {
      return item.id === categoryId;
    });
    if (!group) return;
    eventMenuRenderState.currentCategoryId = categoryId;
    menuList.classList.remove('event-menu-list--categories');
    menuList.classList.add('event-menu-list--items');
    syncEventMenuBackButton('items');
    syncEventMenuHeaderTitle(group.title);
    var vehicle = eventMenuRenderState.vehicle;
    var cardsHtml = group.ids.map(function(eventId) {
      var isDanger = eventId === 'kaza' || eventId === 'satis' || eventId === 'ceza';
      var dangerClass = isDanger ? ' event-menu-card--danger' : '';
      var statusClass = getEventMenuCardStatusClass(getEventMenuItemStatusLevel(vehicle, eventId));
      return '<button type="button" class="event-menu-card' + dangerClass + statusClass + '" data-event-id="' + eventId + '" data-vehicle-id="' + escapeAttr(eventMenuRenderState.vehicleId) + '">' +
        getEventMenuCategoryIconHtml(eventId) +
        '<span class="event-menu-card-title">' + escapeHtml(eventMenuRenderState.labels[eventId] || eventId) + '</span>' +
        '</button>';
    });
    menuList.innerHTML = buildEventMenuPickerHtml(cardsHtml);
    if (document.activeElement && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
  }

  // Olay menü listesi: delegation (her butona ayrı onclick yerine tek listener)
  if (DOM.eventMenuList && !DOM.eventMenuList._eventDelegationBound) {
    DOM.eventMenuList._eventDelegationBound = true;
    DOM.eventMenuList.addEventListener('click', function(e) {
      var categoryBtn = e.target.closest('button[data-event-category]');
      if (categoryBtn) {
        e.stopPropagation();
        e.preventDefault();
        renderEventMenuCategoryItems(categoryBtn.getAttribute('data-event-category'));
        return;
      }
      var btn = e.target.closest('button[data-event-id]');
      if (!btn) return;
      e.stopPropagation();
      e.preventDefault();
      var eventId = btn.getAttribute('data-event-id');
      var vehicleId = btn.getAttribute('data-vehicle-id') || window.currentDetailVehicleId || '';
      if (eventId && typeof window.openEventModal === 'function') {
        window.openEventModal(eventId, vehicleId);
      }
    });
  }

  // Şanzıman dropdown: delegation (her option'a ayrı listener yerine tek listener)
  if (DOM.vehiclesModalContainer && !DOM.vehiclesModalContainer._transmissionDelegationBound) {
    DOM.vehiclesModalContainer._transmissionDelegationBound = true;
    DOM.vehiclesModalContainer.addEventListener('click', function(e) {
      var btn = e.target.closest('.v-transmission-option');
      if (!btn) return;
      var val = btn.getAttribute('data-value') || '';
      setTransmissionFilter(val);
      var dd = getVTransmissionDropdown();
      if (dd) {
        var opts = dd.querySelectorAll('.v-transmission-option');
        var labels = { '': 'Tümü', 'otomatik': 'Otomatik', 'manuel': 'Manuel' };
        opts.forEach(function(b) {
          var v = b.getAttribute('data-value') || '';
          b.classList.toggle('active', v === val);
          b.textContent = (v === val ? '✓ ' : '') + labels[v];
        });
      }
      closeTransmissionMenu();
      var _inp = getVSearchInput();
      var _val = _inp ? _inp.value : '';
      if (searchMode === 'local') {
        renderVehicles(_val);
      } else {
        handleSearch(_val);
      }
    });
  }

  // Mobil: pencere boyutu değişince başlık font-size tekrar hesaplansın (debounce)
  if (modalContent && !modalContent._headerResizeBound) {
    modalContent._headerResizeBound = true;
    var onResize = window.debounce ? window.debounce(function () {
      if (window.innerWidth <= 640 && modalContent.querySelector('.list-header-row')) {
        applyMobileListHeaderFontSize(modalContent);
      }
    }, 150) : function () {
      if (window.innerWidth <= 640 && modalContent.querySelector('.list-header-row')) {
        applyMobileListHeaderFontSize(modalContent);
      }
    };
    window.addEventListener('resize', onResize);
  }

  // Toolbar: header ile modal-body arasında (scroll dışı). modal-body içinde sticky olunca
  // iOS PWA'da şube kartı üst çerçevesi overflow ile kesiliyordu.
  function ensureToolbar() {
    const modal = DOM.vehiclesModal;
    const header = DOM.vehiclesModalHeader;
    const modalBody = modal ? modal.querySelector('.modal-body') : null;

    if (!modal || !header || !modalBody) return { toolbar: null };

    let toolbar = modal.querySelector('.vehicles-toolbar');
    if (!toolbar) {
      toolbar = document.createElement('div');
      toolbar.className = 'vehicles-toolbar';
    }

    if (toolbar.parentElement !== header.parentElement || toolbar.previousElementSibling !== header || toolbar.nextElementSibling !== modalBody) {
      header.after(toolbar);
    }

    return { toolbar };
  }

  function getSingleVisibleVehicleBranch() {
    const branches = readBranches();
    return branches.length === 1 ? branches[0] : null;
  }

  window.goBackToVehiclesDashboard = function() {
    isAutoSingleBranchVehiclesView = false;
    renderBranchDashboard(false, { allowSingleBranchBypass: false });
  };

  // --- ANA GİRİŞ ---
  window.openVehiclesView = function() {
    loadVehicleColumnOrder();

    const modal = DOM.vehiclesModal;
    const content = DOM.vehiclesModalContent;
    if (modal) {
      setVehiclesDetailUnderlay(false);
      modal.style.display = 'flex';
      requestAnimationFrame(() => modal.classList.add('active'));
      ensureToolbar();
      currentView = 'dashboard';
      isAutoSingleBranchVehiclesView = false;
      updateToolbar('dashboard');
    }

    const isDataLoaded = !!window.__medisaDataLoaded;
    const localVehicles = readVehicles();
    const hasLocalData = Array.isArray(localVehicles) && localVehicles.length > 0;

    // SADECE HİÇ VERİ YOKSA (Sıfır Kurulum) YÜKLEME EKRANI GÖSTER
    if (!isDataLoaded && !hasLocalData && typeof window.loadDataFromServer === 'function') {
      if (content) {
        content.innerHTML = `
          <div class="vehicles-loading-state" style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:200px; color:#888;">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spin-animation" style="margin-bottom:12px; animation: spin 1s linear infinite;"><circle cx="12" cy="12" r="10" stroke-dasharray="31.4 31.4" stroke-linecap="round"></circle></svg>
            <span>Veriler sunucudan alınıyor...</span>
          </div>`;
        content.dataset.renderScope = 'loading';
        content.dataset.renderSignature = 'loading';
        syncVehiclesListModeClass(false);
      }

      // Varsa arkaplandaki logoyu loading sırasında gizle (görsel iyileştirme)
      if (DOM.vehiclesModalContainer) DOM.vehiclesModalContainer.classList.add('hide-marker');

      window.loadDataFromServer(false).then(function() {
        if (DOM.vehiclesModalContainer) DOM.vehiclesModalContainer.classList.remove('hide-marker');
        const m = DOM.vehiclesModal;
        if (m && m.classList.contains('active')) {
          if (currentView === 'dashboard') renderBranchDashboard(true);
          else renderVehicles(getVSearchInput()?.value || '');
        }
        if (typeof window.updateNotifications === 'function') {
          window.updateNotifications();
        }
      }).catch(function() {
        if (DOM.vehiclesModalContainer) DOM.vehiclesModalContainer.classList.remove('hide-marker');
        if (content) {
          content.innerHTML = '<div style="text-align:center; padding:24px; color:#d40000">Veri yüklenemedi. Lütfen internet bağlantınızı kontrol edin.</div>';
          content.dataset.renderScope = 'loading-error';
          content.dataset.renderSignature = 'loading-error';
          syncVehiclesListModeClass(false);
        }
      });
      return;
    }

    // LOCAL VERİ VARSA VE SUNUCU GÜNCELLENİYORSA ARKA PLANDA SESSİZCE ÇALIŞTIR
    if ((!isDataLoaded || window.__medisaDataLoading) && typeof window.loadDataFromServer === 'function' && !window.__medisaBackgroundSyncing) {
      window.__medisaBackgroundSyncing = true; // Çifte isteği engelle

      window.loadDataFromServer(false).then(function() {
        window.__medisaBackgroundSyncing = false;
        const m = DOM.vehiclesModal;
        if (m && m.classList.contains('active')) {
          // Yeni taze veri inince ekranı hissettirmeden yenile
          if (currentView === 'dashboard') renderBranchDashboard(true);
          else renderVehicles(getVSearchInput()?.value || '');
        }
        if (typeof window.updateNotifications === 'function') {
          window.updateNotifications();
        }
      }).catch(function() {
        window.__medisaBackgroundSyncing = false;
      });
    }

    // BEKLEMEDEN ANINDA MEVCUT VERİYLE EKRANI ÇİZ!
    // Modal her açıldığında önce şube seçim ekranı (dashboard) gösterilsin; filtre butonu sadece şube seçildikten sonra görünsün.
    renderBranchDashboard(true);
  };

  window.closeVehiclesModal = function(event) {
    // Event propagation'ı durdur (overlay click'i engelle)
    if (event) {
      event.stopPropagation();
      event.preventDefault();
    }

    const modal = DOM.vehiclesModal;
    if (modal) {
      setVehiclesDetailUnderlay(false);
      resetModalState(modal);
      if (typeof window.markModalClosing === 'function') window.markModalClosing(modal);
      modal.classList.remove('active');
      setTimeout(() => {
        modal.style.display = 'none';
        if (typeof window.clearModalClosing === 'function') window.clearModalClosing(modal);
        closeSearchBox(true);
        syncVehiclesListModeClass(false);
        // Taşıtlar ekranı tamamen kapandı: liste bağlamı (arşiv/şube/arama) burada biter.
        // Böylece bildirimden açılan detayın geri oku eski bir arşiv/şube hedefine sapmaz.
        lastListContext = null;
        setTransmissionFilter('');
        // X butonu sadece modalı kapatır, geri gitme işlemi yapmaz
        // Geri butonları zaten mevcut
        // renderBranchDashboard() çağrılmaz
      }, 300);
    }
    return false;
  };

  // --- TOOLBAR YÖNETİMİ ---
  /**
   * Toolbar içeriğini mode'a göre dinamik olarak günceller
   *
   * @param {string} mode - 'dashboard' | 'detail' (görünüm modu)
   * @param {string} [title=''] - Detail modunda gösterilecek şube/başlık adı
   *
   * Mantık:
   * - Dashboard modu: Sağda Genel Arama + Arşiv butonları
   * - Detail modu: Solda Geri butonu + başlık, Sağda Yerel Arama/Filtre/Görünüm butonları
   *
   * Toolbar içeriği HTML olarak innerHTML'e set edilir
   */
  function updateToolbar(mode, title = '') {
    const { toolbar } = ensureToolbar();
    if (!toolbar) return;
    const vehicleSearchFieldHtml = ''
      + '<div class="v-search-field">'
      + '<input type="text" id="v-search-input" class="v-search-input" placeholder="Plaka, marka, kullan\u0131c\u0131 ara..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="handleSearch(this.value);syncVehicleSearchClear()">'
      + '<button type="button" class="v-search-clear" onmousedown="event.preventDefault()" onclick="clearVehicleSearch(event)" aria-label="Aramay\u0131 temizle" title="Temizle">\u00D7</button>'
      + '</div>';

    if (mode === 'dashboard') {
        // DASHBOARD MODU: Sağda Genel Arama, Şanzıman filtresi ve Arşiv (filtre butonu yok)
        toolbar.innerHTML = `
            <div class="vt-left"></div>
            <div class="vt-right">
                <div id="v-search-container" class="v-search-container">
                    ${vehicleSearchFieldHtml}
                </div>
                <button class="vt-icon-btn search-toggle-btn" onclick="toggleSearchBox('global')" title="Genel Arama">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>
                </button>
                <div class="v-transmission-wrap">
                    <button type="button" class="vt-icon-btn v-transmission-btn" onclick="toggleTransmissionMenu(event)" title="\u015Eanz\u0131man tipi" aria-label="\u015Eanz\u0131man tipi">
                        <svg width="18" height="18" viewBox="0 0 20.54 21.99" xmlns="http://www.w3.org/2000/svg"><g transform="translate(-107.004,-166.832)"><path fill="currentColor" d="m 112.60032,188.78148 c -0.0256,-0.0273 -0.45199,-0.10191 -0.94757,-0.1658 -1.00413,-0.12944 -1.76325,-0.3714 -2.61428,-0.83327 -0.60697,-0.3294 -1.42327,-0.94066 -1.67886,-1.25715 -0.24607,-0.3047 -0.39492,-0.93627 -0.34676,-1.47131 0.0588,-0.65313 0.40257,-1.18851 1.06416,-1.65727 0.42671,-0.30234 0.53233,-0.43143 0.53275,-0.65118 0.001,-0.58859 0.20829,-1.06067 0.69682,-1.58801 0.2711,-0.29264 0.61074,-0.61367 0.75476,-0.71341 0.22266,-0.15421 0.26185,-0.25085 0.26185,-0.64578 0,-0.6564 0.30408,-1.2505 0.96856,-1.89238 0.6772,-0.65416 1.68052,-1.20789 2.64914,-1.46205 0.74747,-0.19613 0.81479,-0.2606 0.90601,-0.86768 0.0827,-0.55057 0.75544,-1.25924 1.28038,-1.34885 l 0.3852,-0.0658 v -1.04459 -1.0446 l -0.42049,-0.26304 c -0.93193,-0.58298 -1.36919,-1.51394 -1.2684,-2.70047 0.0787,-0.9269 0.75132,-1.85208 1.5617,-2.14823 0.46348,-0.16938 1.40296,-0.17188 1.85909,-0.005 0.45128,0.16516 1.09064,0.8283 1.3212,1.37035 0.20729,0.48735 0.24139,1.41667 0.0739,2.0135 -0.14208,0.5062 -0.64856,1.1355 -1.18295,1.4698 l -0.4205,0.26304 v 0.9986 0.99859 l 0.46673,0.16548 c 0.65969,0.2339 1.03079,0.64915 1.20006,1.34288 0.0767,0.31438 0.15784,0.5912 0.18028,0.61516 0.0224,0.024 0.37581,0.13516 0.78525,0.24713 1.14802,0.31393 2.01316,0.81253 2.71253,1.5633 0.69276,0.74366 0.83412,1.02672 0.84015,1.68222 0.004,0.43648 0.0369,0.49605 0.5042,0.91474 0.89187,0.799 1.1844,1.30079 1.20919,2.0742 0.008,0.24957 0.10008,0.36952 0.50722,0.66068 0.56645,0.40509 0.82954,0.71382 0.99011,1.1619 0.22508,0.62806 0.10975,1.58545 -0.24429,2.02798 -0.25087,0.31357 -1.06736,0.926 -1.67741,1.25818 -0.76119,0.41447 -1.64395,0.7082 -2.57019,0.85522 -0.74795,0.11871 -10.23927,0.24982 -10.33951,0.14282 z m 11.00764,-1.9907 c 1.0103,-0.27582 2.42651,-1.14038 2.42651,-1.48133 0,-0.17965 -0.44457,-0.61412 -0.78029,-0.76256 -0.23328,-0.10315 -0.3055,-0.0863 -0.57638,0.13401 -0.42551,0.34616 -1.39721,0.89061 -1.5895,0.89061 -0.0869,0 -0.19963,0.0445 -0.25052,0.0988 -0.21135,0.2256 -1.64301,0.30377 -5.56354,0.30377 -3.92052,0 -5.35218,-0.0782 -5.56353,-0.30377 -0.0509,-0.0543 -0.16362,-0.0988 -0.25052,-0.0988 -0.19229,0 -1.16399,-0.54445 -1.58951,-0.89061 -0.27087,-0.22036 -0.34309,-0.23716 -0.57637,-0.13401 -0.28526,0.12613 -0.7803,0.57408 -0.7803,0.70609 0,0.37349 1.96466,1.48453 2.95182,1.66928 0.13093,0.0245 2.74857,0.0508 5.81699,0.0584 5.29503,0.0131 5.61691,0.003 6.32514,-0.18988 z m -0.85857,-2.83357 c 0.73983,-0.37625 1.56517,-1.04986 1.56835,-1.28003 0.002,-0.11045 -0.17648,-0.37057 -0.39557,-0.57805 -0.41885,-0.39666 -0.50035,-0.39799 -0.88712,-0.0146 -0.32081,0.31802 -0.92008,0.65579 -1.61161,0.90835 -0.64685,0.23624 -0.72625,0.24083 -4.1655,0.24083 -3.33178,0 -3.53568,-0.0108 -4.10158,-0.21722 -0.69845,-0.25477 -1.30995,-0.61648 -1.72299,-1.01918 -0.1626,-0.15853 -0.31823,-0.28817 -0.34584,-0.2881 -0.13448,3.8e-4 -0.85956,0.78824 -0.85956,0.93399 0,0.29783 1.06234,1.07293 1.92113,1.40168 0.47644,0.18238 0.79667,0.19288 5.31558,0.17425 l 4.80861,-0.0198 z m -1.30853,-2.73338 c 0.58186,-0.33177 1.26092,-1.05572 1.26092,-1.34429 0,-0.50342 -1.42219,-1.60307 -2.30083,-1.77902 l -0.33705,-0.0675 -0.0527,0.54539 c -0.0643,0.66481 -0.33103,1.16688 -0.79931,1.50442 -0.34104,0.24581 -0.40427,0.2541 -1.93878,0.2541 -1.58521,0 -1.5865,-1.9e-4 -1.97402,-0.28685 -0.4415,-0.3266 -0.78619,-1.04961 -0.78619,-1.6491 v -0.37362 l -0.3512,0.0703 c -0.86017,0.17226 -2.31496,1.2742 -2.31496,1.75349 0,0.32344 1.0611,1.31622 1.59831,1.49541 0.36701,0.12242 1.10046,0.14597 4.01966,0.12908 3.51365,-0.0203 3.57723,-0.0244 3.97618,-0.25183 z m -3.04906,-2.58941 c 0.1148,-0.15606 -0.09,-2.57753 -0.23073,-2.72772 -0.0532,-0.0568 -0.46686,-0.0882 -0.94313,-0.0716 l -0.84829,0.0296 -0.0745,1.01642 c -0.041,0.55904 -0.10884,1.1326 -0.15082,1.27459 -0.15194,0.51395 0.0211,0.6058 1.14155,0.6058 0.69663,0 1.0416,-0.0396 1.1059,-0.12706 z m -0.43177,-8.51744 c 0.2573,-0.27466 0.28416,-0.35831 0.23661,-0.73675 -0.14496,-1.15367 -1.6699,-1.20492 -1.84026,-0.0618 -0.0463,0.31044 -0.009,0.42125 0.25113,0.7369 0.25542,0.31053 0.36769,0.37152 0.68392,0.37152 0.29475,0 0.44247,-0.0684 0.6686,-0.30983 z"/></g></svg>
                    </button>
                    <div id="v-transmission-dropdown" class="v-transmission-dropdown" role="menu" aria-hidden="true">
                        <button type="button" class="v-transmission-option${transmissionFilter === '' ? ' active' : ''}" data-value="" role="menuitem">${transmissionFilter === '' ? '\u2713 ' : ''}T\u00FCm\u00FC</button>
                        <button type="button" class="v-transmission-option${transmissionFilter === 'otomatik' ? ' active' : ''}" data-value="otomatik" role="menuitem">${transmissionFilter === 'otomatik' ? '✓ ' : ''}Otomatik</button>
                        <button type="button" class="v-transmission-option${transmissionFilter === 'manuel' ? ' active' : ''}" data-value="manuel" role="menuitem">${transmissionFilter === 'manuel' ? '✓ ' : ''}Manuel</button>
                    </div>
                </div>
                <button class="vt-icon-btn" onclick="openArchiveView()" title="Ar\u015Fiv">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="5" rx="1"></rect><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"></path><path d="M10 12h4"></path></svg>
                </button>
            </div>
        `;
    } else {
        // DETAY MODU: Solda Geri (hedef: şube seçim), Sağda Yerel Arama/Filtre/Görünüm
        const leftContent = isAutoSingleBranchVehiclesView ? '' : `
                <div class="universal-back-bar universal-back-bar--toolbar">
                    <button type="button" class="universal-back-btn" onclick="goBackToVehiclesDashboard()" aria-label="Şube Seçimi">
                        <svg class="back-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                        <span class="universal-back-label">Şube Seçimi</span>
                    </button>
                </div>
        `;
        toolbar.innerHTML = `
            <div class="vt-left">
                ${leftContent}
            </div>
            <div class="vt-right">
                <div id="v-search-container" class="v-search-container">
                    ${vehicleSearchFieldHtml}
                </div>
                <button class="vt-icon-btn search-toggle-btn" onclick="toggleSearchBox('local')" title="Ara">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.35-4.35"></path></svg>
                </button>
                <div class="v-transmission-wrap">
                    <button type="button" class="vt-icon-btn v-transmission-btn" onclick="toggleTransmissionMenu(event)" title="\u015Eanz\u0131man tipi" aria-label="\u015Eanz\u0131man tipi">
                        <svg width="18" height="18" viewBox="0 0 20.54 21.99" xmlns="http://www.w3.org/2000/svg"><g transform="translate(-107.004,-166.832)"><path fill="currentColor" d="m 112.60032,188.78148 c -0.0256,-0.0273 -0.45199,-0.10191 -0.94757,-0.1658 -1.00413,-0.12944 -1.76325,-0.3714 -2.61428,-0.83327 -0.60697,-0.3294 -1.42327,-0.94066 -1.67886,-1.25715 -0.24607,-0.3047 -0.39492,-0.93627 -0.34676,-1.47131 0.0588,-0.65313 0.40257,-1.18851 1.06416,-1.65727 0.42671,-0.30234 0.53233,-0.43143 0.53275,-0.65118 0.001,-0.58859 0.20829,-1.06067 0.69682,-1.58801 0.2711,-0.29264 0.61074,-0.61367 0.75476,-0.71341 0.22266,-0.15421 0.26185,-0.25085 0.26185,-0.64578 0,-0.6564 0.30408,-1.2505 0.96856,-1.89238 0.6772,-0.65416 1.68052,-1.20789 2.64914,-1.46205 0.74747,-0.19613 0.81479,-0.2606 0.90601,-0.86768 0.0827,-0.55057 0.75544,-1.25924 1.28038,-1.34885 l 0.3852,-0.0658 v -1.04459 -1.0446 l -0.42049,-0.26304 c -0.93193,-0.58298 -1.36919,-1.51394 -1.2684,-2.70047 0.0787,-0.9269 0.75132,-1.85208 1.5617,-2.14823 0.46348,-0.16938 1.40296,-0.17188 1.85909,-0.005 0.45128,0.16516 1.09064,0.8283 1.3212,1.37035 0.20729,0.48735 0.24139,1.41667 0.0739,2.0135 -0.14208,0.5062 -0.64856,1.1355 -1.18295,1.4698 l -0.4205,0.26304 v 0.9986 0.99859 l 0.46673,0.16548 c 0.65969,0.2339 1.03079,0.64915 1.20006,1.34288 0.0767,0.31438 0.15784,0.5912 0.18028,0.61516 0.0224,0.024 0.37581,0.13516 0.78525,0.24713 1.14802,0.31393 2.01316,0.81253 2.71253,1.5633 0.69276,0.74366 0.83412,1.02672 0.84015,1.68222 0.004,0.43648 0.0369,0.49605 0.5042,0.91474 0.89187,0.799 1.1844,1.30079 1.20919,2.0742 0.008,0.24957 0.10008,0.36952 0.50722,0.66068 0.56645,0.40509 0.82954,0.71382 0.99011,1.1619 0.22508,0.62806 0.10975,1.58545 -0.24429,2.02798 -0.25087,0.31357 -1.06736,0.926 -1.67741,1.25818 -0.76119,0.41447 -1.64395,0.7082 -2.57019,0.85522 -0.74795,0.11871 -10.23927,0.24982 -10.33951,0.14282 z m 11.00764,-1.9907 c 1.0103,-0.27582 2.42651,-1.14038 2.42651,-1.48133 0,-0.17965 -0.44457,-0.61412 -0.78029,-0.76256 -0.23328,-0.10315 -0.3055,-0.0863 -0.57638,0.13401 -0.42551,0.34616 -1.39721,0.89061 -1.5895,0.89061 -0.0869,0 -0.19963,0.0445 -0.25052,0.0988 -0.21135,0.2256 -1.64301,0.30377 -5.56354,0.30377 -3.92052,0 -5.35218,-0.0782 -5.56353,-0.30377 -0.0509,-0.0543 -0.16362,-0.0988 -0.25052,-0.0988 -0.19229,0 -1.16399,-0.54445 -1.58951,-0.89061 -0.27087,-0.22036 -0.34309,-0.23716 -0.57637,-0.13401 -0.28526,0.12613 -0.7803,0.57408 -0.7803,0.70609 0,0.37349 1.96466,1.48453 2.95182,1.66928 0.13093,0.0245 2.74857,0.0508 5.81699,0.0584 5.29503,0.0131 5.61691,0.003 6.32514,-0.18988 z m -0.85857,-2.83357 c 0.73983,-0.37625 1.56517,-1.04986 1.56835,-1.28003 0.002,-0.11045 -0.17648,-0.37057 -0.39557,-0.57805 -0.41885,-0.39666 -0.50035,-0.39799 -0.88712,-0.0146 -0.32081,0.31802 -0.92008,0.65579 -1.61161,0.90835 -0.64685,0.23624 -0.72625,0.24083 -4.1655,0.24083 -3.33178,0 -3.53568,-0.0108 -4.10158,-0.21722 -0.69845,-0.25477 -1.30995,-0.61648 -1.72299,-1.01918 -0.1626,-0.15853 -0.31823,-0.28817 -0.34584,-0.2881 -0.13448,3.8e-4 -0.85956,0.78824 -0.85956,0.93399 0,0.29783 1.06234,1.07293 1.92113,1.40168 0.47644,0.18238 0.79667,0.19288 5.31558,0.17425 l 4.80861,-0.0198 z m -1.30853,-2.73338 c 0.58186,-0.33177 1.26092,-1.05572 1.26092,-1.34429 0,-0.50342 -1.42219,-1.60307 -2.30083,-1.77902 l -0.33705,-0.0675 -0.0527,0.54539 c -0.0643,0.66481 -0.33103,1.16688 -0.79931,1.50442 -0.34104,0.24581 -0.40427,0.2541 -1.93878,0.2541 -1.58521,0 -1.5865,-1.9e-4 -1.97402,-0.28685 -0.4415,-0.3266 -0.78619,-1.04961 -0.78619,-1.6491 v -0.37362 l -0.3512,0.0703 c -0.86017,0.17226 -2.31496,1.2742 -2.31496,1.75349 0,0.32344 1.0611,1.31622 1.59831,1.49541 0.36701,0.12242 1.10046,0.14597 4.01966,0.12908 3.51365,-0.0203 3.57723,-0.0244 3.97618,-0.25183 z m -3.04906,-2.58941 c 0.1148,-0.15606 -0.09,-2.57753 -0.23073,-2.72772 -0.0532,-0.0568 -0.46686,-0.0882 -0.94313,-0.0716 l -0.84829,0.0296 -0.0745,1.01642 c -0.041,0.55904 -0.10884,1.1326 -0.15082,1.27459 -0.15194,0.51395 0.0211,0.6058 1.14155,0.6058 0.69663,0 1.0416,-0.0396 1.1059,-0.12706 z m -0.43177,-8.51744 c 0.2573,-0.27466 0.28416,-0.35831 0.23661,-0.73675 -0.14496,-1.15367 -1.6699,-1.20492 -1.84026,-0.0618 -0.0463,0.31044 -0.009,0.42125 0.25113,0.7369 0.25542,0.31053 0.36769,0.37152 0.68392,0.37152 0.29475,0 0.44247,-0.0684 0.6686,-0.30983 z"/></g></svg>
                    </button>
                    <div id="v-transmission-dropdown" class="v-transmission-dropdown" role="menu" aria-hidden="true">
                        <button type="button" class="v-transmission-option${transmissionFilter === '' ? ' active' : ''}" data-value="" role="menuitem">${transmissionFilter === '' ? '\u2713 ' : ''}T\u00FCm\u00FC</button>
                        <button type="button" class="v-transmission-option${transmissionFilter === 'otomatik' ? ' active' : ''}" data-value="otomatik" role="menuitem">${transmissionFilter === 'otomatik' ? '✓ ' : ''}Otomatik</button>
                        <button type="button" class="v-transmission-option${transmissionFilter === 'manuel' ? ' active' : ''}" data-value="manuel" role="menuitem">${transmissionFilter === 'manuel' ? '✓ ' : ''}Manuel</button>
                    </div>
                </div>
                <button class="vt-icon-btn" onclick="toggleViewMode()" title="Görünüm">
                    ${viewMode === 'card'
                        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>'
                        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>'
                    }
                </button>
            </div>
        `;
    }
  }

  /**
   * Genel arama sonuçlarında (search-global) sol geri oku şube seçimine bağlar.
   * updateToolbar çağırmaz: arama input focus/value korunur.
   * Detay geri oku (Arama Sonuçları) ile karışmaz; bu ok yalnızca liste toolbar'ındadır.
   */
  function syncSearchResultsToolbarBack() {
    const { toolbar } = ensureToolbar();
    if (!toolbar) return;
    const left = toolbar.querySelector('.vt-left');
    if (!left) return;
    const isSearch = !!(DOM.vehiclesModalContent && DOM.vehiclesModalContent.dataset.renderScope === 'search-global');
    if (!isSearch) {
      if (left.querySelector('.universal-back-bar')) left.innerHTML = '';
      return;
    }
    if (left.querySelector('.universal-back-btn')) return;
    left.innerHTML = `
                <div class="universal-back-bar universal-back-bar--toolbar">
                    <button type="button" class="universal-back-btn" onclick="goBackToVehiclesDashboard()" aria-label="Şube Seçimi">
                        <svg class="back-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
                        <span class="universal-back-label">Şube Seçimi</span>
                    </button>
                </div>
        `;
  }

  // --- 1. DASHBOARD RENDER ---
  /**
   * Ana şube dashboard grid'ini render eder
   *
   * Render mantığı:
   * 1. "TÜMÜ" kartı eklenir (tüm taşıtları gösterir)
   * 2. Her şube için kart oluşturulur (şube adı + taşıt sayısı)
   * 3. Tahsis edilmemiş taşıt varsa "Tahsis Edilmemiş" kartı eklenir
   * 4. Grid kolon sayısı dinamik ayarlanır (kart sayısına göre)
   *
   * Grid kolon stratejisi:
   * - 1 kart: 1 kolon
   * - 2 kart: 2 kolon
   * - 3+ kart: Mobil 4 kolon, Desktop 5 kolon
   */
  window.renderBranchDashboard = function(forceRender = false, options = {}) {
    currentView = 'dashboard';
    activeBranchId = null;
    // Şube seçim ekranı liste bağlamının gerçek sonudur: arşiv/şube/arama hedefi burada sıfırlanır.
    // Tek şube otomatik geçişi hemen ardından yeni bağlam kurar.
    // Liste bitti: şanzıman filtresi de owner setTransmissionFilter ile düşer; yeni genel aramaya sızmaz.
    // Şube/arşiv ↔ detay turunda renderBranchDashboard çağrılmaz, filtre korunur.
    const keepSearchOpen = options.keepSearchOpen === true;
    lastListContext = null;
    if (!keepSearchOpen) {
      setTransmissionFilter('');
      closeSearchBox(true);
      updateToolbar('dashboard');
    }

    const branches = readBranches();
    const allowSingleBranchBypass = options.allowSingleBranchBypass !== false && !keepSearchOpen;
    const singleVisibleBranch = allowSingleBranchBypass ? getSingleVisibleVehicleBranch() : null;
    if (singleVisibleBranch) {
      openBranchList(singleVisibleBranch.id, singleVisibleBranch.name, { autoSingleBranch: true });
      return;
    }
    isAutoSingleBranchVehiclesView = false;

    const vehicles = readVehicles();
    const activeVehicles = vehicles.filter(v => v.satildiMi !== true);

    // Şube kartları için sayımlar (Map ile O(n))
    const countByBranch = new Map();
    let unassignedCount = 0;
    activeVehicles.forEach(v => {
      if (!v.branchId) {
        unassignedCount++;
      } else {
        const branchKey = String(v.branchId);
        countByBranch.set(branchKey, (countByBranch.get(branchKey) || 0) + 1);
      }
    });

    const isMobile = window.innerWidth <= 640;
    const branchSig = branches.map(function(branch) {
      const id = String(branch.id || '');
      const name = String(branch.name || '');
      const count = String(countByBranch.get(id) || 0);
      return id + ':' + name + ':' + count;
    }).join('|');
    const renderSignature = [
      'dashboard',
      isMobile ? 'mobile' : 'desktop',
      String(activeVehicles.length),
      String(unassignedCount),
      branchSig
    ].join('__');

    if (
      !forceRender &&
      modalContent &&
      modalContent.dataset.renderScope === 'dashboard' &&
      lastDashboardRenderSignature === renderSignature
    ) {
      syncVehiclesListModeClass(false);
      fitVehicleTextBoxes(modalContent);
      return;
    }

    // Grid HTML başlangıcı
    let html = '<div class="branch-grid">';

    // 1. "TÜMÜ" Kartı (Manuel) — sadece aktif (satılmamış) taşıtlar
    html += `
      <div class="branch-card all-card" data-branch-id="all" data-branch-name="Taşıtlar">
        <div class="branch-name">TÜMÜ</div>
        <div class="branch-count">${activeVehicles.length} Taşıt</div>
      </div>
    `;

    // 2. Şube kartları
    branches.forEach(branch => {
      html += createBranchCard(branch.id, branch.name, countByBranch.get(String(branch.id)) || 0);
    });

    // 3. Tahsis edilmemiş
    if (unassignedCount > 0) {
      html += createBranchCard('', 'Tahsis Edilmemiş', unassignedCount, true);
    }

    html += '</div>';
    modalContent.innerHTML = html;
    modalContent.dataset.renderScope = 'dashboard';
    modalContent.dataset.renderSignature = renderSignature;
    lastDashboardRenderSignature = renderSignature;
    syncVehiclesListModeClass(false);
    fitVehicleTextBoxes(modalContent);
    if (keepSearchOpen) {
      syncSearchResultsToolbarBack();
      syncVehicleSearchClear();
    }

    /* Layout flex ile; kolon sayısı .branch-card width/flex ile belirlenir */
  };
  function createBranchCard(id, name, count, isUnassigned = false) {
    const unassignedClass = isUnassigned ? ' unassigned-branch-card' : '';
    const safeId = (id || '').replace(/"/g, '&quot;');
    const safeName = escapeHtml(String(name || '').toLocaleUpperCase('tr-TR'));
    return `
      <div class="branch-card${unassignedClass}" data-branch-id="${safeId}" data-branch-name="${safeName}">
        <div class="branch-name" title="${safeName}">${safeName}</div>
        <div class="branch-count">${count} Taşıt</div>
      </div>
    `;
  }

  // --- 2. LİSTE RENDER (Şube Detayı) ---
  window.openBranchList = function(branchId, branchName, options = {}) {
    currentView = 'list';
    /* Varsayılan görünüm: tüm taşıtlar, şube ve tahsis edilmemiş listeleri liste (dar tablo) olarak açılır.
       Detaydan geri dönüşte options.viewMode ile kart/liste korunur. */
    viewMode = (options.viewMode === 'card' || options.viewMode === 'list') ? options.viewMode : 'list';
    activeBranchId = branchId; // 'all', '', veya 'id'
    /* Arama metni bağlamla taşınır: detaydan geri dönüşte son arama korunur. */
    const restoredQuery = (typeof options.query === 'string') ? options.query : '';
    lastListContext = { mode: 'branch', branchId: branchId, branchName: branchName, query: restoredQuery, viewMode: viewMode };
    isAutoSingleBranchVehiclesView = options.autoSingleBranch === true;
    invalidateVehicleListRenderCache();
    closeSearchBox(true);
    const displayTitle = branchId === 'all'
      ? (typeof toTitleCase === 'function' ? toTitleCase(branchName) : branchName)
      : ((typeof toTitleCase === 'function' ? toTitleCase(branchName) : branchName) + ' Taşıtlar');
    updateToolbar('detail', displayTitle);
    restoreVehicleSearchBoxValue(restoredQuery);

    renderVehicles(restoredQuery);
  };

  /**
   * Arşiv görünümünü açar (satildiMi === true olan taşıtları listeler).
   * Toolbar'da "Geri" ile dashboard'a dönülür.
   */
  window.openArchiveView = function(options = {}) {
    currentView = 'list';
    viewMode = (options.viewMode === 'card' || options.viewMode === 'list') ? options.viewMode : 'list';
    activeBranchId = '__archive__';
    const restoredQuery = (typeof options.query === 'string') ? options.query : '';
    lastListContext = { mode: 'archive', query: restoredQuery, viewMode: viewMode };
    isAutoSingleBranchVehiclesView = false;
    invalidateVehicleListRenderCache();
    closeSearchBox(true);
    updateToolbar('detail', 'Arşiv');
    restoreVehicleSearchBoxValue(restoredQuery);
    renderVehicles(restoredQuery);
  };

  /**
   * Genel arama sonuç ekranı (mevcut renderScope='search-global' kontratı korunur).
   * Detaydan geri dönüşte aynı sorgu ve filtrelerle yeniden çizilir.
   * currentView='dashboard' bilinçli korunur: genel aramada toolbar dashboard kontratındadır
   * ve closeSearchBox'ın search-global → renderBranchDashboard sözleşmesi buna bağlıdır.
   * Toolbar burada yeniden kurulmaz; dashboard toolbar'ı arama girdisini elinde tutar (focus korunur).
   */
  function applyVehicleSearchResults(query) {
    const rawQuery = (query == null) ? '' : String(query);
    currentView = 'dashboard';
    activeBranchId = 'all';
    viewMode = 'list';
    lastListContext = { mode: 'search', branchId: 'all', query: rawQuery, viewMode: 'list' };
    renderVehicles(rawQuery);
    if (DOM.vehiclesModalContent) DOM.vehiclesModalContent.dataset.renderScope = 'search-global';
    syncVehiclesListModeClass(true);
    restoreVehicleSearchBoxValue(rawQuery);
    syncSearchResultsToolbarBack();
  }

  /** Taşıt listesini şube/arama/filtre/sıralamadan sonra kart veya liste olarak render eder. @param {string} [query] Opsiyonel metin araması */
  function renderVehicles(query = '') {
    try {
      const listContainer = DOM.vehiclesModalContent;
      if (!listContainer) return;
      bumpVehicleRenderMetric('renderCalls');
      loadVehicleColumnOrder(); // Sütun sıralamasını yükle
      // Veri Çek
      let vehicles = readVehicles();
      if (!Array.isArray(vehicles)) return;
      const lookupMaps = getCachedVehicleLookupMaps();
      const branchMap = lookupMaps.branchMap || {};
      const userMap = lookupMaps.userMap || {};

    // 1. Arşiv veya Şube Filtresi
    bumpVehicleRenderMetric('filterRuns');
    if (activeBranchId === '__archive__') {
        vehicles = vehicles.filter(v => v.satildiMi === true);
    } else {
        // Şube filtresi
        if (activeBranchId === 'all') {
            // Filtre yok
        } else if (activeBranchId === '') {
            vehicles = vehicles.filter(v => !v.branchId);
        } else {
            vehicles = vehicles.filter(v => String(v.branchId) === String(activeBranchId));
        }
        // Normal listelerde satılanları gösterme
        vehicles = vehicles.filter(v => v.satildiMi !== true);
    }

    // 2. Metin Araması (plaka, marka/model, yıl, kullanıcı)
    if (query) {
        vehicles = vehicles.filter(v => vehicleMatchesSearchQuery(v, query));
    }

    // 2b. Şanzıman filtresi (Otomatik/Manuel)
    if (transmissionFilter) {
        vehicles = vehicles.filter(v => v.transmission === transmissionFilter);
    }

      // 3. Sıralama
      bumpVehicleRenderMetric('sortRuns');
      vehicles = applyFilter(vehicles);

      // Kırmızı tarih uyarısı olan satırlar (sigorta/kasko/muayene/egzoz) listenin üstünde sabit
      (function pinCriticalDateWarningsFirst(list) {
        if (!Array.isArray(list) || list.length < 2) return;
        function warnRank(v) {
          var c = getVehicleDateSeverityClass(v);
          if (c.indexOf('vehicle-date-warning-red') !== -1) return 0;
          return 1;
        }
        var tagged = list.map(function(v, i) { return { v: v, i: i }; });
        tagged.sort(function(A, B) {
          var ra = warnRank(A.v);
          var rb = warnRank(B.v);
          if (ra !== rb) return ra - rb;
          return A.i - B.i;
        });
        for (var ti = 0; ti < tagged.length; ti++) {
          list[ti] = tagged[ti].v;
        }
      })(vehicles);

      // Şube seçiliyken liste görünümünde şube sütunu gösterilmez
      const safeColumnOrder = Array.isArray(vehicleColumnOrder) ? vehicleColumnOrder : ['year', 'plate', 'brand', 'km', 'type', 'transmission', 'user', 'branch'];
      const displayColumnOrder = (activeBranchId === 'all' || activeBranchId === '__archive__') ? safeColumnOrder : safeColumnOrder.filter(function(k) { return k !== 'branch'; });
      const isMobileList = window.innerWidth <= 768;
      const isCompactHeader = window.innerWidth <= 640; /* dar ekranda kısa başlık etiketleri */
      // Mobil/tablet (≤768px): Taşıt Tipi + Şanzıman sütunlarını göstermiyoruz (yer kaplamasın)
      // Arşiv + mobil: Kullanıcı sütunu gösterilmez (masaüstü arşiv listesi aynı kalır)
      const listDisplayOrder = isMobileList
        ? displayColumnOrder.filter(function(k) {
            if (k === 'type' || k === 'transmission') return false;
            if (activeBranchId === '__archive__' && k === 'user') return false;
            return true;
          })
        : displayColumnOrder;

      const renderSignature = buildVehicleRenderSignature(query, listDisplayOrder);
      if (
        listContainer.dataset.renderScope === 'vehicles' &&
        lastVehiclesRenderSignature === renderSignature
      ) {
        bumpVehicleRenderMetric('renderSkips');
        var mSkip = ensureVehicleRenderMetrics();
        if (mSkip) {
          mSkip.lastSignature = renderSignature;
          mSkip.lastReason = 'unchanged-signature';
        }
        syncVehiclesListModeClass(viewMode === 'list');
        return;
      }

      cleanupVehicleColumnTouchDrag(listContainer);

      // 4. HTML – boş liste: liste görünümünde başlıkları koru, tek satırda mesaj göster
      if (vehicles.length === 0) {
          const emptyMsg = (activeBranchId === '__archive__') ? 'Arşivde kayıt bulunamadı.' : 'Kayıt bulunamadı.';
          if (viewMode === 'list') {
            loadVehicleColumnOrder();
            const gridStr = getVehicleColumnWidths(listDisplayOrder);
            const columnDefs = getVehicleListColumnDefs(isCompactHeader);
            let emptyHtml = '<div class="list-header-row" style="grid-template-columns: ' + gridStr + '">';
            listDisplayOrder.forEach(columnKey => {
              const def = columnDefs[columnKey];
              if (def) {
                let labelHtml = buildVehicleHeaderLabelStackHtml(def.label);
                emptyHtml += `<div class="list-cell ${def.class} sortable-header" data-col="${columnKey}">${labelHtml}</div>`;
              }
            });
            emptyHtml += '</div><div class="vehicles-list-scroll"><div class="view-list view-list-empty"><div class="list-item list-item-empty" style="grid-column: 1 / -1; justify-content: center; padding: 24px;"><span style="color:#666;">' + escapeHtml(emptyMsg) + '</span></div></div></div>';
            listContainer.innerHTML = emptyHtml;
            listContainer.dataset.renderScope = 'vehicles';
            listContainer.dataset.renderSignature = renderSignature;
            lastVehiclesRenderSignature = renderSignature;
            syncVehiclesListModeClass(true);
          } else {
            listContainer.innerHTML = `<div style="text-align:center; padding:40px; color:#666">${emptyMsg}</div>`;
            listContainer.dataset.renderScope = 'vehicles';
            listContainer.dataset.renderSignature = renderSignature;
            lastVehiclesRenderSignature = renderSignature;
            syncVehiclesListModeClass(false);
          }
          return;
      }

    const isAllView = (activeBranchId === 'all');
    const extraClass = (viewMode === 'list' && isAllView) ? ' is-all-view' : '';
    const isMobile = window.innerWidth <= 640;
      let html = '';
      const gridStr = viewMode === 'list' ? getVehicleColumnWidths(listDisplayOrder) : '';
      if (viewMode === 'list') {
        const getSortIcon = (column) => {
          if (sortColumn !== column) {
            return '<svg class="sort-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 9l4-4 4 4M8 15l4 4 4-4"/></svg>';
          }
          return sortDirection === 'asc'
            ? '<svg class="sort-icon active" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 9l4-4 4 4"/></svg>'
            : '<svg class="sort-icon active" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 15l4 4 4-4"/></svg>';
        };

        // Sütun başlık tanımları (≤640px: kısa etiket; masaüstü: tam kelime + CSS satır kırılması)
        const columnDefs = getVehicleListColumnDefs(isCompactHeader);
        html += '<div class="list-header-row" style="grid-template-columns: ' + gridStr + '">';
        // Sıralamaya göre sütun başlıklarını render et
        listDisplayOrder.forEach(columnKey => {
          const def = columnDefs[columnKey];
          if (def) {
            let labelHtml = buildVehicleHeaderLabelStackHtml(def.label);
            html += `
              <div class="list-cell ${def.class} sortable-header"
                   data-col="${columnKey}"
                   ${isMobile ? '' : 'draggable="true"'}
                   ondragstart="handleVehicleColumnDragStart(event, '${columnKey}')"
                   ondragover="handleVehicleColumnDragOver(event)"
                   ondrop="handleVehicleColumnDrop(event, '${columnKey}')"
                   ondragenter="handleVehicleColumnDragEnter(event)"
                   ondragleave="handleVehicleColumnDragLeave(event)"
                   ondragend="handleVehicleColumnDragEnd(event)"
                   onclick="handleColumnSort('${columnKey}')">
                ${labelHtml}${getSortIcon(columnKey)}
              </div>
            `;
          }
        });
        html += '</div>';
        html += '<div class="vehicles-list-scroll">';
      }
      html += `<div class="view-${viewMode}${extraClass}">` + vehicles.map(v => {
        const searchHits = getVehicleSearchFieldHits(v, query);

        // Plaka (1. satır - tek satır maksimum)
        const plate = v.plate || '-';

        // Marka/Model (2. satır - 2 satıra inebilir)
        const brandModel = v.brandModel || '-';

        // 3. satır: Arşivde satış tarihi, Tümü'de şube, şube görünümünde kullanıcı
        const isArchive = (activeBranchId === '__archive__');
        let thirdLine = '';
        if (isArchive) {
          thirdLine = v.satisTarihi ? `Satış: ${v.satisTarihi}` : '';
        } else if (activeBranchId === 'all') {
          thirdLine = branchMap[String(v.branchId)]?.name || '';
        } else {
          thirdLine = v.tahsisKisi || '';
        }
        const thirdLineDisplay = thirdLine ? (isArchive ? toTitleCase(thirdLine) : (activeBranchId === 'all' ? toTitleCase(thirdLine) : formatAdSoyad(thirdLine))) : '';
        const archiveStatusLabel = isArchive ? getVehicleArchiveStatusLabel(v) : '';
        const archiveStatusParen = archiveStatusLabel ? '(' + archiveStatusLabel + ')' : '';
        const satildiCardSpan = archiveStatusParen
          ? ' <span style="color:#d40000;font-size:12px;">' + escapeHtml(archiveStatusParen) + '</span>'
          : '';
        const satildiBrandLine = archiveStatusParen
          ? '<span class="archive-status-line">' + escapeHtml(archiveStatusParen) + '</span>'
          : '';

        // Tahsis edilmemiş taşıtlar için kırmızı class (liste ve kartta her zaman)
        const isUnassigned = !v.branchId;
        const unassignedClass = isUnassigned ? ' unassigned-vehicle-card' : '';
        const vehicleDateSeverityClass = getVehicleDateSeverityClass(v);

        if (viewMode === 'card') {
            // Üçüncü satır boşsa div'i render etme
            const plateCardHtml = buildPlateCellHtml(plate, query, searchHits.plate, vehicleDateSeverityClass);
            const brandCardHtml = maybeHighlightCell(formatBrandModel(brandModel), query, searchHits.brand, 'brand');
            let thirdInner = escapeHtml(thirdLineDisplay);
            if (
              thirdLineDisplay &&
              searchHits.user &&
              normalizeVehicleSearchText(query) &&
              !isArchive &&
              activeBranchId !== 'all'
            ) {
              thirdInner = highlightVehicleSearchText(thirdLineDisplay, query, 'user');
            }
            const thirdLineHtml = thirdLineDisplay
              ? `<div class="card-third-line" title="${escapeHtml(thirdLineDisplay)}">${thirdInner}</div>`
              : '';
            const vid = v.id != null ? String(v.id).replace(/"/g, '&quot;') : '';
            return `
              <div class="card${unassignedClass}${vehicleDateSeverityClass}" data-vehicle-id="${vid}" style="cursor:pointer">
                <div class="card-plate">${plateCardHtml}${satildiCardSpan}</div>
                <div class="card-brand-model" title="${escapeHtml(brandModel)}">${brandCardHtml}</div>
                ${thirdLineHtml}
              </div>
            `;
        } else {
            // Liste görünümü: Sıralamaya göre dinamik
            const kmValue = v.guncelKm || v.km;
            const kmLabel = kmValue ? formatNumber(kmValue) : '-';
            const vehicleTypeRaw = String(v.vehicleType || '-').trim();
            const vehicleTypeLabel = vehicleTypeRaw === '-'
              ? '-'
              : getVehicleTypeLabel(vehicleTypeRaw.toLowerCase());
            const transmissionLabel = getTransmissionShortLabel(v.transmission);
            const branchLabel = toTitleCase(branchMap[String(v.branchId)]?.name || 'Tahsis Edilmemiş');

            let cellHtml = '';
            listDisplayOrder.forEach(columnKey => {
              let cellContent = '';
              let cellClass = '';
              switch(columnKey) {
                case 'year':
                  cellContent = maybeHighlightCell(v.year || '-', query, searchHits.year, 'year');
                  cellClass = 'list-year';
                  break;
                case 'plate':
                  cellContent = buildPlateCellHtml(plate, query, searchHits.plate, vehicleDateSeverityClass);
                  cellClass = 'list-plate';
                  break;
                case 'brand':
                  if (isArchive) {
                    cellContent =
                      '<span class="archive-brand-main" title="' +
                      escapeHtml(formatBrandModel(brandModel)) +
                      '">' +
                      maybeHighlightCell(formatBrandModel(brandModel), query, searchHits.brand, 'brand') +
                      '</span>' +
                      satildiBrandLine;
                  } else {
                    cellContent = maybeHighlightCell(formatBrandModel(brandModel), query, searchHits.brand, 'brand');
                  }
                  cellClass = 'list-brand';
                  break;
                case 'km':
                  cellContent = escapeHtml(kmLabel);
                  cellClass = 'list-km';
                  break;
                case 'type':
                  cellContent = escapeHtml(vehicleTypeLabel);
                  cellClass = 'list-type';
                  break;
                case 'transmission':
                  cellContent = escapeHtml(transmissionLabel);
                  cellClass = 'list-transmission';
                  break;
                case 'user':
                  const assignedUser = v.assignedUserId ? userMap[String(v.assignedUserId)] : null;
                  const userNameRaw = assignedUser?.name || assignedUser?.isim || assignedUser?.fullName || v.tahsisKisi || '-';
                  cellContent = buildVehicleUserNameHtmlWithSearch(userNameRaw, query, searchHits.user);
                  cellClass = 'list-user';
                  break;
                case 'branch':
                  cellContent = escapeHtml(branchLabel);
                  cellClass = 'list-branch';
                  break;
              }
              if (cellClass) {
                cellHtml += `<div class="list-cell ${cellClass}">${cellContent}</div>`;
              }
            });

            const vid = v.id != null ? String(v.id).replace(/"/g, '&quot;') : '';
            const archiveRowClass = isArchive ? ' archive-vehicle-row' : '';
            return `
              <div class="list-item${unassignedClass}${archiveRowClass}${vehicleDateSeverityClass}" data-vehicle-id="${vid}" style="grid-template-columns: ${gridStr}; cursor:pointer">
                ${cellHtml}
              </div>
            `;
        }
    }).join('') + '</div>' + (viewMode === 'list' ? '</div>' : '') + '';

      // PERFORMANS: Browser'ın yerleşik C++ HTML parser'ını doğrudan kullanıyoruz.
      // Fragment ve tek tek node taşıma işlemi (Layout Thrashing) iptal edildi.
      bumpVehicleRenderMetric('domWrites');
      bumpVehicleRenderMetric('viewModelBuilds');
      listContainer.innerHTML = html;
      listContainer.dataset.renderScope = 'vehicles';
      listContainer.dataset.renderSignature = renderSignature;
      lastVehiclesRenderSignature = renderSignature;
      var mWrite = ensureVehicleRenderMetrics();
      if (mWrite) {
        mWrite.lastSignature = renderSignature;
        mWrite.lastReason = 'dom-write';
      }
      syncVehiclesListModeClass(viewMode === 'list');

      // Taşıt kartları için grid'i dinamik yap (sadece card view'da)
      if (viewMode === 'card') {
          const gridEl = listContainer.querySelector('.view-card');
          if (gridEl) {
              const totalCards = vehicles.length;
              const isMobile = window.innerWidth <= 640;
              let cols;
              if (totalCards === 1) {
                  cols = 1; // Tek kutu: 1 kolon
              } else if (totalCards === 2) {
                  cols = 2; // 2 kutu: 2 kolon
              } else {
                  cols = isMobile ? 3 : 4; // 3+ kutu: sabit kolon sayısı
              }
              gridEl.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
          }
      }

      // Mobil: başlıklar tek punto, en fazla 1pt küçülebilir (biri sığmazsa hepsi küçülür)
      if (viewMode === 'list' && window.innerWidth <= 640) {
          applyMobileListHeaderFontSize(listContainer);
      }
      // Liste: yalnız kullanıcı adı; Card: conditional fit batch.
      if (viewMode === 'list' || viewMode === 'card') {
          fitVehicleTextBoxes(listContainer);
      }

      // Mobil: sütun başlıklarına touch ile sürükle-bırak (yer değiştirme)
      if (viewMode === 'list') {
          attachVehicleColumnTouchListeners(listContainer);
      }
    } catch (error) {
      console.error('renderVehicles hatası:', error);
      const target = DOM.vehiclesModalContent;
      if (target) {
        target.innerHTML = '<div style="text-align:center; padding:40px; color:#666">Bir hata oluştu. Lütfen sayfayı yenileyin.</div>';
      }
      syncVehiclesListModeClass(false);
    }
  }

  // --- Taşıt Detay Göster (Kutuya tıklanınca) ---
  /**
   * Taşıt detay modal'ını açar ve seçili taşıtın bilgilerini gösterir
   *
   * @param {string} vehicleId - Gösterilecek taşıtın ID'si
   *
   * Mantık:
   * 1. Taşıt ID'si ile localStorage'dan taşıt bilgisini bul
   * 2. Bulunamazsa kullanıcıya uyarı göster
   * 3. vehicle-detail-modal'ı aç
   * 4. Plaka ve Marka/Model + Yıl bilgilerini modal içine yerleştir
   *
   * Not: Modal açma/kapama animasyonları CSS transition ile yönetilir
   */
  window.showVehicleDetail = function(vehicleId) {
    var requestGen = ++vehicleDetailRequestGeneration;

    const modal = DOM.vehicleDetailModal || document.getElementById('vehicle-detail-modal');
    if (!modal) {
      return;
    }

    const contentEl = DOM.vehicleDetailContent || document.getElementById('vehicle-detail-content');
    if (!contentEl) {
      return;
    }

    // Aynı taşıt zaten açık ve imza aynıysa gereksiz hide/show yapma; generation yine de eski callback'leri düşürür
    (function maybeSkipSameDetail() {
      const vehiclesPeek = readVehicles();
      const vehiclePeek = vehiclesPeek.find(v => String(v.id) === String(vehicleId));
      if (!vehiclePeek) return;
      const signaturePeek = [
        String(vehiclePeek.id ?? ''),
        String(vehiclePeek.version ?? ''),
        String(vehiclePeek.guncelKm ?? vehiclePeek.km ?? ''),
        String(vehiclePeek.branchId ?? ''),
        String(vehiclePeek.assignedUserId ?? ''),
        String(vehiclePeek.tahsisKisi ?? ''),
        String(vehiclePeek.ruhsatPath ?? ''),
        String(vehiclePeek.satildiMi === true ? 1 : 0),
        String(Array.isArray(vehiclePeek.events) ? vehiclePeek.events.length : 0)
      ].join('|');
      if (
        modal.classList.contains('active') &&
        String(window.currentDetailVehicleId) === String(vehicleId) &&
        modal.dataset.detailSignature === signaturePeek
      ) {
        requestGen = -1; // runDetail'i atlat; generation artışı eski async'i geçersiz bıraktı
      }
    })();

    if (requestGen !== -1) {
      // Önceki stale yüzeyi anında paint dışına al
      modal.style.display = 'none';
      modal.classList.remove('active', 'open');
      modal.style.pointerEvents = 'none';
    }

    const runDetail = () => {
      if (requestGen === -1) return;
      if (requestGen !== vehicleDetailRequestGeneration) return;

      const vehicles = readVehicles();
      const vehicle = vehicles.find(v => String(v.id) === String(vehicleId));
      if (!vehicle) {
        window.medisaInfo("Taşıt bulunamadı!");
        return;
      }

      window.currentDetailVehicleId = vehicleId;
      discardStagedVehicleDocumentFileIfVehicleChanged(vehicleId);

      // iOS yazıcı izin prompt'unu azaltmak için yazdırma script'ini önceden yükle
      if (!window._printScriptPromise) {
        window._printScriptPromise = loadScript(getTasitlarYaziciScriptSrc());
      }

    const detailSignature = [
      String(vehicle.id ?? ''),
      String(vehicle.version ?? ''),
      String(vehicle.guncelKm ?? vehicle.km ?? ''),
      String(vehicle.branchId ?? ''),
      String(vehicle.assignedUserId ?? ''),
      String(vehicle.tahsisKisi ?? ''),
      String(vehicle.ruhsatPath ?? ''),
      String(vehicle.satildiMi === true ? 1 : 0),
      String(Array.isArray(vehicle.events) ? vehicle.events.length : 0)
    ].join('|');
    const archiveStatusLabel = getVehicleArchiveStatusLabel(vehicle);
    const isArchiveSoldDetail = !!archiveStatusLabel && lastListContext && lastListContext.mode === 'archive';

    // Plaka (üstte yatayda ortalı) — arşiv durumu için kırmızı etiket (SATILDI | PERT)
    // Plaka container'ını kontrol et, yoksa oluştur
    let plateRow = contentEl.querySelector('.detail-plate-row');
    if (!plateRow) {
      const existingPlateEl = contentEl.querySelector('.detail-plate');
      plateRow = document.createElement('div');
      plateRow.className = 'detail-plate-row';

      // Yeni plaka elementi oluştur
      const plateEl = document.createElement('div');
      plateEl.className = 'detail-plate';
      if (archiveStatusLabel && !isArchiveSoldDetail) {
        plateEl.innerHTML = `${escapeHtml(vehicle.plate || '-')} <span style="color: #d40000; font-size: 16px; margin-left: 8px;">${escapeHtml(archiveStatusLabel)}</span>`;
      } else {
        plateEl.textContent = vehicle.plate || '-';
      }

      plateRow.appendChild(plateEl);

      // Mevcut plaka elementini değiştir veya ekle
      if (existingPlateEl && existingPlateEl.parentNode) {
        existingPlateEl.parentNode.replaceChild(plateRow, existingPlateEl);
      } else {
        contentEl.insertBefore(plateRow, contentEl.firstChild);
      }
    } else {
      // Container varsa sadece plakayı güncelle
      const plateEl = plateRow.querySelector('.detail-plate');
      if (plateEl) {
        if (archiveStatusLabel && !isArchiveSoldDetail) {
          plateEl.innerHTML = `${escapeHtml(vehicle.plate || '-')} <span style="color: #d40000; font-size: 16px; margin-left: 8px;">${escapeHtml(archiveStatusLabel)}</span>`;
        } else {
          plateEl.textContent = vehicle.plate || '-';
        }
      }
    }

    // Plaka satırı: Olay Ekle solda, plaka ortada (idempotent ensure; F2 history cleanup korunur)
    if (plateRow) {
      const existingPlateHistoryBtn = plateRow.querySelector('.history-btn-minimal');
      if (existingPlateHistoryBtn) existingPlateHistoryBtn.remove();

      const plateElForBtns = plateRow.querySelector('.detail-plate');
      const addEventButtons = plateRow.querySelectorAll('.history-add-event-btn');
      let addEventBtn = addEventButtons[0] || null;
      for (let addEventExtraIndex = 1; addEventExtraIndex < addEventButtons.length; addEventExtraIndex++) {
        addEventButtons[addEventExtraIndex].remove();
      }
      if (!addEventBtn) {
        addEventBtn = document.createElement('button');
        plateRow.insertBefore(addEventBtn, plateElForBtns || null);
      } else if (plateElForBtns && addEventBtn.nextSibling !== plateElForBtns) {
        plateRow.insertBefore(addEventBtn, plateElForBtns);
      } else if (!plateElForBtns && addEventBtn.parentNode !== plateRow) {
        plateRow.appendChild(addEventBtn);
      }

      addEventBtn.type = 'button';
      addEventBtn.className = 'history-add-event-btn';
      addEventBtn.innerHTML = '<span>! Olay Ekle</span>';
      addEventBtn.setAttribute('aria-label', 'Olay Ekle');
      addEventBtn.onclick = () => openEventModal('menu', vehicle.id);
    }

    // Marka/model satırı (yalnızca metin)
    const brandYearRow = contentEl.querySelector('.detail-brand-year-row');
    const brandYearEl = contentEl.querySelector('.detail-brand-year');

    if (brandYearRow && brandYearEl) {
      const brandModel = formatBrandModel(vehicle.brandModel || '-');
      brandYearEl.textContent = brandModel;

      // Eski konumdan butonları temizle (migration)
      const existingHistoryBtn = brandYearRow.querySelector('.history-btn-minimal');
      const existingAddEventBtn = brandYearRow.querySelector('.history-add-event-btn');
      if (existingHistoryBtn) existingHistoryBtn.remove();
      if (existingAddEventBtn) existingAddEventBtn.remove();
    }

    // Masaüstü kimlik satırı: kanonik marka metnini plaka satırına yansıt (mobil DOM korunur)
    if (plateRow && brandYearEl) {
      let desktopBrand = plateRow.querySelector('.detail-desktop-brand-year');
      if (!desktopBrand) {
        desktopBrand = document.createElement('div');
        desktopBrand.className = 'detail-desktop-brand-year';
        plateRow.appendChild(desktopBrand);
      }
      desktopBrand.textContent = brandYearEl.textContent;
    }

    // Masaüstü tahsis: kimlik satırı sağ kolon (toolbar eş’i CSS ile tek görünür)
    if (plateRow) {
      const needsDesktopAssign = !vehicle.branchId && !isArchivedVehicleAssignmentLocked(vehicle);
      let assignSlot = plateRow.querySelector('.detail-desktop-assign-slot');
      if (needsDesktopAssign) {
        if (!assignSlot) {
          assignSlot = document.createElement('div');
          assignSlot.className = 'detail-desktop-assign-slot';
          plateRow.appendChild(assignSlot);
        }
        let desktopAssignBtn = assignSlot.querySelector('.detail-assign-button-frameless');
        if (!desktopAssignBtn) {
          desktopAssignBtn = document.createElement('button');
          desktopAssignBtn.type = 'button';
          desktopAssignBtn.className = 'detail-assign-button-frameless detail-desktop-assign';
          assignSlot.appendChild(desktopAssignBtn);
        }
        desktopAssignBtn.innerHTML = '<span>\u015Eubeye Tahsis Etmek \u0130\u00E7in +</span>';
        desktopAssignBtn.onclick = (e) => {
          e.stopPropagation();
          openEventModal('sube', vehicleId);
        };
      } else if (assignSlot) {
        assignSlot.remove();
      }
    }

    // İki kolonlu layout'u render et
    renderVehicleDetailLeft(vehicle);
    renderVehicleDetailRight(vehicle);

    // Toolbar oluştur/kontrol et (detay modalında) - Her durumda geri tuşu ekle
    const modalHeader = modal.querySelector('.modal-header');
    let detailToolbar = modal.querySelector('.vehicle-detail-toolbar');

    // Toolbar yoksa oluştur
    if (!detailToolbar && modalHeader) {
      detailToolbar = document.createElement('div');
      detailToolbar.className = 'vehicle-detail-toolbar';
      modalHeader.after(detailToolbar);
    }

    if (detailToolbar) {
      // Toolbar içeriğini temizle
      detailToolbar.innerHTML = '';

      // Sol taraf (geri butonu + hedef sayfa etiketi)
      const toolbarLeft = document.createElement('div');
      toolbarLeft.className = 'detail-toolbar-left';
      toolbarLeft.style.display = 'flex';
      toolbarLeft.style.alignItems = 'center';
      toolbarLeft.style.gap = '8px';

      // Geri gidilecek hedef: lastListContext (geldiğimiz liste)
      let backLabel = returnToMonthlyTodoAfterVehicleDetail ? 'Bu Ay Yap\u0131lacaklar' : 'Taşıtlar';
      if (!returnToMonthlyTodoAfterVehicleDetail && lastListContext) {
        if (lastListContext.mode === 'archive') {
          backLabel = 'Arşiv';
        } else if (lastListContext.mode === 'search') {
          backLabel = 'Arama Sonuçları';
        } else if (lastListContext.branchId === 'all') {
          backLabel = 'Taşıtlar';
        } else {
          const branchPart = typeof toTitleCase === 'function'
            ? toTitleCase(String(lastListContext.branchName || '').trim())
            : String(lastListContext.branchName || '').trim();
          backLabel = branchPart ? (branchPart + ' Taşıtlar') : 'Taşıtlar';
        }
      }

      // Geri butonu (evrensel yapı)
      const backBar = document.createElement('div');
      backBar.className = 'universal-back-bar universal-back-bar--toolbar';
      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'universal-back-btn';
      backBtn.innerHTML = `<svg class="back-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg><span class="universal-back-label">${escapeHtml(backLabel)}</span>`;
      backBtn.onclick = () => {
        closeVehicleDetailModal();
        backFromVehicleDetailToListContext();
      };
      backBar.appendChild(backBtn);
      toolbarLeft.appendChild(backBar);

      // Orta taraf: masaüstü plaka + arşiv/tahsis (tahsis mobilde burada, masaüstünde kimlik sağında)
      const toolbarCenter = document.createElement('div');
      toolbarCenter.className = 'detail-toolbar-center-absolute';

      const plateElCanonical = plateRow ? plateRow.querySelector('.detail-plate') : null;
      const toolbarPlate = document.createElement('div');
      toolbarPlate.className = 'detail-toolbar-plate';
      if (plateElCanonical) {
        toolbarPlate.innerHTML = plateElCanonical.innerHTML;
      } else {
        toolbarPlate.textContent = vehicle.plate || '-';
      }
      toolbarCenter.appendChild(toolbarPlate);

      if (isArchiveSoldDetail && archiveStatusLabel) {
        const soldBadge = document.createElement('span');
        soldBadge.className = 'detail-archive-status-badge';
        soldBadge.textContent = archiveStatusLabel;
        toolbarCenter.appendChild(soldBadge);
      }
      if (!vehicle.branchId && !isArchivedVehicleAssignmentLocked(vehicle)) {
        const assignBtn = document.createElement('button');
        assignBtn.type = 'button';
        assignBtn.className = 'detail-assign-button-frameless detail-toolbar-assign';
        assignBtn.innerHTML = '<span>\u015Eubeye Tahsis Etmek \u0130\u00E7in +</span>';
        assignBtn.onclick = (e) => {
          e.stopPropagation();
          openEventModal('sube', vehicleId);
        };
        toolbarCenter.appendChild(assignBtn);
      }

      // Sağ taraf (tarihçe + ruhsat + yazdır)
      const toolbarRight = document.createElement('div');
      toolbarRight.className = 'toolbar-right';
      const historyBtn = document.createElement('button');
      historyBtn.type = 'button';
      historyBtn.className = 'vehicle-history-btn history-btn-minimal';
      historyBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>';
      historyBtn.title = 'Tarihçe';
      historyBtn.setAttribute('aria-label', 'Tarihçe');
      historyBtn.addEventListener('pointerdown', function(e) {
        if (e.pointerType && e.pointerType !== 'mouse') {
          openVehicleHistoryFromDetailButton(e, vehicleId, null);
        }
      });
      historyBtn.addEventListener('touchstart', function(e) {
        if (typeof window.PointerEvent === 'function') return;
        openVehicleHistoryFromDetailButton(e, vehicleId, null);
      }, { passive: false });
      historyBtn.addEventListener('click', function(e) {
        openVehicleHistoryFromDetailButton(e, vehicleId, null);
      });
      toolbarRight.appendChild(historyBtn);
      const ruhsatBtn = document.createElement('button');
      ruhsatBtn.type = 'button';
      ruhsatBtn.className = 'vehicle-ruhsat-btn';
      ruhsatBtn.title = 'Belgeler';
      ruhsatBtn.setAttribute('aria-label', 'Belgeler');
      ruhsatBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>';
      ruhsatBtn.addEventListener('pointerdown', function(e) {
        if (e.pointerType && e.pointerType !== 'mouse') {
          openVehicleDocumentsFromDetailButton(e, vehicleId);
        }
      });
      ruhsatBtn.addEventListener('touchstart', function(e) {
        if (typeof window.PointerEvent === 'function') return;
        openVehicleDocumentsFromDetailButton(e, vehicleId);
      }, { passive: false });
      ruhsatBtn.addEventListener('click', function(e) {
        openVehicleDocumentsFromDetailButton(e, vehicleId);
      });
      toolbarRight.appendChild(ruhsatBtn);
      const printBtn = document.createElement('button');
      printBtn.type = 'button';
      printBtn.className = 'vehicle-print-btn';
      printBtn.title = 'Ta\u015F\u0131t Kart\u0131 Yazd\u0131r';
      printBtn.setAttribute('aria-label', 'Ta\u015F\u0131t Kart\u0131 Yazd\u0131r');
      printBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V2h12v7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/></svg>`;
      printBtn.onclick = (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        if (isAndroidDevice() && typeof window.printVehicleCard !== 'function' && !window.__androidVehiclePrintWindow) {
          try {
            window.__androidVehiclePrintWindow = window.open('', '_blank');
          } catch (popupErr) {
            window.__androidVehiclePrintWindow = null;
          }
        }
        if (typeof window.printVehicleCard === 'function') {
          window.printVehicleCard(vehicle.id);
          return;
        }
        const originalText = printBtn.innerHTML;
        printBtn.innerHTML = '<span class="spin-animation" style="display:inline-block; width:16px; height:16px; border:2px solid currentColor; border-right-color:transparent; border-radius:50%; margin-right:4px;"></span> Yükleniyor...';
        printBtn.disabled = true;
        (window._printScriptPromise || loadScript(getTasitlarYaziciScriptSrc())).then(function() {
          printBtn.innerHTML = originalText;
          printBtn.disabled = false;
          if (typeof window.printVehicleCard === 'function') {
            window.printVehicleCard(vehicle.id);
          } else {
            window.medisaInfo('Yazdırma modülü yüklenemedi!');
          }
        }).catch(function() {
          printBtn.innerHTML = originalText;
          printBtn.disabled = false;
          window.medisaInfo('Bağlantı hatası: Yazdırma modülü indirilemedi.');
        });
      };
      toolbarRight.appendChild(printBtn);

      // Toolbar'a bölümleri ekle
      detailToolbar.appendChild(toolbarLeft);
      detailToolbar.appendChild(toolbarCenter);
      detailToolbar.appendChild(toolbarRight);
    }

    // Modalı yalnız içerik hazır olduktan sonra aç
    if (requestGen !== vehicleDetailRequestGeneration) return;
    setVehiclesDetailUnderlay(true);
    modal.dataset.detailSignature = detailSignature;
    modal.style.pointerEvents = '';
    modal.style.display = 'flex';
    modal.classList.add('active', 'open');
    if (typeof window.updateFooterDim === 'function') window.updateFooterDim();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (requestGen !== vehicleDetailRequestGeneration) return;
        applyVehicleDetailSubeShrink();
        fitVehicleTextBoxes(modal);
      });
    });
    };
    var flushBeforeDetail = flushVehicleDetailNotesInlineSave();
    if (flushBeforeDetail && typeof flushBeforeDetail.then === 'function') {
      flushBeforeDetail.then(function() {
        if (requestGen !== vehicleDetailRequestGeneration && requestGen !== -1) return;
        runDetail();
      }, function() {
        if (requestGen !== vehicleDetailRequestGeneration && requestGen !== -1) return;
        runDetail();
      });
    } else {
      runDetail();
    }
  };

  /**
   * Mobil (≤768px) Taşıtlar detay modalında şube ismi tek satıra sığmıyorsa 1pt küçült.
   * Satırdaki mevcut alan ile metnin tek satır genişliği karşılaştırılır; taşma varsa -shrink eklenir.
   */
  function applyVehicleDetailSubeShrink() {
    if (window.innerWidth > 768) return;
    const modal = DOM.vehicleDetailModal;
    if (!modal || modal.style.display !== 'flex') return;
    const el = modal.querySelector('.detail-row-value-sube');
    if (!el) return;
    const row = el.closest('.detail-row-inline');
    if (!row) return;
    el.classList.remove('detail-row-value-sube-shrink');
    var prevWhiteSpace = el.style.whiteSpace;
    el.style.whiteSpace = 'nowrap';
    var textWidth = el.scrollWidth;
    el.style.whiteSpace = prevWhiteSpace || '';
    var headerWidth = row.querySelector('.detail-row-header') ? row.querySelector('.detail-row-header').offsetWidth : 0;
    var gap = 5;
    var availableWidth = row.clientWidth - headerWidth - gap;
    if (textWidth > availableWidth) el.classList.add('detail-row-value-sube-shrink');
  }

  // --- Tüm Modalları Kapat ---
  window.closeAllModals = function() {
    var closeGen = ++vehicleDetailRequestGeneration;
    // Not flush'ını textarea hâlâ DOM'dayken başlat; görsel kapanışı bekleme
    var flushAllP = flushVehicleDetailNotesInlineSave();

    const modalIds = [
      'vehicles-modal',
      'vehicle-detail-modal',
      'vehicle-history-modal',
      'event-menu-modal',
      DINAMIK_OLAY_MODAL_ID,
      'satis-sozlesmesi-confirm-modal',
      'monthly-todo-modal'
    ];

    modalIds.forEach(id => {
      const modal = (id === 'vehicles-modal' ? DOM.vehiclesModal :
                    id === 'vehicle-detail-modal' ? DOM.vehicleDetailModal :
                    id === 'vehicle-history-modal' ? DOM.vehicleHistoryModal :
                    id === 'event-menu-modal' ? DOM.eventMenuModal :
                    id === DINAMIK_OLAY_MODAL_ID ? DOM.dinamikOlayModal :
                    id === 'monthly-todo-modal' ? document.getElementById('monthly-todo-modal') : null) || document.getElementById(id);
      if (modal) {
        resetModalState(modal);
        modal.classList.remove('active', 'open');
        modal.style.display = 'none';
        modal.style.pointerEvents = 'none';
      }
    });
    setVehiclesDetailUnderlay(false);
    window.currentDetailVehicleId = null;
    returnToMonthlyTodoAfterVehicleDetail = false;
    // Tüm modallar kapanıp ana ekrana dönüldü: liste bağlamı (arşiv/şube/arama) burada sona erer.
    lastListContext = null;
    setTransmissionFilter('');
    // iOS: print() çağrısı iframe.onload/setTimeout ile geç tetiklenebiliyor.
    // Kullanıcı başka ekrana giderken bekleyen print'in çalışmaması için token iptal ediyoruz.
    window.__ruhsatPrintToken = null;

    function afterFlushAll() {
      if (closeGen !== vehicleDetailRequestGeneration) return;
    }
    if (flushAllP && typeof flushAllP.then === 'function') {
      flushAllP.then(afterFlushAll, afterFlushAll);
    }
  };

  // --- Taşıt Detay Modalını Kapat ---
  window.closeVehicleDetailModal = function() {
    var closeGen = ++vehicleDetailRequestGeneration;
    const modal = DOM.vehicleDetailModal || document.getElementById('vehicle-detail-modal');
    // Flush'ı textarea DOM'dayken başlat; görsel kapanış Promise beklemez
    var flushP = flushVehicleDetailNotesInlineSave();

    if (modal) {
      setVehiclesDetailUnderlay(false);
      modal.style.pointerEvents = 'none';
      modal.classList.remove('active', 'open');
      modal.style.display = 'none';
      delete modal.dataset.detailSignature;
    }

    function afterFlushClose() {
      if (closeGen !== vehicleDetailRequestGeneration) return;
      if (modal) resetModalState(modal);
    }
    if (flushP && typeof flushP.then === 'function') {
      flushP.then(afterFlushClose, afterFlushClose);
    } else {
      afterFlushClose();
    }
  };

  /** Taşıt detaydan çıkınca son liste bağlamına dön (taşıttaki geri ok ile aynı). */
  function backFromVehicleDetailToListContext() {
    if (returnToMonthlyTodoAfterVehicleDetail) {
      returnToMonthlyTodoAfterVehicleDetail = false;
      window.dispatchEvent(new CustomEvent('medisa:open-monthly-todo-return'));
      return;
    }
    if (lastListContext && lastListContext.mode === 'archive') {
      openArchiveView({ query: lastListContext.query || '', viewMode: lastListContext.viewMode });
    } else if (lastListContext && lastListContext.mode === 'search') {
      applyVehicleSearchResults(lastListContext.query || '');
    } else if (lastListContext && lastListContext.mode === 'branch') {
      openBranchList(lastListContext.branchId, lastListContext.branchName, {
        query: lastListContext.query || '',
        viewMode: lastListContext.viewMode
      });
    } else {
      renderBranchDashboard();
    }
  }

  /** Üst X: tüm Taşıtlar modalını değil, sadece detayı kapatıp listeye döner. */
  window.backFromVehicleDetailModal = function() {
    closeVehicleDetailModal();
    backFromVehicleDetailToListContext();
  };

  // --- ARAMA İŞLEMLERİ ---
  let searchMode = 'local'; // 'global' or 'local'

  window.toggleSearchBox = function(mode) {
      searchMode = mode;
      const box = getVSearchContainer();
      const input = getVSearchInput();
      if (!box || !input) return;

      if (box.classList.contains('open')) {
          closeSearchBox();
      } else {
          box.classList.add('open');
          input.value = '';
          syncVehicleSearchClear();
          /* iOS: odak aynı kullanıcı hareketinde (büyüteç tıkı) verilmeli; gecikme klavyeyi kaçırabiliyor */
          try { input.focus({ preventScroll: true }); } catch (e) { try { input.focus(); } catch (e2) {} }
          setTimeout(function() {
            try { input.focus({ preventScroll: true }); } catch (e) { try { input.focus(); } catch (e2) {} }
          }, 100);
      }
  };

  window.clearVehicleSearch = function(ev) {
      if (ev) {
        ev.preventDefault();
        ev.stopPropagation();
      }
      const input = getVSearchInput();
      if (!input) return;
      input.value = '';
      syncVehicleSearchClear();
      if (searchMode === 'local') {
        if (lastListContext && (lastListContext.mode === 'branch' || lastListContext.mode === 'archive')) {
          lastListContext.query = '';
        }
        renderVehicles('');
      } else if (modalContent && modalContent.dataset.renderScope === 'search-global') {
        renderBranchDashboard(false, { keepSearchOpen: true });
      }
      try { input.focus({ preventScroll: true }); } catch (e) { try { input.focus(); } catch (e2) {} }
  };

  window.closeSearchBox = function(silent) {
      const box = getVSearchContainer();
      if (box) box.classList.remove('open');
      const input = getVSearchInput();
      if (input) input.value = '';
      syncVehicleSearchClear();

      if (silent === true) return;

      // Arama kapanınca listeyi resetle (eğer global aramadaysak dashboarda dön)
      if (currentView === 'dashboard' && modalContent && modalContent.dataset.renderScope === 'search-global') {
          renderBranchDashboard();
      } else if (currentView === 'list') {
          // Kullanıcı aramayı bilinçli kapattı: bağlamdaki sorgu da düşer, geri dönüş boş listeyi getirir.
          if (lastListContext) lastListContext.query = '';
          renderVehicles('');
      }
  };

  // Dış tıklama: arama açıkken kutu veya büyüteç dışına tıklanınca kapat
  document.addEventListener('click', function(e) {
      const box = getVSearchContainer();
      if (!box || !box.classList.contains('open')) return;
      const t = e.target;
      if (!t || typeof t.closest !== 'function') return;
      if (t.closest('#v-search-container') || t.closest('.search-toggle-btn')) return;
      if (
          t.closest('.list-item') ||
          t.closest('.card') ||
          t.closest('.branch-card') ||
          t.closest('[data-vehicle-id]')
      ) return;
      closeSearchBox();
  });
  // Mobil (iOS): capture fazında pointer — liste/boş alana dokununca click güvenilir olmayabiliyor
  function isMobileVSearchViewport() {
      return (typeof window.matchMedia === 'function')
          ? window.matchMedia('(max-width: 640px)').matches
          : window.innerWidth <= 640;
  }
  function onVSearchOutsidePointer(e) {
      if (!isMobileVSearchViewport()) return;
      const box = getVSearchContainer();
      if (!box || !box.classList.contains('open')) return;
      const t = e.target;
      if (!t || typeof t.closest !== 'function') return;
      if (t.closest('#v-search-container') || t.closest('.search-toggle-btn')) return;
      // Mobilde sonuç satırına dokunurken pointerdown capture aramayı erken kapatıp
      // click ile taşıt açmayı bozmasın.
      if (
          t.closest('.list-item') ||
          t.closest('.card') ||
          t.closest('.branch-card') ||
          t.closest('[data-vehicle-id]')
      ) return;
      closeSearchBox();
  }
  document.addEventListener('pointerdown', onVSearchOutsidePointer, true);
  // Esc: arama açıkken kapat
  document.addEventListener('keydown', function(e) {
      if (e.key !== 'Escape') return;
      const box = getVSearchContainer();
      if (!box || !box.classList.contains('open')) return;
      closeSearchBox();
  });

  window.setTransmissionFilter = function(val) {
      transmissionFilter = (val === 'otomatik' || val === 'manuel') ? val : '';
  };

  window.toggleTransmissionMenu = function(ev) {
      if (ev) ev.stopPropagation();
      var dd = getVTransmissionDropdown();
      if (!dd) return;
      var isOpen = dd.classList.contains('open');
      closeTransmissionMenu();
      if (!isOpen) {
          closeSearchBox(true);
          dd.classList.add('open');
          dd.setAttribute('aria-hidden', 'false');
      }
  };

  window.closeTransmissionMenu = function() {
      var dd = getVTransmissionDropdown();
      if (dd) {
          dd.classList.remove('open');
          dd.setAttribute('aria-hidden', 'true');
      }
  };

  var handleSearchImpl = function(val) {
      // Debounce kuyruğunda bekleyen eski bir çağrı, kullanıcı aramayı kapattıktan/başka ekrana
      // geçtikten sonra sonucu geri getirmesin: canlı girdi değeriyle eşleşmeyen çağrı düşer.
      const rawVal = (val == null) ? '' : String(val);
      const liveInput = getVSearchInput();
      if (liveInput && String(liveInput.value || '') !== rawVal) return;

      if (searchMode === 'local') {
          // Liste içi arama: sorgu, detaydan geri dönüş bağlamına yazılır.
          if (lastListContext && (lastListContext.mode === 'branch' || lastListContext.mode === 'archive')) {
              lastListContext.query = rawVal;
          }
          renderVehicles(rawVal);
      } else {
          // Genel arama: şube dashboard yerine mevcut kolonlu taşıt listesini filtreli göster.
          if (!rawVal) {
              renderBranchDashboard();
              return;
          }
          applyVehicleSearchResults(normalizeVehicleSearchText(rawVal));
      }
  };
  window.handleSearch = (typeof window.debounce === 'function') ? window.debounce(handleSearchImpl, 200) : handleSearchImpl;

  // Şanzıman menüsünü dış tıklamada kapat – modal içi stopPropagation’ı aşmak için
  function onTransmissionCloseCheck(e) {
      var transDd = getVTransmissionDropdown();
      if (!transDd || !transDd.classList.contains('open')) return;
      var transWrap = e.target.closest('.v-transmission-wrap');
      if (transWrap && transWrap.contains(e.target)) return;
      if (transDd.contains(e.target)) return;
      closeTransmissionMenu();
  }
  document.addEventListener('mousedown', onTransmissionCloseCheck, true);
  document.addEventListener('click', onTransmissionCloseCheck, true);
  if (DOM.vehiclesModal && !DOM.vehiclesModal._transmissionCloseBound) {
      DOM.vehiclesModal._transmissionCloseBound = true;
      DOM.vehiclesModal.addEventListener('mousedown', onTransmissionCloseCheck, true);
      DOM.vehiclesModal.addEventListener('click', onTransmissionCloseCheck, true);
  }

  // Sütun başlığına tıklanınca sıralama yap
  window.handleColumnSort = function(column) {
    if (touchColumnDrag.suppressClickUntil > Date.now()) return;
    if (sortColumn === column) {
      // Aynı sütuna tekrar tıklanınca yön değiştir
      sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      // Yeni sütuna tıklanınca artan sıralama yap
      sortColumn = column;
      sortDirection = 'asc';
    }
    renderVehicles(getVSearchInput()?.value || '');
  };

  function applyFilter(list) {
      if (!sortColumn) {
          // Varsayılan sıralama yoksa orijinal sırayı koru
          return list;
      }

      const sorted = Array.isArray(list) ? [...list] : [];
      const dir = sortDirection === 'asc' ? 1 : -1;
      // PERFORMANS: Sort döngüsü içinde find() (O(N log N * M)) yapmak yerine
      // şubeleri önden tek seferlik bir objeye (O(M)) mapliyoruz.
      const branchNameCache = {};
      if (sortColumn === 'branch') {
          const branches = readBranches() || [];
          for (let i = 0; i < branches.length; i++) {
              branchNameCache[String(branches[i].id)] = (branches[i].name || '').toLowerCase();
          }
      }
      const userMapForSort = {};
      if (sortColumn === 'user') {
          const users = window.appData && Array.isArray(window.appData.users) ? window.appData.users : [];
          for (let ui = 0; ui < users.length; ui++) {
              const u = users[ui];
              userMapForSort[String(u.id)] = u;
          }
      }
      const getBranchName = (branchId) => {
          if (!branchId) return 'zzz_tahsis_edilmemis';
          return branchNameCache[String(branchId)] || 'zzz_unknown';
      };
      const getUserNameRawForSort = function(v) {
          const assignedUser = v.assignedUserId ? userMapForSort[String(v.assignedUserId)] : null;
          return (assignedUser && (assignedUser.name || assignedUser.isim || assignedUser.fullName)) || v.tahsisKisi || '-';
      };

      sorted.sort((a, b) => {
          let aVal, bVal;

          switch(sortColumn) {
              case 'year':
                  aVal = parseInt(a.year) || 0;
                  bVal = parseInt(b.year) || 0;
                  return (aVal - bVal) * dir;

              case 'brand':
                  aVal = (a.brandModel || '').toLowerCase();
                  bVal = (b.brandModel || '').toLowerCase();
                  return aVal.localeCompare(bVal) * dir;

              case 'plate':
                  aVal = (a.plate || '').toLowerCase();
                  bVal = (b.plate || '').toLowerCase();
                  return aVal.localeCompare(bVal) * dir;

              case 'km':
                  aVal = parseInt((a.guncelKm || a.km || '0').toString().replace(/\./g, '')) || 0;
                  bVal = parseInt((b.guncelKm || b.km || '0').toString().replace(/\./g, '')) || 0;
                  return (aVal - bVal) * dir;

              case 'type':
                  aVal = (a.vehicleType || '').toLowerCase();
                  bVal = (b.vehicleType || '').toLowerCase();
                  return aVal.localeCompare(bVal) * dir;

              case 'transmission':
                  aVal = getTransmissionLabel(a.transmission).toLowerCase();
                  bVal = getTransmissionLabel(b.transmission).toLowerCase();
                  return aVal.localeCompare(bVal) * dir;

              case 'branch':
                  aVal = getBranchName(a.branchId);
                  bVal = getBranchName(b.branchId);
                  return aVal.localeCompare(bVal) * dir;

              case 'user': {
                  const rawA = getUserNameRawForSort(a);
                  const rawB = getUserNameRawForSort(b);
                  const emptyA = !String(rawA).trim() || String(rawA).trim() === '-';
                  const emptyB = !String(rawB).trim() || String(rawB).trim() === '-';
                  if (emptyA && emptyB) return 0;
                  if (emptyA) return 1;
                  if (emptyB) return -1;
                  const sortA = String(formatAdSoyad(rawA)).trim();
                  const sortB = String(formatAdSoyad(rawB)).trim();
                  return sortA.localeCompare(sortB, 'tr', { sensitivity: 'base' }) * dir;
              }

              default:
                  return 0;
          }
      });

      return sorted;
  }

  window.toggleViewMode = function() {
      viewMode = (viewMode === 'card') ? 'list' : 'card';
      if (lastListContext && (lastListContext.mode === 'branch' || lastListContext.mode === 'archive')) {
          lastListContext.viewMode = viewMode;
      }
      // updateToolbar input'u yeniden kurar; sorguyu önce yakala.
      const keptQuery = (getVSearchInput() && getVSearchInput().value)
        || (lastListContext && lastListContext.query)
        || '';
      updateToolbar('detail', document.querySelector('.active-branch-title')?.textContent || '');
      restoreVehicleSearchBoxValue(keptQuery);
      renderVehicles(keptQuery);
  };

  // --- VEHICLE DETAIL - NEW FUNCTIONS ---

  function checkDateWarnings(dateString) { return (typeof window.checkDateWarnings === 'function' ? window.checkDateWarnings(dateString) : { class: '', days: null }); }

  function getVehicleTypeRuleProfile(tasitTipi) {
    var rawType = tasitTipi != null ? String(tasitTipi).trim().toLowerCase() : '';
    if (!rawType) return 'otomobil';
    if (rawType === 'kamyon') return 'buyukTicari';
    if (rawType === 'romork') return 'buyukTicari';
    if (rawType === 'minivan') return 'minivan';
    if (rawType === 'otomobil') return 'otomobil';
    return rawType;
  }

  function getMuayeneRenewalYearsByProfile(profileKey) {
    return profileKey === 'otomobil' ? 2 : 1;
  }

  function isArchivedVehicleAssignmentLocked(vehicle) {
    return !!(vehicle && (vehicle.satildiMi === true || vehicle.arsiv === true));
  }

  function getLatestSatisEvent(vehicle) {
    const events = Array.isArray(vehicle && vehicle.events) ? vehicle.events : [];
    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      if (ev && String(ev.type || '').trim() === 'satis') return ev;
    }
    return null;
  }

  /**
   * Arşiv nedeni: 'satis' | 'pert' | null
   * Öncelik: araç arsivNedeni → event arsivNedeni → legacy pertIsaret → legacy satis.
   * Legacy fallback'ler yalnız kanonik neden alanları boşsa kullanılır; geçersiz açık değerler fail-closed kalır.
   */
  function getVehicleArchiveReason(vehicle) {
    if (!vehicle || vehicle.satildiMi !== true) return null;
    const rawNeden = String(vehicle.arsivNedeni || '').trim();
    const neden = rawNeden.toLowerCase();
    if (neden === 'pert') return 'pert';
    if (neden === 'satis') return 'satis';
    const ev = getLatestSatisEvent(vehicle);
    const data = (ev && ev.data && typeof ev.data === 'object') ? ev.data : {};
    const rawEventNeden = String(data.arsivNedeni || '').trim();
    const eventNeden = rawEventNeden.toLowerCase();
    if (eventNeden === 'pert') return 'pert';
    if (eventNeden === 'satis') return 'satis';
    if (rawNeden || rawEventNeden) return null;
    if (data.pertIsaret === true) return 'pert';
    return 'satis';
  }

  /** Arşiv durum etiketi: 'SATILDI' | 'PERT' | '' (aktif stokta boş). */
  function getVehicleArchiveStatusLabel(vehicle) {
    const reason = getVehicleArchiveReason(vehicle);
    if (reason === 'pert') return 'PERT';
    if (reason === 'satis') return 'SATILDI';
    return '';
  }

  /** Satış sözleşmesi: stoktan düşen (satis|pert) araçlar; aktif stok hariç. */
  function vehicleAllowsSatisSozlesmesi(vehicle) {
    return getVehicleArchiveReason(vehicle) != null;
  }

  /**
   * Taşıtlar modalı liste/kart — kalıcı tarih uyarısı (bildirim okundu ile ilgisiz).
   * Yalnızca taşıttaki tarih alanları + window.checkDateWarnings (script-core ile aynı eşikler).
   * Okundu/okunmadı, notification-read, medisa_notif_read_keys_v1 vb. kullanılmaz.
   * Öncelik: kırmızı > turuncu > normal. Bir tarih düzeltilince diğerleri hâlâ riskteyse en yüksek severity kalır.
   * @returns {string} '' | ' vehicle-date-warning-red' | ' vehicle-date-warning-orange'
   */
  function getVehicleDateSeverityClass(vehicle) {
    if (!vehicle || typeof vehicle !== 'object') return '';
    if (window.MedisaVehicleNotificationDomain.isVehicleOperationallyInactive(vehicle)) return '';
    const dates = [];
    if (window.MedisaVehicleNotificationDomain.vehicleNeedsTrafikSigortasi(vehicle) && vehicle.sigortaDate) {
      dates.push(vehicle.sigortaDate);
    }
    if (vehicle.kaskoDate) dates.push(vehicle.kaskoDate);
    if (vehicle.muayeneDate) dates.push(vehicle.muayeneDate);

    let hasRed = false;
    let hasOrange = false;

    for (let i = 0; i < dates.length; i++) {
      const w = checkDateWarnings(dates[i]);
      if (w.class === 'date-warning-red') hasRed = true;
      else if (w.class === 'date-warning-orange') hasOrange = true;
    }

    const egzozState = window.MedisaVehicleNotificationDomain.getEgzozMuayeneState(vehicle);
    if (egzozState.warningClass === 'date-warning-red') hasRed = true;
    else if (egzozState.warningClass === 'date-warning-orange') hasOrange = true;

    if (hasRed) return ' vehicle-date-warning-red';
    if (hasOrange) return ' vehicle-date-warning-orange';
    return '';
  }

  /**
   * Vade tarihinin düştüğü ay: ham alan → window.parseVehicleDateRawToIso (data-manager/kayıt ile aynı kurallar).
   */

  function formatDateForDisplay(dateStr) {
    if (!dateStr) return '';
    const raw = String(dateStr).trim();
    if (/\d{4}-\d{2}-\d{2}[T ]\d{2}/.test(raw)) {
      const parsedIso = new Date(raw);
      if (!isNaN(parsedIso.getTime())) {
        const d = String(parsedIso.getDate()).padStart(2, '0');
        const m = String(parsedIso.getMonth() + 1).padStart(2, '0');
        const y = String(parsedIso.getFullYear());
        const hh = String(parsedIso.getHours()).padStart(2, '0');
        const min = String(parsedIso.getMinutes()).padStart(2, '0');
        return d + '/' + m + '/' + y + ' ' + hh + ':' + min;
      }
    }
    if (typeof window.formatDateShort === 'function') {
      const formatted = window.formatDateShort(dateStr);
      if (formatted) {
        const formattedStr = String(formatted).trim();
        if (formattedStr && (formattedStr !== raw || /[./-]/.test(formattedStr))) {
          return formattedStr;
        }
      }
    }
    const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) return `${iso[3]}/${iso[2]}/${iso[1]}`;
    const compactIso = raw.match(/^(\d{4})(\d{2})(\d{2})$/);
    if (compactIso) return `${compactIso[3]}/${compactIso[2]}/${compactIso[1]}`;
    const compactTr = raw.match(/^(\d{2})(\d{2})(\d{4})$/);
    if (compactTr) return `${compactTr[1]}/${compactTr[2]}/${compactTr[3]}`;
    const dot = raw.match(/^(\d{2})[./-](\d{2})[./-](\d{4})$/);
    if (dot) return `${dot[1]}/${dot[2]}/${dot[3]}`;
    const parsed = new Date(raw);
    if (!isNaN(parsed.getTime())) {
      const d = String(parsed.getDate()).padStart(2, '0');
      const m = String(parsed.getMonth() + 1).padStart(2, '0');
      const y = String(parsed.getFullYear());
      return `${d}/${m}/${y}`;
    }
    return raw;
  }

  /** Taşıt detay modalı: tarihler gg.aa.yyyy (nokta ayırıcı) */
  function formatDateForDetailModal(dateStr) {
    const s = formatDateForDisplay(dateStr);
    if (!s) return '';
    return s.replace(/\//g, '.');
  }

  function getLatestApprovedKmCorrection(vehicleId, kmEvents) {
    const appData = (window.appData && typeof window.appData === 'object') ? window.appData : {};
    const duzeltmeTalepleri = Array.isArray(appData.duzeltme_talepleri) ? appData.duzeltme_talepleri : [];
    const aylikHareketler = Array.isArray(appData.arac_aylik_hareketler) ? appData.arac_aylik_hareketler : [];
    const kayitAracMap = new Map();
    aylikHareketler.forEach(k => {
      if (k && k.id != null && k.arac_id != null) kayitAracMap.set(String(k.id), String(k.arac_id));
    });
    const aracIdStr = String(vehicleId);
    const onayliKmTalepleri = duzeltmeTalepleri
      .filter(t => t && t.durum === 'onaylandi' && t.yeni_km != null && kayitAracMap.get(String(t.kayit_id)) === aracIdStr)
      .sort((a, b) => String(b.admin_yanit_tarihi || b.talep_tarihi || '').localeCompare(String(a.admin_yanit_tarihi || a.talep_tarihi || '')));
    const duzeltmeEvent = kmEvents.find(e => e && e.data && e.data.duzeltmeTalebi === true);
    if (duzeltmeEvent) {
      return {
        talep_tarihi: duzeltmeEvent.data?.duzeltmeTalepTarihi || duzeltmeEvent.timestamp || duzeltmeEvent.date || '',
        yeni_km: duzeltmeEvent.data?.yeniKm || ''
      };
    }
    return onayliKmTalepleri[0] || null;
  }

  function buildKmCorrectionNoteHtml(talep) {
    if (!talep) return '';
    const talepTarihi = formatDateForDisplay(talep.talep_tarihi || '');
    const talepKm = formatNumber(talep.yeni_km || '');
    const notMetni = `Not; Km Bilgisi, ${talepTarihi || '-'} Tarihli D\u00fczeltme Talebine \u0130stinaden ${talepKm || '-'} Km Olarak G\u00fcncellenmi\u015ftir.`;
    return `<div class="history-item-body history-item-body--km-note">${escapeHtml(notMetni)}</div>`;
  }

  /**
   * Taşıt tipi görünen adını döndürür
   */
  function getVehicleTypeLabel(type) {
    const labels = {
      'otomobil': 'Otomobil',
      'minivan': 'Küçük Ticari',
      'kamyon': 'Büyük Ticari',
      'romork': 'Römork'
    };
    return labels[type] || type;
  }

  window.getVehicleTypeLabel = getVehicleTypeLabel;

  // NOT: Kasko Excel işlemleri "data-service.js" dosyasına taşınmıştır.
  // NOT: Yazdırma (Taşıt Kartı Print) işlemleri "tasitlar-yazici.js" dosyasına taşınmıştır.

  /**
   * Sol kolon render (Taşıt özellikleri + Kaporta Şeması)
   */
  function renderVehicleDetailLeft(vehicle) {
  const leftEl = DOM.vehicleDetailLeft;
  if (!leftEl) return;

  let html = '';

  // Kullanıcı
  const users = readUsers();
  const assignmentLocked = isArchivedVehicleAssignmentLocked(vehicle);
  const assignedUserId = vehicle.assignedUserId || '';
  const assignedUser = assignedUserId ? users.find(u => u.id === assignedUserId) : null;
  const assignedUserName = (assignedUser && assignedUser.name) ? assignedUser.name : (vehicle.tahsisKisi || '');
  if (assignedUserId || (assignedUserName && assignedUserName.trim())) {
      const displayName = escapeHtml(formatAdSoyad(assignedUserName)).replace(/ /g, '&nbsp;');
      html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Kullanıcı</span><span class="detail-row-colon">:</span></div><span class="detail-row-value detail-user-value"> ${displayName}</span></div>`;
  } else if (assignmentLocked) {
      html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Kullanıcı</span><span class="detail-row-colon">:</span></div><span class="detail-row-value detail-user-value"> -</span></div>`;
  } else {
      html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Kullanıcı</span><span class="detail-row-colon">:</span></div><span class="detail-row-value detail-user-empty" onclick="event.stopPropagation(); window.medisaOpenEventModalFromVehicleDetailUi('kullanici');"> Kullanıcı Eklemek İçin +</span></div>`;
  }

  // Şube
  const branches = readBranches();
  const branchId = vehicle.branchId || '';
  const branchName = branchId ?
      (branches.find(b => String(b.id) === String(branchId))?.name || '') :
      'Tahsis Edilmemi\u015F';
  const subeValueClass = branchId ? 'detail-row-value detail-row-value-sube' : 'detail-row-value detail-row-value-sube detail-sube-unassigned';
  html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">\u015Eube</span><span class="detail-row-colon">:</span></div><span class="${subeValueClass}"> ${escapeHtml(branchName)}</span></div>`;

  // Taşıt Tipi
  const vehicleType = vehicle.vehicleType || '';
  html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Ta\u015F\u0131t Tipi</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(getVehicleTypeLabel(vehicleType))}</span></div>`;

  // Üretim Yılı
  const year = vehicle.year || '';
  html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">\u00DCretim Y\u0131l\u0131</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(year)}</span></div>`;

  // Tescil Tarihi
  const tescilTarihi = vehicle.tescilTarihi || '';
  const tescilDisplay = tescilTarihi ? formatDateForDetailModal(tescilTarihi) : '';
  html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Tescil Tarihi</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(tescilDisplay || '-')}</span></div>`;

  // Km
  if (vehicle.guncelKm) {
      const formattedKm = formatNumber(vehicle.guncelKm);
      html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Km</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(formattedKm)}</span></div>`;
  } else {
      const km = vehicle.km || '';
      const formattedKm = km ? formatNumber(km) : '';
      html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Km (Al\u0131nd\u0131\u011F\u0131 Tarih)</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(formattedKm || '-')}</span></div>`;
  }

  // Şanzıman
  const transmissionLabel = getTransmissionLabel(vehicle.transmission);
  html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">\u015Eanz\u0131man</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(transmissionLabel)}</span></div>`;

  // Alım Bedeli
  const price = vehicle.price || '';
  html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Al\u0131m Bedeli</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(price || '-')}</span></div>`;

  // Tramer Kaydı
  if (vehicle.tramer === 'var' && vehicle.tramerRecords && vehicle.tramerRecords.length > 0) {
      html += `<div class="detail-row detail-row-block"><div class="detail-row-header"><span class="detail-row-label">Tramer Kaydı</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> `;
      vehicle.tramerRecords.forEach((record, index) => {
          if (index > 0) html += '<br>';
          html += `${escapeHtml(formatDateForDetailModal(record.date) || '-')} - ${escapeHtml(record.amount)}`;
      });

      let total = 0;
      vehicle.tramerRecords.forEach(record => {
          const amountStr = record.amount.replace(/\./g, '').replace(',', '.').replace('TL', '').trim();
          const amount = parseFloat(amountStr) || 0;
          total += amount;
      });

      if (vehicle.tramerRecords.length > 1) {
          const totalFixed = total.toFixed(2);
          const totalParts = totalFixed.split('.');
          const totalInteger = totalParts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
          const totalFormatted = `${totalInteger},${totalParts[1]}TL`;
          html += `<br><strong>Olmak Üzere Toplam ${totalFormatted}</strong>`;
      }
      html += `</span></div>`;
  } else {
      html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Tramer Kaydı</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> Yoktur.</span></div>`;
  }

  // Kaporta Durumu (Legend eklendi; açıklama metni 1.5pt küçük – CSS .detail-row-kaporta)
  const boyaliParcalar = getVehicleKaportaParcalari(vehicle);
  const hasKaportaIsaretleri = Object.keys(boyaliParcalar).some(function(partId) {
    return !!boyaliParcalar[partId];
  });
  html += `<div class="detail-row detail-row-inline detail-row-kaporta"><div class="detail-row-header"><span class="detail-row-label">Kaporta Durumu</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> `;
  if (hasKaportaIsaretleri) {
      html += 'Aşağıdaki şemada belirtilmiştir.';
  } else {
      html += 'Boya/Değişen yoktur.';
  }
  html += `</span></div>`;

  // HTML'i sol kolona bas
  leftEl.innerHTML = html;

  // --- ŞEMA EKLEME: Sol grid (sol kolon) içinde; büyüklük sol kolona göre uyarlanır ---
  const existingBoyaContainer = document.getElementById('detail-boya-container');
  if (existingBoyaContainer) existingBoyaContainer.remove();

  const boyaContainer = document.createElement('div');
  boyaContainer.id = 'detail-boya-container';
  leftEl.appendChild(boyaContainer);

  // Boya şemasını render et (içinde SVG + tam açıklama Orijinal/Boyalı/Değişen; O/B/D kısaltması yok)
  renderBoyaSchemaDetail(vehicle);
  }

  /** Taşıt detay — Notlar satırı inline düzenleme (ayrı modal yok) */
  var detailNotesEditBuffer = null;
  var detailNotesSavePromise = null;

  function formatAdminNotesCellHtml(notesRaw, hasUserSuffix) {
    var n = notesRaw != null ? String(notesRaw) : '';
    if (n) return escapeHtml(n);
    if (hasUserSuffix) return '';
    return '-';
  }

  function fitDetailNotesTextarea(ta) {
    if (!ta) return;
    ta.style.height = 'auto';
    ta.style.height = ta.scrollHeight + 'px';
  }

  function revertVehicleDetailNotesInlineEdit(ta) {
    if (!ta) return;
    var buf = detailNotesEditBuffer;
    detailNotesEditBuffer = null;
    var cell = ta.closest('.detail-notes-admin-cell');
    if (!cell || !buf) return;
    cell.innerHTML = formatAdminNotesCellHtml(buf.originalNotes != null ? buf.originalNotes : '', buf.hasUserSuffix);
  }

  function updateDetailModalSignatureFromVehicle(vehicle) {
    var modal = DOM.vehicleDetailModal || document.getElementById('vehicle-detail-modal');
    if (!modal || !vehicle) return;
    modal.dataset.detailSignature = [
      String(vehicle.id ?? ''),
      String(vehicle.version ?? ''),
      String(vehicle.guncelKm ?? vehicle.km ?? ''),
      String(vehicle.branchId ?? ''),
      String(vehicle.assignedUserId ?? ''),
      String(vehicle.tahsisKisi ?? ''),
      String(vehicle.ruhsatPath ?? ''),
      String(vehicle.satildiMi === true ? 1 : 0),
      String(Array.isArray(vehicle.events) ? vehicle.events.length : 0)
    ].join('|');
  }

  function commitVehicleDetailNotesInlineFromTextarea(ta) {
    if (!ta || !ta.classList.contains('detail-notes-inline-textarea')) return null;
    var cell = ta.closest('.detail-notes-admin-cell');
    if (!cell) return null;
    var buf = detailNotesEditBuffer;
    if (!buf || !buf.vehicleId) return null;
    var savedBuf = buf;
    detailNotesEditBuffer = null;

    var origTrim = String(savedBuf.originalNotes != null ? savedBuf.originalNotes : '').trim();
    var newTrim = String(ta.value != null ? ta.value : '').trim();

    function setCellFromNotesString(notesStr) {
      cell.innerHTML = formatAdminNotesCellHtml(notesStr != null ? notesStr : '', savedBuf.hasUserSuffix);
    }

    if (newTrim === origTrim) {
      setCellFromNotesString(savedBuf.originalNotes != null ? savedBuf.originalNotes : '');
      return null;
    }

    var vehicles = readVehicles();
    var idx = vehicles.findIndex(function(v) { return String(v.id) === String(savedBuf.vehicleId); });
    if (idx === -1) {
      setCellFromNotesString(savedBuf.originalNotes != null ? savedBuf.originalNotes : '');
      return null;
    }

    var v = vehicles[idx];
    v.notes = newTrim;
    v.updatedAt = new Date().toISOString();

    return writeVehicles(vehicles).then(function() {
      var fresh = readVehicles().find(function(x) { return String(x.id) === String(savedBuf.vehicleId); });
      var disp = fresh && fresh.notes != null ? String(fresh.notes) : newTrim;
      setCellFromNotesString(disp);
      if (fresh && String(window.currentDetailVehicleId) === String(savedBuf.vehicleId)) {
        updateDetailModalSignatureFromVehicle(fresh);
      }
      if (typeof window.renderVehicles === 'function') window.renderVehicles();
    }).catch(function() {
      setCellFromNotesString(savedBuf.originalNotes != null ? savedBuf.originalNotes : '');
      window.medisaInfo('Notlar kaydedilemedi. Tekrar deneyin.');
    });
  }

  function flushVehicleDetailNotesInlineSave() {
    if (detailNotesSavePromise) return detailNotesSavePromise;
    var ta = document.querySelector('#vehicle-detail-modal .detail-notes-inline-textarea');
    if (!ta) return null;
    var result = commitVehicleDetailNotesInlineFromTextarea(ta);
    if (!result || typeof result.then !== 'function') return null;
    detailNotesSavePromise = result.finally(function() {
      detailNotesSavePromise = null;
    });
    return detailNotesSavePromise;
  }

  function startVehicleDetailNotesInlineEdit(vehicle) {
    var rightEl = DOM.vehicleDetailRight;
    if (!rightEl || !vehicle) return;
    var cell = rightEl.querySelector('.detail-notes-admin-cell');
    if (!cell) return;
    var existingTa = cell.querySelector('.detail-notes-inline-textarea');
    if (existingTa) {
      existingTa.focus();
      return;
    }
    var hasUserSuffix = !!(vehicle.sonEkstraNot);
    detailNotesEditBuffer = {
      vehicleId: vehicle.id,
      originalNotes: vehicle.notes != null ? String(vehicle.notes) : '',
      hasUserSuffix: hasUserSuffix
    };
    var ta = document.createElement('textarea');
    ta.className = 'detail-notes-inline-textarea form-input';
    ta.setAttribute('rows', '1');
    ta.setAttribute('aria-label', 'Ta\u015F\u0131t notlar\u0131');
    ta.value = detailNotesEditBuffer.originalNotes;
    ta.addEventListener('input', function() { fitDetailNotesTextarea(ta); });
    ta.addEventListener('keydown', function(ev) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        ta.dataset.skipCommitOnBlur = '1';
        revertVehicleDetailNotesInlineEdit(ta);
      }
    });
    ta.addEventListener('blur', () => {
      flushVehicleDetailNotesInlineSave();
    });
    cell.innerHTML = '';
    cell.appendChild(ta);
    fitDetailNotesTextarea(ta);
    ta.focus();
  }

  /**
   * Sağ kolon render (Tarihler, Anahtar, Kredi, UTTS, Takip Cihazı)
   */
  function renderVehicleDetailRight(vehicle) {
    const rightEl = DOM.vehicleDetailRight;
    if (!rightEl) return;

    let html = '';
    const isSoldOrArchivedVehicle = window.MedisaVehicleNotificationDomain.isVehicleOperationallyInactive(vehicle);

    // Sigorta bitiş tarihi (römork kapsam dışı)
    if (window.MedisaVehicleNotificationDomain.vehicleNeedsTrafikSigortasi(vehicle)) {
      const sigortaDate = vehicle.sigortaDate || '';
      const sigortaWarning = checkDateWarnings(sigortaDate);
      const sigortaWarningClass = isSoldOrArchivedVehicle ? '' : sigortaWarning.class;
      const sigortaDisplay = formatDateForDetailModal(sigortaDate);
      html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Sigorta Bitiş Tarihi</span><span class="detail-row-colon">:</span></div><span class="detail-row-value ${sigortaWarningClass}"> ${escapeHtml(sigortaDisplay || '-')}</span></div>`;
    }

    // Kasko bitiş tarihi
    const kaskoDate = vehicle.kaskoDate || '';
    const kaskoWarning = checkDateWarnings(kaskoDate);
    const kaskoWarningClass = isSoldOrArchivedVehicle ? '' : kaskoWarning.class;
    const kaskoDisplay = formatDateForDetailModal(kaskoDate);
    html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Kasko Bitiş Tarihi</span><span class="detail-row-colon">:</span></div><span class="detail-row-value ${kaskoWarningClass}"> ${escapeHtml(kaskoDisplay || '-')}</span></div>`;

    // Muayene bitiş tarihi (taşıt tipi yoksa uyarı + tooltip + Tıklayınız)
    const muayeneDate = vehicle.muayeneDate || '';
    const muayeneWarning = checkDateWarnings(muayeneDate);
    if (!isSoldOrArchivedVehicle && window.MedisaVehicleNotificationDomain.isEgzozMuayeneCritical(vehicle)) {
      muayeneWarning.class = 'date-warning-red';
    }
    const muayeneWarningClass = isSoldOrArchivedVehicle ? '' : muayeneWarning.class;
    const muayeneDisplay = formatDateForDetailModal(muayeneDate);
    const vt = vehicle.vehicleType ?? vehicle.tip ?? '';
    const noVehicleType = vt == null || (typeof vt === 'string' && !String(vt).trim());
    if (noVehicleType) {
      html += `<div class="detail-row detail-row-inline detail-row-muayene-no-type"><div class="detail-row-header"><span class="detail-row-label">Muayene Bitiş Tarihi</span><span class="detail-row-colon">:</span></div><span class="detail-row-value detail-muayene-value-wrap ${muayeneWarningClass}"> ${escapeHtml(muayeneDisplay || '-')} <span class="muayene-detail-exclamation" aria-hidden="true" title="Taşıt tipi seçilmedi">!</span><span class="muayene-detail-tooltip-wrap"><span class="muayene-detail-tooltip" role="tooltip" hidden>Taşıt Tipi Seçilmediğinden, Muayene Bitiş Tarihi Hatalı Gözükebilir. Seçim Yapmak İçin <button type="button" class="muayene-detail-tooltip-link">Tıklayınız</button>.</span></span></span></div>`;
    } else {
      html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Muayene Bitiş Tarihi</span><span class="detail-row-colon">:</span></div><span class="detail-row-value ${muayeneWarningClass}"> ${escapeHtml(muayeneDisplay || '-')}</span></div>`;
    }

    if (window.MedisaVehicleNotificationDomain.vehicleNeedsEgzozMuayene(vehicle)) {
      const egzozRaw = vehicle && vehicle.egzozMuayeneDate != null ? String(vehicle.egzozMuayeneDate).trim() : '';
      if (egzozRaw) {
        const egzozState = window.MedisaVehicleNotificationDomain.getEgzozMuayeneState(vehicle);
        const egzozWarningClass = isSoldOrArchivedVehicle ? '' : egzozState.warningClass;
        const egzozDisplay = formatDateForDetailModal(egzozState.date);
        html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Egzoz Muayene Bitiş</span><span class="detail-row-colon">:</span></div><span class="detail-row-value ${egzozWarningClass}"> ${escapeHtml(egzozDisplay || '-')}</span></div>`;
      }
    }

    if (window.MedisaVehicleNotificationDomain.vehicleNeedsK2Belgesi(vehicle)) {
      const tasitKartiExpiryDisplay = formatDateForDetailModal(getTasitKartiExpiryDate(vehicle));
      const tasitKartiLabel = getVehicleDocumentPath(vehicle, 'tasit_karti') ? ('Yüklü' + (tasitKartiExpiryDisplay ? ' - ' + tasitKartiExpiryDisplay : '')) : 'Yüklü Değil';
      html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Taşıt Kartı</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(tasitKartiLabel)}</span></div>`;
    }

    if (window.MedisaVehicleNotificationDomain.vehicleNeedsTakograf(vehicle)) {
      const takografDate = vehicle.takografExpiryDate || '';
      const takografWarning = checkDateWarnings(takografDate);
      const takografWarningClass = isSoldOrArchivedVehicle ? '' : takografWarning.class;
      html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Takograf Kalib. Bitiş</span><span class="detail-row-colon">:</span></div><span class="detail-row-value ${takografWarningClass}"> ${escapeHtml(formatDateForDetailModal(takografDate) || '-')}</span></div>`;
    }

    // var/yok alanları: boş = Belirtilmedi (kesin Yoktur./Hayır gösterilmez)
    const detailVarYokLabel = function(raw, detailVal) {
      if (raw == null || String(raw).trim() === '') return 'Belirtilmedi';
      if (raw === 'var') {
        const d = detailVal != null ? String(detailVal).trim() : '';
        return d !== '' ? d : 'Var';
      }
      if (raw === 'yok') return 'Yoktur.';
      return 'Belirtilmedi';
    };
    const detailBoolEvetHayir = function(val) {
      if (val === true) return 'Evet';
      if (val === false) return 'Hayır';
      return 'Belirtilmedi';
    };

    // Detay: yedek anahtar durumu
    const anahtarLabel = detailVarYokLabel(vehicle.anahtar, vehicle.anahtarNerede);
    html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Yedek Anahtar</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(anahtarLabel)}</span></div>`;

    // Hak Mahrumiyeti
    const krediLabel = detailVarYokLabel(vehicle.kredi, vehicle.krediDetay);
    html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Hak Mahrumiyeti</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(krediLabel)}</span></div>`;

    // Yazlık/ Kışlık Lastik (Yoktur "r" hizası için referans)
    const lastikLabel = detailVarYokLabel(vehicle.lastikDurumu, vehicle.lastikAdres);
    html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Yazlık/ Kışlık Lastik</span><span class="detail-row-colon">:</span></div><span class="detail-row-value detail-yoktur-r-ref"> ${escapeHtml(lastikLabel)}</span></div>`;

    // UTTS
    const utts = detailBoolEvetHayir(vehicle.uttsTanimlandi);
    html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">UTTS</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(utts)}</span></div>`;

    // Arvento
    const takipCihazi = detailBoolEvetHayir(vehicle.takipCihaziMontaj);
    html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Arvento</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(takipCihazi)}</span></div>`;

    // Kasko Kodu (sadece taşıt detayda bilgi olarak)
    const kaskoKodu = vehicle.kaskoKodu || '';
    html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Kasko Kodu</span><span class="detail-row-colon">:</span></div><span class="detail-row-value"> ${escapeHtml(kaskoKodu || '-')}</span></div>`;

    // Kasko Değeri (önce kayıtlı değer, yoksa Excel'den hesapla)
    let kaskoDegeri = vehicle.kaskoDegeri;
    if (kaskoDegeri == null || kaskoDegeri === '') {
      const yearForKasko = vehicle.year || vehicle.modelYili || '';
      kaskoDegeri = (typeof window.getKaskoDegeri === 'function') ? window.getKaskoDegeri(vehicle.kaskoKodu, yearForKasko) : '-';
    }
    if (kaskoDegeri == null || String(kaskoDegeri).trim() === '') {
      kaskoDegeri = '-';
    }
    if (kaskoDegeri === '-' && (!vehicle.kaskoKodu || String(vehicle.kaskoKodu).trim() === '')) {
      kaskoDegeri = 'Kasko kodu girilmedi';
    } else if (kaskoDegeri === '-' && !(typeof window.hasAnyKaskoListData === 'function' ? window.hasAnyKaskoListData() : false)) {
      kaskoDegeri = 'Excel yüklenmedi';
    }
    let isKaskoOutdated = true;
    const kaskoState = (typeof window.getKaskoDegerListesiState === 'function')
      ? window.getKaskoDegerListesiState()
      : { updatedAt: '' };
    const kaskoTarihKaynak = vehicle.kaskoDegeriYuklemeTarihi || kaskoState.updatedAt || '';
    if (kaskoTarihKaynak) {
      const uploadDate = new Date(kaskoTarihKaynak);
      const now = new Date();
      if (uploadDate.getMonth() === now.getMonth() && uploadDate.getFullYear() === now.getFullYear()) {
        isKaskoOutdated = false;
      }
    }
    const isPlaceholderMsg = (kaskoDegeri === 'Kasko kodu girilmedi' || kaskoDegeri === 'Excel yüklenmedi');
    const kaskoDegeriStyle = isKaskoOutdated && !isPlaceholderMsg ? 'color: var(--red) !important;' : '';
    const kaskoDegeriExtra = (isKaskoOutdated && !isPlaceholderMsg) ? ' <span style="font-size: 0.8em; opacity: 0.8;">(Güncel Değil)</span>' : '';
    const kaskoDegeriDisplay = String(kaskoDegeri).trim() || '-';
    html += `<div class="detail-row detail-row-inline"><div class="detail-row-header"><span class="detail-row-label">Kasko Değeri</span><span class="detail-row-colon">:</span></div><span class="detail-row-value kasko-degeri-text" style="${kaskoDegeriStyle}"> ${escapeHtml(kaskoDegeriDisplay)}${kaskoDegeriExtra}</span></div>`;

    // Notlar (kayıt formundan) + Kullanıcı Notu (varsa, kullanıcı panelinden)
    const notes = vehicle.notes || '';
    const sonNot = vehicle.sonEkstraNot || '';
    const sonNotDonem = vehicle.sonEkstraNotDonem || '';
    const hasUserSuffix = !!sonNot;
    const adminNotesHtml = formatAdminNotesCellHtml(notes, hasUserSuffix);
    let userNoteSuffixHtml = '';
    if (sonNot) {
      const kullaniciNotu = 'Kullanıcı Notu: ' + escapeHtml(sonNot) + (sonNotDonem ? ' (' + escapeHtml(sonNotDonem) + ')' : '');
      userNoteSuffixHtml = '<span class="detail-notes-user-suffix"><br><br>' + kullaniciNotu + '</span>';
    }
    const notesPencil = (!vehicle.satildiMi)
      ? '<button type="button" class="detail-notes-edit-btn" title="Notlar\u0131 d\u00fczenle" aria-label="Notlar\u0131 d\u00fczenle"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></button>'
      : '';
    html += `<div class="detail-row detail-row-block detail-row-notes"><div class="detail-row-header detail-row-header-notes"><span class="detail-row-label">Notlar</span>${notesPencil}<span class="detail-row-colon">:</span></div><span class="detail-row-value detail-row-value-notes"><span class="detail-notes-admin-cell">${adminNotesHtml}</span>${userNoteSuffixHtml}</span></div>`;

    rightEl.innerHTML = html;

    const notesBtn = rightEl.querySelector('.detail-notes-edit-btn');
    if (notesBtn) {
      notesBtn.addEventListener('click', function(ev) {
        ev.stopPropagation();
        ev.preventDefault();
        var vid = vehicle.id;
        var fresh = readVehicles().find(function(v) { return String(v.id) === String(vid); });
        startVehicleDetailNotesInlineEdit(fresh || vehicle);
      });
    }
  }

  /**
   * Kaporta SVG parça ID'lerine göre okunabilir isim döndürür (kaporta.svg ile uyumlu)
   */
  function getKaportaPartNames() {
    return {
      'on-tampon': 'Ön Tampon',
      'arka-tampon': 'Arka Tampon',
      'kaput': 'Kaput',
      'bagaj': 'Bagaj Kapağı',
      'sag-on-kapi': 'Sağ Ön Kapı',
      'sol-on-kapi': 'Sol Ön Kapı',
      'sag-arka-kapi': 'Sağ Arka Kapı',
      'sol-arka-kapi': 'Sol Arka Kapı',
      'sag-on-camurluk': 'Sağ Ön Çamurluk',
      'sol-on-camurluk': 'Sol Ön Çamurluk',
      'sag-arka-camurluk': 'Sağ Arka Çamurluk',
      'sol-arka-camurluk': 'Sol Arka Çamurluk',
      'tavan': 'Tavan'
    };
  }

  /**
   * Kaporta durumunun kalıcı kaynağını çöz.
   *
   * Güncel taşıtlarda vehicle.boyaliParcalar hızlı görünüm alanıdır. Eski veya
   * eksik kayıt akışlarında aynı kalıcı bilgi yalnız kaza olayının içinde
   * (event.data.hasarParcalari) bulunabilir. Detay ve Kaza formu bu iki
   * temsilin ayrışmasıyla farklı görünmemelidir; araç alanı varsa önceliklidir.
   */
  function getVehicleKaportaParcalari(vehicle) {
    const resolved = {};
    const events = vehicle && Array.isArray(vehicle.events) ? vehicle.events : [];

    events.forEach(function(event) {
      const eventParts = event && event.type === 'kaza' && event.data && typeof event.data.hasarParcalari === 'object'
        ? event.data.hasarParcalari
        : null;
      if (!eventParts) return;

      Object.keys(eventParts).forEach(function(partId) {
        const state = eventParts[partId];
        if (state === 'boyali' || state === 'degisen') {
          resolved[partId] = state;
        }
      });
    });

    const vehicleParts = vehicle && vehicle.boyaliParcalar && typeof vehicle.boyaliParcalar === 'object'
      ? vehicle.boyaliParcalar
      : null;
    if (!vehicleParts) return resolved;

    Object.keys(vehicleParts).forEach(function(partId) {
      const state = vehicleParts[partId];
      if (state === 'boyali' || state === 'degisen') {
        resolved[partId] = state;
      }
    });
    return resolved;
  }

  /**
   * Boya şemasını detay ekranında render et (readonly)
   */
  function renderBoyaSchemaDetail(vehicle) {
    const container = document.getElementById('detail-boya-container');
    if (!container) return;

    getParsedKaportaSvg().then(function(svgClone) {
        if (!svgClone) return;

        container.innerHTML = '';

        // Şema genişliği: sol grid içinde, sol kolon genişliğine göre requestAnimationFrame ile uyarlanır (yatay -4px, dikey -8px küçültme; %20 küçültme)
        const schemaScale = 0.8; /* %20 küçültme */
        const svgOrgWidth = 148;
        const svgOrgHeight = 220;
        const shrinkX = 4;
        const shrinkY = 18; // Dikeyde toplam 10px daha küçük görünüm
        const defaultTargetWidth = Math.round((220 - shrinkX) * schemaScale);
        const targetHeight = Math.round(defaultTargetWidth * (148 / 220)) - shrinkY - 5; /* 5px daha kısa */

        // Wrapper oluştur (Şemayı tutacak kutu); yatayda ortalı, üstte 6px boşluk (üst metinle overlap önlenir)
        const svgWrapper = document.createElement('div');
        svgWrapper.className = 'kaporta-schema-wrapper';
        svgWrapper.style.cssText = `
            width: ${defaultTargetWidth}px;
            height: ${targetHeight}px;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: visible;
            flex-shrink: 0;
            margin: 6px auto 20px auto;
        `;

        // SVG'yi hazırla (zaten clone geldi)
        svgClone.setAttribute('width', String(svgOrgWidth));
        svgClone.setAttribute('height', String(svgOrgHeight));

        svgClone.style.cssText = `
            display: block;
            margin: 0;
            transform: rotate(90deg); /* Kilit nokta: Arabayı yatay yaptık */
            transform-origin: center center;
        `;

        svgWrapper.appendChild(svgClone);
        container.appendChild(svgWrapper);

        // --- RENKLENDİRME ---
        const partNames = getKaportaPartNames();
        const defaultGray = '#757575';

        const allParts = svgClone.querySelectorAll('path[id]');
        allParts.forEach(part => {
          part.setAttribute('fill', defaultGray);
          part.style.fill = defaultGray;
        });

        const boyaliParcalar = getVehicleKaportaParcalari(vehicle);
        Object.keys(boyaliParcalar).forEach(partId => {
          const state = boyaliParcalar[partId];
          const part = svgClone.querySelector(`#${partId}`);
          if (part) {
            if (state === 'boyali') {
              part.setAttribute('fill', '#5cb85c');
              part.style.fill = '#5cb85c';
            } else if (state === 'degisen') {
              part.setAttribute('fill', '#d40000');
              part.style.fill = '#d40000';
            }
            const partName = partNames[partId] || partId;
            const stateLabel = state === 'boyali' ? 'Boyalı' : state === 'degisen' ? 'Değişen' : 'Orijinal';
            part.setAttribute('title', `${partName} - ${stateLabel}`);
            part.style.cursor = 'help';
          }
        });

        allParts.forEach(part => {
          const partId = part.getAttribute('id');
          if (!boyaliParcalar[partId]) {
            const partName = partNames[partId] || partId;
            part.setAttribute('title', `${partName} - Orijinal`);
            part.style.cursor = 'help';
          }
        });

        // --- LEGEND ---
        const legend = document.createElement('div');
        legend.className = 'boya-legend';
        legend.innerHTML = `
          <div class="boya-legend-item"><span class="boya-legend-dot" style="background:#757575;"></span> Orijinal</div>
          <div class="boya-legend-item"><span class="boya-legend-dot" style="background:#28a745;"></span> Boyalı</div>
          <div class="boya-legend-item"><span class="boya-legend-dot" style="background:#d40000;"></span> Değişen</div>
        `;
        container.appendChild(legend);

        // Sol kolon genişliğine göre şema büyüklüğünü uyarla (sol grid içinde)
        requestAnimationFrame(function alignSchemaToLeftColumn() {
          const leftCol = DOM.vehicleDetailLeft;
          if (leftCol && container.isConnected) {
            const leftRect = leftCol.getBoundingClientRect();
            const padding = 16;
            const availableWidth = Math.max(0, leftRect.width - padding);
            const minW = 128;
            const maxW = 304;
            const clamped = Math.max(minW, Math.min(maxW, Math.round(availableWidth * 0.8)));
            const w = clamped - shrinkX;
            const h = Math.round(clamped * (148 / 220)) - shrinkY - 5; /* 5px daha kısa */
            svgWrapper.style.width = w + 'px';
            svgWrapper.style.height = h + 'px';

            // EKLENEN KISIM: Arabayı yatırdığımızda genişliği 220 oluyor.
            // Konteynera (w) sığması için dinamik scale uyguluyoruz.
            const scaleRatio = w / 220;
            svgClone.style.transform = `rotate(90deg) scale(${scaleRatio})`;
          }
        });
      })
      .catch(err => {
        console.error('SVG yükleme hatası:', err);
      });
  }

  // --- OLAY MODAL FONKSİYONLARI (tek #dinamik-olay-modal) ---

  function padDatePart(value) {
    return String(value || '').padStart(2, '0');
  }

  function isValidGgAaYyyyParts(day, month, year) {
    const d = parseInt(day, 10);
    const m = parseInt(month, 10);
    const y = parseInt(year, 10);
    if (!d || !m || !y || m < 1 || m > 12) return false;
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === (m - 1) && dt.getDate() === d;
  }

  function normalizeGgAaYyyyInput(value) {
    const raw = String(value || '').trim();
    if (!raw) return '';
    const separated = raw.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);
    if (separated && isValidGgAaYyyyParts(separated[1], separated[2], separated[3])) {
      return padDatePart(separated[1]) + '/' + padDatePart(separated[2]) + '/' + separated[3];
    }

    const digits = raw.replace(/[^\d]/g, '');
    if (digits.length === 8) {
      const dd = digits.slice(0, 2);
      const mm = digits.slice(2, 4);
      const yyyy = digits.slice(4, 8);
      if (isValidGgAaYyyyParts(dd, mm, yyyy)) return dd + '/' + mm + '/' + yyyy;

      const yyyyAlt = digits.slice(0, 4);
      const mmAlt = digits.slice(4, 6);
      const ddAlt = digits.slice(6, 8);
      if (isValidGgAaYyyyParts(ddAlt, mmAlt, yyyyAlt)) return ddAlt + '/' + mmAlt + '/' + yyyyAlt;
    }

    return raw;
  }

  function normalizeGgAaYyyyInputElement(input) {
    if (!input) return '';
    const normalized = normalizeGgAaYyyyInput(input.value);
    if (normalized) input.value = normalized;
    return normalized;
  }

  function parseGgAaYyyyToIso(tr) {
    const normalized = normalizeGgAaYyyyInput(tr);
    const m = normalized.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
    if (!m || !isValidGgAaYyyyParts(m[1], m[2], m[3])) return '';
    return m[3] + '-' + m[2] + '-' + m[1];
  }

  function formatIsoToGgAaYyyy(iso) {
    const m = String(iso || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? (m[3] + '/' + m[2] + '/' + m[1]) : '';
  }

  /**
   * Olay Ekle (#dinamik-olay-modal) type=date: mobil WebKit .has-value + iOS ilk çizim.
   * Taşıtlar modülü kayit.js olmadan yüklenebildiği için burada bağlanır (tek nokta).
   */
  function syncDinamikOlayDateInputVisual(input) {
    if (!input || input.type !== 'date' || !input.closest('#dinamik-olay-modal')) return;
    const hasValue = !!input.value;
    input.classList.toggle('has-value', hasValue);
    /* Boşta şeffaf yapma: mobilde yerel tarih metni baştan görünsün */
    if (hasValue || input === document.activeElement) {
      input.style.color = '#888';
    } else {
      input.style.color = 'rgba(255, 255, 255, 0.42)';
    }
  }
  function repaintDinamikOlayDateInput(input) {
    if (!input || input.type !== 'date') return;
    var val = input.value;
    if (val) {
      input.value = '';
      requestAnimationFrame(function() {
        input.value = val;
        syncDinamikOlayDateInputVisual(input);
      });
    } else {
      syncDinamikOlayDateInputVisual(input);
    }
  }
  function bindDinamikOlayDateInputsForIos(modal) {
    if (!modal) return;
    modal.querySelectorAll('input[type="date"].form-input').forEach(function(input) {
      if (!input.closest('#dinamik-olay-modal')) return;
      if (!input.dataset.olayDateIosBound) {
        input.dataset.olayDateIosBound = '1';
        function onUpd() { syncDinamikOlayDateInputVisual(input); }
        input.addEventListener('change', onUpd);
        input.addEventListener('input', onUpd);
        input.addEventListener('blur', onUpd);
        input.addEventListener('focus', onUpd);
      }
      repaintDinamikOlayDateInput(input);
    });
  }

  function getTodayIsoDateLocal() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  /** Olay formu render sonrası tarih helper'larını hemen + rAF ile senkronla (iOS ilk çizim gecikmesini önler). */
  function applyDinamikOlayFormDateHelpers(modal) {
    if (!modal) return;
    modal.querySelectorAll('input[type="date"]').forEach(function(input) {
      if (typeof window.setupDatePlaceholder === 'function') {
        window.setupDatePlaceholder(input);
      } else if (typeof setupDatePlaceholder === 'function') {
        setupDatePlaceholder(input);
      } else {
        const existing = input.parentElement && input.parentElement.querySelector('.date-placeholder');
        if (existing) existing.remove();

        const isMobileFallback = window.innerWidth <= 640;
        const skipDinamikDatePh = !!input.closest('#dinamik-olay-modal');
        if (!input.value && input !== document.activeElement && !skipDinamikDatePh) {
          const leftPx = isMobileFallback ? '12px' : '8px';
          const st = window.getComputedStyle(input);
          var pt = parseFloat(st.paddingTop); if (!Number.isFinite(pt)) pt = 0;
          var pb = parseFloat(st.paddingBottom); if (!Number.isFinite(pb)) pb = 0;
          var ih = parseFloat(st.height);
          if (!Number.isFinite(ih) || ih <= 0) ih = input.getBoundingClientRect().height;
          if (!Number.isFinite(ih) || ih <= 0) ih = 22;
          const parent = input.parentElement;
          const inputRect = input.getBoundingClientRect();
          const parentRect = parent ? parent.getBoundingClientRect() : inputRect;
          const inputOffsetTop = inputRect.top - parentRect.top;
          const fs = parseFloat(st.fontSize) || 10;
          const ph = fs * 1.2;
          const contentCenter = inputOffsetTop + pt + (ih - pt - pb) / 2;
          const topPx = contentCenter - ph / 2;
          const placeholder = document.createElement('span');
          placeholder.className = 'date-placeholder';
          placeholder.textContent = 'gg.aa.yyyy';
          placeholder.style.cssText = 'position: absolute; left: ' + leftPx + '; top: ' + topPx + 'px; color: #666 !important; pointer-events: none; font-size: 10px; z-index: 100; line-height: ' + ph + 'px;';

          if (parent) {
            parent.style.position = 'relative';
            parent.appendChild(placeholder);

            function updatePlaceholder() {
              if (input.value || input === document.activeElement) {
                placeholder.style.display = 'none';
              } else {
                placeholder.style.display = 'block';
              }
            }

            input.addEventListener('change', updatePlaceholder);
            input.addEventListener('focus', function() {
              placeholder.style.display = 'none';
            });
            input.addEventListener('blur', updatePlaceholder);
            updatePlaceholder();
          }
        }
      }
    });
    bindGgAaYyyyTextInputs(modal);
    setupOlayGgAaYyyyPickers(modal);
    bindDinamikOlayDateInputsForIos(modal);
  }

  /** sigorta/kasko/muayene gg/aa/yyyy metin alanlarını kayıttan önce normalize et */
  function bindGgAaYyyyTextInputs(modal) {
    if (!modal) return;
    ['sigorta-tarih', 'kasko-tarih', 'takograf-kalibrasyon-tarih', 'tasit-karti-yapilma-tarih', 'muayene-tarih', 'muayene-egzoz-yapilma-tarih'].forEach(function(id) {
      const input = modal.querySelector('#' + id);
      if (!input || input.dataset.ggaaNormalizeBound) return;
      input.dataset.ggaaNormalizeBound = '1';
      const normalize = function() { normalizeGgAaYyyyInputElement(input); };
      input.addEventListener('blur', normalize);
      input.addEventListener('change', normalize);
    });
  }

  /** Sigorta/kasko/muayene gg/aa/yyyy metin alanına yerel tarih seçici + simge */
  function setupOlayGgAaYyyyPickers(modal) {
    if (!modal) return;
    const ids = ['sigorta-tarih', 'kasko-tarih', 'takograf-kalibrasyon-tarih', 'tasit-karti-yapilma-tarih', 'muayene-tarih', 'muayene-egzoz-yapilma-tarih'];
    const calendarSvg = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>';
    ids.forEach(function(id) {
      const textEl = modal.querySelector('#' + id);
      if (!textEl || textEl.closest('.olay-date-mobile-wrap')) return;
      const par = textEl.parentNode;
      if (!par) return;
      const wrap = document.createElement('div');
      wrap.className = 'olay-date-mobile-wrap';
      par.insertBefore(wrap, textEl);
      wrap.appendChild(textEl);
      textEl.classList.add('olay-date-mobile-text');

      const pickerSlot = document.createElement('div');
      pickerSlot.className = 'olay-date-mobile-picker-slot';

      const nativeInp = document.createElement('input');
      nativeInp.type = 'date';
      nativeInp.className = 'olay-date-mobile-native';
      nativeInp.setAttribute('aria-label', 'Tarih se\u00e7');
      const iso0 = parseGgAaYyyyToIso(textEl.value);
      if (iso0) nativeInp.value = iso0;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'olay-date-mobile-btn';
      btn.setAttribute('aria-hidden', 'true');
      btn.tabIndex = -1;
      btn.innerHTML = calendarSvg;

      function syncNativeFromText() {
        const normalized = normalizeGgAaYyyyInputElement(textEl);
        const v = parseGgAaYyyyToIso(normalized);
        nativeInp.value = v || '';
      }
      function syncTextFromNative() {
        if (nativeInp.value) textEl.value = formatIsoToGgAaYyyy(nativeInp.value);
      }

      function openOlayNativeDatePicker() {
        syncNativeFromText();
        if (typeof nativeInp.showPicker === 'function') {
          try {
            nativeInp.showPicker();
            return;
          } catch (err) {
            /* NotAllowedError veya tarayıcı kısıtı */
          }
        }
        nativeInp.focus({ preventScroll: true });
        nativeInp.click();
      }

      textEl.addEventListener('blur', syncNativeFromText);
      textEl.addEventListener('change', syncNativeFromText);
      nativeInp.addEventListener('change', syncTextFromNative);

      btn.setAttribute('aria-label', 'Tarih se\u00e7');
      btn.removeAttribute('aria-hidden');
      btn.tabIndex = 0;
      /* Adapter: kayit.js takvim servisi input elementi verir; parse/format gg/aa/yyyy string ile calisir */
      const olayCalendarAdapter = {
        readIso: function(inp) { return parseGgAaYyyyToIso(inp ? inp.value : ''); },
        writeIso: function(iso) { return iso ? formatIsoToGgAaYyyy(iso) : ''; }
      };
      function openOlayCustomCalendar() {
        if (window.MedisaDateCalendar && typeof window.MedisaDateCalendar.open === 'function') {
          window.MedisaDateCalendar.open(textEl, btn, olayCalendarAdapter);
          return;
        }
        if (typeof ensureMedisaDateCalendarReady === 'function') {
          ensureMedisaDateCalendarReady().then(function() {
            if (window.MedisaDateCalendar && typeof window.MedisaDateCalendar.open === 'function') {
              window.MedisaDateCalendar.open(textEl, btn, olayCalendarAdapter);
            } else {
              openOlayNativeDatePicker();
            }
          }).catch(function() { openOlayNativeDatePicker(); });
          return;
        }
        openOlayNativeDatePicker();
      }
      btn.addEventListener('mousedown', function(e) {
        e.preventDefault();
      });
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        openOlayCustomCalendar();
      });

      /* iOS Safari: ekran dışındaki type=date üzerinde showPicker/click genelde çalışmaz; simge butonu showPicker çağırır */
      pickerSlot.appendChild(btn);
      pickerSlot.appendChild(nativeInp);
      wrap.appendChild(pickerSlot);
    });
  }

  function formatOlayGgAaYyyyDefault(dateValue) {
    if (!dateValue) return '';
    var formatted = formatDateForDisplay(dateValue);
    if (/\s\d{2}:\d{2}$/.test(formatted)) formatted = formatted.replace(/\s+\d{2}:\d{2}$/, '');
    return normalizeGgAaYyyyInput(formatted);
  }

  function resolveOlayEgzozMuayeneDefaultGgAa(vehicle) {
    if (!vehicle) return '';
    if (Array.isArray(vehicle.events)) {
      for (var i = 0; i < vehicle.events.length; i++) {
        var ev = vehicle.events[i];
        var eventData = ev && ev.data ? ev.data : {};
        var yapilma = eventData.egzozMuayeneYapilmaDate;
        if (yapilma != null && String(yapilma).trim() !== '') {
          var yapilmaDefault = formatOlayGgAaYyyyDefault(yapilma);
          if (yapilmaDefault) return yapilmaDefault;
        }
      }
    }
    if (vehicle.egzozMuayeneDate) {
      var vehicleType = vehicle.vehicleType || vehicle.tip || 'otomobil';
      var profile = getVehicleTypeRuleProfile(vehicleType);
      var yearsBack = -getMuayeneRenewalYearsByProfile(profile);
      var previousIso = addYears(String(vehicle.egzozMuayeneDate).trim(), yearsBack);
      return formatOlayGgAaYyyyDefault(previousIso);
    }
    return '';
  }

  function syncOlayEgzozMuayeneFields() {
    const checkbox = document.getElementById('muayene-egzoz-different');
    const wrapper = document.getElementById('muayene-egzoz-date-wrapper');
    const input = document.getElementById('muayene-egzoz-yapilma-tarih');
    const visible = !!(checkbox && checkbox.checked);
    if (wrapper) wrapper.classList.toggle('egzoz-date-visible', visible);
    if (input) {
      input.disabled = !visible;
      if (visible && !String(input.value || '').trim() && input.dataset.egzozDefaultGgAa) {
        input.value = input.dataset.egzozDefaultGgAa;
        syncDinamikOlayDateInputVisual(input);
      }
      if (!visible) input.value = '';
      const nativeInput = input.closest('.olay-date-mobile-wrap')?.querySelector('.olay-date-mobile-native');
      if (nativeInput) {
        nativeInput.disabled = !visible;
        if (visible && input.value) nativeInput.value = parseGgAaYyyyToIso(input.value) || '';
        if (!visible) nativeInput.value = '';
      }
    }
  }

  /** Olay Ekle: Var/Yok detay textarea’ları içerik kadar dikey büyür (tek satır input yok). */
  function bindOlayDetayTextareaAutogrow(el) {
    if (!el) return function() {};
    function sync() {
      el.style.height = 'auto';
      var lh = parseFloat(window.getComputedStyle(el).lineHeight) || 22;
      var minH = Math.round(lh * 2);
      var maxH = Math.round(lh * 22);
      var sh = el.scrollHeight;
      var h = Math.min(Math.max(sh, minH), maxH);
      el.style.height = h + 'px';
      el.style.overflowY = sh > maxH ? 'auto' : 'hidden';
    }
    if (el.dataset.olayDetayAutogrowBound !== '1') {
      el.dataset.olayDetayAutogrowBound = '1';
      el.style.resize = 'none';
      el.style.boxSizing = 'border-box';
      el.addEventListener('input', sync);
      el.addEventListener('focus', sync);
    }
    return sync;
  }

  function getPolicyDateIso(rawDate) {
    if (typeof window.parseVehicleDateRawToIso === 'function') {
      return window.parseVehicleDateRawToIso(rawDate) || '';
    }
    const raw = String(rawDate || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
    return parseGgAaYyyyToIso(raw);
  }

  function isPolicyExpiryActive(rawDate) {
    const iso = getPolicyDateIso(rawDate);
    if (!iso) return false;
    const expiry = new Date(iso + 'T00:00:00');
    if (isNaN(expiry.getTime())) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    expiry.setHours(0, 0, 0, 0);
    return expiry.getTime() >= today.getTime();
  }

  function findLatestPolicyUpdateEvent(vehicle, eventType, expiryIso) {
    const events = Array.isArray(vehicle && vehicle.events) ? vehicle.events : [];
    let latest = null;
    for (let i = 0; i < events.length; i++) {
      const event = events[i] || {};
      if (String(event.type || '').trim() !== eventType) continue;
      if (!latest) latest = event;
      const eventExpiryIso = getPolicyDateIso(event.data && event.data.bitisTarihi);
      if (expiryIso && eventExpiryIso === expiryIso) return event;
    }
    return latest;
  }

  function getPolicyStartDateForForm(event, expiryIso) {
    if (event && event.date) {
      const eventDate = formatDateForDisplay(event.date).replace(/\s+\d{2}:\d{2}$/, '');
      return normalizeGgAaYyyyInput(eventDate) || eventDate;
    }
    return expiryIso ? formatIsoToGgAaYyyy(addYears(expiryIso, -1)) : '';
  }

  function prefillPolicyEventForm(vehicle, policyType) {
    if (!vehicle || (policyType !== 'sigorta' && policyType !== 'kasko')) return;
    const dateField = policyType === 'sigorta' ? 'sigortaDate' : 'kaskoDate';
    const expiryIso = getPolicyDateIso(vehicle[dateField]);
    if (!expiryIso || !isPolicyExpiryActive(expiryIso)) return;

    const event = findLatestPolicyUpdateEvent(vehicle, policyType + '-guncelle', expiryIso);
    const data = (event && event.data) || {};
    const values = {
      tarih: getPolicyStartDateForForm(event, expiryIso),
      firma: data.firma || '',
      acente: data.acente || '',
      iletisim: data.iletisim || ''
    };

    Object.keys(values).forEach(function(key) {
      const input = document.getElementById(policyType + '-' + key);
      if (input) input.value = values[key] != null ? String(values[key]) : '';
    });
  }

  function getPolicyOperationDateFieldHtml(documentType, labelText) {
    const fieldMeta = {
      sigorta: { inputId: 'sigorta-tarih', defaultLabel: 'Yenileme/Başlangıç (gg/aa/yyyy)' },
      kasko: { inputId: 'kasko-tarih', defaultLabel: 'Yenileme/Başlangıç (gg/aa/yyyy)' },
      takograf: { inputId: 'takograf-kalibrasyon-tarih', defaultLabel: 'Kalibrasyon Tarihi' }
    };
    const meta = fieldMeta[documentType];
    if (!meta) return '';
    const label = labelText || meta.defaultLabel;
    return '<div><label class="form-label" for="' + meta.inputId + '">' + label + '</label>' +
      '<input id="' + meta.inputId + '" class="form-input" type="text" placeholder="gg/aa/yyyy"></div>';
  }

  function validatePolicyDocumentOperationDate(documentType) {
    const inputIds = {
      sigorta: 'sigorta-tarih',
      kasko: 'kasko-tarih',
      takograf: 'takograf-kalibrasyon-tarih'
    };
    const invalidMessages = {
      sigorta: 'Geçerli bir yenileme/başlangıç tarihi girin (gg/aa/yyyy) veya alanı boş bırakın.',
      kasko: 'Geçerli bir yenileme/başlangıç tarihi girin (gg/aa/yyyy) veya alanı boş bırakın.',
      takograf: 'Geçerli bir kalibrasyon tarihi girin (gg/aa/yyyy) veya alanı boş bırakın.'
    };
    const inputId = inputIds[documentType];
    if (!inputId) return { valid: true };
    const uploadScope = document.getElementById('ruhsat-modal-content')
      || document.getElementById('dinamik-olay-modal');
    const tarihInput = uploadScope
      ? uploadScope.querySelector('#' + inputId)
      : document.getElementById(inputId);
    if (!tarihInput) return { valid: true };
    const raw = (tarihInput.value || '').trim();
    if (!raw) return { valid: true };
    const tarih = normalizeGgAaYyyyInputElement(tarihInput);
    const iso = parseGgAaYyyyToIso(tarih);
    if (!tarih || !iso) {
      return {
        valid: false,
        message: invalidMessages[documentType] || 'Geçerli bir tarih girin (gg/aa/yyyy) veya alanı boş bırakın.'
      };
    }
    return { valid: true, iso: iso };
  }

  function getEventFormHtml(type) {
    const labelCls = 'form-label';
    const inputCls = 'form-input';
    const section = (labelText, id, tag, attrs, inner) => {
      const list = attrs || [];
      let attrClass = null;
      const rest = [];
      for (let i = 0; i < list.length; i++) {
        const a = list[i];
        if (a[0] === 'class') attrClass = String(a[1] || '');
        else rest.push(a);
      }
      const escAttr = function (v) { return String(v || '').replace(/"/g, '&quot;'); };
      const joinRest = function () {
        return rest.map(function (a) { return a[0] + '="' + escAttr(a[1]) + '"'; }).join(' ');
      };
      const mergeClass = function (base, extra) {
        if (!extra || !String(extra).trim()) return base;
        var set = {};
        base.split(/\s+/).filter(Boolean).forEach(function (t) { set[t] = true; });
        String(extra).trim().split(/\s+/).forEach(function (t) { if (t) set[t] = true; });
        return Object.keys(set).join(' ');
      };
      var open;
      if (tag === 'input') {
        open = '<input id="' + id + '" class="' + escAttr(mergeClass(inputCls, attrClass)) + '" ' + joinRest() + '>';
      } else if (tag === 'textarea') {
        open = '<textarea id="' + id + '" class="' + escAttr(mergeClass(inputCls, attrClass)) + '" ' + joinRest() + '>' + (inner || '') + '</textarea>';
      } else if (tag === 'select') {
        open = '<select id="' + id + '" class="' + escAttr(mergeClass(inputCls, attrClass)) + '" ' + joinRest() + '>' + (inner || '') + '</select>';
      } else {
        open = '<div id="' + id + '" ' + list.map(function (a) { return a[0] + '="' + escAttr(a[1]) + '"'; }).join(' ') + '>' + (inner || '') + '</div>';
      }
      return '<div><label class="' + labelCls + '" for="' + id + '">' + labelText + '</label>' + open + '</div>';
    };
    /** Etiket + butonlar yan yana, 4px gap; Var/Evet=yeşil (hover-green), Yok/Hayır=kırmızı (hover-red) */
    const radioRow = (labelText, varVal, yokVal, varLbl, yokLbl) => {
      return '<div class="form-section-inline event-radio-row"><span class="' + labelCls + ' event-radio-label">' + labelText + '</span><div class="event-radio-actions"><button type="button" class="radio-btn hover-green" data-value="' + varVal + '">' + varLbl + '</button><button type="button" class="radio-btn hover-red" data-value="' + yokVal + '">' + yokLbl + '</button></div></div>';
    };
    const egzozMuayeneSection = () => {
      return '<label class="egzoz-olay-toggle" for="muayene-egzoz-different">' +
        '<input type="checkbox" id="muayene-egzoz-different">' +
        '<span>Egzoz Muayenesi Farklı Tarih İse İşaretleyin..</span>' +
        '</label>' +
        '<div id="muayene-egzoz-date-wrapper" class="egzoz-olay-date-wrapper">' +
        '<label class="' + labelCls + '" for="muayene-egzoz-yapilma-tarih">Egzoz Muayene Tarihi</label>' +
        '<input id="muayene-egzoz-yapilma-tarih" class="' + inputCls + '" type="text" placeholder="gg/aa/yyyy" disabled>' +
        '</div>';
    };
    switch (type) {
      case 'bakim':
        return '<div class="event-form-stack">' +
          section('Tarih (gg.aa.yyyy)', 'bakim-tarih', 'input', [['type', 'date'], ['class', 'olay-tarih-input']]) +
          section('Servis', 'bakim-servis', 'input', [['type', 'text'], ['placeholder', 'Servis adı']]) +
          section('Km', 'bakim-km', 'input', [['type', 'text'], ['placeholder', 'Km'], ['inputmode', 'numeric']]) +
          section('Tutar', 'bakim-tutar', 'input', [['type', 'text'], ['placeholder', 'Tutar']]) +
          section('Yapılan İşlemler', 'bakim-islemler', 'textarea', [['rows', '2'], ['placeholder', 'Yapılan işlemler']]) + '</div>';
      case 'kaza':
        return '<div class="event-form-stack">' +
          section('Tarih', 'kaza-tarih', 'input', [['type', 'date'], ['class', 'olay-tarih-input']]) +
          section('Kullanıcı', 'kaza-surucu', 'input', [['type', 'text'], ['placeholder', 'Kullanıcı']]) +
          section('Hasar Tutarı', 'kaza-tutar', 'input', [['type', 'text'], ['placeholder', 'Tutar']]) +
          '<div class="form-section-inline kaza-tramer-row"><span class="' + labelCls + ' kaza-tramer-label">Tramer Kaydı Oluştu mu?</span><div class="kaza-tramer-actions"><button type="button" class="radio-btn tramer-evet hover-red" data-value="evet" data-tramer-group="kaza">Evet</button><button type="button" class="radio-btn tramer-hayir hover-green" data-value="hayir" data-tramer-group="kaza">Hayır</button></div></div>' +
          '<div id="kaza-tramer-fields-wrap" style="display:none;">' +
          section('Tramer Tarih', 'kaza-tramer-tarih', 'input', [['type', 'date'], ['class', 'olay-tarih-input']]) +
          section('Tramer Tutar', 'kaza-tramer-tutar', 'input', [['type', 'text'], ['placeholder', 'Tutar']]) +
          '</div>' +
          section('Açıklama', 'kaza-aciklama', 'textarea', [['rows', '2'], ['placeholder', 'Kaza ile ilgili açıklama girin']]) +
          '<div class="kaza-kaporta-block"><span class="' + labelCls + ' kaza-kaporta-section-label">Kaporta / Hasar</span><div id="kaza-kaporta-container"></div></div></div>';
      case 'ceza':
        return '<div class="event-form-stack">' +
          section('Tarih', 'ceza-tarih', 'input', [['type', 'date'], ['class', 'olay-tarih-input']]) +
          '<div>' +
            '<label class="' + labelCls + '" id="ceza-user-label" for="ceza-user-trigger">Kullanıcı</label>' +
            '<input type="hidden" id="ceza-surucu">' +
            '<div id="ceza-user-wrap" class="ceza-user-dropdown-wrap">' +
              '<button type="button" id="ceza-user-trigger" class="form-input ceza-user-trigger placeholder" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ceza-user-dropdown" aria-labelledby="ceza-user-label ceza-user-trigger-text">' +
                '<span id="ceza-user-trigger-text"></span>' +
                '<svg class="ceza-user-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>' +
              '</button>' +
              '<div id="ceza-user-dropdown" class="ceza-user-dropdown" role="listbox" aria-hidden="true">' +
                '<div class="ceza-user-search-wrap">' +
                  '<input type="text" id="ceza-user-search" class="form-input ceza-user-search-input" placeholder="Kullanıcı Ara..." autocomplete="off" aria-label="Kullanıcı Ara">' +
                '</div>' +
                '<div id="ceza-user-list" class="ceza-user-list"></div>' +
                '<button type="button" id="ceza-user-add-btn" class="ceza-user-option ceza-user-option--add" data-add-user="1">+ Yeni Kullanıcı Ekle</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          section('Ceza Tutarı', 'ceza-tutar', 'input', [['type', 'text'], ['placeholder', 'Ör. 2.140TL']]) +
          section('Açıklama', 'ceza-aciklama', 'textarea', [['rows', '2'], ['placeholder', 'Açıklama']]) + '</div>';
      case 'sigorta':
        return '<div class="event-form-stack">' +
          getPolicyOperationDateFieldHtml('sigorta') +
          section('Firma', 'sigorta-firma', 'input', [['type', 'text'], ['placeholder', 'ör. Anadolu']]) +
          section('Acente', 'sigorta-acente', 'input', [['type', 'text'], ['placeholder', 'ör. Hayri Çetin']]) +
          section('İletişim', 'sigorta-iletisim', 'input', [['type', 'text'], ['placeholder', '05** *******']]) + '</div>';
      case 'kasko':
        return '<div class="event-form-stack">' +
          getPolicyOperationDateFieldHtml('kasko') +
          section('Firma', 'kasko-firma', 'input', [['type', 'text'], ['placeholder', 'ör. Anadolu']]) +
          section('Acente', 'kasko-acente', 'input', [['type', 'text'], ['placeholder', 'ör. Hayri Çetin']]) +
          section('İletişim', 'kasko-iletisim', 'input', [['type', 'text'], ['placeholder', '05** *******']]) + '</div>';
      case 'takograf':
        return '<div class="event-form-stack">' +
          section('Kalibrasyon Tarihi (gg/aa/yyyy)', 'takograf-kalibrasyon-tarih', 'input', [['type', 'text'], ['placeholder', 'gg/aa/yyyy']]) +
          section('Servis', 'takograf-servis', 'input', [['type', 'text'], ['placeholder', 'Servis adı']]) +
          section('Not', 'takograf-not', 'textarea', [['rows', '2'], ['placeholder', 'İsteğe bağlı not']]) + '</div>';
      case 'tasitkarti':
        return '<div class="event-form-stack">' +
          section('Yapılma Tarihi (gg/aa/yyyy)', 'tasit-karti-yapilma-tarih', 'input', [['type', 'text'], ['placeholder', 'gg/aa/yyyy']]) +
          section('Bitiş Tarihi (K2 Belgesi)', 'tasit-karti-bitis-display', 'div', [['class', inputCls], ['aria-readonly', 'true']]) + '</div>';
      case 'muayene': {
        const muayeneVehicle = (typeof window.currentDetailVehicleId !== 'undefined' && window.currentDetailVehicleId)
          ? readVehicles().find(function(v) { return String(v.id) === String(window.currentDetailVehicleId); })
          : null;
        const includeEgzoz = !muayeneVehicle || window.MedisaVehicleNotificationDomain.vehicleNeedsEgzozMuayene(muayeneVehicle);
        return '<div class="event-form-stack">' +
          section('Muayene Tarihi', 'muayene-tarih', 'input', [['type', 'text'], ['placeholder', 'gg/aa/yyyy']]) +
          (includeEgzoz ? egzozMuayeneSection() : '') + '</div>';
      }
      case 'anahtar':
        return '<div class="event-form-stack">' +
          radioRow('Yedek Anahtar Var mı?', 'var', 'yok', 'Var', 'Yok') +
          '<div id="anahtar-detay-wrapper" style="display:none;"><label class="' + labelCls + '" for="anahtar-detay-event">Detay (nerede)</label><textarea id="anahtar-detay-event" class="' + inputCls + '" rows="2" placeholder="Nerede?"></textarea></div></div>';
      case 'kredi':
        return '<div class="event-form-stack">' +
          radioRow('Hak Mahrumiyeti Var mı?', 'var', 'yok', 'Var', 'Yok') +
          '<div id="kredi-detay-wrapper-event" style="display:none;"><label class="' + labelCls + '" for="kredi-detay-event">Hak mahrumiyeti detay</label><textarea id="kredi-detay-event" class="' + inputCls + '" rows="2"></textarea></div></div>';
      case 'km':
        return '<div class="event-form-stack">' +
          section('Güncel KM', 'km-guncelle-input', 'input', [['type', 'text'], ['placeholder', 'Km'], ['inputmode', 'numeric']]) + '</div>';
      case 'lastik':
        return '<div class="event-form-stack">' +
          radioRow('Yazlık/ Kışlık Lastik Var mı?', 'var', 'yok', 'Var', 'Yok') +
          '<div id="lastik-adres-wrapper-event" style="display:none;"><label class="' + labelCls + '" for="lastik-adres-event">Adres</label><textarea id="lastik-adres-event" class="' + inputCls + '" rows="2"></textarea></div></div>';
      case 'utts':
        return '<div class="event-form-stack">' +
          radioRow('UTTS Cihazı Var mı?', 'evet', 'hayir', 'Evet', 'Hayır') + '</div>';
      case 'takip':
        return '<div class="event-form-stack">' +
          radioRow('Arvento Var mı?', 'evet', 'hayir', 'Evet', 'Hayır') + '</div>';
      case 'kaskokodu':
        return '<div class="event-form-stack">' +
          section('Kasko Kodu', 'kasko-kodu-guncelle-input', 'input', [['type', 'text'], ['placeholder', 'Kod'], ['inputmode', 'numeric'], ['pattern', '[0-9]*'], ['autocomplete', 'off']]) + '</div>';
      case 'sube':
        return '<div class="event-form-stack">' +
          section('Yeni Şube', 'sube-select', 'select', [], '<option value="">Şube Seçiniz</option>') + '</div>';
      case 'kullanici':
        return '<div class="event-form-stack">' +
          section('Kullanıcı', 'kullanici-select', 'select', [], '<option value="">Kullanıcı Seçiniz</option>') + '</div>';
      case 'satis':
        return '<div class="event-form-stack">' +
          radioRow('İşlem Türü', 'satis', 'pert', 'Satış', 'Pert') +
          section('Satış/Pert Tarihi', 'satis-tarih', 'input', [['type', 'date'], ['class', 'olay-tarih-input']]) +
          section('Tutar', 'satis-tutar', 'input', [['type', 'text'], ['placeholder', 'Tutar']]) +
          section('Açıklama', 'satis-aciklama', 'textarea', [['rows', '2'], ['placeholder', 'Açıklama']]) + '</div>';
      default:
        return '';
    }
  }

  /**
   * Olay modal menüsünü veya tek dinamik olay form modal'ını açar
   */
  function openEventModalBody(type, vehicleId, returnCategoryId) {
    closeDynamicModalCustomSelect();

    var effectiveVid = '';
    try {
      if (vehicleId != null && vehicleId !== '') effectiveVid = String(vehicleId).trim();
      if (!effectiveVid && window.currentDetailVehicleId != null) {
        effectiveVid = String(window.currentDetailVehicleId).trim();
      }
    } catch (eVid) {
      effectiveVid = '';
    }

    if (!effectiveVid && type !== 'ruhsat') {
      if (typeof window.__medisaLogError === 'function') {
        window.__medisaLogError('openEventModal', new Error('taşıt kimliği yok'), { type: type });
      }
      return;
    }

    if (type === 'menu') {
      if (DOM.dinamikOlayModal && DOM.dinamikOlayModal.classList.contains('active')) {
        DOM.dinamikOlayModal.classList.remove('active');
        DOM.dinamikOlayModal.style.display = 'none';
      }
      const modal = DOM.eventMenuModal;
      if (!modal) return;

      const menuList = DOM.eventMenuList;
      if (!menuList) return;

      // Menü listesini oluştur
      const currentMenuVehicle = readVehicles().find(v => String(v.id) === String(effectiveVid));
      renderVehicleContextRow(modal, currentMenuVehicle);
      const assignmentLocked = isArchivedVehicleAssignmentLocked(currentMenuVehicle);
      const availableEventIds = new Set(EVENT_MENU_DEFAULT_EVENT_IDS);
      if (window.MedisaVehicleNotificationDomain.vehicleNeedsTakograf(currentMenuVehicle)) availableEventIds.add('takograf');
      if (window.MedisaVehicleNotificationDomain.vehicleNeedsK2Belgesi(currentMenuVehicle)) availableEventIds.add('tasitkarti');
      if (!window.MedisaVehicleNotificationDomain.vehicleNeedsTrafikSigortasi(currentMenuVehicle)) availableEventIds.delete('sigorta');
      if (assignmentLocked) {
        availableEventIds.delete('sube');
        availableEventIds.delete('kullanici');
      } else {
        availableEventIds.add('sube');
        availableEventIds.add('kullanici');
      }

      const vid = (window.currentDetailVehicleId || vehicleId || '').toString();
      eventMenuRenderState.labels = EVENT_MENU_LABELS;
      eventMenuRenderState.vehicleId = vid;
      eventMenuRenderState.vehicle = currentMenuVehicle || null;
      eventMenuRenderState.groups = EVENT_MENU_GROUPS.map(function(group) {
        return {
          id: group.id,
          title: group.title,
          ids: group.ids
          .filter(function(eventId) { return availableEventIds.has(eventId); })
        };
      }).filter(function(group) {
        return group.ids.length > 0;
      });
      // Formdan geri dönüşte ara kategori ekranı korunur; yoksa kök menü.
      if (returnCategoryId && eventMenuRenderState.groups.some(function(g) { return g.id === returnCategoryId; })) {
        renderEventMenuCategoryItems(returnCategoryId);
      } else {
        renderEventMenuCategoryRoot();
      }

      modal.style.display = 'flex';
      requestAnimationFrame(() => {
        modal.classList.add('active');
      });
    } else {
      // Form açılışında aktif kategoriyi türet: geri dönüşte doğru ara ekrana dönülür.
      eventMenuRenderState.currentCategoryId = getCategoryIdForEventType(type);
      if (type === 'ruhsat') {
        window.currentDetailVehicleId = (vehicleId || window.currentDetailVehicleId || '').toString();
        if (typeof window.openVehicleDocumentsModal === 'function') window.openVehicleDocumentsModal(vehicleId || window.currentDetailVehicleId);
        return;
      }
      if (type === 'sube' || type === 'kullanici') {
        const lockedVehicle = readVehicles().find(v => String(v.id) === String(effectiveVid));
        if (isArchivedVehicleAssignmentLocked(lockedVehicle)) {
          window.medisaInfo('Arşivdeki taşıtlarda kullanıcı/şube ataması yapılamaz.');
          return;
        }
      }
      if (type === 'tasitkarti') {
        const k2ScopeVehicle = readVehicles().find(v => String(v.id) === String(effectiveVid));
        if (!window.MedisaVehicleNotificationDomain.vehicleNeedsK2Belgesi(k2ScopeVehicle)) {
          window.medisaInfo('Taşıt Kartı güncellemesi sadece K2 belgesi kapsamındaki taşıtlarda kullanılır.');
          return;
        }
      }
      if (type === 'sigorta') {
        const sigortaScopeVehicle = readVehicles().find(v => String(v.id) === String(effectiveVid));
        if (!window.MedisaVehicleNotificationDomain.vehicleNeedsTrafikSigortasi(sigortaScopeVehicle)) {
          window.medisaInfo('Trafik sigortası güncellemesi römork/yarı römork taşıtlarda kullanılmaz.');
          return;
        }
      }
      const modal = DOM.dinamikOlayModal;
      const formIcerik = DOM.dinamikOlayFormIcerik;
      const baslikEl = DOM.dinamikOlayBaslik;
      const kaydetBtn = DOM.dinamikOlayKaydetBtn;
      if (!modal || !formIcerik || !kaydetBtn) return;
      const currentEventVehicle = readVehicles().find(v => String(v.id) === String(effectiveVid));

      const getDynamicEventCloseTarget = function() {
        const currentVehicleId = (window.currentDetailVehicleId || vehicleId || '').toString();
        if (!currentVehicleId) return 'all';
        if (type !== 'sube') return 'menu';
        const vehicle = readVehicles().find(v => String(v.id) === String(currentVehicleId));
        return (vehicle && !vehicle.branchId) ? 'detail' : 'menu';
      };

      const closeDynamicEventByOrigin = function() {
        const currentVehicleId = (window.currentDetailVehicleId || vehicleId || '').toString();
        const closeTarget = getDynamicEventCloseTarget();

        if (closeTarget === 'detail') {
          if (typeof window.closeEventModal === 'function') {
            window.closeEventModal(type);
          }
          setTimeout(function() {
            if (currentVehicleId && typeof window.showVehicleDetail === 'function') {
              window.showVehicleDetail(currentVehicleId);
            }
          }, 300);
          return;
        }

        if (currentVehicleId && typeof window.closeEventModalAndShowEventMenu === 'function') {
          window.closeEventModalAndShowEventMenu(type);
        } else if (typeof window.closeAllModals === 'function') {
          window.closeAllModals();
        }
      };

      var backBarBtn = modal.querySelector('.universal-back-btn');
      if (backBarBtn) {
        var labelSpan = backBarBtn.querySelector('.universal-back-label');
        if (labelSpan) {
          if (getDynamicEventCloseTarget() === 'detail') {
            labelSpan.textContent = 'Taşıt Detay';
          } else {
            var returnCategoryTitle = getEventMenuCategoryTitle(getCategoryIdForEventType(type));
            labelSpan.textContent = returnCategoryTitle || 'Olay Ekle';
          }
        }
        backBarBtn.onclick = function(e) {
          e.stopPropagation();
          e.preventDefault();
          closeDynamicEventByOrigin();
        };
      }
      var modalCloseBtn = modal.querySelector('.modal-close');
      if (modalCloseBtn) modalCloseBtn.onclick = function(e) {
        e.stopPropagation();
        closeDynamicEventByOrigin();
      };
      var ruhsatBtnGroup = document.getElementById('ruhsat-btn-group');
      var cancelBtn = ruhsatBtnGroup ? ruhsatBtnGroup.querySelector('.universal-btn-cancel') : null;
      if (cancelBtn) cancelBtn.onclick = function(e) {
        e.stopPropagation();
        closeDynamicEventByOrigin();
      };

      formIcerik.id = 'dinamik-olay-form-icerik';
      window.currentDetailVehicleId = (vehicleId || window.currentDetailVehicleId || '').toString();
      const eventDefinition = EVENT_DEFINITIONS[type];
      const title = eventDefinition ? eventDefinition.modalTitle : 'OLAY EKLE';
      modal.dataset.eventType = type;
      baslikEl.textContent = title;
      renderVehicleContextRow(modal, currentEventVehicle);
      formIcerik.innerHTML = getEventFormHtml(type);
      if (!formIcerik.innerHTML.trim()) return;
      if (type === 'sigorta' || type === 'kasko') {
        prefillPolicyEventForm(currentEventVehicle, type);
      }

      kaydetBtn.onclick = null;
      kaydetBtn.style.display = '';
      kaydetBtn.textContent = 'Kaydet';
      if (eventDefinition && eventDefinition.saveHandlerName) {
        const handler = window[eventDefinition.saveHandlerName];
        if (typeof handler === 'function') {
          kaydetBtn.onclick = function() { handler(); };
        }
      }

      if (type === 'kaza') {
        // Kaza modal'ında mevcut boya şemasını göster (readonly) ve varsayılan kullanıcı
        const vehicle = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
        if (vehicle) {
          const container = document.getElementById('kaza-kaporta-container');
          if (container) {
            // Mevcut şemayı readonly göster
            renderBoyaSchemaKaza(vehicle, container);
          }
          // Varsayılan kullanıcı
          const kazaSurucuInput = document.getElementById('kaza-surucu');
          if (kazaSurucuInput && vehicle.tahsisKisi) {
            kazaSurucuInput.value = vehicle.tahsisKisi;
          }
          // Hasar tutarı input'una format event'i ekle
          const kazaTutarInput = document.getElementById('kaza-tutar');
          if (kazaTutarInput) {
            kazaTutarInput.addEventListener('blur', function() {
              const value = this.value.replace(/[^\d]/g, ''); // Sadece rakamlar
              if (value) {
                this.value = formatNumber(value);
              }
            });
          }
        }
        // Tramer Kaydı Evet/Hayır: seçime göre Tarih/Tutar alanlarını göster/gizle
        const tramerWrap = document.getElementById('kaza-tramer-fields-wrap');
        const tramerEvet = document.querySelector('#dinamik-olay-modal .tramer-evet');
        const tramerHayir = document.querySelector('#dinamik-olay-modal .tramer-hayir');
        if (tramerWrap && tramerEvet && tramerHayir) {
          tramerEvet.addEventListener('click', function() {
            tramerEvet.classList.add('active');
            tramerEvet.classList.remove('green');
            tramerHayir.classList.remove('active', 'green');
            // Inline style `display:none` başlangıçta verildiği için `''` her cihazda aynı davranmayabilir.
            // Evet seçilince alanların kesin açılması için platformlarda sağlam display değeri.
            tramerWrap.style.display = 'flex';
            tramerWrap.style.flexDirection = 'column';
          });
          tramerHayir.addEventListener('click', function() {
            tramerHayir.classList.add('active', 'green');
            tramerEvet.classList.remove('active');
            tramerWrap.style.display = 'none';
          });
          const tramerTutarInput = document.getElementById('kaza-tramer-tutar');
          if (tramerTutarInput) {
            tramerTutarInput.addEventListener('blur', function() {
              const value = this.value.replace(/[^\d]/g, '');
              if (value) this.value = formatNumber(value);
            });
          }
        }
      } else if (type === 'ceza') {
        const vehicle = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
        bindCezaUserDropdown(modal, vehicle);
        const cezaTarihInput = document.getElementById('ceza-tarih');
        if (cezaTarihInput && !cezaTarihInput.value) {
          cezaTarihInput.value = getTodayIsoDateLocal();
          syncDinamikOlayDateInputVisual(cezaTarihInput);
        }
        const cezaTutarInput = document.getElementById('ceza-tutar');
        if (cezaTutarInput) {
          cezaTutarInput.addEventListener('blur', function() {
            const value = this.value.replace(/[^\d]/g, '');
            if (value) this.value = formatNumber(value);
          });
        }
      } else if (type === 'takograf') {
        const vehicle = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
        const input = document.getElementById('takograf-kalibrasyon-tarih');
        if (input && vehicle) input.value = formatIsoToGgAaYyyy(vehicle.takografKalibrasyonDate || '');
      } else if (type === 'tasitkarti') {
        const vehicle = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
        const yapilmaInput = document.getElementById('tasit-karti-yapilma-tarih');
        if (yapilmaInput && vehicle) {
          yapilmaInput.value = formatIsoToGgAaYyyy(vehicle.tasitKartiYapilmaDate || '');
        }
        const bitisDisplay = document.getElementById('tasit-karti-bitis-display');
        if (bitisDisplay) {
          const k2ExpiryIso = getTasitKartiSourceK2ExpiryIsoDate(vehicle);
          bitisDisplay.textContent = k2ExpiryIso
            ? formatVehicleDocumentExpiryDate(k2ExpiryIso)
            : 'Önce K2 Belgesi Geçerlilik Süresi Kaydedilmelidir';
        }
      } else if (type === 'muayene') {
        const vid = vehicleId || window.currentDetailVehicleId;
        const vehicleMuayenePref = vid ? readVehicles().find(v => String(v.id) === String(vid)) : null;
        var muayeneDefaultGgAa = '';
        if (vehicleMuayenePref && Array.isArray(vehicleMuayenePref.events)) {
          for (var _mi = 0; _mi < vehicleMuayenePref.events.length; _mi++) {
            var _ev = vehicleMuayenePref.events[_mi];
            var _tp = String(_ev && _ev.type ? _ev.type : '').trim();
            if (_tp === 'muayene-guncelle' || _tp === 'muayene' || _tp === 'muayene-yenileme') {
              if (_ev.date != null && String(_ev.date).trim() !== '') {
                muayeneDefaultGgAa = formatDateForDisplay(_ev.date);
                if (/\s\d{2}:\d{2}$/.test(muayeneDefaultGgAa)) muayeneDefaultGgAa = muayeneDefaultGgAa.replace(/\s+\d{2}:\d{2}$/, '');
                break;
              }
            }
          }
        }
        if (!muayeneDefaultGgAa && vehicleMuayenePref && vehicleMuayenePref.muayeneDate) {
          var _vtMu = (vehicleMuayenePref.vehicleType || vehicleMuayenePref.tip || 'otomobil');
          var _profileMu = getVehicleTypeRuleProfile(_vtMu);
          var _subYears = -getMuayeneRenewalYearsByProfile(_profileMu);
          var _isoBack = addYears(String(vehicleMuayenePref.muayeneDate).trim(), _subYears);
          if (_isoBack) muayeneDefaultGgAa = formatDateForDisplay(_isoBack);
        }
        const muayeneTarihInput = document.getElementById('muayene-tarih');
        if (muayeneTarihInput) muayeneTarihInput.value = muayeneDefaultGgAa || formatDateForDisplay(new Date());
        const egzozTarihInput = document.getElementById('muayene-egzoz-yapilma-tarih');
        if (egzozTarihInput) {
          egzozTarihInput.dataset.egzozDefaultGgAa = resolveOlayEgzozMuayeneDefaultGgAa(vehicleMuayenePref);
        }
        const egzozCheckbox = document.getElementById('muayene-egzoz-different');
        if (egzozCheckbox) {
          egzozCheckbox.checked = false;
          egzozCheckbox.addEventListener('change', syncOlayEgzozMuayeneFields);
        }
        syncOlayEgzozMuayeneFields();
      } else if (type === 'kaskokodu') {
        const vehicle = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
        const input = document.getElementById('kasko-kodu-guncelle-input');
        if (input && vehicle) {
          input.value = vehicle.kaskoKodu || '';
        }
      } else if (type === 'sube') {
        // Şube değişikliği modal'ında şubeleri doldur
        const selectEl = document.getElementById('sube-select');
        if (selectEl) {
          selectEl.innerHTML = '<option value="">\u015Eube Se\u00E7iniz</option>';
          const branches = readBranches();
          branches.forEach(b => {
            const opt = document.createElement('option');
            opt.value = b.id;
            opt.textContent = b.name;
            selectEl.appendChild(opt);
          });
          ensureDynamicModalCustomSelect(selectEl, {
            placeholderText: 'Şube Seçiniz'
          });
        }
      } else if (type === 'kullanici') {
        // Kullanıcı atama modal'ında kullanıcıları doldur; Henüz Tanımlanmadı + en alta "+ Yeni Kullanıcı Ekle"
        const selectEl = document.getElementById('kullanici-select');
        if (selectEl) {
          const vehicle = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
          const fillAssignableUserOptions = function(targetSelect, targetVehicle, selectedUserId) {
            targetSelect.innerHTML = '<option value="">Kullanıcı Seçiniz</option>';
            const noneOpt = document.createElement('option');
            noneOpt.value = '__none__';
            noneOpt.textContent = 'Henüz Tanımlanmadı';
            noneOpt.hidden = true;
            targetSelect.appendChild(noneOpt);
            const users = getAssignableUsersForVehicle(targetVehicle);
            users.forEach(u => {
              const opt = document.createElement('option');
              opt.value = u.id;
              opt.textContent = u.name || u.isim || '-';
              targetSelect.appendChild(opt);
            });
            const addOpt = document.createElement('option');
            addOpt.value = '__add_user__';
            addOpt.textContent = '+ Yeni Kullanıcı Ekle';
            targetSelect.appendChild(addOpt);
            const selected = selectedUserId != null ? String(selectedUserId) : '';
            if (selected && users.some(function(u) { return String(u.id) === selected; })) {
              targetSelect.value = selected;
            } else {
              targetSelect.value = '';
            }
          };
          fillAssignableUserOptions(selectEl, vehicle, vehicle && vehicle.assignedUserId);
          ensureDynamicModalCustomSelect(selectEl, {
            placeholderText: 'Kullanıcı Seçiniz',
            secondaryValues: ['__add_user__'],
            mutedValues: ['__none__'],
            searchable: true,
            searchPlaceholder: 'Kullanıcı Ara',
            noResultsText: 'Kullanıcı bulunamadı'
          });
          if (!selectEl.dataset.kullaniciAddHandler) {
            selectEl.dataset.kullaniciAddHandler = '1';
            selectEl.addEventListener('change', function() {
              if (selectEl.value === '__add_user__') {
                selectEl.value = '';
                dismissVehicleAssignUserSavedListener();
                const currentVehicleId = vehicleId || window.currentDetailVehicleId;
                closeEventModal('kullanici');
                setTimeout(function() {
                  if (typeof window.openUserFormModal === 'function') {
                    window.openUserFormModal(null, { fromVehicleAssign: true });
                  }
                }, 350);
                const onUserSaved = function(ev) {
                  const newId = ev.detail && ev.detail.id;
                  dismissVehicleAssignUserSavedListener();
                  if (!newId || !selectEl.parentNode) return;
                  const refreshedVehicle = readVehicles().find(v => String(v.id) === String(currentVehicleId));
                  fillAssignableUserOptions(selectEl, refreshedVehicle, newId);
                  if (currentVehicleId) {
                    openEventModal('kullanici', currentVehicleId);
                  }
                };
                window._medisaVehicleAssignOnUserSaved = onUserSaved;
                window.addEventListener('userSaved', onUserSaved);
              }
            });
          }
        }
      } else if (type === 'anahtar') {
        // Anahtar modal'ında radio button handler'larını ekle
        const radioBtns = refreshModalRadioButtons(modal);
        const detayWrapper = document.getElementById('anahtar-detay-wrapper');
        const detayInput = document.getElementById('anahtar-detay-event');
        const syncDetayGrow = bindOlayDetayTextareaAutogrow(detayInput);
        radioBtns.forEach(b => b.classList.remove('active', 'green'));
        if (detayWrapper) detayWrapper.style.display = 'none';
        if (detayInput) detayInput.value = '';
        radioBtns.forEach(btn => {
          btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            radioBtns.forEach(b => { b.classList.remove('active', 'green'); });
            this.classList.add('active');
            if (this.dataset.value === 'var') this.classList.add('green');

            if (this.dataset.value === 'var') {
              if (detayWrapper) detayWrapper.style.display = 'block';
              if (detayInput) setTimeout(function() { detayInput.focus(); requestAnimationFrame(syncDetayGrow); }, 100);
            } else {
              if (detayWrapper) detayWrapper.style.display = 'none';
              if (detayInput) detayInput.value = '';
              requestAnimationFrame(syncDetayGrow);
            }
          });
        });
        (function prefillAnahtarOlayFromVehicle() {
          const vPref = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
          if (!vPref) return;
          if (vPref.anahtar === 'var') {
            const vBtn = Array.from(radioBtns).find(b => b.dataset.value === 'var');
            if (vBtn) vBtn.click();
            if (detayInput) detayInput.value = vPref.anahtarNerede != null ? String(vPref.anahtarNerede) : '';
          } else if (vPref.anahtar === 'yok') {
            const yBtn = Array.from(radioBtns).find(b => b.dataset.value === 'yok');
            if (yBtn) yBtn.click();
          }
        })();
        requestAnimationFrame(syncDetayGrow);
      } else if (type === 'kredi') {
        // Kredi modal'ında radio button handler'larını ekle
        const radioBtns = refreshModalRadioButtons(modal);
        const detayWrapper = document.getElementById('kredi-detay-wrapper-event');
        const detayInput = document.getElementById('kredi-detay-event');
        const syncDetayGrow = bindOlayDetayTextareaAutogrow(detayInput);
        radioBtns.forEach(b => b.classList.remove('active', 'green'));
        if (detayWrapper) detayWrapper.style.display = 'none';
        if (detayInput) detayInput.value = '';
        radioBtns.forEach(btn => {
          btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            radioBtns.forEach(b => { b.classList.remove('active', 'green'); });
            this.classList.add('active');
            if (this.dataset.value === 'var') this.classList.add('green');

            if (this.dataset.value === 'var') {
              if (detayWrapper) detayWrapper.style.display = 'block';
              if (detayInput) setTimeout(function() { detayInput.focus(); requestAnimationFrame(syncDetayGrow); }, 100);
            } else {
              if (detayWrapper) detayWrapper.style.display = 'none';
              if (detayInput) detayInput.value = '';
              requestAnimationFrame(syncDetayGrow);
            }
          });
        });
        (function prefillKrediOlayFromVehicle() {
          const vPref = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
          if (!vPref) return;
          if (vPref.kredi === 'var') {
            const vBtn = Array.from(radioBtns).find(b => b.dataset.value === 'var');
            if (vBtn) vBtn.click();
            if (detayInput) detayInput.value = vPref.krediDetay != null ? String(vPref.krediDetay) : '';
          } else if (vPref.kredi === 'yok') {
            const yBtn = Array.from(radioBtns).find(b => b.dataset.value === 'yok');
            if (yBtn) yBtn.click();
          }
        })();
        requestAnimationFrame(syncDetayGrow);
      } else if (type === 'lastik') {
        // Lastik modal'ında radio button handler'larını ekle
        const radioBtns = refreshModalRadioButtons(modal);
        const adresWrapper = document.getElementById('lastik-adres-wrapper-event');
        const adresInput = document.getElementById('lastik-adres-event');
        const syncAdresGrow = bindOlayDetayTextareaAutogrow(adresInput);

        radioBtns.forEach(b => b.classList.remove('active', 'green'));
        if (adresWrapper) adresWrapper.style.display = 'none';
        if (adresInput) adresInput.value = '';
        /* Varsayılan seçim yok: form nötr açılır */
        radioBtns.forEach(btn => {
          btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            radioBtns.forEach(b => { b.classList.remove('active', 'green'); });
            this.classList.add('active');
            if (this.dataset.value === 'var') this.classList.add('green');

            if (this.dataset.value === 'var') {
              if (adresWrapper) adresWrapper.style.display = 'block';
              if (adresInput) setTimeout(function() { adresInput.focus(); requestAnimationFrame(syncAdresGrow); }, 100);
            } else {
              if (adresWrapper) adresWrapper.style.display = 'none';
              if (adresInput) adresInput.value = '';
              requestAnimationFrame(syncAdresGrow);
            }
          });
        });
        (function prefillLastikOlayFromVehicle() {
          const vPref = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
          if (!vPref) return;
          if (vPref.lastikDurumu === 'var') {
            const vBtn = Array.from(radioBtns).find(b => b.dataset.value === 'var');
            if (vBtn) vBtn.click();
            if (adresInput) adresInput.value = vPref.lastikAdres != null ? String(vPref.lastikAdres) : '';
          } else if (vPref.lastikDurumu === 'yok') {
            const yBtn = Array.from(radioBtns).find(b => b.dataset.value === 'yok');
            if (yBtn) yBtn.click();
          }
        })();
        requestAnimationFrame(syncAdresGrow);
      } else if (type === 'bakim') {
        const bakimIslemler = document.getElementById('bakim-islemler');
        if (bakimIslemler && !bakimIslemler.dataset.expandBound) {
          bakimIslemler.dataset.expandBound = '1';
          bakimIslemler.addEventListener('input', function() {
            this.style.height = 'auto';
            var lineHeight = 22, minH = lineHeight * 2, maxH = lineHeight * 10;
            var newH = Math.min(Math.max(this.scrollHeight, minH), maxH);
            this.style.height = newH + 'px';
            this.style.overflow = this.scrollHeight > maxH ? 'auto' : 'hidden';
          });
        }
      } else if (type === 'km') {
        // Km modal'ında input'u temizle ve mevcut km'yi göster (opsiyonel)
        const kmInput = document.getElementById('km-guncelle-input');
        if (kmInput) {
          const vehicle = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
          // Mevcut güncel km varsa göster, yoksa boş bırak
          const currentKm = vehicle?.guncelKm || '';
          kmInput.value = currentKm ? formatNumber(currentKm) : '';
        }
      } else if (type === 'satis') {
        const radioBtns = refreshModalRadioButtons(modal);
        radioBtns.forEach(function(b) { b.classList.remove('active', 'green'); });
        radioBtns.forEach(function(btn) {
          btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            radioBtns.forEach(function(b) { b.classList.remove('active', 'green'); });
            this.classList.add('active');
            if (this.dataset.value === 'satis') this.classList.add('green');
          });
        });
        const tutarInput = document.getElementById('satis-tutar');
        if (tutarInput && !tutarInput.dataset.formatBound) {
          tutarInput.dataset.formatBound = '1';
          tutarInput.addEventListener('blur', function() {
            const value = this.value.replace(/[^\d]/g, '');
            if (value) this.value = formatNumber(value);
          });
        }
      }

      /* Ruhsat ekranından dönünce buton metni "Ruhsat Yükle" kalıyor; olay formlarında her zaman "Kaydet" olsun */
      var saveBtnEl = document.getElementById('dinamik-olay-kaydet-btn');
      if (saveBtnEl) saveBtnEl.textContent = 'Kaydet';
      var grp = document.getElementById('ruhsat-btn-group');
      if (grp) {
        grp.classList.remove('ruhsat-inline-view-mode', 'ruhsat-single-visible');
        grp.classList.add('olay-form-buttons');
      }

      // Modal'ı aç
      if (modal) {
        // Modal'ı hemen aç
        modal.style.display = 'flex';
        modal.classList.add('active');
        requestAnimationFrame(function() {
          var btn = document.getElementById('dinamik-olay-kaydet-btn');
          if (btn) btn.textContent = 'Kaydet';
          var g = document.getElementById('ruhsat-btn-group');
          if (g) {
            g.classList.remove('ruhsat-inline-view-mode', 'ruhsat-single-visible');
            g.classList.add('olay-form-buttons');
          }
        });
        // UTTS ve Takip modalları için event listener'ları modal açıldıktan sonra ekle
        if (type === 'utts' || type === 'takip') {
          requestAnimationFrame(() => {
            const radioBtns = refreshModalRadioButtons(modal);
            if (radioBtns.length > 0) {
              radioBtns.forEach(b => b.classList.remove('active', 'green'));

              radioBtns.forEach(btn => {
                btn.addEventListener('click', function(e) {
                  e.preventDefault();
                  e.stopPropagation();
                  radioBtns.forEach(b => b.classList.remove('active', 'green'));
                  this.classList.add('active');
                  if (this.dataset.value === 'evet') this.classList.add('green');
                });
              });

              const vPref = readVehicles().find(v => String(v.id) === String(vehicleId || window.currentDetailVehicleId));
              if (vPref) {
                if (type === 'utts') {
                  if (vPref.uttsTanimlandi === true) {
                    const eBtn = Array.from(radioBtns).find(b => b.dataset.value === 'evet');
                    if (eBtn) eBtn.click();
                  } else if (vPref.uttsTanimlandi === false) {
                    const hBtn = Array.from(radioBtns).find(b => b.dataset.value === 'hayir');
                    if (hBtn) hBtn.click();
                  }
                } else if (type === 'takip') {
                  if (vPref.takipCihaziMontaj === true) {
                    const eBtn = Array.from(radioBtns).find(b => b.dataset.value === 'evet');
                    if (eBtn) eBtn.click();
                  } else if (vPref.takipCihaziMontaj === false) {
                    const hBtn = Array.from(radioBtns).find(b => b.dataset.value === 'hayir');
                    if (hBtn) hBtn.click();
                  }
                }
              }
            }
          });
        }

        // Event menu'yu kapat (modal açıldıktan sonra)
        closeEventMenuModal();

        applyDinamikOlayFormDateHelpers(modal);
        requestAnimationFrame(function() {
          applyDinamikOlayFormDateHelpers(modal);
        });
        if (['sigorta', 'kasko', 'muayene', 'takograf', 'tasitkarti'].indexOf(type) >= 0
          && typeof ensureMedisaDateCalendarReady === 'function') {
          ensureMedisaDateCalendarReady().catch(function() {});
        }
      }
    }

    if (typeof window.syncMobileNotificationsDropdownHeight === 'function') {
      requestAnimationFrame(window.syncMobileNotificationsDropdownHeight);
    }
  }

  window.openEventModal = function(type, vehicleId, returnCategoryId) {
    var flushP = flushVehicleDetailNotesInlineSave();
    function proceed() {
      openEventModalBody(type, vehicleId, returnCategoryId);
    }
    if (flushP && typeof flushP.then === 'function') {
      flushP.then(proceed, proceed);
    } else {
      proceed();
    }
  };

  /**
   * Olay modal'ını kapat
   */
  window.closeEventModal = function(type) {
    const modalId = getEventModalId(type);

    if (!modalId) return;

    const modal = document.getElementById(modalId);
    if (modal) {
      resetModalState(modal);
      modal.classList.remove('active');
      setTimeout(() => modal.style.display = 'none', 300);
    }
  };

  /**
   * Event menu modal'ını kapat
   */
  window.closeEventMenuModal = function() {
    const modal = DOM.eventMenuModal;
    if (modal) {
      resetModalState(modal);
      modal.classList.remove('active');
      setTimeout(() => modal.style.display = 'none', 300);
    }
  };

  /**
   * Ruhsat modalından Taşıt Detay ekranına dön (geri ok ve Vazgeç için)
   */
  window.closeRuhsatAndBackToDetail = function() {
    // iOS print() çağrısı geç tetiklenirse kullanıcı başka ekrana giderken prompt çıkmasını engelle.
    window.__ruhsatPrintToken = null;
    closeEventModal('ruhsat');
    setTimeout(function() {
      if (window.currentDetailVehicleId) showVehicleDetail(window.currentDetailVehicleId);
    }, 300);
  };

  /**
   * Olay Ekle alt modalından Vazgeç: modalı kapat, Olay Ekle menüsünü tekrar aç (taşıt detaya dönme).
   */
  window.closeEventModalAndShowEventMenu = function(type) {
    const vehicleId = window.currentDetailVehicleId;
    const dynamicModal = DOM.dinamikOlayModal || document.getElementById(DINAMIK_OLAY_MODAL_ID);
    // openEventModal('menu') kök render edip currentCategoryId'yi sıfırlar; önce oku.
    const returnCategoryId = eventMenuRenderState.currentCategoryId;

    // Önce menüyü aç, sonra dinamik modalı kapat:
    // böylece iki modal arasında boş frame kalmaz ve Taşıt Detay "flash" etmez.
    openEventModal('menu', vehicleId, returnCategoryId);
    eventMenuRenderState.backGuardUntil = Date.now() + 400;

    requestAnimationFrame(function() {
      if (dynamicModal && dynamicModal.classList.contains('active')) {
        resetModalState(dynamicModal);
        dynamicModal.classList.remove('active');
        dynamicModal.style.display = 'none';
      } else {
        window.closeEventModal(type);
      }
    });
  };

  /**
   * Olay menüsünden taşıt detay ekranına dön (event-menu-modal içindeki "Taşıt Detay" butonu)
   */
  window.backToVehicleDetail = function() {
    closeEventMenuModal();
    if (window.currentDetailVehicleId) {
      showVehicleDetail(window.currentDetailVehicleId);
    }
  };

  const VEHICLE_DOCUMENT_TYPES = {
    ruhsat: {
      key: 'ruhsat',
      label: 'Ruhsat',
      title: 'RUHSAT',
      pathField: 'ruhsatPath',
      uploadButton: 'Ruhsat Yükle',
      changeLabel: 'Ruhsatı Değiştir',
      missingAlert: 'Lütfen ruhsat dosyası seçin.',
      successMessage: 'Ruhsat Başarıyla Yüklendi',
      icon: 'document'
    },
    sigorta: {
      key: 'sigorta',
      label: 'Sigorta Poliçesi',
      title: 'SİGORTA POLİÇESİ',
      pathField: 'sigortaPolicePath',
      uploadButton: 'Poliçe Yükle',
      changeLabel: 'Sigorta Poliçesini Değiştir',
      missingAlert: 'Lütfen sigorta poliçesi dosyası seçin.',
      successMessage: 'Sigorta Poliçesi Başarıyla Yüklendi',
      icon: 'shield'
    },
    kasko: {
      key: 'kasko',
      label: 'Kasko Poliçesi',
      title: 'KASKO POLİÇESİ',
      pathField: 'kaskoPolicePath',
      uploadButton: 'Poliçe Yükle',
      changeLabel: 'Kasko Poliçesini Değiştir',
      missingAlert: 'Lütfen kasko poliçesi dosyası seçin.',
      successMessage: 'Kasko Poliçesi Başarıyla Yüklendi',
      icon: 'shield'
    },
    k2: {
      key: 'k2',
      label: 'K2 Belgesi',
      title: 'K2 BELGESİ',
      pathField: 'k2BelgesiPath',
      uploadButton: 'K2 Belgesi Yükle',
      changeLabel: 'K2 Belgesini Değiştir',
      missingAlert: 'Lütfen K2 belgesi dosyası seçin.',
      successMessage: 'K2 Belgesi Başarıyla Yüklendi',
      icon: 'document',
      scope: 'settings'
    },
    tasit_karti: {
      key: 'tasit_karti',
      label: 'Taşıt Kartı',
      title: 'TAŞIT KARTI',
      pathField: 'tasitKartiPath',
      uploadButton: 'Taşıt Kartı Yükle',
      changeLabel: 'Taşıt Kartını Değiştir',
      missingAlert: 'Lütfen taşıt kartı dosyası seçin.',
      successMessage: 'Taşıt Kartı Başarıyla Yüklendi',
      icon: 'document'
    },
    takograf: {
      key: 'takograf',
      label: 'Takograf Belgesi',
      title: 'TAKOGRAF BELGESİ',
      pathField: 'takografBelgesiPath',
      uploadButton: 'Takograf Belgesi Yükle',
      changeLabel: 'Takograf Belgesini Değiştir',
      missingAlert: 'Lütfen takograf belgesi dosyası seçin.',
      successMessage: 'Takograf Belgesi Başarıyla Yüklendi',
      icon: 'document'
    },
    satis_sozlesmesi: {
      key: 'satis_sozlesmesi',
      label: 'Satış Sözleşmesi',
      title: 'SATIŞ SÖZLEŞMESİ',
      pathField: 'satisSozlesmesiPath',
      uploadButton: 'Satış Sözleşmesi Yükle',
      changeLabel: 'Satış Sözleşmesini Değiştir',
      missingAlert: 'Lütfen satış sözleşmesi dosyası seçin.',
      successMessage: 'Satış Sözleşmesi Başarıyla Yüklendi',
      icon: 'document'
    }
  };

  const VEHICLE_DOCUMENT_UPLOAD_EVENT_LABELS = {
    'ruhsat-yukle': 'Ruhsat Belgesi',
    'sigorta-policesi-yukle': 'Sigorta Poliçesi',
    'kasko-policesi-yukle': 'Kasko Poliçesi',
    'takograf-belgesi-yukle': 'Takograf Belgesi',
    'tasit-karti-yukle': 'Taşıt Kartı',
    'satis-sozlesmesi-yukle': 'Satış Sözleşmesi',
    'ruhsat-sil': 'Ruhsat Belgesi',
    'sigorta-policesi-sil': 'Sigorta Poliçesi',
    'kasko-policesi-sil': 'Kasko Poliçesi',
    'takograf-belgesi-sil': 'Takograf Belgesi',
    'tasit-karti-sil': 'Taşıt Kartı',
    'satis-sozlesmesi-sil': 'Satış Sözleşmesi'
  };

  function getVehicleDocumentUploadEventLabel(eventType, data) {
    const key = String(eventType || '').trim();
    return String((data && data.belgeTipi) || VEHICLE_DOCUMENT_UPLOAD_EVENT_LABELS[key] || '').trim();
  }

  function getVehicleDocumentConfig(documentType) {
    return VEHICLE_DOCUMENT_TYPES[String(documentType || 'ruhsat').trim()] || VEHICLE_DOCUMENT_TYPES.ruhsat;
  }

  function getVehicleDocumentPath(vehicle, documentType) {
    const config = getVehicleDocumentConfig(documentType);
    if (config.scope === 'settings') {
      return window.MedisaVehicleNotificationDomain.getK2BelgesiDocumentPathForVehicle(vehicle);
    }
    return vehicle ? String(vehicle[config.pathField] || '') : '';
  }

  /** Tek kaynak: window.parseVehicleDateRawToIso (data-manager.js) */
  function parseVehicleDocumentExpiryDate(rawDate) {
    if (typeof window.parseVehicleDateRawToIso !== 'function') return '';
    return window.parseVehicleDateRawToIso(rawDate) || '';
  }

  function formatVehicleDocumentExpiryDate(isoDate) {
    if (!isoDate) return '';
    const s = formatDateForDisplay(isoDate);
    return s || '';
  }

  function getTasitKartiExpiryDate(vehicle) {
    return String((vehicle && vehicle.tasitKartiExpiryDate) || window.MedisaVehicleNotificationDomain.getK2BelgesiExpiryDateForVehicle(vehicle) || '').trim();
  }

  function getTasitKartiSourceK2ExpiryIsoDate(vehicle) {
    return parseVehicleDocumentExpiryDate(window.MedisaVehicleNotificationDomain.getK2BelgesiExpiryDateForVehicle(vehicle));
  }

  function validateTasitKartiK2SourceDate(vehicle) {
    if (getTasitKartiSourceK2ExpiryIsoDate(vehicle)) return { valid: true };
    return { valid: false, message: 'Taşıt Kartı işlemi için önce K2 Belgesi Geçerlilik Süresi kaydedilmelidir.' };
  }

  function getVehicleDocumentKeysForVehicle(vehicle) {
    var keys = ['ruhsat', 'sigorta', 'kasko'];
    if (vehicleAllowsSatisSozlesmesi(vehicle)) {
      keys.push('satis_sozlesmesi');
    }
    if (window.MedisaVehicleNotificationDomain.vehicleNeedsK2Belgesi(vehicle)) {
      keys.push('tasit_karti');
    }
    if (window.MedisaVehicleNotificationDomain.vehicleNeedsTakograf(vehicle)) {
      keys.push('takograf');
    }
    return keys;
  }

  function getVehicleDocumentIconSvg(cfg) {
    if (!cfg) return '';
    var svgOpen = '<svg class="vehicle-document-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    var svgClose = '</svg>';
    if (cfg.key === 'sigorta') {
      return svgOpen +
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>' +
        '<path d="M7.6 11.3 10.3 14 16.4 7.9"></path>' +
        '<text x="12" y="18.1" fill="currentColor" stroke="none" font-family="Arial, sans-serif" font-size="3.8" font-weight="800" text-anchor="middle">S</text>' +
        svgClose;
    }
    if (cfg.key === 'kasko') {
      return svgOpen +
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>' +
        '<path d="M7.6 11.3 10.3 14 16.4 7.9"></path>' +
        '<text x="12" y="18.1" fill="currentColor" stroke="none" font-family="Arial, sans-serif" font-size="3.8" font-weight="800" text-anchor="middle">K</text>' +
        svgClose;
    }
      return svgOpen +
      '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>' +
      '<path d="M14 2v6h6"></path><path d="M16 13H8"></path><path d="M16 17H8"></path><path d="M10 9H8"></path>' +
      svgClose;
  }

  function isVehicleDocumentDesktopDragContext() {
    return typeof window.matchMedia === 'function'
      && window.matchMedia('(min-width: 641px)').matches;
  }

  function isVehicleDocumentPdfFile(file) {
    if (!file) return false;
    var name = String(file.name || '').toLowerCase();
    return file.type === 'application/pdf' || name.endsWith('.pdf');
  }

  var pendingVehicleDocumentDrop = null;
  var vehicleDocumentPageDragGuardBound = false;

  function clearPendingVehicleDocumentDrop() {
    pendingVehicleDocumentDrop = null;
  }

  function stagePendingVehicleDocumentDrop(vehicleId, documentType, file) {
    pendingVehicleDocumentDrop = {
      vehicleId: String(vehicleId || ''),
      documentType: String(documentType || ''),
      file: file
    };
  }

  function takePendingVehicleDocumentDrop(vehicleId, documentType) {
    var pending = pendingVehicleDocumentDrop;
    if (!pending || !pending.file) return null;
    pendingVehicleDocumentDrop = null;
    if (pending.vehicleId !== String(vehicleId || '')) return null;
    if (pending.documentType !== String(documentType || '')) return null;
    return pending.file;
  }

  function isVehicleDocumentDragSurfaceActive() {
    if (!isVehicleDocumentDesktopDragContext()) return false;
    var modal = document.getElementById('dinamik-olay-modal');
    return !!(modal && modal.classList.contains('active') && modal.dataset.eventType === 'documents');
  }

  function ensureVehicleDocumentPageDragGuard() {
    if (vehicleDocumentPageDragGuardBound) return;
    vehicleDocumentPageDragGuardBound = true;
    document.addEventListener('dragover', function(event) {
      if (!isVehicleDocumentDragSurfaceActive()) return;
      event.preventDefault();
    }, true);
    document.addEventListener('drop', function(event) {
      if (!isVehicleDocumentDragSurfaceActive()) return;
      event.preventDefault();
    }, true);
  }

  function discardStagedVehicleDocumentFileIfVehicleChanged(nextVehicleId) {
    var nextId = String(nextVehicleId || '');
    var pendingMismatch = !!(pendingVehicleDocumentDrop && pendingVehicleDocumentDrop.vehicleId !== nextId);
    var modal = document.getElementById('dinamik-olay-modal');
    var pinned = modal && modal.dataset ? String(modal.dataset.vehicleId || '') : '';
    var modalOpen = !!(modal && modal.classList.contains('active') && modal.dataset.eventType === 'documents');
    var pinnedMismatch = !!(modalOpen && pinned && pinned !== nextId);
    if (!pendingMismatch && !pinnedMismatch) return;
    clearPendingVehicleDocumentDrop();
    var input = document.getElementById('ruhsat-file-input');
    if (!input) return;
    input.value = '';
    var selectBox = document.querySelector('#ruhsat-modal-content .ruhsat-select-box');
    if (selectBox) {
      selectBox.classList.remove('upload-success');
      selectBox.innerHTML = '<span class="ruhsat-select-box-icon" aria-hidden="true">+</span>';
    }
    var confirmEl = document.querySelector('#ruhsat-modal-content .ruhsat-upload-replace-confirm');
    if (confirmEl) confirmEl.hidden = true;
    var saveBtn = document.getElementById('dinamik-olay-kaydet-btn');
    if (saveBtn) setRuhsatSaveBtnVisibility(saveBtn, false);
  }

  function openVehicleDocumentFromCardDrop(vehicleId, docKey, file) {
    var vid = String(vehicleId || '');
    var dt = String(docKey || '');
    if (!vid || !dt || !file) return;
    stagePendingVehicleDocumentDrop(vid, dt, file);
    if (typeof window.openVehicleDocumentModal !== 'function') {
      clearPendingVehicleDocumentDrop();
      return;
    }
    var opened = window.openVehicleDocumentModal(vid, dt);
    if (opened === false) {
      clearPendingVehicleDocumentDrop();
      return;
    }
    var modal = document.getElementById('dinamik-olay-modal');
    var content = document.getElementById('ruhsat-modal-content');
    var openedForDrop = !!(modal
      && modal.dataset.eventType === 'documents'
      && String(modal.dataset.vehicleId || '') === vid
      && content
      && String(content.dataset.vehicleId || '') === vid);
    if (!openedForDrop) {
      clearPendingVehicleDocumentDrop();
      return;
    }
    if (!content.querySelector('#ruhsat-file-input')) {
      renderRuhsatUploadForm(content, document.getElementById('dinamik-olay-kaydet-btn'), true, dt);
    }
    if (pendingVehicleDocumentDrop) clearPendingVehicleDocumentDrop();
  }

  function bindVehicleDocumentCardDragDrop(card, vehicleId, docKey) {
    var dragDepth = 0;
    function clearDrag() {
      dragDepth = 0;
      card.classList.remove('vehicle-document-card--drag-over');
    }
    card.addEventListener('dragenter', function(event) {
      if (!isVehicleDocumentDesktopDragContext()) {
        clearDrag();
        return;
      }
      event.preventDefault();
      dragDepth += 1;
      card.classList.add('vehicle-document-card--drag-over');
    });
    card.addEventListener('dragover', function(event) {
      if (!isVehicleDocumentDesktopDragContext()) {
        clearDrag();
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    });
    card.addEventListener('dragleave', function() {
      if (!isVehicleDocumentDesktopDragContext()) {
        clearDrag();
        return;
      }
      dragDepth -= 1;
      if (dragDepth <= 0) clearDrag();
    });
    card.addEventListener('drop', function(event) {
      event.preventDefault();
      event.stopPropagation();
      clearDrag();
      if (!isVehicleDocumentDesktopDragContext()) return;
      var files = event.dataTransfer && event.dataTransfer.files ? event.dataTransfer.files : null;
      if (!files || !files.length) return;
      if (files.length > 1) {
        window.medisaInfo('Yalnızca tek dosya bırakılabilir.');
        return;
      }
      var droppedFile = files[0];
      if (!isVehicleDocumentPdfFile(droppedFile)) {
        window.medisaInfo('Yalnızca PDF dosyası yüklenebilir.');
        return;
      }
      openVehicleDocumentFromCardDrop(vehicleId, docKey, droppedFile);
    });
  }

  function buildVehicleDocumentCardElement(vehicle, docKey, vehicleId) {
    const cfg = VEHICLE_DOCUMENT_TYPES[docKey];
    if (!cfg) return null;
    const vid = String(vehicleId || (vehicle && vehicle.id != null ? vehicle.id : '') || '');
    const docPath = getVehicleDocumentPath(vehicle, docKey);
    const hasDoc = !!docPath;
    if (hasDoc && !(typeof window.isMedisaIOSDevice === 'function' && window.isMedisaIOSDevice() && !isRuhsatImagePath(docPath))) {
      preloadIosPwaPrintDocument(vid, docPath, docKey);
    }
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'vehicle-document-card'
      + (hasDoc ? '' : ' vehicle-document-card-missing')
      + (docKey === 'satis_sozlesmesi' ? ' vehicle-document-card-satis-sozlesmesi' : '');
    card.setAttribute('aria-label', cfg.label);
    const iconWrap = document.createElement('div');
    iconWrap.className = 'vehicle-document-icon-wrap';
    iconWrap.innerHTML = getVehicleDocumentIconSvg(cfg);
    const labelEl = document.createElement('div');
    labelEl.className = 'vehicle-document-label';
    labelEl.textContent = cfg.label;
    const statusEl = document.createElement('div');
    statusEl.className = 'vehicle-document-status';
    statusEl.textContent = hasDoc ? 'Görüntüle / Değiştir' : 'Yükle';
    card.appendChild(iconWrap);
    card.appendChild(labelEl);
    card.appendChild(statusEl);
    card.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      window.openVehicleDocumentModal(vid, docKey);
    };
    bindVehicleDocumentCardDragDrop(card, vid, docKey);
    return card;
  }

  function renderVehicleDocumentsPicker(vehicle, container) {
    if (!container || !vehicle) return;
    const vid = String(vehicle.id != null ? vehicle.id : '');
    const allowedKeys = new Set(getVehicleDocumentKeysForVehicle(vehicle));
    const documentRows = [];
    if (allowedKeys.has('satis_sozlesmesi')) {
      documentRows.push({
        rowClass: 'vehicle-documents-row vehicle-documents-row-single',
        keys: ['satis_sozlesmesi']
      });
    }
    documentRows.push(
      { rowClass: 'vehicle-documents-row vehicle-documents-row-single', keys: ['ruhsat'] },
      { rowClass: 'vehicle-documents-row vehicle-documents-row-pair', keys: ['sigorta', 'kasko'] },
      { rowClass: 'vehicle-documents-row vehicle-documents-row-pair vehicle-documents-row-optional', keys: ['tasit_karti', 'takograf'] }
    );
    const picker = document.createElement('div');
    picker.className = 'vehicle-document-picker';
    documentRows.forEach(function(row) {
      const cards = row.keys
        .filter(function(key) { return allowedKeys.has(key); })
        .map(function(key) { return buildVehicleDocumentCardElement(vehicle, key, vid); })
        .filter(Boolean);
      if (!cards.length) return;
      const rowEl = document.createElement('div');
      rowEl.className = row.rowClass + (cards.length === 1 ? ' vehicle-documents-row-one' : '');
      cards.forEach(function(card) { rowEl.appendChild(card); });
      picker.appendChild(rowEl);
    });
    container.appendChild(picker);
  }

  /**
   * Ruhsat Yükleme modalını açar; vehicle.ruhsatPath varsa görüntüleme/yenileme, yoksa yükleme UI gösterir
   */
  function setRuhsatSaveBtnVisibility(saveBtn, visible) {
    if (!saveBtn) return;
    saveBtn.style.setProperty('display', visible ? 'inline-flex' : 'none', 'important');
    const actionGroup = document.getElementById('ruhsat-btn-group') || (saveBtn.id === 'dinamik-olay-kaydet-btn' && saveBtn.closest && saveBtn.closest('.universal-btn-group'));
    if (actionGroup) actionGroup.classList.toggle('ruhsat-single-visible', !visible);
  }

  function pinRuhsatUploadVehicleContext(vehicleId) {
    const vid = String(vehicleId || '').trim();
    if (!vid) return '';
    window.currentDetailVehicleId = vid;
    const modal = DOM.dinamikOlayModal || document.getElementById('dinamik-olay-modal');
    const content = document.getElementById('ruhsat-modal-content') || DOM.dinamikOlayFormIcerik;
    if (modal) modal.dataset.vehicleId = vid;
    if (content) content.dataset.vehicleId = vid;
    return vid;
  }

  function resolveRuhsatUploadVehicleId() {
    const modal = DOM.dinamikOlayModal || document.getElementById('dinamik-olay-modal');
    const content = document.getElementById('ruhsat-modal-content') || DOM.dinamikOlayFormIcerik;
    const fromModal = modal && modal.dataset && modal.dataset.vehicleId
      ? String(modal.dataset.vehicleId).trim()
      : '';
    const fromContent = content && content.dataset && content.dataset.vehicleId
      ? String(content.dataset.vehicleId).trim()
      : '';
    const fromGlobal = window.currentDetailVehicleId != null
      ? String(window.currentDetailVehicleId).trim()
      : '';
    return fromModal || fromContent || fromGlobal || '';
  }

  function findVehicleForDocumentUpload(vehicleId) {
    const rawId = String(vehicleId || '').trim();
    if (!rawId) return null;
    var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
    var vehicle = appTasitlar.find(function(v) { return String(v.id) === rawId; });
    if (vehicle) return vehicle;
    var vehicles = readVehicles();
    if (!Array.isArray(vehicles)) return null;
    return vehicles.find(function(v) { return String(v.id) === rawId; }) || null;
  }

  function setRuhsatInlineViewerMode(active) {
    const content = document.getElementById('ruhsat-modal-content') || (DOM.dinamikOlayFormIcerik && DOM.dinamikOlayModal && DOM.dinamikOlayModal.classList.contains('active') ? DOM.dinamikOlayFormIcerik : null);
    const actionGroup = document.getElementById('ruhsat-btn-group') || (DOM.dinamikOlayKaydetBtn && DOM.dinamikOlayKaydetBtn.closest && DOM.dinamikOlayKaydetBtn.closest('.universal-btn-group'));
    if (actionGroup) actionGroup.classList.toggle('ruhsat-inline-view-mode', !!active);
    if (content) content.classList.toggle('ruhsat-inline-view-mode', !!active);
  }

  function shouldUseInlineRuhsatViewer() {
    if (typeof window.isIOSPWA === 'function' && window.isIOSPWA()) {
      return false;
    }
    const hasMatchMedia = typeof window.matchMedia === 'function';
    const isMobileViewport = hasMatchMedia ? window.matchMedia('(max-width: 768px)').matches : window.innerWidth <= 768;
    const isStandalone = hasMatchMedia && (window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches);
    const ua = navigator.userAgent || '';
    const isiOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    return isMobileViewport || isStandalone || isiOS;
  }

  function isAndroidDevice() {
    return /Android/i.test(navigator.userAgent || '');
  }

  function openUrlInNewTab(url, targetWindow) {
    const targetUrl = String(url || '').trim();
    if (!targetUrl) return false;

    var iosPwa = typeof window.isIOSPWA === 'function' && window.isIOSPWA();

    if (!iosPwa) {
      const existingWindow = targetWindow && !targetWindow.closed ? targetWindow : null;
      if (existingWindow) {
        try {
          existingWindow.location.href = targetUrl;
          existingWindow.focus();
          return true;
        } catch (e) {}
      }
    }

    if (iosPwa) {
      try {
        var extWin = window.open(targetUrl, '_blank', 'noopener,noreferrer');
        if (extWin) return true;
      } catch (ePwa) {}
    }

    try {
      const a = document.createElement('a');
      a.href = targetUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      if (a.parentNode) a.parentNode.removeChild(a);
      return true;
    } catch (e) {
      try {
        window.open(targetUrl, '_blank', iosPwa ? 'noopener,noreferrer' : 'noopener');
        return true;
      } catch (ignored) {}
    }

    return false;
  }

  function buildPdfViewerUrl(baseUrl, fragment) {
    const cleanBase = String(baseUrl || '').split('#')[0];
    const cleanFragment = String(fragment || '').replace(/^#/, '');
    if (!cleanBase) return '';
    return cleanFragment ? (cleanBase + '#' + cleanFragment) : cleanBase;
  }

  /** Kısa ömürlü belge doc-token önbelleği (vehicleId::documentType veya settings::dtype). */
  var medisaDocTokenCache = new Map();
  var MEDISA_DOC_TOKEN_CACHE_MARGIN_MS = 30000;

  function getMedisaDocumentTokenCacheKey(vehicleId, documentType) {
    const dt = String(documentType || 'ruhsat').trim() || 'ruhsat';
    const cfg = getVehicleDocumentConfig(dt);
    if (cfg.scope === 'settings') {
      return 'settings::' + dt;
    }
    const vid = String(vehicleId || '').trim();
    if (!vid) return '';
    return vid + '::' + dt;
  }

  function invalidateMedisaDocumentTokenCache(vehicleId, documentType) {
    const cacheKey = getMedisaDocumentTokenCacheKey(vehicleId, documentType);
    if (cacheKey) medisaDocTokenCache.delete(cacheKey);
  }

  function parseMedisaDocumentUrlContext(rawUrl) {
    try {
      const u = new URL(String(rawUrl || '').trim(), window.location.href);
      return {
        vehicleId: String(u.searchParams.get('id') || '').trim(),
        documentType: String(u.searchParams.get('documentType') || 'ruhsat').trim() || 'ruhsat'
      };
    } catch (e) {
      return { vehicleId: '', documentType: 'ruhsat' };
    }
  }

  function appendDocTokenToDocumentUrl(rawUrl, docToken) {
    const base = String(rawUrl || '').trim();
    if (!base) return '';
    try {
      const u = new URL(base, window.location.href);
      u.searchParams.delete('token');
      if (docToken) {
        u.searchParams.set('doc', docToken);
      } else {
        u.searchParams.delete('doc');
      }
      return u.toString();
    } catch (e) {
      return toAbsoluteRuhsatUrl(base);
    }
  }

  function mintMedisaDocumentToken(vehicleId, documentType) {
    const dt = String(documentType || 'ruhsat').trim() || 'ruhsat';
    const cfg = getVehicleDocumentConfig(dt);
    const cacheKey = getMedisaDocumentTokenCacheKey(vehicleId, dt);
    const now = Date.now();
    if (cacheKey) {
      const cached = medisaDocTokenCache.get(cacheKey);
      if (cached && cached.token && cached.expiresAtMs > now + MEDISA_DOC_TOKEN_CACHE_MARGIN_MS) {
        return Promise.resolve(cached);
      }
    }

    const body = { documentType: dt };
    if (cfg.scope !== 'settings') {
      const vid = String(vehicleId || '').trim();
      if (!vid) {
        return Promise.reject(new Error('document-id-missing'));
      }
      body.vehicleId = vid;
    }

    return fetch('document_token.php', {
      method: 'POST',
      cache: 'no-store',
      headers: Object.assign({ 'Content-Type': 'application/json' }, buildMedisaAuthHeaders()),
      body: JSON.stringify(body)
    })
      .then(function(response) {
        return response.json().then(function(data) {
          if (!response.ok || !data || data.ok !== true || !data.token) {
            const err = new Error('document-token-mint-failed');
            err.httpStatus = response.status;
            err.message = (data && data.message) ? data.message : 'Belge erişim anahtarı alınamadı.';
            throw err;
          }
          const entry = {
            token: String(data.token),
            expiresAtMs: Number(data.expiresAt) > 0 ? Number(data.expiresAt) * 1000 : (now + 300000)
          };
          if (cacheKey) {
            medisaDocTokenCache.set(cacheKey, entry);
          }
          return entry;
        });
      });
  }

  function resolveMedisaDocumentAccessUrl(rawUrl, vehicleId, documentType) {
    const base = String(rawUrl || '').trim();
    if (!base) {
      return Promise.reject(new Error('document-url-missing'));
    }
    if (!getMedisaPortalToken()) {
      return Promise.resolve(toAbsoluteRuhsatUrl(base));
    }

    const parsed = parseMedisaDocumentUrlContext(base);
    const dt = String(documentType || parsed.documentType || 'ruhsat').trim() || 'ruhsat';
    const cfg = getVehicleDocumentConfig(dt);
    const vid = cfg.scope === 'settings'
      ? ''
      : String(vehicleId || parsed.vehicleId || window.currentDetailVehicleId || '').trim();

    return mintMedisaDocumentToken(vid, dt).then(function(entry) {
      return appendDocTokenToDocumentUrl(base, entry.token);
    });
  }

  function openBlankDocumentTab() {
    try {
      return window.open('about:blank', '_blank');
    } catch (e) {
      return null;
    }
  }

  /**
   * Belgeyi yeni sekmede açar. Oturum varsa doc-token ile ruhsat.php açılır (doğru sekme/dosya adı).
   * Token yoksa mevcut fetch + blob yedeği.
   */
  function openVehicleDocumentInNewTab(vehicleId, documentUrl, documentType, pdfViewerFragment) {
    const dt = documentType || 'ruhsat';
    const vid = String(vehicleId || window.currentDetailVehicleId || '').trim();
    let docUrl = String(documentUrl || '').trim();
    if (!docUrl) {
      docUrl = buildRuhsatDocumentUrl(vid, dt);
    }
    if (!docUrl) {
      return Promise.reject(new Error('document-url-missing'));
    }
    const fragment = typeof pdfViewerFragment === 'string' ? pdfViewerFragment : '';

    if (getMedisaPortalToken()) {
      const blankTab = openBlankDocumentTab();
      return resolveMedisaDocumentAccessUrl(docUrl, vid, dt)
        .then(function(authed) {
          const target = fragment !== '' ? buildPdfViewerUrl(authed, fragment) : authed;
          if (blankTab && !blankTab.closed) {
            try {
              blankTab.location.href = target;
              blankTab.focus();
            } catch (e) {
              openUrlInNewTab(target, blankTab);
            }
            return;
          }
          openUrlInNewTab(target);
        })
        .catch(function(err) {
          if (blankTab && !blankTab.closed) {
            try { blankTab.close(); } catch (closeErr) {}
          }
          return fetchRuhsatDocumentObjectUrl(vid, docUrl, dt).then(function(objectUrl) {
            const target = fragment !== '' ? buildPdfViewerUrl(objectUrl, fragment) : objectUrl;
            openUrlInNewTab(target);
          });
        });
    }

    return fetchRuhsatDocumentObjectUrl(vid, docUrl, dt).then(function(objectUrl) {
      const target = fragment !== '' ? buildPdfViewerUrl(objectUrl, fragment) : objectUrl;
      openUrlInNewTab(target);
    });
  }

  function getMedisaPortalToken() {
    try {
      if (typeof getStoredPortalToken === 'function') {
        return getStoredPortalToken() || '';
      }
      return localStorage.getItem('medisa_portal_token')
        || sessionStorage.getItem('medisa_portal_token')
        || localStorage.getItem('driver_token')
        || sessionStorage.getItem('driver_token')
        || '';
    } catch (e) {
      return '';
    }
  }

  function buildMedisaAuthHeaders(extraHeaders) {
    if (typeof buildAuthHeaders === 'function') {
      return buildAuthHeaders(extraHeaders || {});
    }
    const headers = Object.assign({}, extraHeaders || {});
    const token = getMedisaPortalToken();
    if (token) {
      headers.Authorization = 'Bearer ' + token;
    }
    return headers;
  }

  function buildVehicleDocumentEndpointUrl(endpoint, vehicleId, documentType) {
    const rawId = String(vehicleId || window.currentDetailVehicleId || '').trim();
    if (!rawId) return '';
    const dt = String(documentType || 'ruhsat').trim() || 'ruhsat';
    var verParam = '';
    var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
    var appV = appTasitlar.find(function(x) { return String(x.id) === rawId; });
    if (appV && appV.version != null) {
      verParam = String(Number(appV.version) || 1);
    }
    try {
      const targetUrl = new URL(endpoint, window.location.href);
      targetUrl.searchParams.set('id', rawId);
      if (verParam !== '') {
        targetUrl.searchParams.set('v', verParam);
      }
      if (dt !== 'ruhsat') {
        targetUrl.searchParams.set('documentType', dt);
      }
      return targetUrl.toString();
    } catch (e) {
      const encodedId = encodeURIComponent(rawId);
      var q = endpoint + '?id=' + encodedId;
      if (verParam !== '') {
        q += '&v=' + encodeURIComponent(verParam);
      }
      if (dt !== 'ruhsat') {
        q += '&documentType=' + encodeURIComponent(dt);
      }
      return q;
    }
  }

  function buildRuhsatDocumentUrl(vehicleId, documentType) {
    return buildVehicleDocumentEndpointUrl('ruhsat.php', vehicleId, documentType || 'ruhsat');
  }

  function isRuhsatImagePath(path) {
    return /\.(jpeg|jpg|png|gif|webp)(\?.*)?$/i.test(String(path || ''));
  }

  function getVehicleRuhsatPath(vehicleId) {
    const rawId = String(vehicleId || window.currentDetailVehicleId || '').trim();
    if (!rawId) return '';
    var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
    var vehicle = appTasitlar.find(function(item) { return String(item.id) === rawId; });
    if (!vehicle) {
      const vehicles = readVehicles();
      vehicle = Array.isArray(vehicles)
        ? vehicles.find(function(item) { return String(item.id) === rawId; })
        : null;
    }
    return vehicle ? String(vehicle.ruhsatPath || '') : '';
  }

  function isRuhsatImageForVehicle(vehicleId, fallbackPath) {
    const rawPath = String(fallbackPath || getVehicleRuhsatPath(vehicleId) || '');
    return isRuhsatImagePath(rawPath);
  }

  /** Ruhsat URL'ini yazdırma penceresinde kullanmak için mutlak yap. Alt dizinde (örn. /medisa/) çalışır. */
  function toAbsoluteRuhsatUrl(url) {
    const u = String(url || '').trim();
    if (!u) return '';
    if (/^https?:\/\//i.test(u)) return u;
    try {
      return new URL(u, window.location.href).href;
    } catch (e) {
      return u;
    }
  }

  function buildRuhsatCacheKey(vehicleId, ruhsatUrl, documentType) {
    const rawId = String(vehicleId || window.currentDetailVehicleId || '').trim();
    const absoluteUrl = toAbsoluteRuhsatUrl(ruhsatUrl);
    const dt = String(documentType || 'ruhsat').trim() || 'ruhsat';
    if (!rawId || !absoluteUrl) return '';
    var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
    var fv = appTasitlar.find(function(x) { return String(x.id) === rawId; });
    var verSeg = fv && fv.version != null ? String(Number(fv.version) || 1) : '1';
    return rawId + '::' + dt + '::' + verSeg + '::' + absoluteUrl;
  }

  var ruhsatDocumentCache = new Map();
  var medisaDocumentAuthContextKey = '';

  var MEDISA_PDFJS_VERSION = '3.11.174';
  var MEDISA_PDFJS_DIR = 'vendor/pdfjs/' + MEDISA_PDFJS_VERSION + '/';
  var MEDISA_PDFJS_MAIN = MEDISA_PDFJS_DIR + 'pdf.min.js';
  var MEDISA_PDFJS_WORKER = MEDISA_PDFJS_DIR + 'pdf.worker.min.js';
  var MEDISA_PDFJS_STANDARD_FONTS = MEDISA_PDFJS_DIR + 'standard_fonts/';
  var __medisaPdfJsLoadPromise = null;
  var __medisaActiveDocumentViewer = null;

  function createRuhsatDocumentCacheEntry() {
    return {
      blob: null,
      file: null,
      fileName: '',
      mimeType: '',
      kind: '',
      objectUrl: '',
      promise: null,
      originalCooldownUntil: 0,
      printPromise: null,
      printCooldownUntil: 0,
      printPageObjectUrls: [],
      printStagingFrame: null,
      printStagingReady: false,
      thumbObjectUrl: '',
      // legacy aliases kept only during transition reads; print path uses print* fields
      pdfStagingFrame: null,
      pdfStagingReady: false,
      pdfStagingPromise: null,
      pdfPrintPageObjectUrls: []
    };
  }

  function classifyVehicleDocumentMime(contentType, blobType) {
    var ct = String(contentType || blobType || '').toLowerCase().split(';')[0].trim();
    if (ct === 'application/pdf' || ct === 'application/x-pdf') return 'pdf';
    if (
      ct === 'image/jpeg' || ct === 'image/jpg' || ct === 'image/pjpeg' ||
      ct === 'image/png' || ct === 'image/webp' || ct === 'image/gif'
    ) {
      return 'image';
    }
    return '';
  }

  function shouldApplyOriginalDocumentCooldown(err) {
    var st = err && err.httpStatus;
    if (st === 401 || st === 403 || st === 404) return false;
    if (err && err.code === 'document-mime-mismatch') return false;
    return true;
  }

  function detachIosPwaPdfStagingFrame(entry) {
    if (!entry) return;
    entry.printStagingReady = false;
    entry.pdfStagingReady = false;
    var frame = entry.printStagingFrame || entry.pdfStagingFrame;
    entry.printStagingFrame = null;
    entry.pdfStagingFrame = null;
    if (!frame) return;
    try {
      frame.onload = null;
    } catch (e) {}
    try {
      frame.removeAttribute('srcdoc');
    } catch (e1) {}
    try {
      frame.src = 'about:blank';
    } catch (e2) {}
    if (frame.parentNode) {
      try {
        frame.parentNode.removeChild(frame);
      } catch (e3) {}
    }
  }

  function revokePrintPageObjectUrls(entry) {
    if (!entry) return;
    var urls = entry.printPageObjectUrls && entry.printPageObjectUrls.length
      ? entry.printPageObjectUrls
      : entry.pdfPrintPageObjectUrls;
    if (Array.isArray(urls)) {
      urls.forEach(function(pageUrl) {
        if (!pageUrl) return;
        try {
          URL.revokeObjectURL(pageUrl);
        } catch (pdfPageRevokeErr) {}
      });
    }
    entry.printPageObjectUrls = [];
    entry.pdfPrintPageObjectUrls = [];
  }

  function revokeRuhsatDocumentEntry(entry) {
    if (!entry) return;
    detachIosPwaPdfStagingFrame(entry);
    revokePrintPageObjectUrls(entry);
    if (entry.thumbObjectUrl) {
      try { URL.revokeObjectURL(entry.thumbObjectUrl); } catch (thumbErr) {}
    }
    if (entry.objectUrl) {
      try {
        URL.revokeObjectURL(entry.objectUrl);
      } catch (e) {}
    }
    entry.objectUrl = '';
    entry.thumbObjectUrl = '';
    entry.blob = null;
    entry.file = null;
    entry.fileName = '';
    entry.mimeType = '';
    entry.kind = '';
    entry.promise = null;
    entry.printPromise = null;
    entry.pdfStagingPromise = null;
  }

  function invalidateRuhsatDocumentCache(vehicleId, documentType) {
    const rawId = String(vehicleId || '').trim();
    if (!rawId || !ruhsatDocumentCache.size) return;
    const wantAll = documentType === undefined || documentType === null || documentType === '';
    const wantedType = String(documentType || 'ruhsat').trim();
    ruhsatDocumentCache.forEach(function(entry, cacheKey) {
      if (cacheKey.indexOf(rawId + '::') !== 0) return;
      const rest = cacheKey.slice((rawId + '::').length);
      const firstSeg = rest.split('::')[0];
      var keyDocType = null;
      if (Object.prototype.hasOwnProperty.call(VEHICLE_DOCUMENT_TYPES, firstSeg)) {
        keyDocType = firstSeg;
      } else if (/^\d+$/.test(firstSeg)) {
        keyDocType = 'ruhsat';
      } else {
        return;
      }
      if (!wantAll && keyDocType !== wantedType) return;
      revokeRuhsatDocumentEntry(entry);
      ruhsatDocumentCache.delete(cacheKey);
    });
  }

  function purgeMedisaVehicleDocumentCaches() {
    ruhsatDocumentCache.forEach(function(entry) {
      revokeRuhsatDocumentEntry(entry);
    });
    ruhsatDocumentCache.clear();
    medisaDocumentAuthContextKey = '';
    if (__medisaActiveDocumentViewer && typeof __medisaActiveDocumentViewer.destroy === 'function') {
      try { __medisaActiveDocumentViewer.destroy(); } catch (viewerPurgeErr) {}
    }
    __medisaActiveDocumentViewer = null;
  }
  window.purgeMedisaVehicleDocumentCaches = purgeMedisaVehicleDocumentCaches;

  function syncMedisaDocumentAuthCacheContext() {
    var sess = window.medisaSession;
    var uid = sess && sess.user
      ? String(sess.user.id || sess.user.username || sess.user.email || '')
      : '';
    var nextKey = uid
      ? ('user:' + uid)
      : (getMedisaPortalToken() ? 'auth-present' : 'anon');
    if (medisaDocumentAuthContextKey && medisaDocumentAuthContextKey !== nextKey) {
      purgeMedisaVehicleDocumentCaches();
    }
    medisaDocumentAuthContextKey = nextKey;
  }

  function buildDocumentFileFromBlob(blob, fileName, mimeType) {
    var name = String(fileName || 'belge.pdf');
    var type = String(mimeType || (blob && blob.type) || 'application/octet-stream');
    try {
      if (typeof File === 'function') {
        return new File([blob], name, { type: type, lastModified: Date.now() });
      }
    } catch (fileErr) {}
    try {
      blob.name = name;
    } catch (nameErr) {}
    return blob;
  }

  function fetchRuhsatDocumentEntry(vehicleId, ruhsatUrl, documentType, opts) {
    syncMedisaDocumentAuthCacheContext();
    const dt = documentType || 'ruhsat';
    const cacheKey = buildRuhsatCacheKey(vehicleId, ruhsatUrl, dt);
    const documentUrl = buildRuhsatDocumentUrl(vehicleId, dt);
    if (!cacheKey || !documentUrl) {
      return Promise.reject(new Error('document-key-missing'));
    }

    var vehicle = null;
    var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
    vehicle = appTasitlar.find(function(v) { return String(v.id) === String(vehicleId || window.currentDetailVehicleId || ''); });
    if (!vehicle) {
      vehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId || window.currentDetailVehicleId || ''); });
    }
    var pathVal = vehicle ? getVehicleDocumentPath(vehicle, dt) : '';
    var preferredName = buildVehicleDocumentDownloadFileName(vehicle, dt, pathVal);

    const now = Date.now();
    const existingEntry = ruhsatDocumentCache.get(cacheKey);
    if (existingEntry) {
      if (existingEntry.blob && existingEntry.objectUrl) {
        return Promise.resolve(existingEntry);
      }
      if (existingEntry.promise) {
        return existingEntry.promise;
      }
      if (existingEntry.originalCooldownUntil && existingEntry.originalCooldownUntil > now) {
        return Promise.reject(new Error('document-cooldown'));
      }
    }

    const entry = existingEntry || createRuhsatDocumentCacheEntry();
    var abortCtrl = null;
    try {
      if (typeof AbortController === 'function') abortCtrl = new AbortController();
    } catch (abortCreateErr) {}
    if (opts && opts.signal && abortCtrl) {
      if (opts.signal.aborted) {
        return Promise.reject(Object.assign(new Error('aborted'), { name: 'AbortError' }));
      }
      opts.signal.addEventListener('abort', function() {
        try { abortCtrl.abort(); } catch (abErr) {}
      }, { once: true });
    }

    entry.promise = fetch(documentUrl, {
      method: 'GET',
      cache: 'no-store',
      headers: buildMedisaAuthHeaders(),
      signal: abortCtrl ? abortCtrl.signal : undefined
    })
      .then(function(response) {
        var contentType = response.headers.get('Content-Type') || '';
        if (!response.ok) {
          var de = new Error(
            response.status === 404 ? 'document-not-found'
              : (response.status === 401 || response.status === 403 ? 'document-auth' : 'document-unavailable')
          );
          de.httpStatus = response.status;
          throw de;
        }
        return response.blob().then(function(blob) {
          var kind = classifyVehicleDocumentMime(contentType, blob && blob.type);
          if (!kind) {
            var mimeErr = new Error('document-mime-mismatch');
            mimeErr.code = 'document-mime-mismatch';
            mimeErr.httpStatus = response.status;
            throw mimeErr;
          }
          return { blob: blob, kind: kind, contentType: contentType };
        });
      })
      .then(function(payload) {
        revokeRuhsatDocumentEntry(entry);
        entry.blob = payload.blob;
        entry.kind = payload.kind;
        entry.mimeType = String((payload.contentType || payload.blob.type || '').split(';')[0].trim());
        entry.fileName = preferredName;
        entry.file = buildDocumentFileFromBlob(payload.blob, preferredName, entry.mimeType);
        entry.objectUrl = URL.createObjectURL(payload.blob);
        entry.promise = null;
        entry.originalCooldownUntil = 0;
        ruhsatDocumentCache.set(cacheKey, entry);
        return entry;
      })
      .catch(function(err) {
        entry.promise = null;
        if (!(err && (err.name === 'AbortError' || err.message === 'aborted'))) {
          if (shouldApplyOriginalDocumentCooldown(err)) {
            entry.originalCooldownUntil = Date.now() + 30000;
          } else {
            entry.originalCooldownUntil = 0;
          }
          ruhsatDocumentCache.set(cacheKey, entry);
        }
        throw err;
      });

    ruhsatDocumentCache.set(cacheKey, entry);
    return entry.promise;
  }

  function fetchRuhsatDocumentObjectUrl(vehicleId, ruhsatUrl, documentType) {
    return fetchRuhsatDocumentEntry(vehicleId, ruhsatUrl, documentType).then(function(entry) {
      return entry.objectUrl;
    });
  }

  function getCachedRuhsatDocumentObjectUrl(vehicleId, ruhsatUrl, documentType) {
    const cacheKey = buildRuhsatCacheKey(vehicleId, ruhsatUrl, documentType || 'ruhsat');
    const entry = cacheKey ? ruhsatDocumentCache.get(cacheKey) : null;
    return entry && entry.objectUrl ? entry.objectUrl : '';
  }


  function ensureMedisaPdfJs() {
    if (window.pdfjsLib && typeof window.pdfjsLib.getDocument === 'function') {
      try {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = MEDISA_PDFJS_WORKER;
      } catch (workerSetErr) {}
      return Promise.resolve(window.pdfjsLib);
    }
    if (__medisaPdfJsLoadPromise) return __medisaPdfJsLoadPromise;
    __medisaPdfJsLoadPromise = loadScript(MEDISA_PDFJS_MAIN + '?v=' + MEDISA_PDFJS_VERSION)
      .then(function() {
        if (!window.pdfjsLib || typeof window.pdfjsLib.getDocument !== 'function') {
          throw new Error('pdfjs-load-failed');
        }
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = MEDISA_PDFJS_WORKER;
        return window.pdfjsLib;
      })
      .catch(function(err) {
        __medisaPdfJsLoadPromise = null;
        throw err;
      });
    return __medisaPdfJsLoadPromise;
  }

  function isIosCanonicalDocumentViewerHost() {
    if (typeof window.isMedisaIOSDevice === 'function') return !!window.isMedisaIOSDevice();
    var ua = navigator.userAgent || '';
    return /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  /** Orijinal belge indirme dosya adı (preview JPG değil; ruhsat.php yolu / path uzantısı). */
  function buildVehicleDocumentDownloadFileName(vehicle, documentType, pathVal) {
    const cfg = getVehicleDocumentConfig(documentType);
    const rawPath = String(pathVal || '').trim();
    const baseName = rawPath.split(/[\\/]/).pop().split('?')[0];
    if (baseName && /\.[a-z0-9]+$/i.test(baseName)) return baseName;
    const plate = vehicle && vehicle.plate
      ? String(vehicle.plate).replace(/\s+/g, '').toLocaleUpperCase('tr-TR')
      : 'belge';
    var ext = '.pdf';
    var m = rawPath.match(/\.(jpe?g|png|gif|webp)$/i);
    if (m) ext = '.' + m[1].toLowerCase();
    else if (isRuhsatImagePath(rawPath)) ext = '.jpg';
    return plate + '-' + cfg.key + ext;
  }

  /** Orijinal belgeyi indir (ruhsat.php; preview endpoint yok). Desktop: fetch+blob. iOS: canonical viewer + Kaydet/Paylaş (raw PDF trap yok). */
  function downloadVehicleDocumentOriginal(vehicleId, documentType) {
    const dt = documentType || 'ruhsat';
    const cfg = getVehicleDocumentConfig(dt);
    const vid = String(vehicleId || window.currentDetailVehicleId || '').trim();
    if (!vid) return Promise.reject(new Error('vehicle-id-missing'));

    var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
    var vehicle = appTasitlar.find(function(v) { return String(v.id) === vid; });
    if (!vehicle) {
      vehicle = readVehicles().find(function(v) { return String(v.id) === vid; });
    }
    const pathVal = vehicle ? getVehicleDocumentPath(vehicle, dt) : '';
    if (!vehicle || !pathVal) {
      return Promise.reject(new Error('document-missing'));
    }

    const documentUrl = buildRuhsatDocumentUrl(vid, dt) || resolveRuhsatUrl(pathVal, vid, dt);
    const fileName = buildVehicleDocumentDownloadFileName(vehicle, dt, pathVal);

    function rejectOriginalDocumentDownload(err) {
      console.error(cfg.label + ' indirilemedi', err);
      var st = err && err.httpStatus;
      var msg = cfg.label + ' indirilemedi.';
      if (st === 404) {
        msg = cfg.label + ' veya taşıt kaydı sunucuda bulunamadı. Sayfayı yenileyip tekrar deneyin.';
      } else if (st === 401 || st === 403) {
        msg = 'Bu belge için oturum veya yetki yetersiz. Tekrar giriş yapmayı deneyin.';
      }
      window.medisaInfo(msg);
      throw err;
    }

    // iOS: raw top-level PDF navigation yasak; controlled viewer + native share.
    if (isIosCanonicalDocumentViewerHost()) {
      return openIosCanonicalDocumentViewer(vid, dt, { focusShare: true })
        .catch(rejectOriginalDocumentDownload);
    }

    return fetchRuhsatDocumentObjectUrl(vid, documentUrl, dt)
      .then(function(objectUrl) {
        const link = document.createElement('a');
        link.href = objectUrl;
        link.download = fileName;
        link.rel = 'noopener';
        link.style.display = 'none';
        document.body.appendChild(link);
        link.click();
        if (link.parentNode) link.parentNode.removeChild(link);
      })
      .catch(rejectOriginalDocumentDownload);
  }

  function preloadIosPwaImageDocument(vehicleId, documentPath, documentType) {
    if (!(typeof window.isMedisaIOSDevice === 'function' && window.isMedisaIOSDevice())) return Promise.resolve();
    if (!documentPath || !isRuhsatImagePath(documentPath)) return Promise.resolve();
    const dt = documentType || 'ruhsat';
    const preloadUrl = buildRuhsatDocumentUrl(vehicleId, dt) || toAbsoluteRuhsatUrl(documentPath);
    return fetchRuhsatDocumentObjectUrl(vehicleId, preloadUrl, dt).catch(function() {});
  }

  function buildIosPwaPdfPrintHtml(pageUrls) {
    var urls = Array.isArray(pageUrls) ? pageUrls.filter(Boolean) : [];
    var pageCount = urls.length;
    var pagesHtml = urls.map(function(pageUrl, index) {
      var isLast = index === pageCount - 1;
      // break class: multi-page'de yalnız son olmayan sayfalara page break.
      // Tek sayfada break-after:always / exact 297mm iOS'ta boş 2. sayfa üretir (CASE A).
      var breakClass = (!isLast && pageCount > 1) ? ' ruhsat-pdf-print-page--break' : '';
      return '<section class="ruhsat-pdf-print-page' + breakClass + '">' +
        '<img src="' + escapeHtml(pageUrl) + '" alt="Belge sayfası">' +
        '</section>';
    }).join('');
    var printCss = [
      '<style>',
      '*,*::before,*::after{box-sizing:border-box;}',
      'html,body{margin:0;padding:0;background:#e5e7eb;}',
      '.ruhsat-pdf-print-page{width:min(100vw - 24px,210mm);aspect-ratio:210/297;margin:12px auto;padding:0;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,.18);page-break-after:auto;break-after:auto;}',
      '.ruhsat-pdf-print-page--break{page-break-after:always;break-after:page;}',
      '.ruhsat-pdf-print-page:last-child{page-break-after:auto;break-after:auto;}',
      '.ruhsat-pdf-print-page img{display:block;width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain;margin:0;padding:0;border:0;}',
      '@media print{',
      '@page{size:A4 portrait;margin:0;}',
      'html,body{width:210mm !important;height:auto !important;min-height:0 !important;margin:0 !important;padding:0 !important;background:#fff !important;overflow:hidden !important;}',
      /* 297mm exact + rounding overflow = iOS blank trailing page; printable alanı güvenli küçült */
      '.ruhsat-pdf-print-page{width:210mm !important;height:296mm !important;max-height:296mm !important;min-height:0 !important;margin:0 !important;padding:0 !important;box-shadow:none !important;overflow:hidden !important;page-break-inside:avoid !important;break-inside:avoid !important;page-break-after:avoid !important;break-after:avoid-page !important;}',
      '.ruhsat-pdf-print-page--break{page-break-after:always !important;break-after:page !important;}',
      '.ruhsat-pdf-print-page:last-child,.ruhsat-pdf-print-page--break:last-child{page-break-after:avoid !important;break-after:avoid-page !important;}',
      '.ruhsat-pdf-print-page img{width:auto !important;height:auto !important;max-width:210mm !important;max-height:296mm !important;object-fit:contain !important;margin:0 !important;padding:0 !important;border:0 !important;}',
      '}',
      '</style>'
    ].join('');
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      printCss +
      '<title>Belge Yazdır</title></head><body>' + pagesHtml + '</body></html>';
  }

  function canvasToPrintObjectUrl(canvas) {
    return new Promise(function(resolve, reject) {
      try {
        canvas.toBlob(function(blob) {
          if (!blob) {
            reject(new Error('print-canvas-blob-failed'));
            return;
          }
          resolve(URL.createObjectURL(blob));
        }, 'image/jpeg', 0.82);
      } catch (canvasErr) {
        reject(canvasErr);
      }
    });
  }

  function prepareIosPdfPrintPagesFromEntry(entry, cacheKey) {
    if (!entry || !entry.blob) {
      return Promise.reject(new Error('print-source-missing'));
    }
    return ensureMedisaPdfJs().then(function(pdfjsLib) {
      return entry.blob.arrayBuffer().then(function(buf) {
        var loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(buf),
          standardFontDataUrl: MEDISA_PDFJS_STANDARD_FONTS
        });
        return loadingTask.promise.then(function(pdfDoc) {
          var sourcePageCount = Math.max(0, Number(pdfDoc.numPages) || 0);
          var pageCount = Math.max(1, Math.min(24, sourcePageCount || 1));
          var pageUrls = [];
          var pageIndex = 1;
          try {
            if (typeof console !== 'undefined' && console.info) {
              console.info('[medisa-print-audit]', {
                sourcePdfPages: sourcePageCount,
                preparedCap: pageCount
              });
            }
          } catch (auditLogErr) {}

          function releaseCanvas(canvas) {
            if (!canvas) return;
            try {
              canvas.width = 0;
              canvas.height = 0;
            } catch (releaseErr) {}
          }

          function renderNext() {
            if (pageIndex > pageCount) {
              try { pdfDoc.destroy(); } catch (destroyErr) {}
              return pageUrls;
            }
            return pdfDoc.getPage(pageIndex).then(function(page) {
              var baseViewport = page.getViewport({ scale: 1 });
              var targetWidth = 794;
              var scale = Math.min(2, targetWidth / Math.max(1, baseViewport.width));
              var viewport = page.getViewport({ scale: scale });
              var canvas = document.createElement('canvas');
              canvas.width = Math.floor(viewport.width);
              canvas.height = Math.floor(viewport.height);
              var ctx = canvas.getContext('2d', { alpha: false });
              var renderTask = page.render({ canvasContext: ctx, viewport: viewport });
              return renderTask.promise.then(function() {
                return canvasToPrintObjectUrl(canvas).then(function(url) {
                  releaseCanvas(canvas);
                  try { page.cleanup(); } catch (pageCleanErr) {}
                  pageUrls.push(url);
                  pageIndex += 1;
                  return renderNext();
                });
              }).catch(function(renderErr) {
                releaseCanvas(canvas);
                throw renderErr;
              });
            });
          }

          return renderNext();
        });
      });
    }).then(function(pageUrls) {
      if (!ruhsatDocumentCache.has(cacheKey)) {
        (pageUrls || []).forEach(function(u) {
          try { URL.revokeObjectURL(u); } catch (e) {}
        });
        return;
      }
      revokePrintPageObjectUrls(entry);
      detachIosPwaPdfStagingFrame(entry);
      entry.printPageObjectUrls = pageUrls;
      entry.pdfPrintPageObjectUrls = pageUrls;
      entry.printSourcePageCount = Array.isArray(pageUrls) ? pageUrls.length : 0;
      try {
        if (typeof console !== 'undefined' && console.info) {
          console.info('[medisa-print-audit]', {
            printAssetCount: entry.printSourcePageCount,
            printDomPageSelector: '.ruhsat-pdf-print-page'
          });
        }
      } catch (auditReadyErr) {}
      entry.printPromise = null;
      entry.pdfStagingPromise = null;
      entry.printCooldownUntil = 0;
      ruhsatDocumentCache.set(cacheKey, entry);
      wireIosPwaPdfStagingIframe(cacheKey, pageUrls);
    });
  }

  function wireIosPwaPdfStagingIframe(cacheKey, pageUrls) {
    if (!cacheKey || !Array.isArray(pageUrls) || !pageUrls.length) return;
    var entry = ruhsatDocumentCache.get(cacheKey);
    if (!entry) return;
    var ownedUrls = entry.printPageObjectUrls && entry.printPageObjectUrls.length
      ? entry.printPageObjectUrls
      : entry.pdfPrintPageObjectUrls;
    if (ownedUrls !== pageUrls) return;
    detachIosPwaPdfStagingFrame(entry);
    var frame = document.createElement('iframe');
    frame.setAttribute('aria-hidden', 'true');
    frame.style.cssText = window.MEDISA_PRINT_IFRAME_CSS_TEXT || 'position:fixed;left:0;top:0;width:100vw;height:100vh;border:0;opacity:0.01;pointer-events:none;visibility:visible;transform:translateX(-200vw);background:#fff;z-index:-1;';
    document.body.appendChild(frame);
    entry.printStagingFrame = frame;
    entry.pdfStagingFrame = frame;
    entry.printStagingReady = false;
    entry.pdfStagingReady = false;
    frame.onload = function() {
      frame.onload = null;
      if (entry.printStagingFrame !== frame && entry.pdfStagingFrame !== frame) return;
      var currentUrls = entry.printPageObjectUrls && entry.printPageObjectUrls.length
        ? entry.printPageObjectUrls
        : entry.pdfPrintPageObjectUrls;
      if (currentUrls !== pageUrls) return;
      entry.printStagingReady = true;
      entry.pdfStagingReady = true;
    };
    try {
      frame.srcdoc = buildIosPwaPdfPrintHtml(pageUrls);
    } catch (wirePdfSrcErr) {
      detachIosPwaPdfStagingFrame(entry);
    }
  }

  function getReadyIosPwaPdfPrintPageUrls(cacheKey) {
    var entry = cacheKey ? ruhsatDocumentCache.get(cacheKey) : null;
    if (!entry) return null;
    var urls = entry.printPageObjectUrls && entry.printPageObjectUrls.length
      ? entry.printPageObjectUrls
      : entry.pdfPrintPageObjectUrls;
    if (!Array.isArray(urls) || !urls.length) return null;
    return urls;
  }

  function preloadIosPwaPrintDocument(vehicleId, documentPath, documentType) {
    if (!(typeof window.isMedisaIOSDevice === 'function' && window.isMedisaIOSDevice())) return Promise.resolve();
    if (!documentPath) return Promise.resolve();
    const dt = documentType || 'ruhsat';
    if (isRuhsatImagePath(documentPath)) {
      return preloadIosPwaImageDocument(vehicleId, documentPath, dt);
    }
    var pdfUrl = buildRuhsatDocumentUrl(vehicleId, dt) || toAbsoluteRuhsatUrl(documentPath);
    var cacheKey = buildRuhsatCacheKey(vehicleId, pdfUrl, dt);
    if (!cacheKey) return Promise.resolve();
    var entry = ruhsatDocumentCache.get(cacheKey) || createRuhsatDocumentCacheEntry();
    if (entry.printPromise || entry.pdfStagingPromise) {
      ruhsatDocumentCache.set(cacheKey, entry);
      return entry.printPromise || entry.pdfStagingPromise;
    }
    if (entry.printStagingReady || entry.pdfStagingReady || getReadyIosPwaPdfPrintPageUrls(cacheKey)) {
      ruhsatDocumentCache.set(cacheKey, entry);
      return Promise.resolve();
    }
    if (entry.printCooldownUntil && entry.printCooldownUntil > Date.now()) {
      return Promise.reject(new Error('print-cooldown'));
    }

    var stagingPromise = fetchRuhsatDocumentEntry(vehicleId, pdfUrl, dt)
      .then(function(docEntry) {
        return prepareIosPdfPrintPagesFromEntry(docEntry, cacheKey);
      })
      .catch(function(err) {
        revokePrintPageObjectUrls(entry);
        entry.printPromise = null;
        entry.pdfStagingPromise = null;
        entry.printStagingReady = false;
        entry.pdfStagingReady = false;
        // Print/preview failure MUST NOT set originalCooldownUntil.
        entry.printCooldownUntil = Date.now() + 30000;
        ruhsatDocumentCache.set(cacheKey, entry);
        throw err;
      });
    entry.printPromise = stagingPromise;
    entry.pdfStagingPromise = stagingPromise;
    ruhsatDocumentCache.set(cacheKey, entry);
    return stagingPromise;
  }

  /**
   * Belge durum ikonu: belge varsa yeşil belge, yoksa kırmızı çarpılı belge.
   * Yalnız markup üretir; ağ isteği atmaz.
   */
  function getMedisaDocumentStatusIconSvg(hasDocument) {
    const iconClass = hasDocument ? 'ruhsat-preview-pdf-icon' : 'ruhsat-preview-missing-icon';
    const svgOpen = '<svg class="' + iconClass + '" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">';
    const documentPath = '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline>';
    const svgClose = '</svg>';
    const detail = hasDocument
      ? '<line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line>'
      : '<line x1="9.6" y1="12.6" x2="14.4" y2="17.4"></line><line x1="14.4" y1="12.6" x2="9.6" y2="17.4"></line>';
    return svgOpen + documentPath + detail + svgClose;
  }

  function hydrateRuhsatPreviewButton(previewBtn, vehicleId, ruhsatUrl, isImage, documentType) {
    if (!previewBtn) return;
    // Belge varsa yalnız yeşil belge ikonu; thumbnail/çerçeve/ağ isteği yok.
    previewBtn.innerHTML = getMedisaDocumentStatusIconSvg(true);
  }

  /**
   * Canonical document viewer (desktop / mobil / PWA ortak owner): ruhsat.php Blob +
   * PDF.js / <img> + Kaydet-Paylaş + ayrı Yazdır. Imagick sunucu önizlemesine bağımlılık yok.
   * Raw top-level PDF navigation yok.
   */
  function openMedisaCanonicalDocumentViewer(vehicleId, documentType, viewerOpts) {
    const opts = viewerOpts && typeof viewerOpts === 'object' ? viewerOpts : {};
    const dt = documentType || 'ruhsat';
    const cfg = getVehicleDocumentConfig(dt);
    const vid = String(vehicleId || window.currentDetailVehicleId || '').trim();
    if (!vid) return Promise.reject(new Error('vehicle-id-missing'));
    if (typeof window.openMedisaPreviewShell !== 'function') {
      return Promise.reject(new Error('preview-shell-missing'));
    }

    var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
    var vehicle = appTasitlar.find(function(v) { return String(v.id) === vid; });
    if (!vehicle) {
      vehicle = readVehicles().find(function(v) { return String(v.id) === vid; });
    }
    const pathVal = vehicle ? getVehicleDocumentPath(vehicle, dt) : '';
    if (!vehicle || !pathVal) return Promise.reject(new Error('document-missing'));

    const documentUrl = buildRuhsatDocumentUrl(vid, dt) || resolveRuhsatUrl(pathVal, vid, dt);
    const plate = vehicle && vehicle.plate
      ? String(vehicle.plate).replace(/\s+/g, '').toLocaleUpperCase('tr-TR')
      : '';
    const titleText = cfg.label + (plate ? ' · ' + plate : '');

    if (__medisaActiveDocumentViewer && typeof __medisaActiveDocumentViewer.destroy === 'function') {
      try { __medisaActiveDocumentViewer.destroy(); } catch (prevDestroyErr) {}
      __medisaActiveDocumentViewer = null;
    }

    var generation = Date.now();
    var aborted = false;
    var abortCtrl = null;
    try {
      if (typeof AbortController === 'function') abortCtrl = new AbortController();
    } catch (acErr) {}
    var pdfDoc = null;
    var loadingTask = null;
    var pageObservers = [];
    var activeRenderTasks = [];
    var pageState = Object.create(null);
    var scrollEl = null;
    var statusEl = null;
    var shellApi = null;
    var cachedEntry = null;
    var printReady = false;
    var printBusy = false;
    var shareFallbackVisible = false;
    var hostIsIos = isIosCanonicalDocumentViewerHost();
    var hostIsIosPwa = !!(typeof window.isIOSPWA === 'function' && window.isIOSPWA());
    var zoomLevel = 1;
    var MEDISA_VIEWER_MIN_ZOOM = 0.5;
    var MEDISA_VIEWER_MAX_ZOOM = 3;
    var MEDISA_VIEWER_ZOOM_STEP = 0.25;

    function isStale() {
      return aborted || !shellApi || !shellApi.overlay || !shellApi.overlay.isConnected ||
        !__medisaActiveDocumentViewer || __medisaActiveDocumentViewer.generation !== generation;
    }

    function setStatus(message, isError) {
      if (!scrollEl) return;
      scrollEl.innerHTML = '';
      statusEl = document.createElement('div');
      statusEl.className = 'medisa-doc-viewer-status' + (isError ? ' medisa-doc-viewer-status--error' : '');
      statusEl.textContent = message;
      scrollEl.appendChild(statusEl);
    }

    function updateShareButton() {
      if (!shellApi) return;
      if (cachedEntry && cachedEntry.file) {
        shellApi.setActionState('share', {
          label: hostIsIosPwa ? 'Paylaş / Yazdır' : 'Kaydet / Paylaş',
          disabled: false,
          primary: hostIsIosPwa
        });
      } else {
        shellApi.setActionState('share', {
          label: 'Hazırlanıyor…',
          disabled: true,
          primary: hostIsIosPwa
        });
      }
    }

    function updatePrintButton() {
      if (!shellApi) return;
      if (printBusy) {
        shellApi.setActionState('print', { label: 'Hazırlanıyor…', disabled: true });
        return;
      }
      if (printReady) {
        shellApi.setActionState('print', { label: 'Yazdırmaya Hazır', disabled: false, primary: true });
        return;
      }
      shellApi.setActionState('print', { label: 'Yazdır', disabled: false, primary: true });
    }

    function updateZoomButtons() {
      if (!shellApi || hostIsIos) return;
      shellApi.setActionState('zoom-out', { disabled: zoomLevel <= MEDISA_VIEWER_MIN_ZOOM });
      shellApi.setActionState('zoom-in', { disabled: zoomLevel >= MEDISA_VIEWER_MAX_ZOOM });
    }

    /** PDF.js sayfalarını zoom seviyesine göre yeniden ölçekle (page host genişliği owner'ı). */
    function applyZoomLevel() {
      if (!pdfDoc || !scrollEl || isStale()) return;
      Object.keys(pageState).forEach(function(pageKey) {
        releasePageCanvas(Number(pageKey));
      });
      pageState = Object.create(null);
      var rootRect = scrollEl.getBoundingClientRect();
      scrollEl.querySelectorAll('.medisa-doc-viewer-page').forEach(function(host) {
        host.style.width = (zoomLevel * 100) + '%';
        var rect = host.getBoundingClientRect();
        if (rect.bottom >= rootRect.top - 120 && rect.top <= rootRect.bottom + 120) {
          renderVisiblePdfPage(Number(host.dataset.page), host).catch(function() {});
        }
      });
      updateZoomButtons();
    }

    function changeZoom(delta) {
      var next = Math.min(MEDISA_VIEWER_MAX_ZOOM, Math.max(MEDISA_VIEWER_MIN_ZOOM, zoomLevel + delta));
      if (next === zoomLevel) return;
      zoomLevel = next;
      applyZoomLevel();
    }

    function destroyViewer() {
      aborted = true;
      if (abortCtrl) {
        try { abortCtrl.abort(); } catch (abErr) {}
      }
      activeRenderTasks.forEach(function(task) {
        try { if (task && typeof task.cancel === 'function') task.cancel(); } catch (cancelErr) {}
      });
      activeRenderTasks = [];
      pageObservers.forEach(function(obs) {
        try { obs.disconnect(); } catch (obsErr) {}
      });
      pageObservers = [];
      Object.keys(pageState).forEach(function(key) {
        var st = pageState[key];
        if (st && st.canvas) {
          try { st.canvas.width = 0; st.canvas.height = 0; } catch (cErr) {}
        }
      });
      pageState = Object.create(null);
      if (loadingTask && typeof loadingTask.destroy === 'function') {
        try { loadingTask.destroy(); } catch (ltErr) {}
      }
      loadingTask = null;
      if (pdfDoc && typeof pdfDoc.destroy === 'function') {
        try { pdfDoc.destroy(); } catch (pdErr) {}
      }
      pdfDoc = null;
      if (__medisaActiveDocumentViewer && __medisaActiveDocumentViewer.generation === generation) {
        __medisaActiveDocumentViewer = null;
      }
    }

    function releasePageCanvas(pageNum) {
      var st = pageState[pageNum];
      if (!st) return;
      if (st.renderTask && typeof st.renderTask.cancel === 'function') {
        try { st.renderTask.cancel(); } catch (e) {}
      }
      if (st.canvas) {
        try {
          st.canvas.width = 0;
          st.canvas.height = 0;
        } catch (e2) {}
        if (st.canvas.parentNode) st.canvas.parentNode.removeChild(st.canvas);
      }
      st.canvas = null;
      st.rendered = false;
      st.renderTask = null;
    }

    function renderVisiblePdfPage(pageNum, hostEl) {
      if (isStale() || !pdfDoc || !hostEl) return Promise.resolve();
      var st = pageState[pageNum] || (pageState[pageNum] = { rendered: false, canvas: null, renderTask: null });
      if (st.rendered && st.canvas) return Promise.resolve();
      return pdfDoc.getPage(pageNum).then(function(page) {
        if (isStale()) return;
        var base = page.getViewport({ scale: 1 });
        var cssWidth = Math.max(120, hostEl.clientWidth || scrollEl.clientWidth || 320);
        var dpr = Math.min(2, window.devicePixelRatio || 1);
        var scale = (cssWidth / Math.max(1, base.width)) * dpr;
        var viewport = page.getViewport({ scale: scale });
        var canvas = document.createElement('canvas');
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = '100%';
        canvas.style.height = 'auto';
        var ctx = canvas.getContext('2d', { alpha: false });
        var task = page.render({ canvasContext: ctx, viewport: viewport });
        st.renderTask = task;
        activeRenderTasks.push(task);
        return task.promise.then(function() {
          if (isStale()) {
            try { canvas.width = 0; canvas.height = 0; } catch (e) {}
            return;
          }
          hostEl.innerHTML = '';
          hostEl.appendChild(canvas);
          st.canvas = canvas;
          st.rendered = true;
          st.renderTask = null;
          activeRenderTasks = activeRenderTasks.filter(function(t) { return t !== task; });
          try { page.cleanup(); } catch (cleanErr) {}
          // Session thumbnail reuse: first page low-res already rendered; no Imagick.
        }).catch(function(err) {
          activeRenderTasks = activeRenderTasks.filter(function(t) { return t !== task; });
          if (err && err.name === 'RenderingCancelledException') return;
          throw err;
        });
      });
    }

    function mountPdfPages(numPages) {
      scrollEl.innerHTML = '';
      var buffer = 1;
      for (var i = 1; i <= numPages; i++) {
        (function(pageNum) {
          var host = document.createElement('div');
          host.className = 'medisa-doc-viewer-page';
          host.dataset.page = String(pageNum);
          host.style.aspectRatio = '1 / 1.414';
          host.style.width = (zoomLevel * 100) + '%';
          scrollEl.appendChild(host);
          if (typeof IntersectionObserver === 'function') {
            var obs = new IntersectionObserver(function(entries) {
              entries.forEach(function(entry) {
                if (isStale()) return;
                var p = Number(entry.target.dataset.page);
                if (entry.isIntersecting) {
                  renderVisiblePdfPage(p, entry.target).catch(function() {});
                  var nearStart = Math.max(1, p - buffer);
                  var nearEnd = Math.min(numPages, p + buffer);
                  for (var n = nearStart; n <= nearEnd; n++) {
                    var nearHost = scrollEl.querySelector('[data-page="' + n + '"]');
                    if (nearHost) renderVisiblePdfPage(n, nearHost).catch(function() {});
                  }
                } else if (Math.abs(p - (Number(scrollEl.querySelector('.medisa-doc-viewer-page canvas') && 0))) > buffer + 1) {
                  // Far pages: release canvas memory.
                  var visibleNums = [];
                  scrollEl.querySelectorAll('.medisa-doc-viewer-page').forEach(function(el) {
                    var rect = el.getBoundingClientRect();
                    var rootRect = scrollEl.getBoundingClientRect();
                    if (rect.bottom >= rootRect.top - 40 && rect.top <= rootRect.bottom + 40) {
                      visibleNums.push(Number(el.dataset.page));
                    }
                  });
                  var keep = {};
                  visibleNums.forEach(function(vn) {
                    for (var k = vn - buffer; k <= vn + buffer; k++) keep[k] = true;
                  });
                  if (!keep[p]) releasePageCanvas(p);
                }
              });
            }, { root: scrollEl, rootMargin: '120px 0px', threshold: 0.01 });
            obs.observe(host);
            pageObservers.push(obs);
          } else {
            renderVisiblePdfPage(pageNum, host).catch(function() {});
          }
        })(i);
      }
      var firstHost = scrollEl.querySelector('[data-page="1"]');
      if (firstHost) renderVisiblePdfPage(1, firstHost).catch(function() {});
    }

    function shareCachedFile() {
      if (!cachedEntry || !cachedEntry.file) return Promise.resolve();
      var file = cachedEntry.file;
      var canShareFiles = false;
      try {
        canShareFiles = !!(navigator.canShare && navigator.canShare({ files: [file] }));
      } catch (canShareErr) {
        canShareFiles = false;
      }
      if (canShareFiles && typeof navigator.share === 'function') {
        return navigator.share({
          files: [file],
          title: cfg.label
        }).catch(function(shareErr) {
          var name = shareErr && shareErr.name;
          if (name === 'AbortError') return;
          if (name === 'NotAllowedError') {
            window.medisaInfo('Paylaşım izni verilmedi. Viewer açık kaldı; tekrar deneyebilirsiniz.');
            return;
          }
          showShareFallback();
        });
      }
      showShareFallback();
      return Promise.resolve();
    }

    function showShareFallback() {
      if (shareFallbackVisible || !scrollEl) return;
      shareFallbackVisible = true;
      var note = document.createElement('div');
      note.className = 'medisa-doc-viewer-fallback-note';
      note.textContent = 'Dosyayı Aç / Kaydet — paylaşım bu cihazda sınırlı olabilir. Ham PDF ekranına yönlendirilmezsiniz.';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'medisa-preview-shell-btn medisa-preview-shell-btn--primary';
      btn.style.display = 'block';
      btn.style.margin = '8px auto 0';
      btn.textContent = 'Dosyayı Aç / Kaydet';
      btn.onclick = function() {
        if (!cachedEntry || !cachedEntry.objectUrl) return;
        var a = document.createElement('a');
        a.href = cachedEntry.objectUrl;
        a.download = cachedEntry.fileName || 'belge.pdf';
        a.rel = 'noopener';
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        if (a.parentNode) a.parentNode.removeChild(a);
      };
      scrollEl.appendChild(note);
      scrollEl.appendChild(btn);
    }

    function runPrintAction() {
      if (printBusy || isStale()) return;
      if (hostIsIosPwa) {
        shareCachedFile();
        return;
      }
      if (!hostIsIos) {
        // Desktop/masaüstü: mevcut authenticated orijinal belge + native yazdırma owner'ı korunur.
        openVehicleDocumentInNewTab(
          vid,
          documentUrl,
          dt,
          cachedEntry && cachedEntry.kind === 'image' ? '' : 'toolbar=1&navpanes=0&zoom=page-width&view=FitH'
        ).catch(function(printOpenErr) {
          console.error(cfg.label + ' yazdırma penceresi açılamadı', printOpenErr);
        });
        return;
      }
      var cacheKey = buildRuhsatCacheKey(vid, documentUrl, dt);
      if (printReady) {
        var pages = getReadyIosPwaPdfPrintPageUrls(cacheKey);
        if (cachedEntry && cachedEntry.kind === 'image' && cachedEntry.objectUrl) {
          if (typeof window.openMedisaIosPwaPrintPreview === 'function') {
            var printCss = '<style>html,body{margin:0;padding:0;width:100%;height:100%;background:#fff;overflow:hidden;}body{display:flex;align-items:center;justify-content:center;}.ruhsat-print-page{width:100vw;height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff;}.ruhsat-print-page img{display:block;width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain;}@media print{@page{size:A4 portrait;margin:0;}html,body{width:210mm !important;height:297mm !important;overflow:hidden !important;background:#fff !important;}.ruhsat-print-page{width:210mm !important;height:297mm !important;overflow:hidden !important;}}</style>';
            var html = '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + printCss + '<title>' + escapeHtml(cfg.label) + '</title></head><body><div class="ruhsat-print-page"><img src="' + escapeHtml(cachedEntry.objectUrl) + '" alt=""></div></body></html>';
            window.openMedisaIosPwaPrintPreview(html, cfg.label + ' Yazdır');
          }
          return;
        }
        if (pages && typeof window.openMedisaIosPwaPrintPreview === 'function') {
          window.openMedisaIosPwaPrintPreview(buildIosPwaPdfPrintHtml(pages), cfg.label + ' Yazdır');
        } else {
          window.medisaInfo(cfg.label + ' yazdırma hazır değil. Tekrar deneyin.');
          printReady = false;
          updatePrintButton();
        }
        return;
      }

      printBusy = true;
      updatePrintButton();
      var prep = cachedEntry && cachedEntry.kind === 'image'
        ? Promise.resolve()
        : preloadIosPwaPrintDocument(vid, pathVal, dt);
      Promise.resolve(prep).then(function() {
        if (isStale()) return;
        printBusy = false;
        printReady = true;
        updatePrintButton();
      }).catch(function() {
        if (isStale()) return;
        printBusy = false;
        printReady = false;
        updatePrintButton();
        window.medisaInfo(cfg.label + ' yazdırma hazırlanamadı. Bağlantınızı kontrol edip tekrar deneyin.');
      });
    }

    function buildViewerActions() {
      var actions = [];
      if (!hostIsIos) {
        actions.push({ id: 'zoom-out', label: '−' });
        actions.push({ id: 'zoom-in', label: '+' });
      }
      if (hostIsIosPwa) {
        actions.push({ id: 'share', label: 'Hazırlanıyor…', disabled: true, primary: true });
      } else {
        actions.push({ id: 'share', label: 'Hazırlanıyor…', disabled: true });
        actions.push({ id: 'print', label: 'Yazdır', primary: true });
      }
      return actions;
    }

    shellApi = window.openMedisaPreviewShell({
      id: 'medisa-ios-document-viewer-overlay',
      title: titleText,
      subtitle: 'Belge görüntüleyici',
      showClose: !hostIsIos,
      actions: buildViewerActions(),
      panelClassName: 'medisa-preview-shell-panel--document-viewer',
      mountPanel: function(panel) {
        scrollEl = document.createElement('div');
        scrollEl.className = 'medisa-doc-viewer-scroll';
        panel.appendChild(scrollEl);
        setStatus('Belge yükleniyor…', false);
      },
      onAction: function(actionId) {
        if (actionId === 'zoom-in') {
          changeZoom(MEDISA_VIEWER_ZOOM_STEP);
          return;
        }
        if (actionId === 'zoom-out') {
          changeZoom(-MEDISA_VIEWER_ZOOM_STEP);
          return;
        }
        if (actionId === 'share') {
          // User gesture: no network fetch here.
          shareCachedFile();
          return;
        }
        if (actionId === 'print') {
          runPrintAction();
        }
      },
      onClose: function() {
        destroyViewer();
      }
    });

    __medisaActiveDocumentViewer = {
      generation: generation,
      destroy: function() {
        if (shellApi && shellApi.overlay && shellApi.overlay.isConnected) {
          shellApi.close('destroy');
        } else {
          destroyViewer();
        }
      }
    };

    updateShareButton();
    updatePrintButton();
    updateZoomButtons();

    return fetchRuhsatDocumentEntry(vid, documentUrl, dt, {
      signal: abortCtrl ? abortCtrl.signal : undefined
    }).then(function(entry) {
      if (isStale()) return entry;
      cachedEntry = entry;
      updateShareButton();
      if (entry.kind === 'image') {
        scrollEl.innerHTML = '';
        var img = document.createElement('img');
        img.className = 'medisa-doc-viewer-image';
        img.alt = cfg.label;
        img.src = entry.objectUrl;
        scrollEl.appendChild(img);
        printReady = true;
        updatePrintButton();
        if (opts.focusShare) {
          // Share button already ready; user taps again under activation if needed.
        }
        return entry;
      }

      setStatus('PDF hazırlanıyor…', false);
      return ensureMedisaPdfJs().then(function(pdfjsLib) {
        if (isStale()) return entry;
        return entry.blob.arrayBuffer().then(function(buf) {
          if (isStale()) return entry;
          loadingTask = pdfjsLib.getDocument({
            data: new Uint8Array(buf),
            standardFontDataUrl: MEDISA_PDFJS_STANDARD_FONTS
          });
          return loadingTask.promise.then(function(doc) {
            if (isStale()) {
              try { doc.destroy(); } catch (e) {}
              return entry;
            }
            pdfDoc = doc;
            mountPdfPages(Math.max(1, Math.min(24, doc.numPages || 1)));
            return entry;
          });
        });
      }).catch(function(pdfErr) {
        if (isStale()) return entry;
        setStatus('PDF görüntüleyici yüklenemedi. Kaydet / Paylaş hâlâ kullanılabilir.', true);
        updateShareButton();
        return entry;
      });
    }).catch(function(err) {
      if (isStale()) throw err;
      if (err && err.name === 'AbortError') throw err;
      var st = err && err.httpStatus;
      var msg = cfg.label + ' yüklenemedi.';
      if (st === 401 || st === 403) msg = 'Oturum veya yetki yetersiz. Tekrar giriş yapın.';
      else if (st === 404) msg = cfg.label + ' bulunamadı.';
      else if (err && err.code === 'document-mime-mismatch') msg = 'Belge yanıtı beklenen türde değil.';
      setStatus(msg, true);
      updateShareButton();
      throw err;
    });
  }
  window.openMedisaCanonicalDocumentViewer = openMedisaCanonicalDocumentViewer;

  /** iOS geriye dönük ad: canonical viewer sarmalayıcısı (mevcut iOS çağrı yüzeyi korunur). */
  function openIosCanonicalDocumentViewer(vehicleId, documentType, viewerOpts) {
    return openMedisaCanonicalDocumentViewer(vehicleId, documentType, viewerOpts);
  }
  window.openIosCanonicalDocumentViewer = openIosCanonicalDocumentViewer;

  /**
   * Mobil "Yazdır" butonunun tek aksiyon sahibi: seri tıklamayı engeller,
   * hazırlık sürerken butonu busy state'e alır ve modal kapanırsa stale sonucu yok sayar.
   */
  function runVehicleDocumentPrintAction(actionBtn, ruhsatUrl, vehicleId, documentType) {
    if (actionBtn && actionBtn.dataset.printBusy === '1') return;
    const labelEl = actionBtn ? actionBtn.querySelector('span') : null;
    const originalLabel = labelEl ? labelEl.textContent : '';
    if (actionBtn) {
      actionBtn.dataset.printBusy = '1';
      actionBtn.setAttribute('aria-disabled', 'true');
      if (labelEl) labelEl.textContent = 'Hazırlanıyor...';
    }
    Promise.resolve(openRuhsatPrintDialog(ruhsatUrl, vehicleId, documentType, {
      shouldContinue: function() { return !actionBtn || actionBtn.isConnected; }
    }))
      .catch(function() {})
      .then(function() {
        if (!actionBtn) return;
        delete actionBtn.dataset.printBusy;
        actionBtn.removeAttribute('aria-disabled');
        if (labelEl) labelEl.textContent = originalLabel;
      });
  }

  /**
   * Mobil / iOS PWA: ön izleme ve yeni sekme açmadan doğrudan sistem yazdırma (Seçenekler) ekranını açar.
   * Aynı sayfada gizli iframe kullanır; iOS PWA'da yeni sekme açılmadığı için geri dönüş mümkün olur.
   * Masaüstü bu fonksiyonu kullanmaz (ön izleme + inline viewer kalır).
   */
  function openRuhsatPrintDialog(ruhsatUrl, vehicleId, documentType, opts) {
    const dt = documentType || 'ruhsat';
    const shouldContinuePrintAction = function() {
      return !(opts && typeof opts.shouldContinue === 'function') || opts.shouldContinue() === true;
    };
    const cfg = getVehicleDocumentConfig(dt);
    const url = toAbsoluteRuhsatUrl(ruhsatUrl);
    if (!url) return;
    var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
    var vehicle = appTasitlar.find(function(v) { return String(v.id) === String(vehicleId || window.currentDetailVehicleId); });
    if (!vehicle) {
      vehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId || window.currentDetailVehicleId); });
    }
    const documentPath = vehicle ? getVehicleDocumentPath(vehicle, dt) : '';
    const isImage = isRuhsatImageForVehicle(vehicleId, documentPath);
    const documentUrl = buildRuhsatDocumentUrl(vehicleId, dt) || url;
    const ua = navigator.userAgent || '';
    const isIOSDevice = typeof window.isMedisaIOSDevice === 'function'
      ? window.isMedisaIOSDevice()
      : (/iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
    const isWebKitEngine = /WebKit/i.test(ua);
    const useIosManualPrintPreview = !!(
      typeof window.isMedisaIOSDevice === 'function' &&
      window.isMedisaIOSDevice() &&
      typeof window.openMedisaIosPwaPrintPreview === 'function'
    );
    if (isAndroidDevice()) {
      if (isImage) {
        openVehicleDocumentInNewTab(vehicleId, documentUrl, dt, '')
          .catch(function() {
            if (typeof window.viewRuhsatPdf === 'function') window.viewRuhsatPdf(vehicleId, dt, { skipIosPwaPrintRoute: true });
          });
        return;
      }

      openVehicleDocumentInNewTab(vehicleId, documentUrl, dt, 'toolbar=0&navpanes=0&zoom=page-width&view=FitH')
        .catch(function() {
          if (typeof window.viewRuhsatPdf === 'function') window.viewRuhsatPdf(vehicleId, dt, { skipIosPwaPrintRoute: true });
        });
      return;
    }

    if (!isImage && isIOSDevice && isWebKitEngine) {
      if (!useIosManualPrintPreview) {
        openVehicleDocumentInNewTab(vehicleId, documentUrl, dt, 'toolbar=0&navpanes=0&zoom=page-width&view=FitH')
          .catch(function() {
            if (typeof window.viewRuhsatPdf === 'function') window.viewRuhsatPdf(vehicleId, dt, { skipIosPwaPrintRoute: true });
          });
        return;
      }
      /* iOS Safari/PWA: sekmede PDF’e gitme; aşağıdaki manuel ön izleme + Yazdır */
    }

    // iOS: print() geç tetiklenirse kullanıcı gesture dışına çıkıp prompt üretebilir.
    // Token geçersizleşince iframe.onload/setTimeout içinden gelen print çağrısını iptal ediyoruz.
    function buildImagePrintHtml(imageUrl) {
      var printCss = '<style>html,body{margin:0;padding:0;width:100%;height:100%;background:#fff;overflow:hidden;}body{display:flex;align-items:center;justify-content:center;}.ruhsat-print-page{width:100vw;height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff;}.ruhsat-print-page img{display:block;width:auto;height:auto;max-width:100%;max-height:100%;object-fit:contain;}@media print{@page{size:A4 portrait;margin:0;}html,body{width:210mm !important;height:297mm !important;overflow:hidden !important;background:#fff !important;}.ruhsat-print-page{width:210mm !important;height:297mm !important;overflow:hidden !important;page-break-inside:avoid !important;break-inside:avoid !important;page-break-after:avoid !important;break-after:avoid-page !important;}.ruhsat-print-page img{width:auto !important;height:auto !important;max-width:210mm !important;max-height:297mm !important;object-fit:contain !important;}}</style>';
      return '<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + printCss + '<title>Ruhsat</title></head><body><div class="ruhsat-print-page"><img src="' + escapeHtml(imageUrl) + '" alt="Ruhsat"></div></body></html>';
    }
    if (useIosManualPrintPreview && isImage) {
      const cachedIosImageUrl = getCachedRuhsatDocumentObjectUrl(vehicleId, documentUrl, dt);
      if (cachedIosImageUrl) {
        window.openMedisaIosPwaPrintPreview(buildImagePrintHtml(cachedIosImageUrl), cfg.label + ' Yazdır');
        return Promise.resolve();
      }
      // Hazırlık sürüyorsa aynı in-flight preload beklenir; kullanıcı tekrar tıklamaz.
      return preloadIosPwaPrintDocument(vehicleId, documentPath, dt).then(function() {
        if (!shouldContinuePrintAction()) return;
        var preparedIosImageUrl = getCachedRuhsatDocumentObjectUrl(vehicleId, documentUrl, dt);
        if (!preparedIosImageUrl) {
          window.medisaInfo(cfg.label + ' hazırlanamadı. Bağlantınızı kontrol edip tekrar deneyin.');
          return;
        }
        window.openMedisaIosPwaPrintPreview(buildImagePrintHtml(preparedIosImageUrl), cfg.label + ' Yazdır');
      });
    }

    if (useIosManualPrintPreview && !isImage) {
      var iosPwaPdfCacheKey = buildRuhsatCacheKey(vehicleId, documentUrl, dt);
      var readyIosPwaPdfPageUrls = getReadyIosPwaPdfPrintPageUrls(iosPwaPdfCacheKey);
      if (readyIosPwaPdfPageUrls) {
        window.openMedisaIosPwaPrintPreview(buildIosPwaPdfPrintHtml(readyIosPwaPdfPageUrls), cfg.label + ' Yazdır');
        return Promise.resolve();
      }
      // Hazırlık sürüyorsa aynı in-flight preload beklenir; kullanıcı tekrar tıklamaz.
      return preloadIosPwaPrintDocument(vehicleId, documentPath, dt).then(function() {
        if (!shouldContinuePrintAction()) return;
        var preparedPdfPageUrls = getReadyIosPwaPdfPrintPageUrls(buildRuhsatCacheKey(vehicleId, documentUrl, dt));
        if (!preparedPdfPageUrls) {
          window.medisaInfo(cfg.label + ' hazırlanamadı. Bağlantınızı kontrol edip tekrar deneyin.');
          return;
        }
        window.openMedisaIosPwaPrintPreview(buildIosPwaPdfPrintHtml(preparedPdfPageUrls), cfg.label + ' Yazdır');
      });
    }

    var printToken = 'ruhsatPrint_' + Date.now();
    window.__ruhsatPrintToken = printToken;

    var iframe = document.getElementById('ruhsat-print-frame');
    var fallbackOpenUrl = '';

    if (!iframe) {
      iframe = document.createElement('iframe');
      iframe.id = 'ruhsat-print-frame';
      iframe.setAttribute('aria-hidden', 'true');
      document.body.appendChild(iframe);
    }
    // iOS basıma uygun: tam viewport, ekranda görünmez (opacity:0), tam sayfa baskı için 100vw/100vh
    iframe.style.cssText = window.MEDISA_PRINT_IFRAME_CSS_TEXT || 'position:fixed;left:0;top:0;width:100vw;height:100vh;border:0;opacity:0.01;pointer-events:none;visibility:visible;transform:translateX(-200vw);background:#fff;z-index:-1;';
    var lastOnloadAt = 0;
    var printTimer = null;
    function clearPrintTimer() {
      if (printTimer) {
        clearTimeout(printTimer);
        printTimer = null;
      }
    }
    function schedulePrint(delayMs) {
      clearPrintTimer();
      printTimer = setTimeout(function() {
        printTimer = null;
        doPrint();
      }, delayMs);
    }
    function loadImageForPrint(imageUrl) {
      fallbackOpenUrl = imageUrl;
      var html = buildImagePrintHtml(imageUrl);
      try { iframe.removeAttribute('src'); } catch (removeSrcErr) {}
      iframe.srcdoc = html;
      iframe.onload = function() {
        iframe.onload = null;
        try {
          var doc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
          var img = doc ? doc.querySelector('img') : null;
          if (img && !img.complete) {
            img.onload = function() {
              img.onload = null;
              img.onerror = null;
              schedulePrint(120);
            };
            img.onerror = function() {
              img.onload = null;
              img.onerror = null;
              schedulePrint(240);
            };
            return;
          }
        } catch (imageLoadErr) {}
        schedulePrint(120);
      };
    }
    function loadPdfForPrint(pdfUrl) {
      fallbackOpenUrl = pdfUrl;
      try { iframe.removeAttribute('srcdoc'); } catch (removeSrcdocErr) {}
      iframe.onload = function() {
        lastOnloadAt = Date.now();
        iframe.onload = null;
        schedulePrint(900);
      };
      iframe.src = pdfUrl;
    }
    function doPrint() {
      try {
        if (window.__ruhsatPrintToken !== printToken) {
          return;
        }

        if (iframe.contentWindow && typeof iframe.contentWindow.print === 'function') {
          try { iframe.contentWindow.focus(); } catch (focusErr) {}
          iframe.contentWindow.print();
        }
      } catch (e) {
        if (typeof console !== 'undefined' && console.warn) console.warn('Ruhsat print failed', e);
        if (fallbackOpenUrl) {
          if (getMedisaPortalToken()) {
            resolveMedisaDocumentAccessUrl(documentUrl, vehicleId, dt)
              .then(function(authedFb) {
                const fbTarget = isImage
                  ? authedFb
                  : buildPdfViewerUrl(authedFb, 'toolbar=0&navpanes=0&zoom=page-width&view=FitH');
                openUrlInNewTab(fbTarget);
              })
              .catch(function() {
                openUrlInNewTab(fallbackOpenUrl);
              });
          } else {
            openUrlInNewTab(fallbackOpenUrl);
          }
        } else if (typeof window.viewRuhsatPdf === 'function') {
          window.viewRuhsatPdf(vehicleId, dt, { skipIosPwaPrintRoute: true });
        }
      }
    }

    var isPdf = !isImage;

    if (isPdf) {
      if (getMedisaPortalToken()) {
        resolveMedisaDocumentAccessUrl(documentUrl, vehicleId, dt)
          .then(function(authedUrl) {
            if (window.__ruhsatPrintToken !== printToken) {
              return;
            }
            loadPdfForPrint(
              buildPdfViewerUrl(
                authedUrl,
                'toolbar=0&navpanes=0&zoom=page-width&view=FitH'
              )
            );
          })
          .catch(function() {
            if (window.__ruhsatPrintToken !== printToken) {
              return;
            }
            fetchRuhsatDocumentObjectUrl(vehicleId, documentUrl, dt)
              .then(function(documentObjectUrl) {
                if (window.__ruhsatPrintToken !== printToken) {
                  return;
                }
                loadPdfForPrint(buildPdfViewerUrl(documentObjectUrl, 'toolbar=0&navpanes=0&zoom=page-width&view=FitH'));
              })
              .catch(function() {
                if (window.__ruhsatPrintToken !== printToken) {
                  return;
                }
                if (typeof window.viewRuhsatPdf === 'function') window.viewRuhsatPdf(vehicleId, dt, { skipIosPwaPrintRoute: true });
              });
          });
        return;
      }
      fetchRuhsatDocumentObjectUrl(vehicleId, documentUrl, dt)
        .then(function(documentObjectUrl) {
          if (window.__ruhsatPrintToken !== printToken) {
            return;
          }
          loadPdfForPrint(buildPdfViewerUrl(documentObjectUrl, 'toolbar=0&navpanes=0&zoom=page-width&view=FitH'));
        })
        .catch(function() {
          if (window.__ruhsatPrintToken !== printToken) {
            return;
          }
          if (typeof window.viewRuhsatPdf === 'function') window.viewRuhsatPdf(vehicleId, dt, { skipIosPwaPrintRoute: true });
        });
      return;
    }

    if (getMedisaPortalToken()) {
      resolveMedisaDocumentAccessUrl(documentUrl, vehicleId, dt)
        .then(function(authedImageUrl) {
          if (window.__ruhsatPrintToken !== printToken) {
            return;
          }
          loadImageForPrint(authedImageUrl);
        })
        .catch(function() {
          if (window.__ruhsatPrintToken !== printToken) {
            return;
          }
          fetchRuhsatDocumentObjectUrl(vehicleId, documentUrl, dt)
            .then(function(documentObjectUrl) {
              if (window.__ruhsatPrintToken !== printToken) {
                return;
              }
              loadImageForPrint(documentObjectUrl);
            })
            .catch(function() {
              if (window.__ruhsatPrintToken !== printToken) {
                return;
              }
              if (typeof window.viewRuhsatPdf === 'function') window.viewRuhsatPdf(vehicleId, dt, { skipIosPwaPrintRoute: true });
            });
        });
      return;
    }
    fetchRuhsatDocumentObjectUrl(vehicleId, documentUrl, dt)
      .then(function(documentObjectUrl) {
        if (window.__ruhsatPrintToken !== printToken) {
          return;
        }
        loadImageForPrint(documentObjectUrl);
      })
      .catch(function() {
        if (window.__ruhsatPrintToken !== printToken) {
          return;
        }
        if (typeof window.viewRuhsatPdf === 'function') window.viewRuhsatPdf(vehicleId, dt, { skipIosPwaPrintRoute: true });
      });
  }

  function resolveRuhsatUrl(path, vehicleId, documentType) {
    const dt = String(documentType || 'ruhsat').trim() || 'ruhsat';
    const rawId = String(vehicleId || window.currentDetailVehicleId || '').trim();
    if (rawId) {
      return buildRuhsatDocumentUrl(rawId, dt);
    }
    const raw = String(path || '').trim();
    if (!raw) return '';
    try {
      const u = new URL(raw, window.location.href);
      if (String(u.pathname || '').replace(/\\/g, '/').indexOf('ruhsat.php') !== -1 && u.searchParams.get('id')) {
        const idQ = u.searchParams.get('id');
        const dtc = u.searchParams.get('documentType') || dt;
        return buildRuhsatDocumentUrl(idQ, dtc);
      }
    } catch (e2) {}
    return raw;
  }

  function buildInlineRuhsatImageViewerHtml(imageUrl, title) {
    var safeTitleText = escapeHtml(title || 'Belge');
    var safeTitleAttr = escapeAttr(title || 'Belge');
    var safeImageUrl = escapeAttr(imageUrl || '');
    return '<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=yes"><title>' + safeTitleText + '</title><style>html,body{margin:0;padding:0;background:#0b1220;color:#fff;height:100%;}body{overflow:auto;-webkit-overflow-scrolling:touch;}.viewer{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-x pan-y pinch-zoom;}img{display:block;width:auto;height:auto;max-width:100%;max-height:calc(100vh - 32px);margin:auto;object-fit:contain;box-shadow:0 10px 30px rgba(0,0,0,.35);background:#fff;}@media print{@page{size:A4;margin:0;}html,body{background:#fff !important;height:auto;}.viewer{min-height:auto;padding:0;display:block;overflow:visible;}img{width:100% !important;max-width:100% !important;height:auto !important;max-height:100vh !important;box-shadow:none;page-break-inside:avoid;break-inside:avoid;}}</style></head><body><div class="viewer"><img src="' + safeImageUrl + '" alt="' + safeTitleAttr + '"></div></body></html>';
  }

  function renderInlineRuhsatViewer(vehicleId, url, options, documentType) {
    const dt = documentType || 'ruhsat';
    const cfg = getVehicleDocumentConfig(dt);
    const content = document.getElementById('ruhsat-modal-content') || DOM.dinamikOlayFormIcerik;
    const saveBtn = DOM.dinamikOlayKaydetBtn;
    if (!content || !saveBtn) return false;
    const viewerOptions = options || {};
    const isIosPwaViewer = typeof window.isIOSPWA === 'function' && window.isIOSPWA();
    var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
    var vehicle = appTasitlar.find(function(v) { return String(v.id) === String(vehicleId || window.currentDetailVehicleId); });
    if (!vehicle) {
      vehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId || window.currentDetailVehicleId); });
    }
    const documentPath = vehicle ? getVehicleDocumentPath(vehicle, dt) : '';
    const isImage = isRuhsatImageForVehicle(vehicleId, documentPath);
    const documentUrl = buildRuhsatDocumentUrl(vehicleId, dt) || toAbsoluteRuhsatUrl(url);
    const viewerTitle = isImage ? (cfg.label + ' Görsel') : (cfg.label + ' PDF');
    let loadedPrintUrl = '';

    setRuhsatInlineViewerMode(true);
    setRuhsatSaveBtnVisibility(saveBtn, false);
    content.innerHTML = '';

    const shell = document.createElement('div');
    shell.className = 'medisa-preview-shell medisa-preview-shell--embedded';

    const header = document.createElement('div');
    header.className = 'medisa-preview-shell-header';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'medisa-preview-shell-btn';
    backBtn.textContent = 'Geri Dön';
    backBtn.onclick = function() {
      setRuhsatInlineViewerMode(false);
      if (typeof window.openVehicleDocumentModal === 'function') {
        window.openVehicleDocumentModal(vehicleId, dt);
      }
    };
    header.appendChild(backBtn);

    const titleEl = document.createElement('div');
    titleEl.className = 'medisa-preview-shell-title';
    titleEl.textContent = viewerTitle;
    header.appendChild(titleEl);

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'medisa-preview-shell-actions';

    const downloadBtn = document.createElement('button');
    downloadBtn.type = 'button';
    downloadBtn.className = 'medisa-preview-shell-btn';
    downloadBtn.textContent = 'İndir';
    downloadBtn.setAttribute('aria-label', cfg.label + ' İndir');
    downloadBtn.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      downloadVehicleDocumentOriginal(vehicleId, dt);
    };
    actionsWrap.appendChild(downloadBtn);

    if (viewerOptions.showPrintButton) {
      const printBtn = document.createElement('button');
      printBtn.type = 'button';
      printBtn.className = 'medisa-preview-shell-btn medisa-preview-shell-btn--primary';
      printBtn.textContent = isIosPwaViewer ? 'Paylaş / Yazdır' : 'Yazdır / Paylaş';
      printBtn.onclick = function() {
        const fallbackUrl = loadedPrintUrl || '';
        if (viewerOptions.forceExternalPrint) {
          if (getMedisaPortalToken()) {
            const printTab = openBlankDocumentTab();
            resolveMedisaDocumentAccessUrl(documentUrl, vehicleId, dt)
              .then(function(op) {
                const target = isImage
                  ? op
                  : buildPdfViewerUrl(op, 'toolbar=1&navpanes=0&zoom=page-width&view=FitH');
                if (printTab && !printTab.closed) {
                  try {
                    printTab.location.href = target;
                    printTab.focus();
                  } catch (e) {
                    openUrlInNewTab(target, printTab);
                  }
                  return;
                }
                openUrlInNewTab(target);
              })
              .catch(function() {
                if (printTab && !printTab.closed) {
                  try { printTab.close(); } catch (closeErr) {}
                }
                if (fallbackUrl) {
                  openUrlInNewTab(fallbackUrl);
                } else if (typeof window.viewRuhsatPdf === 'function') {
                  window.viewRuhsatPdf(vehicleId, dt);
                }
              });
          } else if (fallbackUrl) {
            openUrlInNewTab(fallbackUrl);
          } else if (typeof window.viewRuhsatPdf === 'function') {
            window.viewRuhsatPdf(vehicleId, dt);
          }
          return;
        }
        try {
          if (frame && frame.contentWindow && typeof frame.contentWindow.print === 'function') {
            frame.contentWindow.focus();
            frame.contentWindow.print();
            return;
          }
        } catch (e) {
          console.warn('Inline print failed, fallback to new tab', e);
        }
        if (getMedisaPortalToken()) {
          const printTab2 = openBlankDocumentTab();
          resolveMedisaDocumentAccessUrl(documentUrl, vehicleId, dt)
            .then(function(op2) {
              const target = isImage
                ? op2
                : buildPdfViewerUrl(op2, 'toolbar=1&navpanes=0&zoom=page-width&view=FitH');
              if (printTab2 && !printTab2.closed) {
                try {
                  printTab2.location.href = target;
                  printTab2.focus();
                } catch (e) {
                  openUrlInNewTab(target, printTab2);
                }
                return;
              }
              openUrlInNewTab(target);
            })
            .catch(function() {
              if (printTab2 && !printTab2.closed) {
                try { printTab2.close(); } catch (closeErr) {}
              }
              if (fallbackUrl) {
                openUrlInNewTab(fallbackUrl);
              } else if (typeof window.viewRuhsatPdf === 'function') {
                window.viewRuhsatPdf(vehicleId, dt);
              }
            });
        } else if (fallbackUrl) {
          openUrlInNewTab(fallbackUrl);
        } else if (typeof window.viewRuhsatPdf === 'function') {
          window.viewRuhsatPdf(vehicleId, dt);
        }
      };
      actionsWrap.appendChild(printBtn);
    }

    header.appendChild(actionsWrap);

    const frameWrap = document.createElement('div');
    frameWrap.className = 'medisa-preview-shell-panel ruhsat-inline-frame-wrap';
    const frame = document.createElement('iframe');
    frame.className = 'ruhsat-inline-frame';
    frame.src = 'about:blank';
    frame.setAttribute('title', viewerTitle);
    frameWrap.appendChild(frame);

    shell.appendChild(header);
    shell.appendChild(frameWrap);
    content.appendChild(shell);

    function loadInlineViewerTarget(targetUrl) {
      loadedPrintUrl = targetUrl || '';
      if (isImage && isIosPwaViewer) {
        try { frame.removeAttribute('src'); } catch (removeSrcErr) {}
        frame.srcdoc = buildInlineRuhsatImageViewerHtml(targetUrl, viewerTitle);
        return;
      }
      try { frame.removeAttribute('srcdoc'); } catch (removeSrcdocErr) {}
      frame.src = targetUrl;
    }

    if (getMedisaPortalToken()) {
      resolveMedisaDocumentAccessUrl(documentUrl, vehicleId, dt)
        .then(function(authedInline) {
          if (!frame.isConnected) return;
          const targetUrl = isImage
            ? authedInline
            : buildPdfViewerUrl(authedInline, 'toolbar=1&navpanes=0&zoom=page-fit&view=FitH');
          loadInlineViewerTarget(targetUrl);
        })
        .catch(function(err) {
          fetchRuhsatDocumentObjectUrl(vehicleId, documentUrl, dt)
            .then(function(objectUrl) {
              if (!frame.isConnected) return;
              const targetUrl = isImage
                ? objectUrl
                : buildPdfViewerUrl(objectUrl, 'toolbar=1&navpanes=0&zoom=page-fit&view=FitH');
              loadInlineViewerTarget(targetUrl);
            })
            .catch(function(fetchErr) {
              console.error(cfg.label + ' görüntüleme hazırlanamadı', fetchErr || err);
              var st = (fetchErr && fetchErr.httpStatus) || (err && err.httpStatus);
              if (st === 404) {
                window.medisaInfo(cfg.label + ' veya taşıt kaydı sunucuda bulunamadı (dosya eksik veya veri senkron değil). Sayfayı yenileyip tekrar deneyin.');
              } else if (st === 401 || st === 403) {
                window.medisaInfo('Bu belge için oturum veya yetki yetersiz. Tekrar giriş yapmayı deneyin.');
              }
            });
        });
    } else {
      fetchRuhsatDocumentObjectUrl(vehicleId, documentUrl, dt)
      .then(function(objectUrl) {
        if (!frame.isConnected) return;
        const targetUrl = isImage
          ? objectUrl
          : buildPdfViewerUrl(objectUrl, 'toolbar=1&navpanes=0&zoom=page-fit&view=FitH');
        loadInlineViewerTarget(targetUrl);
      })
      .catch(function(err) {
        console.error(cfg.label + ' görüntüleme hazırlanamadı', err);
        var st = err && err.httpStatus;
        if (st === 404) {
          window.medisaInfo(cfg.label + ' veya taşıt kaydı sunucuda bulunamadı (dosya eksik veya veri senkron değil). Sayfayı yenileyip tekrar deneyin.');
        } else if (st === 401 || st === 403) {
          window.medisaInfo('Bu belge için oturum veya yetki yetersiz. Tekrar giriş yapmayı deneyin.');
        }
      });
    }
    return true;
  }

  window.openVehicleDocumentsModal = function(vehicleId) {
    const vid = (vehicleId || window.currentDetailVehicleId || '').toString();
    if (!vid) return;
    pinRuhsatUploadVehicleContext(vid);
    var vehicle = findVehicleForDocumentUpload(vid);
    const modal = DOM.dinamikOlayModal;
    const content = DOM.dinamikOlayFormIcerik;
    const saveBtn = DOM.dinamikOlayKaydetBtn;
    if (!modal || !content || !saveBtn) return;
    ensureVehicleDocumentPageDragGuard();
    modal.dataset.eventType = 'documents';
    if (DOM.dinamikOlayBaslik) DOM.dinamikOlayBaslik.textContent = 'BELGELER';
    renderVehicleContextRow(modal, vehicle);
    content.id = 'ruhsat-modal-content';
    content.classList.add('vehicle-documents-picker-mode');
    var backBarBtn = modal ? modal.querySelector('.universal-back-btn') : null;
    if (backBarBtn) {
      var labelSpan = backBarBtn.querySelector('.universal-back-label');
      if (labelSpan) labelSpan.textContent = 'Taşıt Detay';
      backBarBtn.onclick = function(e) { e.stopPropagation(); if (typeof window.closeRuhsatAndBackToDetail === 'function') window.closeRuhsatAndBackToDetail(); };
    }
    var modalCloseBtn = modal ? modal.querySelector('.modal-close') : null;
    if (modalCloseBtn) modalCloseBtn.onclick = function(e) { e.stopPropagation(); if (typeof window.closeRuhsatAndBackToDetail === 'function') window.closeRuhsatAndBackToDetail(); };
    var cancelBtn = document.getElementById('ruhsat-btn-group') ? document.getElementById('ruhsat-btn-group').querySelector('.universal-btn-cancel') : null;
    if (cancelBtn) cancelBtn.onclick = function(e) { e.stopPropagation(); if (typeof window.closeRuhsatAndBackToDetail === 'function') window.closeRuhsatAndBackToDetail(); };
    saveBtn.onclick = null;
    setRuhsatInlineViewerMode(false);
    content.innerHTML = '';
    var ruhsatGrp = document.getElementById('ruhsat-btn-group');
    if (ruhsatGrp) ruhsatGrp.classList.remove('olay-form-buttons');
    setRuhsatSaveBtnVisibility(saveBtn, false);

    renderVehicleDocumentsPicker(vehicle, content);

    var modalBody = modal.querySelector('.modal-body');
    if (modalBody) modalBody.scrollTop = 0;

    modal.style.display = 'flex';
    requestAnimationFrame(function() { modal.classList.add('active'); });
  };

  window.openVehicleDocumentModal = function(vehicleId, documentType) {
    const dt = String(documentType || 'ruhsat').trim() || 'ruhsat';
    const cfg = getVehicleDocumentConfig(dt);
    const vid = (vehicleId || window.currentDetailVehicleId || '').toString();
    if (!vid) return false;
    pinRuhsatUploadVehicleContext(vid);
    var vehicle = findVehicleForDocumentUpload(vid);
    if (dt === 'satis_sozlesmesi' && !vehicleAllowsSatisSozlesmesi(vehicle)) {
      window.medisaInfo('Satış Sözleşmesi yalnızca stoktan düşen (satış veya pert) taşıtlarda kullanılabilir.');
      return false;
    }
    const modal = DOM.dinamikOlayModal;
    const content = DOM.dinamikOlayFormIcerik;
    const saveBtn = DOM.dinamikOlayKaydetBtn;
    if (!modal || !content || !saveBtn) return false;
    ensureVehicleDocumentPageDragGuard();
    modal.dataset.eventType = 'documents';
    if (DOM.dinamikOlayBaslik) DOM.dinamikOlayBaslik.textContent = cfg.title + ' YÜKLEME';
    renderVehicleContextRow(modal, vehicle);
    content.id = 'ruhsat-modal-content';
    content.classList.remove('vehicle-documents-picker-mode');
    var backBarBtn = modal ? modal.querySelector('.universal-back-btn') : null;
    if (backBarBtn) {
      var labelSpan = backBarBtn.querySelector('.universal-back-label');
      if (labelSpan) labelSpan.textContent = 'Belgeler';
      backBarBtn.onclick = function(e) { e.stopPropagation(); window.openVehicleDocumentsModal(vid); };
    }
    var modalCloseBtn = modal ? modal.querySelector('.modal-close') : null;
    if (modalCloseBtn) modalCloseBtn.onclick = function(e) { e.stopPropagation(); if (typeof window.closeRuhsatAndBackToDetail === 'function') window.closeRuhsatAndBackToDetail(); };
    var cancelBtn = document.getElementById('ruhsat-btn-group') ? document.getElementById('ruhsat-btn-group').querySelector('.universal-btn-cancel') : null;
    if (cancelBtn) cancelBtn.onclick = function(e) { e.stopPropagation(); window.openVehicleDocumentsModal(vid); };
    saveBtn.onclick = null;
    setRuhsatInlineViewerMode(false);
    content.innerHTML = '';
    var ruhsatGrp = document.getElementById('ruhsat-btn-group');
    if (ruhsatGrp) ruhsatGrp.classList.remove('olay-form-buttons');
    setRuhsatSaveBtnVisibility(saveBtn, false);
    saveBtn.textContent = cfg.uploadButton;
    const pathVal = getVehicleDocumentPath(vehicle, dt);
    const hasDoc = !!pathVal;
    if (hasDoc) {
      const ruhsatUrl = resolveRuhsatUrl(pathVal, vid, dt);
      const ruhsatIsImage = isRuhsatImagePath(pathVal);
      const isMobileViewport = (typeof window.matchMedia === 'function')
        ? window.matchMedia('(max-width: 640px)').matches
        : (window.innerWidth <= 640);
      const iosCanonical = isIosCanonicalDocumentViewerHost();
      if (!(iosCanonical && !ruhsatIsImage)) {
        preloadIosPwaPrintDocument(vid, pathVal, dt);
      }
      const btnGroup = document.createElement('div');
      btnGroup.className = 'universal-btn-group ruhsat-preview-row medisa-doc-action-row';

      const startActions = document.createElement('div');
      startActions.className = 'medisa-doc-action-row__start';
      // İndir ikonu mobil/PWA (iOS canonical dahil) her kartta görünür kalır.
      // iOS'ta tıklama mevcut owner zincirini izler: downloadVehicleDocumentOriginal → canonical viewer + Kaydet/Paylaş.
      const downloadBtn = document.createElement('button');
      downloadBtn.type = 'button';
      downloadBtn.className = 'ruhsat-download-btn icon-btn';
      downloadBtn.setAttribute('aria-label', cfg.label + ' İndir');
      downloadBtn.title = 'İndir';
      downloadBtn.innerHTML =
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>' +
        '<polyline points="7 10 12 15 17 10"></polyline>' +
        '<line x1="12" y1="15" x2="12" y2="3"></line>' +
        '</svg>';
      downloadBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        downloadVehicleDocumentOriginal(vid, dt);
      };
      startActions.appendChild(downloadBtn);
      btnGroup.appendChild(startActions);

      const centerPreview = document.createElement('div');
      centerPreview.className = 'medisa-doc-action-row__center';

      const previewBtn = document.createElement('button');
      previewBtn.type = 'button';
      previewBtn.className = 'ruhsat-preview-link';
      previewBtn.classList.add('document-presence--present');
      previewBtn.setAttribute('aria-label', cfg.label + ((isMobileViewport && !iosCanonical) ? ' Yazdır' : ' Belgesini Görüntüle'));
      hydrateRuhsatPreviewButton(previewBtn, vid, ruhsatUrl, ruhsatIsImage, dt);
      if (iosCanonical) {
        previewBtn.classList.add('ruhsat-preview-mobile-btn');
        previewBtn.onclick = function(e) {
          e.preventDefault();
          e.stopPropagation();
          openIosCanonicalDocumentViewer(vid, dt).catch(function(err) {
            console.error(cfg.label + ' açılamadı', err);
          });
        };
      } else if (isMobileViewport) {
        previewBtn.classList.add('ruhsat-preview-mobile-btn');
        previewBtn.onclick = function(e) {
          e.preventDefault();
          e.stopPropagation();
          runVehicleDocumentPrintAction(previewBtn, ruhsatUrl, vid, dt);
        };
      } else {
        previewBtn.onclick = function(e) {
          e.preventDefault();
          e.stopPropagation();
          if (!ruhsatIsImage) {
            // PDF: canonical viewer (authenticated orijinal belge + PDF.js); Imagick preview yok.
            openMedisaCanonicalDocumentViewer(vid, dt).catch(function(err) {
              console.error(cfg.label + ' açılamadı', err);
            });
            return;
          }
          if (shouldUseInlineRuhsatViewer()) {
            renderInlineRuhsatViewer(vid, ruhsatUrl, { showPrintButton: true, forceExternalPrint: true }, dt);
          } else {
            window.viewRuhsatPdf(vid, dt);
          }
        };
      }
      centerPreview.appendChild(previewBtn);
      btnGroup.appendChild(centerPreview);

      const docActions = document.createElement('div');
      docActions.className = 'ruhsat-doc-actions medisa-doc-action-row__end';

      const replaceBtn = document.createElement('button');
      replaceBtn.type = 'button';
      replaceBtn.className = 'ruhsat-add-btn icon-btn';
      replaceBtn.setAttribute('aria-label', cfg.changeLabel);
      replaceBtn.innerHTML = '+';
      replaceBtn.onclick = function() {
        renderRuhsatUploadForm(content, saveBtn, true, dt);
      };
      docActions.appendChild(replaceBtn);

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'ruhsat-remove-btn icon-btn';
      removeBtn.setAttribute('aria-label', cfg.label + ' Sil');
      removeBtn.innerHTML = '&minus;';
      removeBtn.onclick = function() {
        requestVehicleDocumentDelete(vid, dt, docActions);
      };
      docActions.appendChild(removeBtn);

      btnGroup.appendChild(docActions);
      content.appendChild(btnGroup);
    } else {
      renderRuhsatUploadForm(content, saveBtn, false, dt);
      // Belge yok: pasif kırmızı ikon aksiyon satırının ortasında kalır,
      // mevcut yükleme tetikleyicisi (+ / .ruhsat-upload-box) aynı satırda sağında durur.
      // Tarih alanı bu aksiyon satırının altında render edilir.
      const statusRow = document.createElement('div');
      statusRow.className = 'medisa-doc-action-row medisa-doc-status-row';
      const statusCenter = document.createElement('div');
      statusCenter.className = 'medisa-doc-action-row__center';
      const statusIcon = document.createElement('span');
      statusIcon.className = 'ruhsat-preview-link document-presence--missing';
      statusIcon.setAttribute('aria-hidden', 'true');
      statusIcon.innerHTML = getMedisaDocumentStatusIconSvg(false);
      statusCenter.appendChild(statusIcon);
      statusRow.appendChild(statusCenter);
      const statusActions = document.createElement('div');
      statusActions.className = 'ruhsat-doc-actions medisa-doc-action-row__end';
      const missingUploadBox = content.querySelector('.ruhsat-upload-box');
      if (missingUploadBox) statusActions.appendChild(missingUploadBox);
      statusRow.appendChild(statusActions);
      content.insertBefore(statusRow, content.firstChild);
    }
    modal.style.display = 'flex';
    requestAnimationFrame(function() { modal.classList.add('active'); });
    return true;
  };

  // Sunucu tarafı upload_max_filesize ile aynı olmalıdır (owner: upload_ruhsat.php).
  // Bu kontrol yalnızca kullanıcıya anında geri bildirim içindir; nihai sınır sunucudadır.
  var MEDISA_VEHICLE_DOCUMENT_MAX_UPLOAD_MB = 8;

  function renderRuhsatUploadForm(content, saveBtn, hasExistingRuhsat, documentType) {
    const cfg = getVehicleDocumentConfig(documentType);
    const waitsForPolicyUploadSubmit = cfg.key === 'sigorta' || cfg.key === 'kasko';
    const pinnedVehicleId = resolveRuhsatUploadVehicleId();
    if (content && pinnedVehicleId) content.dataset.vehicleId = pinnedVehicleId;
    content.innerHTML = '';
    if (cfg.key === 'sigorta' || cfg.key === 'kasko' || cfg.key === 'takograf') {
      const dateStack = document.createElement('div');
      dateStack.className = cfg.key === 'takograf'
        ? 'event-form-stack ruhsat-policy-date-stack ruhsat-policy-date-stack--takograf'
        : 'event-form-stack ruhsat-policy-date-stack';
      const uploadLabel = (cfg.key === 'sigorta' || cfg.key === 'kasko')
        ? 'Başlangıç Tarihi'
        : (cfg.key === 'takograf' ? 'Kalibrasyon Tarihi' : undefined);
      dateStack.innerHTML = getPolicyOperationDateFieldHtml(cfg.key, uploadLabel);
      content.appendChild(dateStack);
    }
    const uploadBox = document.createElement('div');
    uploadBox.className = 'ruhsat-upload-box';
    const selectBox = document.createElement('button');
    selectBox.type = 'button';
    selectBox.className = 'ruhsat-select-box icon-btn';
    selectBox.setAttribute('aria-label', cfg.label + ' dosyası seç');
    selectBox.innerHTML = '<span class="ruhsat-select-box-icon" aria-hidden="true">+</span>';
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/pdf,.pdf,application/octet-stream';
    input.id = 'ruhsat-file-input';
    input.className = 'ruhsat-file-input-native';
    input.setAttribute('aria-hidden', 'true');
    input.tabIndex = -1;
    uploadBox.appendChild(selectBox);
    uploadBox.appendChild(input);
    content.appendChild(uploadBox);
    if ((hasExistingRuhsat && cfg.key !== 'tasit_karti')
      || (!hasExistingRuhsat && isVehicleDocumentDesktopDragContext())) {
      var hintEl = document.createElement('p');
      hintEl.className = 'ruhsat-upload-hint';
      hintEl.id = 'ruhsat-upload-hint';
      hintEl.textContent = 'Sürükle Bırak veya Ekle.';
      content.appendChild(hintEl);
    }
    var replaceConfirm = document.createElement('div');
    replaceConfirm.className = 'ruhsat-upload-replace-confirm';
    replaceConfirm.hidden = true;
    replaceConfirm.innerHTML =
      '<div class="ruhsat-upload-replace-message">Yüklü Dosya Silinecektir. Dosyayı Yüklemek İstediğinizden Emin Misiniz?</div>' +
      '<div class="ruhsat-upload-replace-actions universal-btn-group">' +
      '<button type="button" class="universal-btn-save">Evet</button>' +
      '<button type="button" class="universal-btn-cancel">Hayır</button>' +
      '</div>';
    content.appendChild(replaceConfirm);
    var progressWrap = document.createElement('div');
    progressWrap.className = 'ruhsat-upload-progress';
    progressWrap.id = 'ruhsat-upload-progress';
    progressWrap.setAttribute('hidden', '');
    progressWrap.setAttribute('aria-hidden', 'true');
    progressWrap.innerHTML =
      '<div class="ruhsat-upload-progress-label" id="ruhsat-upload-progress-label">Gönderiliyor</div>' +
      '<div class="ruhsat-upload-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="ruhsat-upload-progress-track">' +
      '<div class="ruhsat-upload-progress-bar" id="ruhsat-upload-progress-bar" style="width:0%"></div>' +
      '</div>' +
      '<div class="ruhsat-upload-progress-pct" id="ruhsat-upload-progress-pct">0%</div>';
    content.appendChild(progressWrap);
    function openRuhsatFilePicker() {
      if (!input || input.disabled) return;
      input.click();
    }
    selectBox.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      openRuhsatFilePicker();
    });
    function syncSelectedFileBox(hasFile) {
      if (!selectBox) return;
      if (hasFile) {
        selectBox.classList.add('upload-success');
        selectBox.innerHTML = '<span class="ruhsat-select-box-icon" aria-hidden="true">\u2713</span><span class="ruhsat-select-box-label">' + (input.files[0].name || 'Seçildi') + '</span>';
      } else {
        selectBox.classList.remove('upload-success');
        selectBox.innerHTML = '<span class="ruhsat-select-box-icon" aria-hidden="true">+</span>';
      }
    }
    function hideReplaceConfirm() {
      if (!replaceConfirm) return;
      replaceConfirm.hidden = true;
    }
    function resetSelectedUploadFile() {
      input.value = '';
      hideReplaceConfirm();
      syncSelectedFileBox(false);
      setRuhsatSaveBtnVisibility(saveBtn, false);
    }
    function resolveActiveVehicleForDocumentUpload() {
      if (typeof vehicle !== 'undefined' && vehicle) return vehicle;
      var vehicleId = (window.currentDetailVehicleId != null ? String(window.currentDetailVehicleId) : '');
      if (!vehicleId) return null;
      var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
      var found = appTasitlar.find(function(v) { return String(v.id) === vehicleId; });
      if (found) return found;
      var list = typeof readVehicles === 'function' ? readVehicles() : [];
      return list.find(function(v) { return String(v.id) === vehicleId; }) || null;
    }
    function validateSelectedDocumentBeforeUpload() {
      const selectedUploadFile = input && input.files && input.files[0] ? input.files[0] : null;
      if (selectedUploadFile && selectedUploadFile.size > MEDISA_VEHICLE_DOCUMENT_MAX_UPLOAD_MB * 1024 * 1024) {
        window.medisaInfo('Seçilen PDF ' + MEDISA_VEHICLE_DOCUMENT_MAX_UPLOAD_MB + ' MB sınırını aşıyor. Daha küçük bir PDF yükleyin.');
        resetSelectedUploadFile();
        return false;
      }
      const activeVehicle = resolveActiveVehicleForDocumentUpload();
      if (cfg.key === 'tasit_karti') {
        const expiryValidation = validateTasitKartiK2SourceDate(activeVehicle);
        if (expiryValidation.valid) return true;
        window.medisaInfo(expiryValidation.message);
        resetSelectedUploadFile();
        return false;
      }
      if (cfg.key === 'sigorta' || cfg.key === 'kasko' || cfg.key === 'takograf') {
        const dateValidation = validatePolicyDocumentOperationDate(cfg.key);
        if (dateValidation.valid) return true;
        window.medisaInfo(dateValidation.message);
        if (!waitsForPolicyUploadSubmit) resetSelectedUploadFile();
        return false;
      }
      return true;
    }
    function uploadSelectedDocument() {
      if (!validateSelectedDocumentBeforeUpload()) return;
      hideReplaceConfirm();
      setRuhsatSaveBtnVisibility(saveBtn, false);
      if (typeof window.saveRuhsatUpload === 'function') {
        window.saveRuhsatUpload(cfg.key);
      }
    }
    function requestSelectedDocumentUpload() {
      if (!input.files || !input.files.length) return;
      if (hasExistingRuhsat) {
        if (!validateSelectedDocumentBeforeUpload()) return;
        setRuhsatSaveBtnVisibility(saveBtn, false);
        replaceConfirm.hidden = false;
        return;
      }
      uploadSelectedDocument();
    }
    if (waitsForPolicyUploadSubmit) {
      saveBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        requestSelectedDocumentUpload();
      };
    }
    var confirmYesBtn = replaceConfirm ? replaceConfirm.querySelector('.universal-btn-save') : null;
    var confirmNoBtn = replaceConfirm ? replaceConfirm.querySelector('.universal-btn-cancel') : null;
    if (confirmYesBtn) {
      confirmYesBtn.onclick = function(e) {
        e.stopPropagation();
        uploadSelectedDocument();
      };
    }
    if (confirmNoBtn) {
      confirmNoBtn.onclick = function(e) {
        e.stopPropagation();
        resetSelectedUploadFile();
      };
    }
    input.onchange = function() {
      const hasFile = input.files.length > 0;
      syncSelectedFileBox(hasFile);
      setRuhsatSaveBtnVisibility(saveBtn, false);
      hideReplaceConfirm();
      if (!hasFile) return;
      if (waitsForPolicyUploadSubmit) {
        setRuhsatSaveBtnVisibility(saveBtn, true);
        return;
      }
      if (!validateSelectedDocumentBeforeUpload()) return;
      if (hasExistingRuhsat) {
        replaceConfirm.hidden = false;
      } else {
        requestAnimationFrame(function() {
          uploadSelectedDocument();
        });
      }
    };
    if (cfg.key === 'sigorta' || cfg.key === 'kasko' || cfg.key === 'takograf') {
      const modal = content.closest('#dinamik-olay-modal') || DOM.dinamikOlayModal;
      applyDinamikOlayFormDateHelpers(modal);
      requestAnimationFrame(function() { applyDinamikOlayFormDateHelpers(modal); });
    }
    setRuhsatSaveBtnVisibility(saveBtn, false);

    function isDesktopDragDropContext() {
      return typeof window.matchMedia === 'function'
        && window.matchMedia('(min-width: 641px)').matches;
    }
    var dragDepth = 0;
    function clearRuhsatUploadDragOverState() {
      dragDepth = 0;
      uploadBox.classList.remove('ruhsat-upload-box--drag-over');
    }
    function isRuhsatUploadPdfFile(file) {
      if (!file) return false;
      var name = String(file.name || '').toLowerCase();
      return file.type === 'application/pdf' || name.endsWith('.pdf');
    }
    function assignRuhsatUploadFileAndDispatchChange(file) {
      if (input.disabled) return;
      if (typeof DataTransfer !== 'function') {
        window.medisaInfo('Bu tarayıcı sürükle-bırak dosya atamasını desteklemiyor. Dosya Seç ile yükleyin.');
        return;
      }
      var dt = new DataTransfer();
      dt.items.add(file);
      input.files = dt.files;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    if (isDesktopDragDropContext()) {
      // İlk yüklemede ikon satırı dar kalır; boş modal gövdesi de dosya kabul eder.
      // Kalıcı gövdede handler ataması tekrar açılışlarda birikmez; eski form işlenmez.
      var uploadDropTarget = hasExistingRuhsat ? uploadBox : (content.closest('.modal-body') || content);
      uploadDropTarget.ondragenter = function() {
        if (!input.isConnected) return;
        if (!isDesktopDragDropContext()) {
          clearRuhsatUploadDragOverState();
          return;
        }
        dragDepth += 1;
        uploadBox.classList.add('ruhsat-upload-box--drag-over');
      };
      uploadDropTarget.ondragover = function(event) {
        if (!input.isConnected) return;
        event.preventDefault();
        event.stopPropagation();
        if (!isDesktopDragDropContext()) {
          clearRuhsatUploadDragOverState();
        }
      };
      uploadDropTarget.ondragleave = function() {
        if (!input.isConnected) return;
        if (!isDesktopDragDropContext()) {
          clearRuhsatUploadDragOverState();
          return;
        }
        dragDepth -= 1;
        if (dragDepth <= 0) clearRuhsatUploadDragOverState();
      };
      uploadDropTarget.ondrop = function(event) {
        if (!input.isConnected) return;
        event.preventDefault();
        event.stopPropagation();
        clearRuhsatUploadDragOverState();
        if (!isDesktopDragDropContext()) return;
        if (input.disabled) return;
        var files = event.dataTransfer && event.dataTransfer.files ? event.dataTransfer.files : null;
        if (!files || !files.length) return;
        if (files.length > 1) {
          window.medisaInfo('Yalnızca tek dosya bırakılabilir.');
          return;
        }
        var droppedFile = files[0];
        if (!isRuhsatUploadPdfFile(droppedFile)) {
          window.medisaInfo('Yalnızca PDF dosyası yüklenebilir.');
          return;
        }
        assignRuhsatUploadFileAndDispatchChange(droppedFile);
      };
    }
    var stagedDropFile = takePendingVehicleDocumentDrop(pinnedVehicleId, cfg.key);
    if (stagedDropFile) assignRuhsatUploadFileAndDispatchChange(stagedDropFile);
  }

  function setRuhsatUploadProgressVisible(visible, percent, indeterminate) {
    var wrap = document.getElementById('ruhsat-upload-progress');
    var bar = document.getElementById('ruhsat-upload-progress-bar');
    var pctEl = document.getElementById('ruhsat-upload-progress-pct');
    var labelEl = document.getElementById('ruhsat-upload-progress-label');
    var track = document.getElementById('ruhsat-upload-progress-track');
    if (!wrap) return;
    if (visible) {
      wrap.removeAttribute('hidden');
      wrap.setAttribute('aria-hidden', 'false');
    } else {
      wrap.setAttribute('hidden', '');
      wrap.setAttribute('aria-hidden', 'true');
    }
    var p = typeof percent === 'number' ? Math.max(0, Math.min(100, Math.round(percent))) : 0;
    if (bar) {
      bar.classList.toggle('ruhsat-upload-progress-bar--indeterminate', !!indeterminate);
      if (indeterminate) {
        bar.style.width = '';
      } else {
        bar.style.width = p + '%';
      }
    }
    if (pctEl) {
      pctEl.textContent = indeterminate ? '…' : (p + '%');
      pctEl.classList.toggle('ruhsat-upload-progress-pct--indeterminate', !!indeterminate);
    }
    if (labelEl) {
      labelEl.textContent = indeterminate ? 'Bağlanıyor…' : 'Sunucuya gönderiliyor';
    }
    if (track) {
      track.setAttribute('aria-valuenow', indeterminate ? '0' : String(p));
    }
  }

  function isMobileVehicleDocumentUploadContext() {
    if (typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(max-width: 768px)').matches
      || window.matchMedia('(pointer: coarse)').matches;
  }

  function resolveVehicleUploadFileBlob(file) {
    return new Promise(function(resolve, reject) {
      if (!file) {
        reject(new Error('Dosya seçilmedi.'));
        return;
      }
      var fileName = String(file.name || 'document.pdf').trim() || 'document.pdf';
      if (!/\.pdf$/i.test(fileName)) {
        fileName = fileName.replace(/\.[^.]+$/, '') + '.pdf';
      }
      function deliverBuffer(buffer) {
        if (!buffer || !buffer.byteLength) {
          reject(new Error('PDF okunamadı. Birkaç saniye bekleyip yeniden seçin veya Wi-Fi ile deneyin.'));
          return;
        }
        resolve({
          blob: new Blob([buffer], { type: 'application/pdf' }),
          fileName: fileName
        });
      }
      if (typeof file.arrayBuffer === 'function' && isMobileVehicleDocumentUploadContext()) {
        file.arrayBuffer().then(deliverBuffer).catch(function() {
          reject(new Error('PDF okunamadı. Wi-Fi veya daha güçlü sinyal ile tekrar deneyin.'));
        });
        return;
      }
      if (file.size > 0) {
        resolve({ blob: file, fileName: fileName });
        return;
      }
      if (typeof file.arrayBuffer !== 'function') {
        reject(new Error('Seçilen dosya okunamadı. Dosyayı yeniden seçin.'));
        return;
      }
      file.arrayBuffer().then(deliverBuffer).catch(function() {
        reject(new Error('PDF okunamadı. Dosyayı yeniden seçin.'));
      });
    });
  }

  function appendRuhsatUploadMeta(formData, meta) {
    formData.append('vehicleId', meta.vehicleId);
    formData.append('vehicleVersion', meta.vehicleVersion);
    formData.append('documentType', meta.documentType);
    formData.append('documentPathBefore', meta.documentPathBefore);
    if (meta.tasitKartiExpiryDateBefore) {
      formData.append('tasitKartiExpiryDateBefore', meta.tasitKartiExpiryDateBefore);
    }
    if (meta.documentOperationDate) {
      formData.append('documentOperationDate', meta.documentOperationDate);
    }
    formData.append('document', meta.blob, meta.fileName);
  }

  function isRetryableVehicleUploadError(err) {
    var msg = String((err && err.message) || '').toLowerCase();
    return msg.indexOf('ulaşmad') !== -1
      || msg.indexOf('iletilemedi') !== -1
      || msg.indexOf('eksik ulaşt') !== -1
      || msg.indexOf('ağ hatası') !== -1
      || msg.indexOf('bağlantı hatası') !== -1
      || msg.indexOf('network') !== -1
      || msg.indexOf('timeout') !== -1
      || msg.indexOf('zaman aşımı') !== -1;
  }

  function uploadVehicleDocumentWithRetry(meta, onProgress, uploadUrl, attemptsLeft) {
    var formData = new FormData();
    appendRuhsatUploadMeta(formData, meta);
    return uploadVehicleDocumentXHR(formData, onProgress, uploadUrl).catch(function(err) {
      if (attemptsLeft <= 1 || !isRetryableVehicleUploadError(err)) {
        throw err;
      }
      return uploadVehicleDocumentWithRetry(meta, onProgress, uploadUrl, attemptsLeft - 1);
    });
  }

  function uploadVehicleDocumentXHR(formData, onProgress, uploadUrl) {
    return new Promise(function(resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open('POST', uploadUrl || 'upload_ruhsat.php');
      var headers = buildMedisaAuthHeaders();
      Object.keys(headers).forEach(function(k) {
        var v = headers[k];
        if (v == null || String(k).toLowerCase() === 'content-type') return;
        xhr.setRequestHeader(k, v);
      });
      xhr.upload.onprogress = function(ev) {
        if (typeof onProgress !== 'function') return;
        if (ev.lengthComputable) {
          onProgress({ loaded: ev.loaded, total: ev.total, lengthComputable: true });
        } else {
          onProgress({ lengthComputable: false });
        }
      };
      xhr.timeout = isMobileVehicleDocumentUploadContext() ? 180000 : 120000;
      xhr.ontimeout = function() {
        reject(new Error('Yükleme zaman aşımına uğradı. Wi-Fi veya daha güçlü sinyal ile tekrar deneyin.'));
      };
      xhr.onload = function() {
        var raw = xhr.responseText || '';
        var data = {};
        try {
          data = raw ? JSON.parse(raw) : {};
        } catch (e) {
          data = {};
        }
        var st = xhr.status;
        if (st < 200 || st >= 300 || !data.success) {
          var err = new Error((data && (data.error || data.message)) ? (data.error || data.message) : ('Yükleme başarısız (HTTP ' + st + ')'));
          err.status = st;
          err.conflict = !!(data && data.conflict) || st === 409;
          reject(err);
          return;
        }
        resolve(data);
      };
      xhr.onerror = function() {
        reject(new Error('Bağlantı hatası. Wi-Fi veya daha güçlü mobil sinyal ile tekrar deneyin.'));
      };
      xhr.send(formData);
    });
  }

  function setRuhsatUploadUiLocked(locked) {
    var saveBtn = document.getElementById('dinamik-olay-kaydet-btn') || DOM.dinamikOlayKaydetBtn;
    var grp = document.getElementById('ruhsat-btn-group');
    var cancelBtn = grp ? grp.querySelector('.universal-btn-cancel') : null;
    var selectBox = document.querySelector('#ruhsat-modal-content .ruhsat-select-box');
    if (saveBtn) saveBtn.disabled = !!locked;
    if (cancelBtn) cancelBtn.disabled = !!locked;
    if (selectBox) {
      selectBox.classList.toggle('ruhsat-select-box--uploading', !!locked);
      selectBox.disabled = !!locked;
      selectBox.setAttribute('aria-disabled', locked ? 'true' : 'false');
    }
    var inputEl = document.getElementById('ruhsat-file-input');
    if (inputEl) {
      inputEl.disabled = !!locked;
      inputEl.setAttribute('aria-disabled', locked ? 'true' : 'false');
    }
  }

  /**
   * Ruhsat dosyasını upload_ruhsat.php'ye POST eder
   */
  window.saveRuhsatUpload = function(documentType) {
    const cfg = getVehicleDocumentConfig(documentType);
    const input = document.getElementById('ruhsat-file-input');
    const vehicleId = resolveRuhsatUploadVehicleId();
    const vehicle = findVehicleForDocumentUpload(vehicleId);
    if (!input || !input.files || !input.files[0]) {
      window.medisaInfo(cfg.missingAlert);
      return;
    }
    if (!vehicleId || !vehicle) {
      window.medisaInfo('Taşıt kimliği bulunamadı. Belgeler ekranını kapatıp taşıt detayından yeniden açın.');
      return;
    }
    const vehicleVersion = String(Number(vehicle.version) || 1);
    const documentPathBefore = getVehicleDocumentPath(vehicle, cfg.key);
    const uploadUrlParams = new URLSearchParams();
    uploadUrlParams.set('vehicleId', vehicleId);
    uploadUrlParams.set('vehicleVersion', vehicleVersion);
    uploadUrlParams.set('documentType', cfg.key);
    uploadUrlParams.set('documentPathBefore', documentPathBefore);
    var uploadMeta = {
      vehicleId: vehicleId,
      vehicleVersion: vehicleVersion,
      documentType: cfg.key,
      documentPathBefore: documentPathBefore,
      tasitKartiExpiryDateBefore: '',
      documentOperationDate: ''
    };
    if (cfg.key === 'tasit_karti') {
      const tasitKartiExpiryDateBefore = getTasitKartiExpiryDate(vehicle);
      uploadMeta.tasitKartiExpiryDateBefore = tasitKartiExpiryDateBefore;
      uploadUrlParams.set('tasitKartiExpiryDateBefore', tasitKartiExpiryDateBefore);
      const expiryValidation = validateTasitKartiK2SourceDate(vehicle);
      if (!expiryValidation.valid) {
        window.medisaInfo(expiryValidation.message);
        return;
      }
    }
    if (cfg.key === 'sigorta' || cfg.key === 'kasko' || cfg.key === 'takograf') {
      const dateValidation = validatePolicyDocumentOperationDate(cfg.key);
      if (!dateValidation.valid) {
        window.medisaInfo(dateValidation.message);
        return;
      }
      if (dateValidation.iso) {
        uploadMeta.documentOperationDate = dateValidation.iso;
        uploadUrlParams.set('documentOperationDate', dateValidation.iso);
      }
    }
    const selectedFile = input.files[0];
    setRuhsatUploadProgressVisible(true, 0, true);
    setRuhsatUploadUiLocked(true);
    const uploadUrl = 'upload_ruhsat.php?' + uploadUrlParams.toString();
    resolveVehicleUploadFileBlob(selectedFile).then(function(resolved) {
      uploadMeta.blob = resolved.blob;
      uploadMeta.fileName = resolved.fileName;
      var retryCount = isMobileVehicleDocumentUploadContext() ? 2 : 1;
      return uploadVehicleDocumentWithRetry(uploadMeta, function(info) {
        if (!info || info.lengthComputable === false) {
          setRuhsatUploadProgressVisible(true, 0, true);
        } else {
          var pct = info.total ? Math.round(100 * info.loaded / info.total) : 0;
          setRuhsatUploadProgressVisible(true, pct, false);
        }
      }, uploadUrl, retryCount);
    })
      .then(function(data) {
        setRuhsatUploadProgressVisible(false, 0, false);
        setRuhsatUploadUiLocked(false);
        invalidateRuhsatDocumentCache(vehicleId, cfg.key);
        var newPath = data.documentPath || data.ruhsatPath;
        if (cfg.scope === 'settings') {
          const k2Group = window.MedisaVehicleNotificationDomain.getK2BelgeGroupForVehicle(
            (window.appData?.tasitlar || []).find(function(x) { return String(x.id) === String(vehicleId); })
          );
          if (newPath) {
            if (k2Group) k2Group.documentPath = newPath;
          }
        } else {
          const currentVehicles = window.appData?.tasitlar || [];
          const v = currentVehicles.find(function(x) { return String(x.id) === String(vehicleId); });
          if (v) {
            if (newPath) {
              v[cfg.pathField] = newPath;
            }
            if (cfg.key === 'tasit_karti' && data.tasitKartiExpiryDate) {
              v.tasitKartiExpiryDate = data.tasitKartiExpiryDate;
            }
            var documentDateUpdated = false;
            if (cfg.key === 'sigorta' && data.sigortaDate) {
              v.sigortaDate = data.sigortaDate;
              documentDateUpdated = true;
            }
            if (cfg.key === 'kasko' && data.kaskoDate) {
              v.kaskoDate = data.kaskoDate;
              documentDateUpdated = true;
            }
            if (cfg.key === 'takograf' && data.takografKalibrasyonDate) {
              v.takografKalibrasyonDate = data.takografKalibrasyonDate;
              documentDateUpdated = true;
            }
            if (cfg.key === 'takograf' && data.takografExpiryDate) {
              v.takografExpiryDate = data.takografExpiryDate;
              documentDateUpdated = true;
            }
            if (documentDateUpdated && typeof window.updateNotifications === 'function') {
              window.updateNotifications();
            }
            if (data.documentEvent && typeof data.documentEvent === 'object') {
              if (!Array.isArray(v.events)) v.events = [];
              const documentEventId = String(data.documentEvent.id || '');
              const hasDocumentEvent = documentEventId && v.events.some(function(ev) {
                return String(ev && ev.id || '') === documentEventId;
              });
              if (!hasDocumentEvent) v.events.unshift(data.documentEvent);
            }
            if (data.vehicleVersion != null) {
              v.version = Number(data.vehicleVersion) || v.version;
            }
          }
        }

        const selectBox = document.querySelector('#ruhsat-modal-content .ruhsat-select-box');
        if (selectBox && input.files && input.files[0]) {
          selectBox.classList.add('upload-success');
          selectBox.textContent = '\u2713 ' + cfg.successMessage;
        }

        setRuhsatSaveBtnVisibility(DOM.dinamikOlayKaydetBtn, false);
        if (typeof showToast === 'function') {
          showToast(cfg.successMessage, 'success');
        }

        const modal = DOM.dinamikOlayModal;
        const isStillOpen = !!(modal && modal.style.display !== 'none');
        if (isStillOpen && String(window.currentDetailVehicleId || '') === String(vehicleId)) {
          window.openVehicleDocumentModal(vehicleId, cfg.key);
        }
        if (typeof window.showVehicleDetail === 'function') {
          try {
            window.showVehicleDetail(vehicleId);
          } catch (e) {}
        }
        if (cfg.scope !== 'settings' && data.documentEvent) {
          refreshOpenVehicleHistoryList(vehicleId);
        }
      })
      .catch(function(err) {
        setRuhsatUploadProgressVisible(false, 0, false);
        setRuhsatUploadUiLocked(false);
        console.error(err);
        const msg = String((err && err.message) || '').toLowerCase();
        const isConflict = !!(err && (err.conflict || msg.indexOf('guncel veriler y') !== -1 || msg.indexOf('güncel veriler y') !== -1));
        if (isConflict) {
          const afterRefresh = function() {
            if (String(window.currentDetailVehicleId || '') === String(vehicleId)) {
              window.openVehicleDocumentModal(vehicleId, cfg.key);
            }
          };
          if (typeof window.loadDataFromServer === 'function') {
            window.loadDataFromServer(false).then(afterRefresh).catch(afterRefresh);
          } else {
            afterRefresh();
          }
          window.medisaInfo('Bu taşıt başka biri tarafından güncellenmiş. Güncel veriler yüklendi, lütfen dosyayı yeniden seçin.');
          return;
        }
        window.medisaInfo((err && err.message) ? err.message : 'Y\u00fckleme s\u0131ras\u0131nda hata olu\u015ftu.');
      });
  };

  var vehicleDocumentDeleteInFlight = false;

  function setVehicleDocumentActionsDisabled(actionsHost, disabled) {
    if (!actionsHost) return;
    var buttons = actionsHost.querySelectorAll('.ruhsat-add-btn, .ruhsat-remove-btn');
    Array.prototype.forEach.call(buttons, function(btn) {
      btn.disabled = !!disabled;
    });
  }

  function requestVehicleDocumentDelete(vehicleId, documentType, actionsHost) {
    if (vehicleDocumentDeleteInFlight) return;
    const cfg = getVehicleDocumentConfig(documentType);
    const vid = String(vehicleId || '').trim();
    const vehicle = findVehicleForDocumentUpload(vid);
    if (!vid || !vehicle) {
      window.medisaInfo('Taşıt kimliği bulunamadı. Belgeler ekranını kapatıp taşıt detayından yeniden açın.');
      return;
    }
    const documentPathBefore = getVehicleDocumentPath(vehicle, cfg.key);
    if (!documentPathBefore) return;
    if (typeof window.medisaAskCompactConfirm !== 'function') return;

    vehicleDocumentDeleteInFlight = true;
    setVehicleDocumentActionsDisabled(actionsHost, true);

    window.medisaAskCompactConfirm({
      title: 'BELGE SİLME',
      message: 'Belge Silinecektir. Bu İşlem Geri Alınamaz. Emin Misiniz?'
    }).then(function(answer) {
      if (answer !== true) {
        vehicleDocumentDeleteInFlight = false;
        setVehicleDocumentActionsDisabled(actionsHost, false);
        return null;
      }
      return fetch('delete_document.php', {
        method: 'POST',
        cache: 'no-store',
        headers: Object.assign({ 'Content-Type': 'application/json' }, buildMedisaAuthHeaders()),
        body: JSON.stringify({
          documentType: cfg.key,
          vehicleId: vid,
          vehicleVersion: Number(vehicle.version) || 1,
          documentPathBefore: documentPathBefore
        })
      }).then(function(response) {
        return response.json().catch(function() { return {}; }).then(function(data) {
          if (!response.ok || data.success !== true) {
            const err = new Error((data && (data.error || data.message)) || 'Belge silinemedi.');
            err.conflict = !!(data && data.conflict);
            throw err;
          }
          return data;
        });
      }).then(function(data) {
        vehicleDocumentDeleteInFlight = false;
        applyVehicleDocumentDeleteToClientState(vid, cfg, data);
        if (typeof showToast === 'function') {
          showToast(cfg.label + ' Silindi', 'success');
        }
        const modal = DOM.dinamikOlayModal;
        const isStillOpen = !!(modal && modal.style.display !== 'none');
        if (isStillOpen && String(window.currentDetailVehicleId || '') === String(vid)) {
          window.openVehicleDocumentModal(vid, cfg.key);
        }
        if (typeof window.showVehicleDetail === 'function') {
          try { window.showVehicleDetail(vid); } catch (e) {}
        }
        if (data.documentEvent) {
          refreshOpenVehicleHistoryList(vid);
        }
        return data;
      }).catch(function(err) {
        vehicleDocumentDeleteInFlight = false;
        setVehicleDocumentActionsDisabled(actionsHost, false);
        console.error(err);
        if (err && err.conflict) {
          const afterRefresh = function() {
            if (String(window.currentDetailVehicleId || '') === String(vid)) {
              window.openVehicleDocumentModal(vid, cfg.key);
            }
          };
          if (typeof window.loadDataFromServer === 'function') {
            window.loadDataFromServer(false).then(afterRefresh).catch(afterRefresh);
          } else {
            afterRefresh();
          }
          window.medisaInfo('Belge başka biri tarafından güncellenmiş. Güncel veriler yüklendi.');
          return;
        }
        window.medisaInfo((err && err.message) ? err.message : 'Belge silinirken hata oluştu.');
      });
    });
  }

  function applyVehicleDocumentDeleteToClientState(vehicleId, cfg, data) {
    invalidateMedisaDocumentTokenCache(vehicleId, cfg.key);
    invalidateRuhsatDocumentCache(vehicleId, cfg.key);

    const currentVehicles = (window.appData && window.appData.tasitlar) || [];
    const v = currentVehicles.find(function(x) { return String(x.id) === String(vehicleId); });
    if (!v) return;
    v[cfg.pathField] = '';
    if (data && data.documentEvent && typeof data.documentEvent === 'object') {
      if (!Array.isArray(v.events)) v.events = [];
      const documentEventId = String(data.documentEvent.id || '');
      const hasDocumentEvent = documentEventId && v.events.some(function(ev) {
        return String(ev && ev.id || '') === documentEventId;
      });
      if (!hasDocumentEvent) v.events.unshift(data.documentEvent);
    }
    if (data && data.vehicleVersion != null) {
      v.version = Number(data.vehicleVersion) || v.version;
    }
  }

  /**
   * Ruhsat PDF'ini görüntüler / yazdırır
   */
  window.viewRuhsatPdf = function(vehicleId, documentType, opts) {
    const dt = documentType || 'ruhsat';
    const cfg = getVehicleDocumentConfig(dt);
    const vid = (vehicleId || window.currentDetailVehicleId || '').toString();
    if (!vid) return;

    var appTasitlar = window.appData && Array.isArray(window.appData.tasitlar) ? window.appData.tasitlar : [];
    var vehicle = appTasitlar.find(function(v) { return String(v.id) === vid; });
    if (!vehicle) {
      vehicle = readVehicles().find(function(v) { return String(v.id) === vid; });
    }
    const docPath = vehicle ? getVehicleDocumentPath(vehicle, dt) : '';
    if (!vehicle || !docPath) return;

    const url = buildRuhsatDocumentUrl(vid, dt) || resolveRuhsatUrl(docPath, vid, dt);
    const isImage = isRuhsatImagePath(docPath);
    var skipIosPwaPrint = opts && opts.skipIosPwaPrintRoute === true;
    if (isIosCanonicalDocumentViewerHost()) {
      openIosCanonicalDocumentViewer(vid, dt).catch(function(err) {
        console.error(cfg.label + ' açılamadı', err);
        var st = err && err.httpStatus;
        if (err && err.name === 'AbortError') return;
        var msg = cfg.label + ' görüntülenemedi.';
        if (st === 404) {
          msg = cfg.label + ' veya taşıt kaydı sunucuda bulunamadı (dosya eksik veya veri senkron değil). Sayfayı yenileyip tekrar deneyin.';
        } else if (st === 401 || st === 403) {
          msg = 'Bu belge için oturum veya yetki yetersiz. Tekrar giriş yapmayı deneyin.';
        }
        window.medisaInfo(msg);
      });
      return;
    }
    if (!skipIosPwaPrint && typeof window.isIOSPWA === 'function' && window.isIOSPWA()) {
      openRuhsatPrintDialog(url, vid, dt);
      return;
    }
    openVehicleDocumentInNewTab(vid, url, dt,
      isImage ? '' : 'toolbar=1&navpanes=0&zoom=page-width&view=FitH'
    ).catch(function(err) {
      console.error(cfg.label + ' açılamadı', err);
      var st = err && err.httpStatus;
      var msg = cfg.label + ' görüntülenemedi.';
      if (st === 404) {
        msg = cfg.label + ' veya taşıt kaydı sunucuda bulunamadı (dosya eksik veya veri senkron değil). Sayfayı yenileyip tekrar deneyin.';
      } else if (st === 401 || st === 403) {
        msg = 'Bu belge için oturum veya yetki yetersiz. Tekrar giriş yapmayı deneyin.';
      }
      window.medisaInfo(msg);
    });
  };

  /**
   * Kaza modal'ında boya şemasını render et (readonly mevcut, yeni hasarlar eklenebilir)
   */
  function renderBoyaSchemaKaza(vehicle, container) {
    if (!container) {
      container.innerHTML = '';
      return;
    }

    getParsedKaportaSvg().then(function(svgClone) {
        if (!svgClone) return;

        container.innerHTML = '';

        // Şema wrapper'ı oluştur (kaporta-schema-wrapper: masaüstü +10px CSS ile uyumlu)
        const schemaWrapper = document.createElement('div');
        schemaWrapper.className = 'kaza-kaporta-schema-inner';
        schemaWrapper.style.display = 'flex';
        schemaWrapper.style.alignItems = 'center';
        schemaWrapper.style.justifyContent = 'center';
        schemaWrapper.style.gap = '24px';
        schemaWrapper.style.maxHeight = '156px';
        schemaWrapper.style.width = '100%';
        schemaWrapper.style.overflow = 'hidden';
        schemaWrapper.style.paddingTop = '0';

        schemaWrapper.appendChild(svgClone);

        svgClone.setAttribute('width', '140');
        svgClone.setAttribute('height', '210');
        svgClone.style.width = '188px';  /* +20px yatay */
        svgClone.style.height = '124px'; /* +12px dikey */
        svgClone.style.margin = '0';
        svgClone.style.position = 'static';
        svgClone.style.left = '0';
        svgClone.style.top = '0';
        svgClone.style.display = 'block';
        svgClone.style.transform = 'rotate(90deg)';
        svgClone.style.transformOrigin = 'center center';

        const defaultGrayKaza = '#959595'; /* Taşıt simgesi gri – çok az daha açık ton */
        const allParts = svgClone.querySelectorAll('path[id]');
        allParts.forEach(part => {
          part.setAttribute('fill', defaultGrayKaza);
          part.style.fill = defaultGrayKaza;
        });

        // Mevcut durumları uygula (readonly)
        const boyaliParcalar = getVehicleKaportaParcalari(vehicle);
        Object.keys(boyaliParcalar).forEach(partId => {
          const state = boyaliParcalar[partId];
          const part = svgClone.querySelector(`#${partId}`);
          if (part) {
            if (state === 'boyali') {
              part.setAttribute('fill', '#28a745');
              part.style.fill = '#28a745';
            } else if (state === 'degisen') {
              part.setAttribute('fill', '#d40000');
              part.style.fill = '#d40000';
            } else {
              part.setAttribute('fill', defaultGrayKaza);
              part.style.fill = defaultGrayKaza;
            }
            part.style.pointerEvents = 'none';
            part.style.opacity = '0.7';
          }
        });

        // Yeni hasarlar için tıklanabilir yap (sadece boyasız parçalar)
        allParts.forEach(part => {
          const partId = part.getAttribute('id');
          if (!boyaliParcalar[partId]) {
            // Mevcut durumu yok, yeni hasar eklenebilir
            part.style.pointerEvents = 'auto';
            part.style.cursor = 'pointer';
            part.dataset.state = 'boyasiz';

            // Tıklama event'i ekle (sadece yeni hasarlar için)
            part.addEventListener('click', function(e) {
              e.preventDefault();
              e.stopPropagation();

              // 3 durumlu toggle: boyasiz -> boyali (yeşil) -> degisen (kırmızı) -> boyasiz
              const currentState = this.dataset.state || 'boyasiz';
              if (currentState === 'boyasiz') {
                // İlk tık: Yeşil (boyalı)
                this.dataset.state = 'boyali';
                this.setAttribute('fill', '#28a745');
                this.style.fill = '#28a745';
              } else if (currentState === 'boyali') {
                // İkinci tık: Kırmızı (değişen/hasar)
                this.dataset.state = 'degisen';
                this.setAttribute('fill', '#d40000');
                this.style.fill = '#d40000';
              } else {
                // Üçüncü tık: Geri boyasız (temiz)
                this.dataset.state = 'boyasiz';
                this.setAttribute('fill', defaultGrayKaza);
                this.style.fill = defaultGrayKaza;
              }
            });
          }
        });

        // Legend ekle (şemanın sağına, alt alta)
        const legend = document.createElement('div');
        legend.className = 'boya-legend';
        legend.style.display = 'flex';
        legend.style.flexDirection = 'column';
        legend.style.justifyContent = 'flex-start';
        legend.style.alignItems = 'flex-start';
        legend.style.gap = '8px';
        legend.style.fontSize = '12px';
        legend.style.lineHeight = '1.2';
        legend.style.color = '#aaa';
        legend.style.marginTop = '0';
        legend.innerHTML = `
          <div class="boya-legend-item" style="display: flex; align-items: center; gap: 6px; line-height: 1.2;"><span class="boya-legend-dot" style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #888888; flex: 0 0 8px;"></span> Boyasız</div>
          <div class="boya-legend-item" style="display: flex; align-items: center; gap: 6px; line-height: 1.2;"><span class="boya-legend-dot" style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #28a745; flex: 0 0 8px;"></span> Boyalı (Mevcut)</div>
          <div class="boya-legend-item" style="display: flex; align-items: center; gap: 6px; line-height: 1.2;"><span class="boya-legend-dot" style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #d40000; flex: 0 0 8px;"></span> Değişen/Hasar</div>
        `;
        // Legend'i wrapper'a ekle (şemanın sağına)
        schemaWrapper.appendChild(legend);

        // Wrapper'ı container'a ekle
        container.appendChild(schemaWrapper);
      })
      .catch(err => {
        console.error('SVG yükleme hatası:', err);
      });
  }

  /**
   * Dinamik olay "Kaydet" handler'ları için: currentDetailVehicleId + veri setinde taşıt.
   */
  function resolveVehicleContextForDynamicSave() {
    var vid = window.currentDetailVehicleId;
    if (vid == null || String(vid).trim() === '') return null;
    var vehicles = readVehicles();
    var vehicle = vehicles.find(function(v) { return String(v.id) === String(vid); });
    if (!vehicle) return null;
    return { vehicleId: vid, vehicle: vehicle, vehicles: vehicles };
  }

  function parseDynamicKmValue(value) {
    if (value == null || value === '') return null;
    var parsed = parseInt(String(value).replace(/\D/g, ''), 10);
    return isNaN(parsed) ? null : parsed;
  }

  /**
   * Bakım olayı kaydet
   */
  window.saveBakimEvent = async function() {
    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;

    const tarih = document.getElementById('bakim-tarih')?.value.trim() || '';
    const islemler = document.getElementById('bakim-islemler')?.value.trim() || '';
    const servis = document.getElementById('bakim-servis')?.value.trim() || '';
    const km = document.getElementById('bakim-km')?.value.trim() || '';
    const tutar = document.getElementById('bakim-tutar')?.value.trim() || '';

    if (!tarih || !islemler) {
      window.medisaInfo('Tarih ve Yapılan İşlemler zorunludur!');
      return;
    }

    if (!vehicle.events) vehicle.events = [];

    const bakimKmNum = parseDynamicKmValue(km);
    const eskiKm = vehicle.guncelKm || vehicle.km || '';
    const eskiKmNum = parseDynamicKmValue(eskiKm) || 0;
    let kmRevisionEvent = null;

    if (bakimKmNum !== null && eskiKmNum > 0 && bakimKmNum > eskiKmNum) {
      const kmConfirmAnswer = typeof window.medisaAskCompactConfirm === 'function'
        ? await window.medisaAskCompactConfirm({
          title: 'ONAY',
          message: 'Bildirilmek İstenen Km Bilgisi, Taşıtın Bildirilmiş Km\'sinden Fazladır. Taşıt Km Bilgisini de Güncellemek İster misiniz?'
        })
        : null;
      if (kmConfirmAnswer === true) {
        const yeniKm = String(bakimKmNum);
        vehicle.guncelKm = yeniKm;
        kmRevisionEvent = {
          id: Date.now().toString() + '-km',
          type: 'km-revize',
          date: formatDateForDisplay(new Date()),
          timestamp: new Date().toISOString(),
          data: {
            eskiKm: eskiKm,
            yeniKm: yeniKm,
            surucu: getEventPerformerName(vehicle)
          }
        };
      }
    }

    const data = {
      islemler: islemler,
      servis: servis,
      kisi: getEventPerformerName(vehicle),
      km: km,
      tutar: tutar
    };
    const event = {
      id: Date.now().toString(),
      type: 'bakim',
      date: tarih,
      timestamp: new Date().toISOString(),
      data: data
    };

    if (kmRevisionEvent) vehicle.events.unshift(kmRevisionEvent);
    vehicle.events.unshift(event);
    return writeVehicles(vehicles).then(function() {
      return completeDynamicEventSave({
        modalType: 'bakim',
        vehicleId: vehicleId,
        message: 'Bakım kaydı kaydedildi.'
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        return completeDynamicEventSave({
          modalType: 'bakim',
          vehicleId: vehicleId,
          message: 'Bakım kaydı kaydedildi.'
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  };

  /**
   * Kaza olayı kaydet
   */
  window.saveKazaEvent = function() {
    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;

    const tarih = document.getElementById('kaza-tarih')?.value.trim() || '';
    const surucu = document.getElementById('kaza-surucu')?.value.trim() || '';
    const hasarTutari = document.getElementById('kaza-tutar')?.value.trim() || '';
    const aciklama = document.getElementById('kaza-aciklama')?.value.trim() || '';

    if (!tarih) {
      window.medisaInfo('Tarih zorunludur!');
      return;
    }

    // Kaza şemasından yeni hasarları topla
    const container = document.getElementById('kaza-kaporta-container');
    const newDamages = {};
    if (container) {
      const svg = container.querySelector('svg');
      if (svg) {
        const paths = svg.querySelectorAll('path[id]');
        paths.forEach(part => {
          const partId = part.getAttribute('id');
          const state = part.dataset.state;
          if (state === 'boyali' || state === 'degisen') {
            newDamages[partId] = state;
          }
        });
      }
    }

    if (!vehicle.events) vehicle.events = [];
    if (!vehicle.boyaliParcalar) vehicle.boyaliParcalar = {};

    // Yeni hasarları mevcut boyaliParcalar'a ekle
    Object.keys(newDamages).forEach(partId => {
      vehicle.boyaliParcalar[partId] = newDamages[partId];
    });
    if (Object.keys(newDamages).length > 0) {
      vehicle.boya = 'var';
    }

    const tramerEvetEl = document.querySelector('#dinamik-olay-modal .tramer-evet');
    const tramerHayirEl = document.querySelector('#dinamik-olay-modal .tramer-hayir');
    const tramerKaydi = (tramerEvetEl && tramerEvetEl.classList.contains('active') && !tramerEvetEl.classList.contains('green')) ? 'evet'
      : (tramerHayirEl && tramerHayirEl.classList.contains('active')) ? 'hayir' : '';
    const tramerTarih = document.getElementById('kaza-tramer-tarih')?.value.trim() || '';
    const tramerTutar = document.getElementById('kaza-tramer-tutar')?.value.trim() || '';
    const event = {
      id: Date.now().toString(),
      type: 'kaza',
      date: tarih,
      timestamp: new Date().toISOString(),
      data: {
        surucu: surucu || getEventPerformerName(vehicle),
        hasarParcalari: newDamages,
        hasarTutari: hasarTutari,
        aciklama: aciklama,
        tramerKaydi: tramerKaydi || undefined,
        tramerTarih: tramerKaydi === 'evet' ? tramerTarih : undefined,
        tramerTutar: tramerKaydi === 'evet' ? tramerTutar : undefined
      }
    };

    vehicle.events.unshift(event);
    return writeVehicles(vehicles).then(function() {
      return completeDynamicEventSave({
        modalType: 'kaza',
        vehicleId: vehicleId,
        message: 'Kaza kaydı kaydedildi.'
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        return completeDynamicEventSave({
          modalType: 'kaza',
          vehicleId: vehicleId,
          message: 'Kaza kaydı kaydedildi.'
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  };

  window.saveCezaEvent = function() {
    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;

    const tarih = document.getElementById('ceza-tarih')?.value.trim() || '';
    const surucu = document.getElementById('ceza-surucu')?.value.trim() || '';
    const tutar = document.getElementById('ceza-tutar')?.value.trim() || '';
    const aciklama = document.getElementById('ceza-aciklama')?.value.trim() || '';

    if (!tarih || !tutar) {
      window.medisaInfo('Tarih ve Ceza Tutarı zorunludur!');
      return;
    }

    if (!vehicle.events) vehicle.events = [];

    const event = {
      id: Date.now().toString(),
      type: 'ceza',
      date: tarih,
      timestamp: new Date().toISOString(),
      data: {
        surucu: surucu || getEventPerformerName(vehicle),
        kaydeden: getRecorderDisplayName(),
        tutar: tutar,
        aciklama: aciklama
      }
    };

    vehicle.events.unshift(event);
    return writeVehicles(vehicles).then(function() {
      return completeDynamicEventSave({
        modalType: 'ceza',
        vehicleId: vehicleId,
        message: 'Trafik cezası kaydedildi.'
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        return completeDynamicEventSave({
          modalType: 'ceza',
          vehicleId: vehicleId,
          message: 'Trafik cezası kaydedildi.'
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  };

  /**
   * Yılları ekle (gg/aa/yyyy → +years → YYYY-MM-DD).
   * Aynı iş kuralı driver_event.php içinde PHP ile kullanılır; değişiklikte her iki tarafı senkron tutun.
   */
  function addYears(dateStr, years) {
    if (!dateStr) return '';

    let date = null;
    const normalizedDateStr = normalizeGgAaYyyyInput(dateStr);
    const trPattern = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const trMatch = String(normalizedDateStr).match(trPattern);
    if (trMatch) {
      const day = parseInt(trMatch[1], 10);
      const month = parseInt(trMatch[2], 10);
      const year = parseInt(trMatch[3], 10);
      date = new Date(year, month - 1, day);
    } else {
      const isoPattern = /^(\d{4})-(\d{2})-(\d{2})$/;
      const isoMatch = String(dateStr).trim().match(isoPattern);
      if (isoMatch) {
        const year = parseInt(isoMatch[1], 10);
        const month = parseInt(isoMatch[2], 10);
        const day = parseInt(isoMatch[3], 10);
        date = new Date(year, month - 1, day);
      }
    }

    if (!date || isNaN(date.getTime())) return String(dateStr);
    date.setFullYear(date.getFullYear() + years);

    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');

    return `${yyyy}-${mm}-${dd}`;
  }

  /**
   * Muayene bitiş tarihi hesapla (üretim yılına göre ilk/sürekli periyot).
   * Kural:
   * - İlk muayene sadece taşıt bu yıl üretilmişse uygulanır:
   *   otomobil +3 yıl, ticari +2 yıl
   * - Sonraki tüm muayeneler:
   *   otomobil +2 yıl, ticari +1 yıl
   * Egzos muayenesi yaptırılan tarihi ayrı girildiğinde bitiş hesabı için de bu fonksiyon kullanılır (aynı periyot varsayımı).
   */
  function calculateNextMuayene(vehicle, muayeneDate) {
    if (!muayeneDate) return '';

    const vehicleType = vehicle && (vehicle.vehicleType || vehicle.tip) ? (vehicle.vehicleType || vehicle.tip) : 'otomobil';
    const profile = getVehicleTypeRuleProfile(vehicleType);
    const yearsToAdd = getMuayeneRenewalYearsByProfile(profile);
    return addYears(muayeneDate, yearsToAdd);
  }

  function saveInsuranceLikeEvent(config) {
    const tarihInput = document.getElementById(config.tarihInputId);
    const tarih = normalizeGgAaYyyyInputElement(tarihInput);
    const firma = document.getElementById(config.firmaInputId)?.value.trim() || '';
    const acente = document.getElementById(config.acenteInputId)?.value.trim() || '';
    const iletisim = document.getElementById(config.iletisimInputId)?.value.trim() || '';

    if (!tarih) {
      window.medisaInfo('Tarih zorunludur!');
      return;
    }

    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;

    if (config.vehicleDateField === 'sigortaDate'
      && !window.MedisaVehicleNotificationDomain.vehicleNeedsTrafikSigortasi(vehicle)) {
      window.medisaInfo('Trafik sigortası güncellemesi römork/yarı römork taşıtlarda kullanılmaz.');
      return;
    }

    if (!vehicle.events) vehicle.events = [];

    const bitisTarihi = addYears(tarih, 1);

    vehicle[config.vehicleDateField] = bitisTarihi;

    const event = {
      id: Date.now().toString(),
      type: config.eventType,
      date: tarih,
      timestamp: new Date().toISOString(),
      data: {
        firma: firma,
        acente: acente,
        iletisim: iletisim,
        bitisTarihi: bitisTarihi,
        surucu: getEventPerformerName(vehicle)
      }
    };

    vehicle.events.unshift(event);
    return writeVehicles(vehicles).then(function() {
      if (window.updateNotifications) window.updateNotifications();
      return completeDynamicEventSave({
        modalType: config.modalType,
        vehicleId: vehicleId,
        message: config.successMessage
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        if (window.updateNotifications) window.updateNotifications();
        return completeDynamicEventSave({
          modalType: config.modalType,
          vehicleId: vehicleId,
          message: config.successMessage
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  }

  /**
   * Sigorta bilgisi güncelle (bitiş tarihi 1 yıl sonrasına ayarlanır)
   */
  window.updateSigortaInfo = function() {
    return saveInsuranceLikeEvent({
      tarihInputId: 'sigorta-tarih',
      firmaInputId: 'sigorta-firma',
      acenteInputId: 'sigorta-acente',
      iletisimInputId: 'sigorta-iletisim',
      vehicleDateField: 'sigortaDate',
      eventType: 'sigorta-guncelle',
      modalType: 'sigorta',
      successMessage: 'Sigorta bilgisi güncellendi.'
    });
  };

  /**
   * Kasko bilgisi güncelle (bitiş tarihi 1 yıl sonrasına ayarlanır)
   */
  window.updateKaskoInfo = function() {
    return saveInsuranceLikeEvent({
      tarihInputId: 'kasko-tarih',
      firmaInputId: 'kasko-firma',
      acenteInputId: 'kasko-acente',
      iletisimInputId: 'kasko-iletisim',
      vehicleDateField: 'kaskoDate',
      eventType: 'kasko-guncelle',
      modalType: 'kasko',
      successMessage: 'Kasko bilgisi güncellendi.'
    });
  };

  /**
   * Takograf kalibrasyonunu guncelle; bitis tarihi 2 yil sonrasina ayarlanir.
   */
  window.updateTakografKalibrasyonInfo = function() {
    const tarihInput = document.getElementById('takograf-kalibrasyon-tarih');
    const tarih = normalizeGgAaYyyyInputElement(tarihInput);
    const servis = document.getElementById('takograf-servis')?.value.trim() || '';
    const not = document.getElementById('takograf-not')?.value.trim() || '';

    if (!tarih || !parseGgAaYyyyToIso(tarih)) {
      window.medisaInfo('Takograf Kalibrasyon Tarihi zorunludur!');
      if (tarihInput) tarihInput.focus();
      return;
    }

    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;
    if (!window.MedisaVehicleNotificationDomain.vehicleNeedsTakograf(vehicle)) {
      window.medisaInfo('Takograf kalibrasyonu sadece büyük ticari taşıtlarda kullanılır.');
      return;
    }

    const kalibrasyonIso = parseGgAaYyyyToIso(tarih);
    const bitisTarihi = addYears(tarih, 2);
    vehicle.takografKalibrasyonDate = kalibrasyonIso;
    vehicle.takografExpiryDate = bitisTarihi;
    vehicle.takografServis = servis;

    if (!vehicle.events) vehicle.events = [];
    const event = {
      id: Date.now().toString(),
      type: 'takograf-kalibrasyon-guncelle',
      date: tarih,
      timestamp: new Date().toISOString(),
      data: {
        kalibrasyonTarihi: kalibrasyonIso,
        bitisTarihi: bitisTarihi,
        servis: servis,
        not: not,
        surucu: getEventPerformerName(vehicle),
        kaydeden: getRecorderDisplayName()
      }
    };
    vehicle.events.unshift(event);

    return writeVehicles(vehicles).then(function() {
      if (window.updateNotifications) window.updateNotifications();
      return completeDynamicEventSave({
        modalType: 'takograf',
        vehicleId: vehicleId,
        message: 'Takograf kalibrasyon bilgisi güncellendi.'
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        if (window.updateNotifications) window.updateNotifications();
        return completeDynamicEventSave({
          modalType: 'takograf',
          vehicleId: vehicleId,
          message: 'Takograf kalibrasyon bilgisi güncellendi.'
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  };

  /**
   * Taşıt Kartı yapılma tarihini güncelle; bitiş tarihi K2 belgesi ile uyumlu kalır.
   */
  window.updateTasitKartiInfo = function() {
    const tarihInput = document.getElementById('tasit-karti-yapilma-tarih');
    const tarih = normalizeGgAaYyyyInputElement(tarihInput);

    if (!tarih || !parseGgAaYyyyToIso(tarih)) {
      window.medisaInfo('Taşıt Kartı Yapılma Tarihi zorunludur!');
      if (tarihInput) tarihInput.focus();
      return;
    }

    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const expiryValidation = validateTasitKartiK2SourceDate(svc.vehicle);
    if (!expiryValidation.valid) {
      window.medisaInfo(expiryValidation.message);
      return;
    }

    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;
    if (!window.MedisaVehicleNotificationDomain.vehicleNeedsK2Belgesi(vehicle)) {
      window.medisaInfo('Taşıt Kartı güncellemesi sadece K2 belgesi kapsamındaki taşıtlarda kullanılır.');
      return;
    }

    const yapilmaIso = parseGgAaYyyyToIso(tarih);
    const bitisTarihi = getTasitKartiSourceK2ExpiryIsoDate(vehicle);
    vehicle.tasitKartiYapilmaDate = yapilmaIso;
    vehicle.tasitKartiExpiryDate = bitisTarihi;

    if (!vehicle.events) vehicle.events = [];
    const event = {
      id: Date.now().toString(),
      type: 'tasit-karti-guncelle',
      date: tarih,
      timestamp: new Date().toISOString(),
      data: {
        yapilmaTarihi: yapilmaIso,
        bitisTarihi: bitisTarihi,
        surucu: getEventPerformerName(vehicle),
        kaydeden: getRecorderDisplayName()
      }
    };
    vehicle.events.unshift(event);

    return writeVehicles(vehicles).then(function() {
      if (window.updateNotifications) window.updateNotifications();
      return completeDynamicEventSave({
        modalType: 'tasitkarti',
        vehicleId: vehicleId,
        message: 'Taşıt Kartı bilgisi güncellendi.'
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        if (window.updateNotifications) window.updateNotifications();
        return completeDynamicEventSave({
          modalType: 'tasitkarti',
          vehicleId: vehicleId,
          message: 'Taşıt Kartı bilgisi güncellendi.'
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  };

  /**
   * Muayene bilgisi güncelle (bitiş tarihi otomatik hesaplanır)
   */
  window.updateMuayeneInfo = function() {
    const tarihInput = document.getElementById('muayene-tarih');
    const tarih = normalizeGgAaYyyyInputElement(tarihInput);
    const egzozCheckbox = document.getElementById('muayene-egzoz-different');
    const egzozInput = document.getElementById('muayene-egzoz-yapilma-tarih');
    const egzozDifferent = !!(egzozCheckbox && egzozCheckbox.checked);
    const egzozYapilmaGgAa = egzozDifferent ? normalizeGgAaYyyyInputElement(egzozInput) : '';
    const egzozYapilmaIso = egzozDifferent ? parseGgAaYyyyToIso(egzozYapilmaGgAa) : '';

    if (!tarih) {
      window.medisaInfo('Tarih zorunludur!');
      return;
    }

    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;
    const needsEgzoz = window.MedisaVehicleNotificationDomain.vehicleNeedsEgzozMuayene(vehicle);

    if (needsEgzoz && egzozDifferent && !egzozYapilmaIso) {
      window.medisaInfo('Egzoz Muayene Tarihi zorunludur!');
      if (egzozInput) egzozInput.focus();
      return;
    }

    if (!vehicle.events) vehicle.events = [];

    // Muayene bitiş tarihi hesapla
    const bitisTarihi = calculateNextMuayene(vehicle, tarih);
    let egzozMuayeneDate = '';
    let egzozMuayeneYapilmaIso = '';
    if (needsEgzoz) {
      if (egzozDifferent) {
        egzozMuayeneDate = calculateNextMuayene(vehicle, egzozYapilmaGgAa);
        egzozMuayeneYapilmaIso = egzozYapilmaIso;
      } else {
        egzozMuayeneDate = bitisTarihi;
      }
    }

    vehicle.muayeneDate = bitisTarihi;
    vehicle.egzozMuayeneDate = needsEgzoz ? egzozMuayeneDate : '';

    const event = {
      id: Date.now().toString(),
      type: 'muayene-guncelle',
      date: tarih,
      timestamp: new Date().toISOString(),
      data: {
        bitisTarihi: bitisTarihi,
        egzozMuayeneDate: (needsEgzoz && egzozDifferent) ? egzozMuayeneDate : '',
        egzozMuayeneYapilmaDate: needsEgzoz ? egzozMuayeneYapilmaIso : '',
        surucu: getEventPerformerName(vehicle)
      }
    };

    vehicle.events.unshift(event);
    return writeVehicles(vehicles).then(function() {
      // Bildirimleri güncelle
      if (window.updateNotifications) window.updateNotifications();
      return completeDynamicEventSave({
        modalType: 'muayene',
        vehicleId: vehicleId,
        message: 'Muayene bilgisi güncellendi.'
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        if (window.updateNotifications) window.updateNotifications();
        return completeDynamicEventSave({
          modalType: 'muayene',
          vehicleId: vehicleId,
          message: 'Muayene bilgisi güncellendi.'
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  };

  function saveVarYokWithDetailEvent(config) {
    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;

    const radioBtns = document.querySelectorAll(config.radioSelector);
    const activeBtn = Array.from(radioBtns).find(btn => btn.classList.contains('active'));
    const durum = activeBtn?.dataset.value || 'yok';
    const detay = durum === 'var' ? (document.getElementById(config.detailInputId)?.value.trim() || '') : '';

    if (!vehicle.events) vehicle.events = [];

    vehicle[config.vehicleStatusField] = durum;
    vehicle[config.vehicleDetailField] = detay;

    const event = {
      id: Date.now().toString(),
      type: config.eventType,
      date: formatDateForDisplay(new Date()),
      timestamp: new Date().toISOString(),
      data: {
        durum: durum,
        detay: detay,
        surucu: getEventPerformerName(vehicle)
      }
    };

    vehicle.events.unshift(event);
    return writeVehicles(vehicles).then(function() {
      return completeDynamicEventSave({
        modalType: config.modalType,
        vehicleId: vehicleId,
        message: config.successMessage
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        return completeDynamicEventSave({
          modalType: config.modalType,
          vehicleId: vehicleId,
          message: config.successMessage
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  }

  /**
   * Anahtar bilgisi güncelle
   */
  window.updateAnahtarInfo = function() {
    return saveVarYokWithDetailEvent({
      radioSelector: '#dinamik-olay-modal .radio-btn',
      detailInputId: 'anahtar-detay-event',
      vehicleStatusField: 'anahtar',
      vehicleDetailField: 'anahtarNerede',
      eventType: 'anahtar-guncelle',
      modalType: 'anahtar',
      successMessage: 'Yedek anahtar bilgisi güncellendi.'
    });
  };

  /**
   * Hak Mahrumiyeti bilgisi güncelle
   */
  window.updateKrediInfo = function() {
    return saveVarYokWithDetailEvent({
      radioSelector: '#dinamik-olay-modal .radio-btn',
      detailInputId: 'kredi-detay-event',
      vehicleStatusField: 'kredi',
      vehicleDetailField: 'krediDetay',
      eventType: 'kredi-guncelle',
      modalType: 'kredi',
      successMessage: 'Hak Mahrumiyeti bilgisi güncellendi.'
    });
  };

  /**
   * Kasko Kodu güncelle
   */
  window.updateKaskoKoduInfo = async function() {
    const inputElement = document.getElementById('kasko-kodu-guncelle-input');
    const yeniKaskoKodu = inputElement ? inputElement.value.trim() : '';

    if (!yeniKaskoKodu) {
      window.medisaInfo('Lütfen Kasko Kodunu giriniz.');
      return;
    }

    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;

    vehicle.kaskoKodu = yeniKaskoKodu;

    // Kasko tutarı: Excel listesinden güncel kod+yıla göre yeniden hesaplanır.
    const yearForKasko = vehicle.year || vehicle.modelYili || '';
    if (typeof window.getKaskoDegeriAsync === 'function') {
      vehicle.kaskoDegeri = await window.getKaskoDegeriAsync(yeniKaskoKodu, yearForKasko);
      vehicle.kaskoDegeriYuklemeTarihi = new Date().toISOString();
    } else if (typeof window.getKaskoDegeri === 'function') {
      vehicle.kaskoDegeri = window.getKaskoDegeri(yeniKaskoKodu, yearForKasko);
      vehicle.kaskoDegeriYuklemeTarihi = new Date().toISOString();
    }

    if (!vehicle.events) vehicle.events = [];
    // Tarihçede en yeni kayıt üstte (unshift).
    const event = {
      id: Date.now().toString(),
      type: 'kasko-kodu-guncelle',
      date: formatDateForDisplay(new Date()),
      timestamp: new Date().toISOString(),
      data: {
        kaskoKodu: yeniKaskoKodu,
        surucu: getEventPerformerName(vehicle),
        kaydeden: getRecorderDisplayName()
      }
    };
    vehicle.events.unshift(event);

    return writeVehicles(vehicles).then(function() {
      if (inputElement) inputElement.value = '';
      return completeDynamicEventSave({
        modalType: 'kaskokodu',
        vehicleId: vehicleId,
        message: 'Kasko kodu güncellendi.'
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        if (inputElement) inputElement.value = '';
        return completeDynamicEventSave({
          modalType: 'kaskokodu',
          vehicleId: vehicleId,
          message: 'Kasko kodu güncellendi.'
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  };

  /**
   * Km bilgisi güncelle
   */
  window.updateKmInfo = function() {
    const kmInput = document.getElementById('km-guncelle-input');
    if (!kmInput) return;

    const yeniKm = kmInput.value.trim().replace(/\./g, ''); // Noktaları temizle
    if (!yeniKm) {
      window.medisaInfo('Lütfen kilometre bilgisi giriniz!');
      return;
    }

    // Numeric kontrol
    if (isNaN(yeniKm) || !/^\d+$/.test(yeniKm)) {
      window.medisaInfo('Lütfen geçerli bir kilometre değeri giriniz!');
      return;
    }

    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;

    if (!vehicle.events) vehicle.events = [];

    // Eski km değerini al (guncelKm varsa onu, yoksa vehicle.km'i kullan)
    const eskiKm = vehicle.guncelKm || vehicle.km || '';
    const eskiKmNum = parseInt(String(eskiKm).replace(/\D/g, ''), 10) || 0;
    const yeniKmNum = parseInt(yeniKm, 10) || 0;
    if (eskiKmNum > 0 && yeniKmNum < eskiKmNum) {
      window.medisaInfo('Bildirilmek İstenen Km, Önceki Kayıtlarla Uyuşmamaktadır. Şirket Yetkilisi İle Görüşün');
      return;
    }

    // Güncel km'yi güncelle
    vehicle.guncelKm = yeniKm;

    // Event kaydı oluştur
    const event = {
      id: Date.now().toString(),
      type: 'km-revize',
      date: formatDateForDisplay(new Date()),
      timestamp: new Date().toISOString(),
      data: {
        eskiKm: eskiKm,
        yeniKm: yeniKm,
        surucu: getEventPerformerName(vehicle)
      }
    };

    vehicle.events.unshift(event);
    return writeVehicles(vehicles).then(function() {
      kmInput.value = '';
      return completeDynamicEventSave({
        modalType: 'km',
        vehicleId: vehicleId,
        message: 'Km bilgisi güncellendi.'
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        return completeDynamicEventSave({
          modalType: 'km',
          vehicleId: vehicleId,
          message: 'Km bilgisi güncellendi.'
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  };

  function saveBooleanVarYokEvent(config) {
    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;

    const radioBtns = document.querySelectorAll(config.radioSelector);
    const activeBtn = Array.from(radioBtns).find(btn => btn.classList.contains('active'));
    const durum = activeBtn?.dataset.value === 'evet' ? true : false;

    if (!vehicle.events) vehicle.events = [];

    vehicle[config.vehicleField] = durum;

    const event = {
      id: Date.now().toString(),
      type: config.eventType,
      date: formatDateForDisplay(new Date()),
      timestamp: new Date().toISOString(),
      data: {
        durum: durum,
        surucu: getEventPerformerName(vehicle)
      }
    };

    vehicle.events.unshift(event);
    return writeVehicles(vehicles).then(function() {
      return completeDynamicEventSave({
        modalType: config.modalType,
        vehicleId: vehicleId,
        message: config.successMessage
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        return completeDynamicEventSave({
          modalType: config.modalType,
          vehicleId: vehicleId,
          message: config.successMessage
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  }

  /**
   * UTTS Bilgisi güncelle
   */
  window.updateUTTSInfo = function() {
    return saveBooleanVarYokEvent({
      radioSelector: '#dinamik-olay-modal .radio-btn',
      vehicleField: 'uttsTanimlandi',
      eventType: 'utts-guncelle',
      modalType: 'utts',
      successMessage: 'UTTS bilgisi güncellendi.'
    });
  };

  /**
   * Taşıt Takip Cihaz Bilgisi güncelle
   */
  window.updateTakipCihazInfo = function() {
    return saveBooleanVarYokEvent({
      radioSelector: '#dinamik-olay-modal .radio-btn',
      vehicleField: 'takipCihaziMontaj',
      eventType: 'takip-cihaz-guncelle',
      modalType: 'takip',
      successMessage: 'Arvento bilgisi güncellendi.'
    });
  };

  /**
   * Yazlık/Kışlık Lastik Durumu güncelle
   */
  window.updateLastikInfo = function() {
    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;

    const radioBtns = document.querySelectorAll('#dinamik-olay-modal .radio-btn');
    const activeBtn = Array.from(radioBtns).find(btn => btn.classList.contains('active'));
    const durum = activeBtn?.dataset.value || 'yok';
    const adres = durum === 'var' ? (document.getElementById('lastik-adres-event')?.value.trim() || '') : '';

    if (!vehicle.events) vehicle.events = [];

    vehicle.lastikDurumu = durum;
    vehicle.lastikAdres = adres;

    const event = {
      id: Date.now().toString(),
      type: 'lastik-guncelle',
      date: formatDateForDisplay(new Date()),
      timestamp: new Date().toISOString(),
      data: {
        durum: durum,
        adres: adres,
        surucu: getEventPerformerName(vehicle),
        kaydeden: getRecorderDisplayName()
      }
    };

    vehicle.events.unshift(event);
    return writeVehicles(vehicles).then(function() {
      if (window.updateNotifications) window.updateNotifications();
      return completeDynamicEventSave({
        modalType: 'lastik',
        vehicleId: vehicleId,
        message: 'Lastik durumu güncellendi.'
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        if (window.updateNotifications) window.updateNotifications();
        return completeDynamicEventSave({
          modalType: 'lastik',
          vehicleId: vehicleId,
          message: 'Lastik durumu güncellendi.'
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  };

  /**
   * Şube değişikliğinde atanmış kullanıcı hatırlatması gerekir mi?
   * Hatırlatma yalnız UX'tir; şube değişikliğini bloke etmez.
   * @returns {Promise<{remind:boolean, assignedUserId:string}>}
   */
  function resolveSubeDegisiklikUserReminder(vehicle, yeniSubeId) {
    const noReminder = { remind: false, assignedUserId: '' };
    const mismatchFn = typeof window.isVehicleBranchOutsideUserBranches === 'function'
      ? window.isVehicleBranchOutsideUserBranches
      : null;
    if (!mismatchFn) return Promise.resolve(noReminder);
    const assignedUserId = vehicle.assignedUserId != null ? String(vehicle.assignedUserId).trim() : '';
    if (!assignedUserId) return Promise.resolve(noReminder);
    const assignedUser = readUsers().find(u => String(u.id) === assignedUserId);
    if (!assignedUser) return Promise.resolve(noReminder);
    if (!mismatchFn(yeniSubeId, assignedUser)) return Promise.resolve(noReminder);

    const askFn = typeof window.askVehicleBranchMismatchReminder === 'function'
      ? window.askVehicleBranchMismatchReminder
      : null;
    if (!askFn) return Promise.resolve(noReminder);

    const branches = readBranches();
    const yeniSube = branches.find(b => String(b.id) === String(yeniSubeId));
    const getBranchIdsFn = typeof window.getUserBranchIds === 'function'
      ? window.getUserBranchIds
      : function() { return []; };
    const userBranchNames = getBranchIdsFn(assignedUser).map(function(branchId) {
      const branch = branches.find(b => String(b.id) === String(branchId));
      return branch && branch.name ? String(branch.name) : String(branchId || '');
    }).filter(Boolean);
    const buildMessageFn = typeof window.buildVehicleBranchMismatchReminderMessage === 'function'
      ? window.buildVehicleBranchMismatchReminderMessage
      : null;
    const message = buildMessageFn
      ? buildMessageFn({
        vehicleBranchName: (yeniSube && yeniSube.name) || String(yeniSubeId || ''),
        userBranchNames: userBranchNames
      })
      : 'Taşıtın yeni şubesi atanmış kullanıcının şubeleriyle eşleşmiyor. Kullanıcının şube bilgisini kontrol etmek ister misiniz?';

    // UI bilgi satırları structured payload ile beslenir; tek paragraf string parse edilmez.
    const reminderPayload = {
      message: message,
      vehicleBranchName: (yeniSube && yeniSube.name) || String(yeniSubeId || ''),
      assignedUserName: assignedUser.name || assignedUser.isim || '',
      userBranchNames: userBranchNames
    };

    return askFn(reminderPayload).then(function(answer) {
      return { remind: answer === true, assignedUserId: assignedUserId };
    });
  }

  /**
   * Şube değişikliği kaydet
   */
  window.updateSubeDegisiklik = function() {
    const selectEl = document.getElementById('sube-select');
    if (!selectEl) return;

    const yeniSubeId = selectEl.value;
    if (!yeniSubeId) {
      window.medisaInfo('Lütfen bir şube seçiniz!');
      return;
    }

    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;
    if (isArchivedVehicleAssignmentLocked(vehicle)) {
      window.medisaInfo('Arşivdeki taşıtlarda kullanıcı/şube ataması yapılamaz.');
      return;
    }

    if (!vehicle.events) vehicle.events = [];

    const branches = readBranches();
    const eskiSubeId = vehicle.branchId || '';
    const eskiSube = branches.find(b => String(b.id) === String(eskiSubeId));
    const yeniSube = branches.find(b => String(b.id) === String(yeniSubeId));
    const normalizedSubeId = yeniSube ? yeniSube.id : yeniSubeId;

    return resolveSubeDegisiklikUserReminder(vehicle, normalizedSubeId).then(function(reminder) {
      vehicle.branchId = normalizedSubeId;
      if (window.MedisaVehicleNotificationDomain.vehicleNeedsK2Belgesi(vehicle)) {
        const targetK2Group = window.MedisaVehicleNotificationDomain.getK2BelgeGroupForVehicle(vehicle);
        vehicle.tasitKartiExpiryDate = String(targetK2Group && targetK2Group.expiryDate || '').trim();
      } else {
        vehicle.tasitKartiExpiryDate = '';
      }

      const event = {
        id: Date.now().toString(),
        type: 'sube-degisiklik',
        date: formatDateForDisplay(new Date()),
        timestamp: new Date().toISOString(),
        data: {
          eskiSubeId: eskiSubeId,
          yeniSubeId: normalizedSubeId,
          eskiSubeAdi: eskiSube?.name || '',
          yeniSubeAdi: yeniSube?.name || '',
          surucu: getEventPerformerName(vehicle),
          kaydeden: getRecorderDisplayName()
        }
      };

      vehicle.events.unshift(event);
      return writeVehicles(vehicles).then(function() {
        return completeDynamicEventSave({
          modalType: 'sube',
          vehicleId: vehicleId,
          message: 'Şube değişikliği kaydedildi.'
        });
      }).then(function() {
        // Persist başarılıysa: EVET sonucu kullanıcı düzenleme ekranını açar (otomatik şube değişikliği yok).
        if (reminder.remind && reminder.assignedUserId
          && typeof window.openUserFormModal === 'function') {
          window.openUserFormModal(reminder.assignedUserId);
        }
      }).catch(function(err) {
        const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
        if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
          return completeDynamicEventSave({
            modalType: 'sube',
            vehicleId: vehicleId,
            message: 'Şube değişikliği kaydedildi.'
          }).then(function() {
            if (reminder.remind && reminder.assignedUserId
              && typeof window.openUserFormModal === 'function') {
              window.openUserFormModal(reminder.assignedUserId);
            }
          });
        }
        window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
      });
    });
  };

  /**
   * Kullanıcı atama/değişiklik kaydet
   */
  window.updateKullaniciAtama = function() {
    const selectEl = document.getElementById('kullanici-select');
    if (!selectEl) return;

    const yeniKullaniciId = selectEl.value;
    if (!yeniKullaniciId || yeniKullaniciId === '__add_user__') {
      window.medisaInfo('Lütfen bir kullanıcı seçiniz!');
      return;
    }

    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;
    if (isArchivedVehicleAssignmentLocked(vehicle)) {
      window.medisaInfo('Arşivdeki taşıtlarda kullanıcı/şube ataması yapılamaz.');
      return;
    }

    if (!vehicle.events) vehicle.events = [];

    function restoreKullaniciSelectToPrevious(previousId) {
      const restoreValue = previousId != null && String(previousId).trim() !== ''
        ? String(previousId)
        : '';
      selectEl.value = restoreValue;
      const shell = selectEl.closest('.medisa-owner-select');
      if (shell && window.MedisaOwnerSelect && typeof window.MedisaOwnerSelect.refresh === 'function') {
        window.MedisaOwnerSelect.refresh(shell);
      }
    }

    // Henüz Tanımlanmadı: tahsisi kaldır
    if (yeniKullaniciId === '__none__') {
      vehicle.assignedUserId = undefined;
      vehicle.tahsisKisi = '';
      vehicle.updatedAt = new Date().toISOString();
      const event = {
        id: Date.now().toString(),
        type: 'kullanici-atama',
        date: formatDateForDisplay(new Date()),
        timestamp: new Date().toISOString(),
        data: {
          kullaniciId: '',
          kullaniciAdi: '',
          atamaKaldirildi: true,
          kaydeden: getRecorderDisplayName()
        }
      };
      vehicle.events.unshift(event);
      return writeVehicles(vehicles).then(function() {
        return completeDynamicEventSave({
          modalType: 'kullanici',
          vehicleId: vehicleId,
          message: 'Kullanıcı ataması güncellendi.'
        });
      }).catch(function(err) {
        window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
      });
    }

    const users = readUsers();
    const user = users.find(u => String(u.id) === String(yeniKullaniciId));
    const eskiKullaniciId = vehicle.assignedUserId || '';
    const eskiUser = users.find(u => String(u.id) === String(eskiKullaniciId));
    const isAssignableFn = typeof window.isAssignableVehicleUserCandidate === 'function'
      ? window.isAssignableVehicleUserCandidate
      : null;
    if (!user || (isAssignableFn && !isAssignableFn(user))) {
      window.medisaInfo('Seçilen kullanıcı atamaya uygun değil.');
      restoreKullaniciSelectToPrevious(eskiKullaniciId);
      return;
    }

    // Çapraz şube ataması geçerli operasyondur: yalnız assignedUserId/tahsisKisi değişir.
    function commitKullaniciAtama() {
      const freshUsers = readUsers();
      const freshUser = freshUsers.find(u => String(u.id) === String(yeniKullaniciId));
      if (!freshUser || (isAssignableFn && !isAssignableFn(freshUser))) {
        window.medisaInfo('Seçilen kullanıcı atamaya uygun değil.');
        restoreKullaniciSelectToPrevious(eskiKullaniciId);
        return Promise.resolve();
      }
      const preCommitSnapshot = {
        branchId: vehicle.branchId,
        assignedUserId: vehicle.assignedUserId,
        tahsisKisi: vehicle.tahsisKisi,
        updatedAt: vehicle.updatedAt,
        tasitKartiExpiryDate: vehicle.tasitKartiExpiryDate,
        events: Array.isArray(vehicle.events) ? vehicle.events.slice() : vehicle.events
      };
      function restoreVehicleAfterFailedPersist() {
        vehicle.branchId = preCommitSnapshot.branchId;
        vehicle.assignedUserId = preCommitSnapshot.assignedUserId;
        vehicle.tahsisKisi = preCommitSnapshot.tahsisKisi;
        vehicle.updatedAt = preCommitSnapshot.updatedAt;
        vehicle.tasitKartiExpiryDate = preCommitSnapshot.tasitKartiExpiryDate;
        if (Array.isArray(preCommitSnapshot.events)) {
          vehicle.events = preCommitSnapshot.events.slice();
        } else {
          vehicle.events = preCommitSnapshot.events;
        }
        restoreKullaniciSelectToPrevious(eskiKullaniciId);
      }

      const normalizedKullaniciId = freshUser.id;
      const nowIso = new Date().toISOString();
      const dateDisp = formatDateForDisplay(new Date());

      const canonicalBranchId = typeof window.getUserCanonicalBranchId === 'function'
        ? window.getUserCanonicalBranchId(freshUser)
        : (freshUser.branchId || '');
      if (!vehicle.branchId && canonicalBranchId) vehicle.branchId = canonicalBranchId;

      vehicle.assignedUserId = normalizedKullaniciId;
      vehicle.tahsisKisi = freshUser.name || '';
      vehicle.updatedAt = nowIso;

      vehicle.events.unshift({
        id: Date.now().toString(),
        type: 'kullanici-atama',
        date: dateDisp,
        timestamp: nowIso,
        data: {
          kullaniciId: normalizedKullaniciId,
          kullaniciAdi: freshUser.name || '',
          eskiKullaniciAdi: eskiUser?.name || (eskiKullaniciId ? 'Bilinmiyor' : ''),
          kaydeden: getRecorderDisplayName()
        }
      });

      return writeVehicles(vehicles).then(function() {
        return completeDynamicEventSave({
          modalType: 'kullanici',
          vehicleId: vehicleId,
          message: 'Kullanıcı ataması güncellendi.'
        });
      }).catch(function(err) {
        restoreVehicleAfterFailedPersist();
        window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
      });
    }

    return commitKullaniciAtama();
  };

  /**
   * Satış sözleşmesi Evet/Hayır sorusu — kompakt universal modal (window.confirm yok).
   * @returns {Promise<boolean|null>} true=Evet, false=Hayır, null=kapatıldı
   */
  function askSatisSozlesmesiConfirm(message) {
    return new Promise(function(resolve) {
      const modal = document.getElementById('satis-sozlesmesi-confirm-modal');
      const msgEl = document.getElementById('satis-sozlesmesi-confirm-message');
      const yesBtn = document.getElementById('satis-sozlesmesi-confirm-yes');
      const noBtn = document.getElementById('satis-sozlesmesi-confirm-no');
      const closeBtn = document.getElementById('satis-sozlesmesi-confirm-close');
      if (!modal || !msgEl || !yesBtn || !noBtn) {
        resolve(null);
        return;
      }
      let settled = false;
      function syncModalOpenState() {
        if (typeof window.updateFooterDim === 'function') {
          window.updateFooterDim();
          return;
        }
        const stillOpen = !!(
          document.querySelector('.modal-overlay.active, .modal-overlay.open')
        );
        document.body.classList.toggle('modal-open', stillOpen);
      }
      function finish(result) {
        if (settled) return;
        settled = true;
        yesBtn.onclick = null;
        noBtn.onclick = null;
        if (closeBtn) closeBtn.onclick = null;
        modal.classList.remove('active', 'open');
        modal.style.display = 'none';
        syncModalOpenState();
        resolve(result);
      }
      msgEl.textContent = String(message || '');
      yesBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        finish(true);
      };
      noBtn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        finish(false);
      };
      if (closeBtn) {
        closeBtn.onclick = function(e) {
          e.preventDefault();
          e.stopPropagation();
          finish(null);
        };
      }
      modal.style.display = 'flex';
      requestAnimationFrame(function() {
        modal.classList.add('active');
        syncModalOpenState();
      });
    });
  }

  function refreshUiAfterSatisArchive(keepDetailOpen) {
    if (keepDetailOpen) {
      /* Soru/upload sırasında detayı kapatma; dashboard’a sıfırlama — yalnız mevcut listeyi güncelle */
      if (typeof window.renderVehicles === 'function') window.renderVehicles();
      if (typeof window.updateFooterDim === 'function') window.updateFooterDim();
      return;
    }
    if (typeof window.renderBranchDashboard === 'function') window.renderBranchDashboard();
    if (typeof window.renderVehicles === 'function') window.renderVehicles();
    if (typeof window.closeVehicleDetailModal === 'function') {
      closeVehicleDetailModal();
    }
    if (typeof window.updateFooterDim === 'function') window.updateFooterDim();
  }

  /** Doğrudan belge modalı — showVehicleDetail + setTimeout yarışı yok. */
  function openSatisSozlesmesiUploadForVehicle(vehicleId) {
    const vid = String(vehicleId || '').trim();
    if (!vid) return;
    const vehicle = readVehicles().find(function(v) { return String(v.id) === vid; });
    if (!vehicle || !vehicleAllowsSatisSozlesmesi(vehicle)) return;
    window.currentDetailVehicleId = vid;
    if (typeof window.openVehicleDocumentModal === 'function') {
      window.openVehicleDocumentModal(vid, 'satis_sozlesmesi');
    }
  }

  /**
   * @param {string} vehicleId
   * @param {{ askConfirm?: Function, openUpload?: Function, refreshUi?: Function }=} deps test enjeksiyonu
   */
  function runSatisSozlesmesiPromptFlow(vehicleId, deps) {
    const vid = String(vehicleId || '').trim();
    const askConfirm = (deps && typeof deps.askConfirm === 'function')
      ? deps.askConfirm
      : askSatisSozlesmesiConfirm;
    const openUpload = (deps && typeof deps.openUpload === 'function')
      ? deps.openUpload
      : openSatisSozlesmesiUploadForVehicle;
    const refreshUi = (deps && typeof deps.refreshUi === 'function')
      ? deps.refreshUi
      : refreshUiAfterSatisArchive;
    if (!vid) {
      refreshUi(false);
      return Promise.resolve();
    }
    /* Soru öncesi UI yenileme/detay kapatma yok — detay arkada kalsın; liste akış bitince güncellenir */
    return askConfirm('Satış Sözleşmesini Yüklediniz mi?').then(function(first) {
      if (first === true) {
        const vehicle = readVehicles().find(function(v) { return String(v.id) === vid; });
        const hasDoc = !!(vehicle && getVehicleDocumentPath(vehicle, 'satis_sozlesmesi'));
        if (hasDoc) {
          refreshUi(false);
          return;
        }
        openUpload(vid);
        refreshUi(true);
        return;
      }
      if (first === false) {
        return askConfirm('Satış Sözleşmesini Şimdi Yüklemek İster misiniz?').then(function(second) {
          if (second === true) {
            openUpload(vid);
            refreshUi(true);
            return;
          }
          refreshUi(false);
        });
      }
      refreshUi(false);
    });
  }

  /**
   * Satış/Pert kaydet ve arşive taşı
   */
  window.saveSatisPert = function() {
    const tarih = document.getElementById('satis-tarih')?.value.trim() || '';
    const tutar = document.getElementById('satis-tutar')?.value.trim() || '';
    const aciklama = document.getElementById('satis-aciklama')?.value.trim() || '';
    const radioBtns = document.querySelectorAll('#dinamik-olay-modal .radio-btn');
    const activeBtn = Array.from(radioBtns).find(function(btn) { return btn.classList.contains('active'); });
    const islemTuru = activeBtn && activeBtn.dataset ? String(activeBtn.dataset.value || '').trim() : '';

    if (islemTuru !== 'satis' && islemTuru !== 'pert') {
      window.medisaInfo('Lütfen işlem türünü seçin (Satış veya Pert)!');
      return;
    }

    if (!tarih) {
      window.medisaInfo('Satış/Pert tarihi zorunludur!');
      return;
    }

    const svc = resolveVehicleContextForDynamicSave();
    if (!svc) return;
    const vehicleId = svc.vehicleId;
    const vehicle = svc.vehicle;
    const vehicles = svc.vehicles;

    if (!vehicle.events) vehicle.events = [];

    vehicle.satildiMi = true;
    vehicle.arsivNedeni = islemTuru;
    vehicle.satisTarihi = tarih;
    vehicle.satisTutari = tutar;

    const event = {
      id: Date.now().toString(),
      type: 'satis',
      date: tarih,
      timestamp: new Date().toISOString(),
      data: {
        tutar: tutar,
        aciklama: aciklama,
        surucu: getEventPerformerName(vehicle),
        kaydeden: getRecorderDisplayName(),
        plakaSnapshot: String(vehicle.plate || '').trim(),
        arsivNedeni: islemTuru,
        pertIsaret: islemTuru === 'pert'
      }
    };

    vehicle.events.unshift(event);
    return writeVehicles(vehicles).then(function() {
      const message = islemTuru === 'pert'
        ? 'Taşıt pert işlemi kaydedildi. Taşıt arşive taşındı.'
        : 'Taşıt satış işlemi kaydedildi.';
      return completeDynamicEventSave({
        modalType: 'satis',
        vehicleId: vehicleId,
        message: message,
        afterSuccess: function() {
          runSatisSozlesmesiPromptFlow(vehicleId);
        }
      });
    }).catch(function(err) {
      const freshVehicle = readVehicles().find(function(v) { return String(v.id) === String(vehicleId); });
      if (freshVehicle && Array.isArray(freshVehicle.events) && freshVehicle.events.some(function(e) { return e && e.id === event.id; })) {
        return completeDynamicEventSave({
          modalType: 'satis',
          vehicleId: vehicleId,
          message: islemTuru === 'pert'
            ? 'Taşıt pert işlemi kaydedildi. Taşıt arşive taşındı.'
            : 'Taşıt satış işlemi kaydedildi.',
          afterSuccess: function() {
            runSatisSozlesmesiPromptFlow(vehicleId);
          }
        });
      }
      window.medisaInfo((err && err.message) || 'Kayıt başarısız.');
    });
  };

  function countHistoryEventsByTab(events) {
    const list = Array.isArray(events) ? events : [];
    let bakim = 0;
    let kaza = 0;
    let km = 0;
    let diger = 0;
    for (let i = 0; i < list.length; i++) {
      const type = list[i] && list[i].type;
      if (type === 'bakim') bakim += 1;
      else if (type === 'kaza') kaza += 1;
      else if (type === 'km-revize') km += 1;
      else diger += 1;
    }
    return { bakim: bakim, kaza: kaza, km: km, diger: diger };
  }

  /**
   * History sekme sayaçları — KM sentetik onaylı düzeltme kartı ile aynı predicate.
   * Gerçek km-revize varsa onun sayısı; yoksa gösterilebilir approved correction → 1.
   */
  function hasDisplayableApprovedKmCorrectionCard(vehicle, kmEvents) {
    const list = Array.isArray(kmEvents) ? kmEvents : [];
    if (list.length > 0) return false;
    if (!vehicle || vehicle.id == null) return false;
    const talep = getLatestApprovedKmCorrection(vehicle.id, list);
    if (!talep) return false;
    return !!buildKmCorrectionNoteHtml(talep);
  }

  function getEffectiveHistoryTabCounts(vehicle, events) {
    const base = countHistoryEventsByTab(events);
    const list = Array.isArray(events) ? events : [];
    const kmEvents = list.filter(function(e) { return e && e.type === 'km-revize'; });
    let km = kmEvents.length;
    if (km === 0 && hasDisplayableApprovedKmCorrectionCard(vehicle, kmEvents)) {
      km = 1;
    }
    return {
      bakim: base.bakim,
      kaza: base.kaza,
      km: km,
      diger: base.diger
    };
  }

  function updateHistoryTabCounts(events, vehicle) {
    const modal = DOM.vehicleHistoryModal;
    const counts = vehicle
      ? getEffectiveHistoryTabCounts(vehicle, events)
      : countHistoryEventsByTab(events);
    if (!modal) return counts;
    const ariaBase = {
      bakim: 'Bakım geçmişi',
      kaza: 'Kaza geçmişi',
      km: 'Km güncelleme geçmişi',
      diger: 'Diğer geçmiş kayıtları'
    };
    const tabs = modal.querySelectorAll('.history-tab');
    for (let i = 0; i < tabs.length; i++) {
      const tab = tabs[i];
      const key = tab
        ? (typeof tab.getAttribute === 'function' ? tab.getAttribute('data-tab') : '') || (tab.dataset && tab.dataset.tab) || ''
        : '';
      if (!key || counts[key] == null) continue;
      const countEl = tab.querySelector('.history-tab-count');
      if (!countEl) continue;
      countEl.textContent = String(counts[key]);
      const base = ariaBase[key] || key;
      tab.setAttribute('aria-label', base + ', ' + counts[key] + ' kayıt');
    }
    return counts;
  }

  function buildHistoryEmptyHtml() {
    return '<div class="history-empty-msg">' + escapeHtml('Kayıt Bulunmamaktadır.') + '</div>';
  }

  function historyEventDatetimeAttr(event) {
    const stamp = event && event.timestamp ? String(event.timestamp).trim() : '';
    if (stamp) {
      const parsed = new Date(stamp);
      if (!isNaN(parsed.getTime())) {
        return ' datetime="' + escapeHtml(parsed.toISOString()) + '"';
      }
    }
    const date = event && event.date ? String(event.date).trim() : '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return ' datetime="' + escapeHtml(date) + '"';
    }
    if (/^\d{4}-\d{2}-\d{2}[T ]/.test(date)) {
      const parsed = new Date(date);
      if (!isNaN(parsed.getTime())) {
        return ' datetime="' + escapeHtml(parsed.toISOString()) + '"';
      }
    }
    return '';
  }

  /**
   * Tarihçe modal'ını aç (initialTab: bakim | kaza | km | diger; yoksa bakım)
   */
  window.showVehicleHistory = function(vehicleId, initialTab) {
    function doShowVehicleHistory() {
    const vid = vehicleId || window.currentDetailVehicleId;
    if (!vid) return;

    const modal = DOM.vehicleHistoryModal;
    if (!modal) return;
    const historyVehicle = readVehicles().find(v => String(v.id) === String(vid));
    renderVehicleContextRow(modal, historyVehicle);

    const tab = (initialTab && /^(bakim|kaza|km|diger)$/.test(initialTab)) ? initialTab : 'bakim';
    switchHistoryTab(tab, vid);

    modal.style.display = 'flex';
    requestAnimationFrame(() => modal.classList.add('active'));
    }
    var flushHist = flushVehicleDetailNotesInlineSave();
    if (flushHist && typeof flushHist.then === 'function') {
      flushHist.then(doShowVehicleHistory, doShowVehicleHistory);
    } else {
      doShowVehicleHistory();
    }
  };

  /**
   * Taşıt tarihçesi — Diğer sekmesi tek kayıt HTML (tarih ayrı; özet performer + eylem; detay satırı etiketli)
   */
  function renderHistoryDigerEventHtml(event, vehicle, branches) {
    const eventType = String(event.type || '').trim();
    const isDateRenewalEvent = eventType === 'kasko-guncelle' || eventType === 'sigorta-guncelle' || eventType === 'takograf-kalibrasyon-guncelle' || eventType === 'tasit-karti-guncelle' || eventType === 'muayene-guncelle' || eventType === 'muayene' || eventType === 'muayene-yenileme';
    function formatHistoryActionDate(ev) {
      const stamp = ev && ev.timestamp ? String(ev.timestamp).trim() : '';
      if (stamp) {
        const parsed = new Date(stamp);
        if (!isNaN(parsed.getTime())) {
          const d = String(parsed.getDate()).padStart(2, '0');
          const m = String(parsed.getMonth() + 1).padStart(2, '0');
          const y = String(parsed.getFullYear());
          return `${d}/${m}/${y}`;
        }
      }
      return formatDateForDisplay(ev && ev.date ? ev.date : '');
    }
    const actionDateText = formatHistoryActionDate(event);
    const eventData = event.data || {};
    const isPolicyExpiryHistoryEvent = eventType === 'kasko-guncelle' || eventType === 'sigorta-guncelle';
    const policyExpiryIso = isPolicyExpiryHistoryEvent
      ? getPolicyDateIso(eventData.bitisTarihi)
      : '';
    const policyExpiryDisplay = policyExpiryIso
      ? formatDateForDisplay(policyExpiryIso)
      : '';
    const dateText = escapeHtml((
      isPolicyExpiryHistoryEvent
        ? (policyExpiryDisplay || actionDateText)
        : (isDateRenewalEvent ? actionDateText : formatDateForDisplay(event.date))
    ) || '-');
    const legacyAciklama = String(eventData.aciklama || eventData.description || '').trim();
    const performerRaw = eventData.kaydeden || eventData.surucu || eventData.kisi || '';
    const performerUpper = formatHistoryPerformerUpper(performerRaw || getRecorderDisplayName());
    const documentUploadLabel = getVehicleDocumentUploadEventLabel(eventType, eventData);
    const details = [];

    function pushDetail(label, value) {
      const v = (value != null && String(value).trim() !== '') ? String(value).trim() : '';
      if (v) details.push({ label: label, value: v });
    }

    let summaryInner = '';

    if (eventType === 'anahtar-guncelle') {
      const durum = String(eventData.durum || 'yok').toLowerCase();
      const durumTxt = durum === 'var' ? 'Var' : 'Yok';
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Yedek Anahtar Durumunu </span><span class="history-detail-inline">' + escapeHtml(durumTxt) + '</span><span class="history-action-text"> Olarak G\u00FCncelledi.</span>';
      const konum = (eventData.detay || '').trim();
      if (konum) pushDetail('Konum', toTitleCase(konum));
    } else if (eventType === 'lastik-guncelle') {
      const durum = String(eventData.durum || 'yok').toLowerCase();
      const durumTxt = durum === 'var' ? 'Var' : 'Yok';
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text"> Yazl\u0131k/ K\u0131\u015Fl\u0131k Lastik Durumunu </span><span class="history-detail-inline">' + escapeHtml(durumTxt) + '</span><span class="history-action-text"> olarak Bildirdi.</span>';
      const adres = (eventData.adres || '').trim();
      if (adres) pushDetail('Konum', toTitleCase(adres));
    } else if (eventType === 'kasko-guncelle') {
      const firma = (eventData.firma || '').trim();
      const acente = (eventData.acente || '').trim();
      const iletisim = (eventData.iletisim || '').trim();
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Kasko Poliçesinin Yenilendiğini Bildirdi.</span>';
      if (firma) pushDetail('Firma', toTitleCase(firma));
      if (acente) pushDetail('Acente', toTitleCase(acente));
      if (iletisim) pushDetail('\u0130leti\u015Fim', iletisim);
    } else if (eventType === 'sigorta-guncelle') {
      const firma = (eventData.firma || '').trim();
      const acente = (eventData.acente || '').trim();
      const iletisim = (eventData.iletisim || '').trim();
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Sigorta Poliçesinin Yenilendiğini Bildirdi.</span>';
      if (firma) pushDetail('Firma', toTitleCase(firma));
      if (acente) pushDetail('Acente', toTitleCase(acente));
      if (iletisim) pushDetail('\u0130leti\u015Fim', iletisim);
    } else if (eventType === 'takograf-kalibrasyon-guncelle') {
      const bitis = formatDateForDisplay(eventData.bitisTarihi || '');
      if (bitis) {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Takograf Kalibrasyon Bitiş Tarihini </span><span class="history-detail-inline">' + escapeHtml(bitis) + '</span><span class="history-action-text"> Olarak Güncelledi.</span>';
      } else {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Takograf Kalibrasyon Bilgisini Güncelledi.</span>';
      }
      if (eventData.servis) pushDetail('Servis', eventData.servis);
      if (eventData.not) pushDetail('Not', eventData.not);
    } else if (eventType === 'tasit-karti-guncelle') {
      const bitis = formatDateForDisplay(eventData.bitisTarihi || '');
      const yapilma = formatDateForDisplay(eventData.yapilmaTarihi || '');
      if (bitis) {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Taşıt Kartı Bitiş Tarihini </span><span class="history-detail-inline">' + escapeHtml(bitis) + '</span><span class="history-action-text"> Olarak Güncelledi.</span>';
      } else {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Taşıt Kartı Bilgisini Güncelledi.</span>';
      }
      if (yapilma) pushDetail('Yapılma Tarihi', yapilma);
    } else if (eventType === 'muayene-guncelle' || eventType === 'muayene' || eventType === 'muayene-yenileme') {
      const genelMuayeneYapilma = formatDateForDisplay(event.date || '');
      const egzozMuayeneYapilma = formatDateForDisplay(eventData.egzozMuayeneYapilmaDate || '');
      if (genelMuayeneYapilma) {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Genel Muayenenin </span><span class="history-detail-inline">' + escapeHtml(genelMuayeneYapilma) + '</span><span class="history-action-text"> Tarihinde Yapıldığını Bildirdi.</span>';
      } else {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Genel Muayene Bilgisini Bildirdi.</span>';
      }
      if (egzozMuayeneYapilma) {
        summaryInner += '<br><span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Egzoz Muayenesini </span><span class="history-detail-inline">' + escapeHtml(egzozMuayeneYapilma) + '</span><span class="history-action-text"> Tarihinde Yapıldığını Bildirdi.</span>';
      }
    } else if (eventType === 'kullanici-atama') {
      const yeni = (eventData.kullaniciAdi || '').trim();
      const eski = (eventData.eskiKullaniciAdi || '').trim();
      const kaldirdi = eventData.atamaKaldirildi === true || yeni === 'Hen\u00fcz Tan\u0131mlanmad\u0131';
      if (kaldirdi) {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Kullan\u0131c\u0131 Atamas\u0131n\u0131 Kald\u0131rd\u0131.</span>';
      } else {
        const yeniDisp = yeni ? formatAdSoyad(yeni) : '';
        if (yeniDisp) {
          summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Kullan\u0131c\u0131 Atamas\u0131n\u0131 </span><span class="history-detail-inline">"' + escapeHtml(yeniDisp) + '"</span><span class="history-action-text"> Olarak G\u00FCncelledi.</span>';
        } else {
          summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Kullan\u0131c\u0131 Atamas\u0131n\u0131 G\u00FCncelledi.</span>';
        }
      }
      if (eski) pushDetail('\u00d6nceki Kullan\u0131c\u0131', formatAdSoyad(eski));
    } else if (eventType === 'sube-degisiklik') {
      const yeniRaw = eventData.yeniSubeAdi || branches.find(b => String(b.id) === String(eventData.yeniSubeId))?.name || '';
      const eskiRaw = eventData.eskiSubeAdi || branches.find(b => String(b.id) === String(eventData.eskiSubeId))?.name || '';
      const yeniName = yeniRaw ? toTitleCase(String(yeniRaw)) : '';
      const eskiName = eskiRaw ? toTitleCase(String(eskiRaw)) : '';
      if (eskiName && yeniName) {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, </span><span class="history-detail-inline">' + escapeHtml(eskiName) + '</span><span class="history-action-text"> Olan \u015Eubeyi, </span><span class="history-detail-inline">' + escapeHtml(yeniName) + '</span><span class="history-action-text"> Olarak G\u00FCncelledi.</span>';
      } else if (yeniName) {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, \u015Eube Tahsisini </span><span class="history-detail-inline">' + escapeHtml(yeniName) + '</span><span class="history-action-text"> Olarak G\u00FCncelledi.</span>';
      } else {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, \u015Eube Tahsisini G\u00FCncelledi.</span>';
      }
    } else if (eventType === 'kredi-guncelle') {
      const durum = String(eventData.durum || 'yok').toLowerCase();
      const durumTxt = durum === 'var' ? 'Var' : 'Yok';
      const detay = (eventData.detay || '').trim();
      if (detay) {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Hak Mahrumiyetini, </span><span class="history-detail-inline">' + escapeHtml(detay) + '</span><span class="history-action-text"> Olarak G\u00FCncelledi.</span>';
      } else {
        summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Hak Mahrumiyeti Durumunu </span><span class="history-detail-inline">' + escapeHtml(durumTxt) + '</span><span class="history-action-text"> Olarak G\u00FCncelledi.</span>';
      }
    } else if (eventType === 'utts-guncelle') {
      const ev = (eventData.durum === true || eventData.durum === 'evet') ? 'Evet' : 'Hay\u0131r';
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, UTTS Bilgisini </span><span class="history-detail-inline">' + escapeHtml(ev) + '</span><span class="history-action-text"> Olarak G\u00FCncelledi.</span>';
    } else if (eventType === 'takip-cihaz-guncelle') {
      const dur = (eventData.durum === true || eventData.durum === 'var') ? 'Var' : 'Yok';
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Arvento Bilgisini </span><span class="history-detail-inline">' + escapeHtml(dur) + '</span><span class="history-action-text"> Olarak G\u00FCncelledi.</span>';
    } else if (eventType === 'ceza') {
      const recorder = formatHistoryPerformerUpper(eventData.kaydeden || getRecorderDisplayName());
      const fined = formatHistoryPerformerUpper(eventData.surucu || '');
      const finedEsc = escapeHtml(fined);
      summaryInner = '<span class="history-user-name">' + escapeHtml(recorder) + '</span><span class="history-action-text">, </span><span class="history-user-name history-user-name-secondary">' + finedEsc + '</span><span class="history-action-text">\u2019\u0131n Trafik Cezas\u0131n\u0131 Sisteme Kaydetti.</span>';
      const tutar = (eventData.tutar || '').trim();
      const aciklama = (eventData.aciklama || '').trim();
      if (tutar) pushDetail('Tutar', tutar + ' TL');
      if (aciklama) pushDetail('A\u00e7\u0131klama', toTitleCase(aciklama));
    } else if (eventType === 'driver-feedback') {
      const konuMap = { talep: 'Talep', sikayet: '\u015Eikayet', oneri: '\u00D6neri', diger: 'Di\u011Fer' };
      const konuKey = String(eventData.konuTuru || eventData.konu_turu || '').trim();
      const konu = konuMap[konuKey] || '';
      const mesaj = String(eventData.mesaj || eventData.sebep || '').trim();
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Kullan\u0131c\u0131 Panelinde Talep Kayd\u0131 Olu\u015Fturdu.</span>';
      if (konu) pushDetail('Konu', konu);
      if (mesaj) pushDetail('Mesaj', mesaj);
    } else if (eventType === 'not-guncelle') {
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, Ta\u015F\u0131t Notunu G\u00FCncelledi.</span>';
      const note = String(eventData.not || '').trim();
      if (note) pushDetail('Not', note.length > 120 ? note.slice(0, 120) + '...' : note);
    } else if (eventType === 'satis') {
      const rec = formatHistoryPerformerUpper(eventData.kaydeden || eventData.surucu || getRecorderDisplayName());
      const plate = window.formatPlaka(eventData.plakaSnapshot || vehicle.plate || '-');
      const plateEsc = escapeHtml(plate);
      const eventNeden = String(eventData.arsivNedeni || '').trim().toLowerCase();
      const pert = eventNeden === 'pert'
        || (eventNeden !== 'satis' && (eventData.pertIsaret === true || (eventData.aciklama && /\bpert\b/i.test(String(eventData.aciklama)))));
      const tail = pert
        ? ' Plakal\u0131 Ta\u015F\u0131t\u0131n Pert Oldu\u011funu Sisteme Kaydetti.'
        : ' Plakal\u0131 Ta\u015F\u0131t\u0131n Sat\u0131ld\u0131\u011f\u0131n\u0131 Bildirdi.';
      summaryInner = '<span class="history-user-name">' + escapeHtml(rec) + '</span><span class="history-action-text">, </span><span class="history-detail-inline">' + plateEsc + '</span><span class="history-action-text">' + tail + '</span>';
      const tutar = (eventData.tutar || '').trim();
      const aciklama = (eventData.aciklama || '').trim();
      if (tutar) pushDetail('Tutar', tutar + ' TL');
      if (aciklama) pushDetail('A\u00e7\u0131klama', toTitleCase(aciklama));
    } else if (eventType === 'kasko-kodu-guncelle') {
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text"> Kasko Kodunu G\u00FCncelledi.</span>';
      const yeniKod = (eventData.kaskoKodu || '').trim();
      if (yeniKod) pushDetail('Yeni Kod', yeniKod);
    } else if (documentUploadLabel) {
      const belgeTipi = documentUploadLabel;
      const actionText = eventData.islem === 'silme'
        ? 'Sildi'
        : (eventData.isReplacement === true ? 'G\u00fcncelledi' : 'Y\u00fckledi');
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, ' + escapeHtml(belgeTipi) + ' ' + actionText + '.</span>';
      if (eventData.fileName) pushDetail('Dosya', eventData.fileName);
      if (eventData.operationDate) {
        const operationDateLabel = eventData.documentType === 'takograf' ? 'Kalibrasyon Tarihi' : 'Ba\u015Flang\u0131\u00e7 Tarihi';
        pushDetail(operationDateLabel, formatDateForDisplay(eventData.operationDate));
      }
      if (eventData.expiryDate) pushDetail('Ge\u00e7erlilik', formatDateForDisplay(eventData.expiryDate));
    } else if (legacyAciklama) {
      // Eski serbest metin kayıtlarını yeni özet/detay formatında göster
      const fallback = toTitleCase(eventType || 'Di\u011fer i\u015flem');
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, ' + escapeHtml(fallback) + ' kayd\u0131n\u0131 g\u00FCncelledi.</span>';
      pushDetail('A\u00e7\u0131klama', toTitleCase(legacyAciklama));
    } else {
      const fallback = toTitleCase(eventType || 'Di\u011fer i\u015flem');
      summaryInner = '<span class="history-user-name">' + escapeHtml(performerUpper) + '</span><span class="history-action-text">, ' + escapeHtml(fallback) + ' kayd\u0131n\u0131 sisteme iletti.</span>';
    }

    const detailsHtml = details.length
      ? ' <span class="history-item-meta history-item-details">' + historyDetailPartsHtml(details) + '</span>'
      : '';
    const datetimeAttr = historyEventDatetimeAttr(event);

    return '<div class="history-item history-item-diger">' +
      '<div class="history-item-header">' +
        '<time class="history-item-date"' + datetimeAttr + '>' + dateText + '</time>' +
      '</div>' +
      '<div class="history-item-body history-item-summary">' + summaryInner + detailsHtml + '</div>' +
      '</div>';
  }

  /** Açık taşıt tarihçesi listesini bellekteki güncel events ile yeniden çizer */
  function refreshOpenVehicleHistoryList(vehicleId) {
    const vid = (vehicleId || window.currentDetailVehicleId || '').toString();
    if (!vid) return;
    const historyModal = DOM.vehicleHistoryModal;
    if (!historyModal || historyModal.style.display === 'none' || !historyModal.classList.contains('active')) {
      return;
    }
    if (String(window.currentDetailVehicleId || '') !== vid) {
      return;
    }
    const activeTab = historyModal.querySelector('.history-tab.active');
    const tabType = (activeTab && activeTab.dataset.tab) ? activeTab.dataset.tab : 'diger';
    if (typeof window.switchHistoryTab === 'function') {
      window.switchHistoryTab(tabType, vid);
    }
  }

  /**
   * Tarihçe tab değiştir
   */
  window.switchHistoryTab = function(tabType, vehicleId) {
    const vid = vehicleId || window.currentDetailVehicleId;
    if (!vid) return;

    // Tab'ları güncelle
    (DOM.vehicleHistoryModal ? DOM.vehicleHistoryModal.querySelectorAll('.history-tab') : []).forEach(tab => {
      tab.classList.remove('active');
      if (tab.dataset.tab === tabType) {
        tab.classList.add('active');
      }
    });

    const contentEl = DOM.historyContent;
    if (!contentEl) return;

    const vehicles = readVehicles();
    const vehicle = vehicles.find(v => String(v.id) === String(vid));
    if (!vehicle) return;
    renderVehicleContextRow(DOM.vehicleHistoryModal, vehicle);

    const events = vehicle.events || [];
    const tabCounts = updateHistoryTabCounts(events, vehicle);
    let html = '';

    if (tabType === 'bakim') {
      const bakimEvents = events.filter(e => e.type === 'bakim');
      if (bakimEvents.length === 0) {
        html = buildHistoryEmptyHtml('bakim', tabCounts);
      } else {
        bakimEvents.forEach(event => {
          const kmStr = event.data?.km ? `<span class="history-label">Km:</span> ${escapeHtml(formatNumber(event.data.km))}` : '';
          const tutarStr = event.data?.tutar ? `<span class="history-label">Tutar:</span> ${escapeHtml(event.data.tutar)}` : '';
          const ekStr = [kmStr, tutarStr].filter(Boolean).join(' <span class="history-detail-sep">|</span> ');
          const islemler = toTitleCase(event.data?.islemler || '');
          const servis = toTitleCase(event.data?.servis || '-');
          const kisi = formatAdSoyad(event.data?.kisi || '-');
          const datetimeAttr = historyEventDatetimeAttr(event);
          html += `<div class="history-item">
            <div class="history-item-header">
              <time class="history-item-date"${datetimeAttr}>${escapeHtml(formatDateForDisplay(event.date) || '-')}</time>
            </div>
            <div class="history-item-body"><span class="history-label">\u0130\u015flem:</span> ${escapeHtml(islemler)}</div>
            <div class="history-item-meta"><span class="history-label">Servis:</span> ${escapeHtml(servis)} <span class="history-detail-sep">|</span> <span class="history-label">Ki\u015Fi:</span> ${escapeHtml(kisi)}${ekStr ? ' <span class="history-detail-sep">|</span> ' + ekStr : ''}</div>
          </div>`;
        });
      }
    } else if (tabType === 'kaza') {
      const kazaEvents = events.filter(e => e.type === 'kaza');
      const partNames = getKaportaPartNames();
      if (kazaEvents.length === 0) {
        html = buildHistoryEmptyHtml('kaza', tabCounts);
      } else {
        kazaEvents.forEach(event => {
          const hasarStr = event.data?.hasarTutari ? ` <span class="history-detail-sep">|</span> <span class="history-label">Hasar Tutarı:</span> ${escapeHtml(event.data.hasarTutari)}` : '';
          const aciklamaVal = event.data?.aciklama ? toTitleCase(event.data.aciklama) : '';
          const aciklamaHtml = aciklamaVal ? `<div class="history-item-body"><span class="history-label">A\u00e7\u0131klama:</span> ${escapeHtml(aciklamaVal)}</div>` : '';
          const metaParts = [];
          const hasarParcalari = event.data?.hasarParcalari;
          if (hasarParcalari && typeof hasarParcalari === 'object' && Object.keys(hasarParcalari).length > 0) {
            const boyaliList = [];
            const degisenList = [];
            Object.keys(hasarParcalari).forEach(partId => {
              const partName = partNames[partId] || partId;
              if (hasarParcalari[partId] === 'boyali') boyaliList.push(toTitleCase(partName));
              else if (hasarParcalari[partId] === 'degisen') degisenList.push(toTitleCase(partName));
            });
            if (boyaliList.length) metaParts.push(`<span class="history-label">Boyalı:</span> ${escapeHtml(boyaliList.join(', '))}`);
            if (degisenList.length) metaParts.push(`<span class="history-label">Değişen:</span> ${escapeHtml(degisenList.join(', '))}`);
          }
          const kullanici = formatAdSoyad(event.data?.surucu || '-');
          if (event.data?.tramerKaydi === 'evet') {
            const tramerTarihStr = event.data.tramerTarih ? formatDateForDisplay(event.data.tramerTarih) : '';
            const tramerTutarStr = event.data.tramerTutar ? escapeHtml(event.data.tramerTutar) : '';
            const tramerParts = ['<span class="history-label">Tramer:</span> Evet'];
            if (tramerTarihStr) tramerParts.push(`<span class="history-label">Tarih:</span> ${escapeHtml(tramerTarihStr)}`);
            if (tramerTutarStr) tramerParts.push(`<span class="history-label">Tutar:</span> ${tramerTutarStr}`);
            metaParts.push(tramerParts.join(' <span class="history-detail-sep">|</span> '));
          }
          const metaHtml = metaParts.length
            ? `<div class="history-item-meta">${metaParts.join(' <span class="history-detail-sep">|</span> ')}</div>`
            : '';
          const datetimeAttr = historyEventDatetimeAttr(event);
          html += `<div class="history-item">
            <div class="history-item-header">
              <time class="history-item-date"${datetimeAttr}>${escapeHtml(formatDateForDisplay(event.date) || '-')}</time>
            </div>
            <div class="history-item-body"><span class="history-label">Kullanıcı:</span> ${escapeHtml(kullanici)}${hasarStr}</div>
            ${aciklamaHtml}
            ${metaHtml}
          </div>`;
        });
      }
    } else if (tabType === 'km') {
      const kmEvents = events.filter(e => e.type === 'km-revize');
      const oncelikliTalep = getLatestApprovedKmCorrection(vehicle.id, kmEvents);
      const duzeltmeNotHtml = buildKmCorrectionNoteHtml(oncelikliTalep);

      if (kmEvents.length === 0) {
        if (duzeltmeNotHtml) {
          const sentetikTarih = formatDateForDisplay(oncelikliTalep.talep_tarihi || '') || '-';
          const syntheticEvent = { date: oncelikliTalep.talep_tarihi || '', timestamp: oncelikliTalep.talep_tarihi || '' };
          const datetimeAttr = historyEventDatetimeAttr(syntheticEvent);
          html = `<div class="history-item">
            <div class="history-item-header">
              <time class="history-item-date"${datetimeAttr}>${escapeHtml(sentetikTarih)}</time>
            </div>
            <div class="history-item-body history-item-summary">${duzeltmeNotHtml}</div>
          </div>`;
        } else {
          html = buildHistoryEmptyHtml('km', tabCounts);
        }
      } else {
        kmEvents.forEach((event, index) => {
          const eskiKm = event.data?.eskiKm || '-';
          const yeniKm = event.data?.yeniKm || '-';
          const eskiKmRaw = String(eskiKm == null ? '' : eskiKm).trim();
          const isInitialKmEntry = event.data?.isInitialKmEntry === true || !eskiKmRaw || eskiKmRaw === '-';
          const yeniKmFormatli = yeniKm && yeniKm !== '-'
            ? escapeHtml(formatNumber(yeniKm)) + ' km'
            : '-';
          const kayitliKullanici = (event.data?.surucu || '').trim();
          const tahsisliKisi = String(vehicle?.tahsisKisi || '').trim();
          const yonetimEtiketiMi = /^y(?:o|\u00F6)netim$/i.test(kayitliKullanici);
          const kullaniciVal = (!kayitliKullanici || yonetimEtiketiMi) && tahsisliKisi
            ? tahsisliKisi
            : kayitliKullanici;
          const kullanici = kullaniciVal
            ? formatAdSoyad(kullaniciVal)
            : 'B\u0130L\u0130NM\u0130YOR';
          const kmSummary = isInitialKmEntry
            ? '<span class="history-user-name">Yeni Taşıt</span><span class="history-action-text"> • </span><span class="history-detail-inline">' + yeniKmFormatli + '</span>'
            : '<span class="history-user-name">' + escapeHtml(kullanici) + '</span><span class="history-action-text"> Km Bilgisini </span><span class="history-detail-inline">' + escapeHtml(formatNumber(yeniKm)) + '</span><span class="history-action-text"> Olarak Güncelledi.</span>';
          const datetimeAttr = historyEventDatetimeAttr(event);
          const metaHtml = index === 0 && duzeltmeNotHtml
            ? `<div class="history-item-meta">${duzeltmeNotHtml}</div>`
            : '';
          html += `<div class="history-item">
            <div class="history-item-header">
              <time class="history-item-date"${datetimeAttr}>${escapeHtml(formatDateForDisplay(event.date) || '-')}</time>
            </div>
            <div class="history-item-body history-item-summary">${kmSummary}</div>
            ${metaHtml}
          </div>`;
        });
      }
    } else if (tabType === 'diger') {
      const branches = readBranches();
      const digerEvents = events.filter(e => e.type !== 'bakim' && e.type !== 'kaza' && e.type !== 'km-revize');
      if (digerEvents.length === 0) {
        html = buildHistoryEmptyHtml('diger', tabCounts);
      } else {
        digerEvents.forEach(event => {
          html += renderHistoryDigerEventHtml(event, vehicle, branches);
        });
      }
    }

    contentEl.innerHTML = html;
  };

  /**
   * Tarihçe modal'ını kapat
   */
  window.closeVehicleHistoryModal = function() {
    if (window.__vehicleHistoryOpenedFromNotifications === true) {
      window.__vehicleHistoryOpenedFromNotifications = false;
      if (typeof window.closeHistoryToHomeAndOpenNotifications === 'function') {
        window.closeHistoryToHomeAndOpenNotifications();
      } else {
        if (typeof window.closeAllModals === 'function') window.closeAllModals();
        if (typeof window.setNotificationsOpenState === 'function') window.setNotificationsOpenState(true);
        if (typeof window.syncMobileNotificationsDropdownHeight === 'function') {
          requestAnimationFrame(function() {
            window.syncMobileNotificationsDropdownHeight();
            requestAnimationFrame(window.syncMobileNotificationsDropdownHeight);
          });
        }
      }
      if (DOM.historyContent) DOM.historyContent.innerHTML = '';
      return;
    }
    const modal = DOM.vehicleHistoryModal;
    if (modal) {
      resetModalState(modal);
      if (DOM.historyContent) DOM.historyContent.innerHTML = '';
      modal.classList.remove('active');
      setTimeout(() => modal.style.display = 'none', 300);
    }
  };

  /**
   * Tarihçe ekranından Taşıt detay ekranına geri dön (sol ok + "Taşıt detay" tıklanınca)
   */
  window.backFromHistoryToVehicleDetail = function() {
    window.__vehicleHistoryOpenedFromNotifications = false;
    const historyModal = DOM.vehicleHistoryModal;
    const detailModal = DOM.vehicleDetailModal;
    if (historyModal) {
      historyModal.classList.remove('active');
      historyModal.style.display = 'none';
      if (DOM.historyContent) DOM.historyContent.innerHTML = '';
    }
    if (detailModal && window.currentDetailVehicleId) {
      detailModal.style.display = 'flex';
      requestAnimationFrame(function() { detailModal.classList.add('active'); });
    }
  };

  function withSaveButtonGuard(modalId, handler) {
    return function guardedSaveAction() {
      var modal = document.getElementById(modalId);
      var saveBtn = modal ? modal.querySelector('.universal-btn-save') : null;
      if (saveBtn && saveBtn.disabled) return;
      if (saveBtn) saveBtn.disabled = true;
      try {
        var result = handler.apply(this, arguments);
        if (result && typeof result.finally === 'function') {
          return result.finally(function() {
            if (saveBtn) saveBtn.disabled = false;
          });
        }
        if (saveBtn) saveBtn.disabled = false;
        return result;
      } catch (error) {
        if (saveBtn) saveBtn.disabled = false;
        throw error;
      }
    };
  }

  if (!window.__medisaSaveGuardsApplied) {
    window.saveBakimEvent = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.saveBakimEvent);
    window.saveKazaEvent = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.saveKazaEvent);
    window.saveCezaEvent = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.saveCezaEvent);
    window.updateSigortaInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateSigortaInfo);
    window.updateKaskoInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateKaskoInfo);
    window.updateTakografKalibrasyonInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateTakografKalibrasyonInfo);
    window.updateMuayeneInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateMuayeneInfo);
    window.updateTasitKartiInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateTasitKartiInfo);
    window.updateAnahtarInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateAnahtarInfo);
    window.updateKrediInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateKrediInfo);
    window.updateKmInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateKmInfo);
    window.updateLastikInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateLastikInfo);
    window.updateUTTSInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateUTTSInfo);
    window.updateTakipCihazInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateTakipCihazInfo);
    window.updateKaskoKoduInfo = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateKaskoKoduInfo);
    window.updateSubeDegisiklik = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateSubeDegisiklik);
    window.updateKullaniciAtama = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.updateKullaniciAtama);
    window.saveSatisPert = withSaveButtonGuard(DINAMIK_OLAY_MODAL_ID, window.saveSatisPert);
    window.__medisaSaveGuardsApplied = true;
  }

  /** Olay tarihini sıralama için sayıya çevir (dd.mm.yyyy veya timestamp) */

  // === SÜTUN SÜRÜKLE-BIRAK (DRAG & DROP) HANDLER'LARI ===
  let draggedVehicleColumnKey = null;

  // Sütun başlığından sürükle başlatıldığında
  window.handleVehicleColumnDragStart = function(event, columnKey) {
    draggedVehicleColumnKey = columnKey;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', columnKey);

    // Tüm satırları vurgula
    const allRows = document.querySelectorAll('.list-item');
    allRows.forEach(row => {
      const cell = row.querySelector(`.list-cell.${getColumnClass(columnKey)}`);
      if (cell) {
        cell.style.opacity = '0.5';
      }
    });
    event.currentTarget.style.opacity = '0.5';
  };

  // Sütun başlığı üzerine geldiğinde
  window.handleVehicleColumnDragOver = function(event) {
    if (draggedVehicleColumnKey) {
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
    }
  };

  // Sütun başlığına giriş yaptığında
  window.handleVehicleColumnDragEnter = function(event) {
    if (draggedVehicleColumnKey) {
      const targetKey = event.currentTarget.dataset.col;
      if (targetKey && targetKey !== draggedVehicleColumnKey) {
        event.preventDefault();
        event.currentTarget.classList.add('drag-over');
      }
    }
  };

  // Sütun başlığından çıkış yaptığında
  window.handleVehicleColumnDragLeave = function(event) {
    event.currentTarget.classList.remove('drag-over');
  };

  // Sütun başlığına bırakıldığında
  window.handleVehicleColumnDrop = function(event, targetColumnKey) {
    event.preventDefault();
    event.stopPropagation();
    event.currentTarget.classList.remove('drag-over');

    if (!draggedVehicleColumnKey || draggedVehicleColumnKey === targetColumnKey) {
      draggedVehicleColumnKey = null;
      return;
    }

    const draggedIndex = vehicleColumnOrder.indexOf(draggedVehicleColumnKey);
    const targetIndex = vehicleColumnOrder.indexOf(targetColumnKey);

    if (draggedIndex !== -1 && targetIndex !== -1) {
      vehicleColumnOrder.splice(draggedIndex, 1);
      vehicleColumnOrder.splice(targetIndex, 0, draggedVehicleColumnKey);
      saveVehicleColumnOrder();
      renderVehicles(); // Listeyi yeniden render et
    }

    draggedVehicleColumnKey = null;
  };

  // Sütun başlığı drag bitince
  window.handleVehicleColumnDragEnd = function(event) {
    // Tüm satırları normale döndür
    const allRows = document.querySelectorAll('.list-item');
    allRows.forEach(row => {
      const cells = row.querySelectorAll('.list-cell');
      cells.forEach(cell => {
        cell.style.opacity = '1';
      });
    });

    // Tüm başlıkları normale döndür
    document.querySelectorAll('.list-header-row .list-cell').forEach(cell => {
      cell.style.opacity = '1';
      cell.classList.remove('drag-over', 'touch-drag-source');
    });

    draggedVehicleColumnKey = null;
  };

  // Yardımcı fonksiyon: Sütun key'inden CSS class'ını al
  function getColumnClass(columnKey) {
    const classMap = {
      'year': 'list-year',
      'plate': 'list-plate',
      'brand': 'list-brand',
      'km': 'list-km',
      'type': 'list-type',
      'user': 'list-user',
      'branch': 'list-branch'
    };
    return classMap[columnKey] || '';
  }

  function isMobileVehicleColumnViewport() {
    return (typeof window.matchMedia === 'function')
      ? window.matchMedia('(max-width: 640px)').matches
      : window.innerWidth <= 640;
  }

  // Mobil: sütun başlığı touch ile sürükle-bırak state
  let touchColumnDrag = {
    active: false,
    columnKey: null,
    startX: 0,
    startY: 0,
    dragging: false,
    lastDropTarget: null,
    longPressTimer: null,
    sourceCell: null,
    ghostEl: null,
    suppressClickUntil: 0
  };

  function removeVehicleColumnTouchGhost() {
    if (touchColumnDrag.ghostEl && touchColumnDrag.ghostEl.parentNode) {
      touchColumnDrag.ghostEl.parentNode.removeChild(touchColumnDrag.ghostEl);
    }
    touchColumnDrag.ghostEl = null;
  }

  function setVehicleColumnCellsOpacity(container, columnKey, opacity) {
    const columnClass = getColumnClass(columnKey);
    if (!columnClass) return;
    container.querySelectorAll('.list-item').forEach(function(row) {
      const cell = row.querySelector('.list-cell.' + columnClass);
      if (cell) cell.style.opacity = opacity;
    });
  }

  function cleanupVehicleColumnTouchDrag(container) {
    clearTimeout(touchColumnDrag.longPressTimer);
    if (container) {
      container.classList.remove('touch-reorder-mode');
      container.querySelectorAll('.list-header-row .list-cell').forEach(function(cell) {
        cell.style.opacity = '1';
        cell.classList.remove('drag-over', 'touch-drag-source');
      });
      container.querySelectorAll('.list-item .list-cell').forEach(function(cell) {
        cell.style.opacity = '1';
      });
    }
    removeVehicleColumnTouchGhost();
    touchColumnDrag.active = false;
    touchColumnDrag.columnKey = null;
    touchColumnDrag.startX = 0;
    touchColumnDrag.startY = 0;
    touchColumnDrag.dragging = false;
    touchColumnDrag.lastDropTarget = null;
    touchColumnDrag.longPressTimer = null;
    touchColumnDrag.sourceCell = null;
  }

  function reorderVehicleColumns(sourceKey, targetKey) {
    if (!sourceKey || !targetKey || sourceKey === targetKey) return false;
    const draggedIndex = vehicleColumnOrder.indexOf(sourceKey);
    const targetIndex = vehicleColumnOrder.indexOf(targetKey);
    if (draggedIndex === -1 || targetIndex === -1) return false;
    vehicleColumnOrder.splice(draggedIndex, 1);
    vehicleColumnOrder.splice(targetIndex, 0, sourceKey);
    saveVehicleColumnOrder();
    return true;
  }

  function createVehicleColumnTouchGhost(sourceCell) {
    removeVehicleColumnTouchGhost();
    const ghost = document.createElement('div');
    ghost.className = 'vehicle-column-touch-ghost';
    ghost.textContent = String(sourceCell.textContent || '').replace(/\s+/g, ' ').trim();
    document.body.appendChild(ghost);
    touchColumnDrag.ghostEl = ghost;
  }

  function updateVehicleColumnTouchGhost(x, y) {
    if (!touchColumnDrag.ghostEl) return;
    touchColumnDrag.ghostEl.style.left = `${x}px`;
    touchColumnDrag.ghostEl.style.top = `${y}px`;
  }

  function getVehicleTouchTargetCell(container, pointerX, sourceKey) {
    const headerCells = Array.from(container.querySelectorAll('.list-header-row .list-cell[data-col]'))
      .filter(function(cell) { return cell.getAttribute('data-col') !== sourceKey; });
    if (!headerCells.length) return null;

    const exactMatch = headerCells.find(function(cell) {
      const rect = cell.getBoundingClientRect();
      return pointerX >= rect.left && pointerX <= rect.right;
    });
    if (exactMatch) return exactMatch;

    let nearestCell = null;
    let nearestDistance = Infinity;
    headerCells.forEach(function(cell) {
      const rect = cell.getBoundingClientRect();
      const centerX = rect.left + (rect.width / 2);
      const distance = Math.abs(pointerX - centerX);
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestCell = cell;
      }
    });
    return nearestCell;
  }

  function beginVehicleColumnTouchDrag(container, sourceCell, columnKey, touchPoint) {
    touchColumnDrag.dragging = true;
    touchColumnDrag.suppressClickUntil = Date.now() + 500;
    touchColumnDrag.sourceCell = sourceCell;
    container.classList.add('touch-reorder-mode');
    sourceCell.classList.add('touch-drag-source');
    sourceCell.style.opacity = '0.35';
    setVehicleColumnCellsOpacity(container, columnKey, '0.35');
    createVehicleColumnTouchGhost(sourceCell);
    updateVehicleColumnTouchGhost(touchPoint.clientX, touchPoint.clientY);
  }

  function attachVehicleColumnTouchListeners(container) {
    if (!isMobileVehicleColumnViewport()) return;
    const headerCells = container.querySelectorAll('.list-header-row .list-cell[data-col]');
    if (!headerCells.length) return;
    headerCells.forEach(function(cell) {
      const columnKey = cell.getAttribute('data-col');
      if (!columnKey) return;

      cell.addEventListener('touchstart', function(e) {
        if (e.touches.length !== 1) return;
        const startTouch = {
          clientX: e.touches[0].clientX,
          clientY: e.touches[0].clientY
        };
        cleanupVehicleColumnTouchDrag(container);
        touchColumnDrag.active = true;
        touchColumnDrag.columnKey = columnKey;
        touchColumnDrag.startX = startTouch.clientX;
        touchColumnDrag.startY = startTouch.clientY;
        touchColumnDrag.lastDropTarget = null;
        touchColumnDrag.sourceCell = cell;
        touchColumnDrag.longPressTimer = setTimeout(function() {
          if (!touchColumnDrag.active || touchColumnDrag.columnKey !== columnKey) return;
          beginVehicleColumnTouchDrag(container, cell, columnKey, startTouch);
        }, 180);
      }, { passive: true });

      cell.addEventListener('touchmove', function(e) {
        if (!touchColumnDrag.active || touchColumnDrag.columnKey !== columnKey || e.touches.length !== 1) return;
        const touch = e.touches[0];
        const dx = Math.abs(touch.clientX - touchColumnDrag.startX);
        const dy = Math.abs(touch.clientY - touchColumnDrag.startY);

        if (!touchColumnDrag.dragging) {
          if (dx > 8 || dy > 8) {
            clearTimeout(touchColumnDrag.longPressTimer);
            if (dx > 14 || dy > 14) {
              cleanupVehicleColumnTouchDrag(container);
            }
          }
          return;
        }

        e.preventDefault();
        updateVehicleColumnTouchGhost(touch.clientX, touch.clientY);
        const targetCell = getVehicleTouchTargetCell(container, touch.clientX, columnKey);
        const targetKey = targetCell ? targetCell.getAttribute('data-col') : null;
        container.querySelectorAll('.list-header-row .list-cell').forEach(function(headerCell) {
          headerCell.classList.toggle('drag-over', headerCell === targetCell && targetKey && targetKey !== columnKey);
        });
        touchColumnDrag.lastDropTarget = (targetKey && targetKey !== columnKey) ? targetKey : null;
      }, { passive: false });

      function endTouch(e) {
        if (!touchColumnDrag.active && !touchColumnDrag.dragging) return;
        clearTimeout(touchColumnDrag.longPressTimer);
        const sourceKey = touchColumnDrag.columnKey;
        const targetKey = touchColumnDrag.lastDropTarget;
        const wasDragging = touchColumnDrag.dragging;
        if (wasDragging) {
          touchColumnDrag.suppressClickUntil = Date.now() + 500;
          if (e && typeof e.preventDefault === 'function') e.preventDefault();
        }
        cleanupVehicleColumnTouchDrag(container);
        if (wasDragging && sourceKey && targetKey && reorderVehicleColumns(sourceKey, targetKey)) {
          renderVehicles();
        }
      }

      cell.addEventListener('touchend', endTouch, { passive: false });
      cell.addEventListener('touchcancel', endTouch, { passive: false });
    });
  }

  window.renderVehicles = renderVehicles;

  // Taşıt detay: muayene tooltip (hover ile açık kalır, gecikmeli kapatma) + ünlem/link tıklama
  let muayeneTooltipCloseTimeout = null;
  let muayenePickerPointerHandledAt = 0;
  let vehicleTypePickerModulePromise = null;
  let medisaDateCalendarModulePromise = null;

  function ensureMedisaDateCalendarReady() {
    if (window.MedisaDateCalendar && typeof window.MedisaDateCalendar.open === 'function') {
      return Promise.resolve();
    }
    if (medisaDateCalendarModulePromise) {
      return medisaDateCalendarModulePromise;
    }
    const versions = window.MEDISA_MODULE_VERSIONS || {};
    const base = typeof window.getMainAppBasePath === 'function' ? window.getMainAppBasePath() : '';
    const kayitJs = base + 'kayit.js?v=' + (versions.kayitJs || '20260406.1');
    const kayitCss = base + 'kayit.css?v=' + (versions.kayitCss || '20260421.2');
    if (typeof window.loadAppModule === 'function') {
      medisaDateCalendarModulePromise = window.loadAppModule(kayitJs, kayitCss).catch(function(err) {
        medisaDateCalendarModulePromise = null;
        throw err;
      });
      return medisaDateCalendarModulePromise;
    }
    return Promise.resolve();
  }

  function ensureVehicleTypePickerModule() {
    if (typeof window.openVehicleTypePickerOverlay === 'function') {
      return Promise.resolve();
    }
    if (vehicleTypePickerModulePromise) {
      return vehicleTypePickerModulePromise;
    }
    const versions = window.MEDISA_MODULE_VERSIONS || {};
    const base = typeof window.getMainAppBasePath === 'function' ? window.getMainAppBasePath() : '';
    const kayitJs = base + 'kayit.js?v=' + (versions.kayitJs || '20260406.1');
    const kayitCss = base + 'kayit.css?v=' + (versions.kayitCss || '20260421.2');
    if (typeof window.loadAppModule === 'function') {
      vehicleTypePickerModulePromise = window.loadAppModule(kayitJs, kayitCss).catch(function(err) {
        vehicleTypePickerModulePromise = null;
        throw err;
      });
      return vehicleTypePickerModulePromise;
    }
    return Promise.resolve();
  }

  function openVehicleTypePickerOverlayFallback(vehicleId) {
    window.vehicleTypePickerFromDetail = vehicleId;
    const picker = document.getElementById('vehicle-type-picker-overlay');
    if (!picker) return;
    picker.classList.add('from-detail');
    picker.classList.remove('u-hidden');
    picker.style.display = 'flex';
    picker.setAttribute('aria-hidden', 'false');
    document.body.classList.add('vehicle-type-picker-from-detail-open');
  }

  function ensureVehicleDetailContext(vehicleId) {
    const detailModal = document.getElementById('vehicle-detail-modal');
    const isDetailVisible = !!(
      detailModal &&
      detailModal.style.display !== 'none' &&
      (detailModal.classList.contains('active') || detailModal.classList.contains('open'))
    );
    if (!isDetailVisible && typeof window.showVehicleDetail === 'function') {
      window.showVehicleDetail(vehicleId);
    }
  }

  function openVehicleTypePickerFromDetail() {
    const vehicleId = String(window.currentDetailVehicleId || '').trim();
    if (!vehicleId) return;
    ensureVehicleDetailContext(vehicleId);
    if (typeof window.openVehicleTypePickerOverlay === 'function') {
      window.openVehicleTypePickerOverlay({ vehicleId: vehicleId });
      return;
    }
    // Kayıt modülü ilk kez yüklenirken gecikme olsa bile picker anında görünsün.
    openVehicleTypePickerOverlayFallback(vehicleId);
    ensureVehicleTypePickerModule().then(function() {
      if (typeof window.openVehicleTypePickerOverlay === 'function') {
        window.openVehicleTypePickerOverlay({ vehicleId: vehicleId });
        return;
      }
      openVehicleTypePickerOverlayFallback(vehicleId);
    }).catch(function(err) {
      console.error('Taşıt tipi seçim ekranı yüklenemedi:', err);
    });
  }

  function hideMuayeneTooltipByTrigger(triggerEl) {
    const wrap = triggerEl && triggerEl.closest('.detail-muayene-value-wrap');
    const tooltip = wrap && wrap.querySelector('.muayene-detail-tooltip');
    if (tooltip) {
      tooltip.classList.remove('visible');
      tooltip.hidden = true;
    }
  }

  function handleMuayenePickerTrigger(e, triggerEl) {
    if (!triggerEl) return false;
    if (e && e.cancelable) e.preventDefault();
    if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
    if (e && typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
    hideMuayeneTooltipByTrigger(triggerEl);
    openVehicleTypePickerFromDetail();
    return true;
  }

  document.addEventListener('mouseover', function(e) {
    const wrap = e.target.closest('#vehicle-detail-modal .detail-row-muayene-no-type .detail-muayene-value-wrap');
    if (!wrap) return;
    if (muayeneTooltipCloseTimeout) {
      clearTimeout(muayeneTooltipCloseTimeout);
      muayeneTooltipCloseTimeout = null;
    }
    const tooltip = wrap.querySelector('.muayene-detail-tooltip');
    if (tooltip) {
      tooltip.classList.add('visible');
      tooltip.hidden = false;
    }
  });
  document.addEventListener('mouseout', function(e) {
    const wrap = e.target.closest('#vehicle-detail-modal .detail-row-muayene-no-type .detail-muayene-value-wrap');
    if (!wrap) return;
    if (e.relatedTarget && wrap.contains(e.relatedTarget)) return;
    muayeneTooltipCloseTimeout = setTimeout(function() {
      muayeneTooltipCloseTimeout = null;
      const tooltip = wrap.querySelector('.muayene-detail-tooltip');
      if (tooltip) {
        tooltip.classList.remove('visible');
        tooltip.hidden = true;
      }
    }, 220);
  });
  // Mobilde link/ünlem dokunuşunda ghost click oluşup detaydan düşme riskine karşı
  // picker tetiklemeyi pointer/touch başlangıcında tekilleştiriyoruz.
  function onMuayenePickerPointerLikeDown(e) {
    if (e.type === 'touchstart' && typeof window.PointerEvent === 'function') return;
    const modal = e.target.closest('#vehicle-detail-modal');
    if (!modal) return;
    const trigger = e.target.closest('.muayene-detail-exclamation, .muayene-detail-tooltip-link, .muayene-detail-tooltip, .muayene-detail-tooltip-wrap');
    if (!trigger) return;
    muayenePickerPointerHandledAt = Date.now();
    handleMuayenePickerTrigger(e, trigger);
  }
  document.addEventListener('pointerdown', onMuayenePickerPointerLikeDown, true);
  document.addEventListener('touchstart', onMuayenePickerPointerLikeDown, { capture: true, passive: false });
  document.addEventListener('click', function(e) {
    const modal = e.target.closest('#vehicle-detail-modal');
    if (!modal) return;
    const exclamation = e.target.closest('.muayene-detail-exclamation');
    const link = e.target.closest('.muayene-detail-tooltip-link');
    const tooltipBox = e.target.closest('.muayene-detail-tooltip');
    const tooltipWrap = e.target.closest('.muayene-detail-tooltip-wrap');
    const trigger = exclamation || link || tooltipBox || tooltipWrap;
    if (trigger) {
      if (Date.now() - muayenePickerPointerHandledAt < 700) {
        if (e.cancelable) e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') e.stopImmediatePropagation();
        return;
      }
      handleMuayenePickerTrigger(e, trigger);
      return;
    }
    // Dışarı tıklanınca tooltip kapat
    if (!e.target.closest('.muayene-detail-tooltip-wrap') && !e.target.closest('.muayene-detail-exclamation')) {
      modal.querySelectorAll('.muayene-detail-tooltip.visible').forEach(function(t) {
        t.classList.remove('visible');
        t.hidden = true;
      });
    }
  }, true);

  window.__medisaTasitlarModuleReady = true;

})();
