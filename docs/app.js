// pega o instalador da versão mais nova direto das Releases (se falhar, o botão abre a página das Releases)
fetch('https://api.github.com/repos/andersonvitorandrade2001-lgtm/jarva-versoes/releases/latest')
 .then(r => r.ok ? r.json() : Promise.reject())
 .then(rel => {
  const exe = (rel.assets || []).find(a => /\.exe$/i.test(a.name));
  if (!exe) return;
  for (const id of ['dl', 'dl2']) document.getElementById(id).href = exe.browser_download_url;
  const v = String(rel.tag_name || '').replace(/^v/, '');
  const mb = Math.round(exe.size / 1048576);
  document.getElementById('dlSub').textContent = `Versão ${v} · ${mb} MB · Windows 10 e 11 · grátis`;
  document.getElementById('ver').textContent = `Versão ${v}`;
 })
 .catch(() => {});
