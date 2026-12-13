// TraceMap (VisualStudy, MIT)의 Leaflet/OSM 지도 패턴을 Blazor에 맞게 적용.
// Contact 페이지에서만 Leaflet을 로드하고, 화면을 떠나면 지도 인스턴스를 정리합니다.
const baseUrl = 'https://unpkg.com/leaflet@1.9.4/dist/';
let leafletPromise;
const activeMaps = new WeakMap();

function loadAsset(element, url) {
    return new Promise((resolve, reject) => {
        const timeout = setTimeout(() => fail(), 12000);
        const cleanup = () => {
            clearTimeout(timeout);
            element.onload = null;
            element.onerror = null;
        };
        function fail() {
            cleanup();
            element.remove();
            reject(new Error(`Unable to load ${url}`));
        }
        element.onload = () => { cleanup(); resolve(); };
        element.onerror = fail;
        document.head.appendChild(element);
    });
}

function loadLeaflet() {
    if (leafletPromise) return leafletPromise;

    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = baseUrl + 'leaflet.css';
    css.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
    css.crossOrigin = 'anonymous';

    const script = document.createElement('script');
    script.src = baseUrl + 'leaflet.js';
    script.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';
    script.crossOrigin = 'anonymous';

    leafletPromise = Promise.all([loadAsset(css, css.href), loadAsset(script, script.src)])
        .then(() => {
            if (!window.L) throw new Error('Leaflet unavailable');
            return window.L;
        })
        .catch(error => {
            css.remove();
            script.remove();
            leafletPromise = undefined;
            throw error;
        });
    return leafletPromise;
}

export async function initialize(host, latitude, longitude, name, address) {
    if (!host?.isConnected || activeMaps.has(host)) return;
    const state = { map: null, observer: null, resizeObserver: null };
    activeMaps.set(host, state);

    function cleanup() {
        state.observer?.disconnect();
        state.resizeObserver?.disconnect();
        state.map?.remove();
        activeMaps.delete(host);
    }

    state.observer = new MutationObserver(() => {
        if (!host.isConnected) cleanup();
    });
    state.observer.observe(document.documentElement, { childList: true, subtree: true });

    try {
        const L = await loadLeaflet();
        if (!host.isConnected || activeMaps.get(host) !== state) return;

        const canvas = document.createElement('div');
        canvas.className = 'store-map-canvas';
        const status = document.createElement('div');
        status.className = 'store-map-status';
        status.setAttribute('role', 'status');
        status.hidden = true;
        host.replaceChildren(canvas, status);

        const center = [latitude, longitude];
        const map = state.map = L.map(canvas, {
            zoomControl: true,
            scrollWheelZoom: false
        }).setView(center, 17);

        const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        });
        let loadedTile = false;
        tiles.on('tileload', () => { loadedTile = true; status.hidden = true; });
        tiles.on('tileerror', () => {
            if (!loadedTile) {
                status.textContent = '지도 배경을 불러오지 못했습니다. 아래 지도 링크를 이용해 주세요.';
                status.hidden = false;
            }
        });
        tiles.addTo(map);

        const icon = L.divIcon({
            className: 'store-map-marker-wrap',
            html: '<span class="store-map-marker" aria-hidden="true"></span>',
            iconSize: [36, 42],
            iconAnchor: [18, 39],
            popupAnchor: [0, -36]
        });
        const popup = document.createElement('div');
        const title = document.createElement('strong');
        const detail = document.createElement('div');
        title.textContent = name;
        detail.textContent = address;
        popup.append(title, detail);
        L.marker(center, { icon, title: name, alt: name }).addTo(map).bindPopup(popup).openPopup();

        if ('ResizeObserver' in window) {
            state.resizeObserver = new ResizeObserver(() => map.invalidateSize({ pan: false }));
            state.resizeObserver.observe(canvas);
        }
    } catch (error) {
        if (activeMaps.get(host) === state) cleanup();
        if (!host.isConnected) return;
        host.replaceChildren();
        host.classList.add('store-map-unavailable');
        throw error;
    }
}
