// Day and night. Follows the system until someone uses the switch, then remembers their choice.
(() => {
  const root = document.documentElement, lamp = document.getElementById('lamp'), dark = matchMedia('(prefers-color-scheme:dark)');
  const saved = () => { try { return localStorage.getItem('lamp') } catch { return null } };
  const set = night => { root.classList.toggle('night', night); lamp.textContent = night ? 'Make it day' : 'Make it night' };
  const follow = () => { const s = saved(); set(s ? s === 'night' : dark.matches) };
  lamp.hidden = false;
  lamp.onclick = () => { const night = !root.classList.contains('night'); try { localStorage.setItem('lamp', night ? 'night' : 'day') } catch {} set(night) };
  dark.addEventListener('change', follow);
  addEventListener('storage', follow);
  follow();
})();
