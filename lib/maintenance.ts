// Page de maintenance, autonome : aucune base, aucun script, aucune dépendance.
// Pour rouvrir l'app : passer EN_MAINTENANCE à false dans proxy.ts.
export const PAGE_MAINTENANCE = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#060d1a">
<title>Personal OS est en pause</title>
<meta name="description" content="Personal OS est en maintenance. Tes données restent enregistrées.">
<link rel="icon" href="/icons/icon-192.png">
<link rel="manifest" href="/manifest.json">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:opsz,wght@9..144,600&display=swap">
<style>
*{box-sizing:border-box;margin:0}
body{min-height:100vh;min-height:100svh;background:#060d1a;color:#e2eaf5;font:400 17px/1.55 "DM Sans",system-ui,sans-serif;display:flex;justify-content:center;padding:max(28px,env(safe-area-inset-top)) 22px max(28px,env(safe-area-inset-bottom))}
main{width:100%;max-width:520px;display:flex;flex-direction:column;justify-content:center;gap:34px}
.marque{display:flex;align-items:center;gap:12px;font-weight:700}
.marque img{width:44px;height:44px;border-radius:50%}
h1{font:600 clamp(36px,10.5vw,56px)/1.07 "Fraunces",Georgia,serif;letter-spacing:-.02em;text-wrap:balance}
h1 em{font-style:normal;color:#f5c518}
ul{list-style:none;padding:0;border-top:1px solid #1b2942}
li{display:flex;align-items:center;gap:16px;padding:18px 0;border-bottom:1px solid #1b2942;font-size:18px;font-weight:500}
li svg{flex:none;width:28px;height:28px}
.fait span{position:relative;color:#8494ab}
.fait span::after{content:"";position:absolute;left:0;right:0;top:54%;height:2px;background:#8494ab;transform-origin:left;animation:barre .5s .7s cubic-bezier(.32,.72,0,1) both}
.coche{stroke-dasharray:20;animation:coche .35s .4s ease-out both}
.cours{color:#fff}
.cours b{margin-left:auto;font-size:14px;font-weight:700;color:#f5c518;white-space:nowrap}
.tourne{transform-origin:14px 14px;animation:tourne 2.4s linear infinite}
.apres{color:#a3b1c6}
p{color:#a3b1c6}
p strong{color:#e2eaf5;font-weight:700}
a{align-self:flex-start;display:inline-flex;align-items:center;min-height:50px;padding:0 26px;border-radius:999px;background:#f5c518;color:#060d1a;font-weight:700;text-decoration:none}
a:hover{background:#ffd840}
a:focus-visible{outline:3px solid #38bdf8;outline-offset:3px}
@keyframes barre{from{transform:scaleX(0)}}
@keyframes coche{from{stroke-dashoffset:20}to{stroke-dashoffset:0}}
@keyframes tourne{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){*,*::after{animation:none!important}}
</style>
</head>
<body>
<main>
<div class="marque"><img src="/icons/icon-192.png" alt="" width="44" height="44">Personal OS</div>
<h1>Aujourd’hui, c’est l’app qui a <em>des choses à faire.</em></h1>
<ul>
<li class="fait"><svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="14" cy="14" r="12" fill="#22405a"/><path class="coche" d="M8.5 14.5l4 4 7.5-8" stroke="#e2eaf5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Se mettre en pause</span></li>
<li class="cours"><svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="14" cy="14" r="12" stroke="#2a3a57" stroke-width="2.6"/><path class="tourne" d="M14 2a12 12 0 0 1 12 12" stroke="#f5c518" stroke-width="2.6" stroke-linecap="round"/></svg><span>Faire sa mise à jour</span><b>En cours</b></li>
<li class="apres"><svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><circle cx="14" cy="14" r="12" stroke="#4a5c7c" stroke-width="2.6"/></svg><span>Te rouvrir la porte</span></li>
</ul>
<p><strong>Tes données restent enregistrées.</strong> Rien n’est supprimé. Reviens un peu plus tard.</p>
<a href="/">Réessayer</a>
</main>
</body>
</html>`
