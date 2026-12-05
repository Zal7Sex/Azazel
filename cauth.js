var API_BASE = '';
var API_BASE_READY = (function() {
  return fetch('https://raw.githubusercontent.com/Zal7Sex/Azazel/main/api.txt')
    .then(function(r) { return r.text(); })
    .then(function(t) { API_BASE = t.trim(); })
    .catch(function() { API_BASE = ''; });
})();

function getSesiToken() {
  return localStorage.getItem('azazel_sesi_token') || '';
}

function clearSesiToken() {
  localStorage.removeItem('azazel_sesi_token');
  localStorage.removeItem('role');
}

async function checkAuth() {
  await API_BASE_READY;
  var token = getSesiToken();
  if (!token) { window.location.replace('index.html'); return false; }
  try {
    var r = await fetch(API_BASE + '/api/session/verify?token=' + encodeURIComponent(token));
    var data = await r.json();
    if (!data.ok) { clearSesiToken(); window.location.replace('index.html'); return false; }

    if (data.role === 'member') {
      try {
        var cr = await fetch(API_BASE + '/api/coffee/status?username=' + encodeURIComponent(data.username));
        var cd = await cr.json();
        if (!cd.ok || cd.status !== 'disetujui') {
          window.location.replace('coffee.html');
          return false;
        }
      } catch {
        window.location.replace('coffee.html');
        return false;
      }
    }

    return data;
  } catch { clearSesiToken(); window.location.replace('index.html'); return false; }
}

var CAuth = {
  checkAuth: checkAuth,
  getSesiToken: getSesiToken,
  clearSesiToken: clearSesiToken,
  getApiBase: function() { return API_BASE; },
  getApiBaseReady: function() { return API_BASE_READY; }
};
