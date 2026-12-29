(() => {
  const root = document.documentElement, pt = root.lang !== 'en';
  root.classList.add('js');
  // localStorage lança exceção quando o navegador bloqueia dados do site
  const store = { get() { try { return localStorage.getItem('theme'); } catch { return null; } },
                  set(v) { try { localStorage.setItem('theme', v); } catch { /* preferência só desta visita */ } } };
  const saved = store.get();
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;

  document.addEventListener('DOMContentLoaded', () => {
    const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
    const press = (btns, on) => btns.forEach(b => b.setAttribute('aria-pressed', b === on));

    const theme = $('.theme');
    const dark = () => (root.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';
    theme.setAttribute('aria-pressed', dark());
    theme.onclick = () => { const v = dark() ? 'light' : 'dark'; root.dataset.theme = v; store.set(v); theme.setAttribute('aria-pressed', dark()); };

    const menu = $('.menu'), nav = $('#nav');
    const open = v => { nav.classList.toggle('open', v); menu.setAttribute('aria-expanded', v); };
    menu.onclick = () => open(!nav.classList.contains('open'));
    nav.onclick = e => { if (e.target.closest('a')) open(false); };
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { open(false); menu.focus(); } });

    // Planos de governo: o HTML já traz os 172 pontos, com degrau (data-l) e região (data-r)
    const dots = $$('.dots i'), steps = $$('.ctl .steps button'), region = $('#region');
    const verb = { 1: pt ? 'registraram plano de governo.' : 'registered a government plan.',
                   3: pt ? 'mencionam risco ou desastre.' : 'mention risk or disaster.',
                   4: pt ? 'propõem ação concreta.' : 'propose concrete action.',
                   5: pt ? 'dão meta, prazo ou orçamento.' : 'give a goal, deadline or budget.' };
    let min = 3;
    const draw = () => {
      let n = 0, total = 0;
      for (const d of dots) {
        const here = !region.value || d.dataset.r === region.value, on = here && +d.dataset.l >= min;
        d.hidden = !here; d.classList.toggle('on', on); total += here; n += on;
      }
      const pct = (100 * n / total).toLocaleString(pt ? 'pt-BR' : 'en', { maximumFractionDigits: 1 });
      const big = document.createElement('b');
      big.textContent = `${n} ${pt ? 'de' : 'of'} ${total}`;
      $('#out').replaceChildren(big, ` ${pt ? 'candidatos' : 'candidates'} (${pct}%) ${verb[min]}`);
    };
    steps.forEach(b => b.onclick = () => { min = +b.dataset.min; press(steps, b); draw(); });
    region.onchange = draw;
    draw();

    // Publicações: busca + tipo, com o estado na URL para poder compartilhar
    const q = $('#q'), kinds = $$('.filter .steps button'), groups = $$('.group');
    const plain = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
    const url = new URLSearchParams(location.search);
    let kind = kinds.some(b => b.dataset.kind === url.get('tipo')) ? url.get('tipo') : '';
    q.value = url.get('q') || '';
    const items = groups.flatMap(g => [...g.querySelectorAll('li')].map(li => ({ li, g, text: plain(li.textContent) })));
    const filter = save => {
      const words = plain(q.value).split(/\s+/).filter(Boolean);
      let n = 0;
      groups.forEach(g => g.hidden = true);
      for (const { li, g, text } of items) {
        const ok = (!kind || g.dataset.kind === kind) && words.every(w => text.includes(w));
        li.hidden = !ok; if (ok) { g.hidden = false; n++; }
      }
      press(kinds, kinds.find(b => b.dataset.kind === kind));
      $('#count').textContent = pt ? `${n} de ${items.length} publicações` : `${n} of ${items.length} publications`;
      $('.none').hidden = n > 0;
      if (save) {
        const p = new URLSearchParams();
        if (q.value.trim()) p.set('q', q.value.trim());
        if (kind) p.set('tipo', kind);
        history.replaceState(null, '', (p.size ? '?' + p : location.pathname) + location.hash);
      }
    };
    q.oninput = () => filter(true);
    kinds.forEach(b => b.onclick = () => { kind = b.dataset.kind; filter(true); });
    $('#clear').onclick = () => { q.value = ''; kind = ''; filter(true); q.focus(); };
    filter(false);
  });
})();
