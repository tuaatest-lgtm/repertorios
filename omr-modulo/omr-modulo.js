<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="Content-Security-Policy" content="object-src 'none'; base-uri 'self'; form-action 'none'">
  <title>Palermo Music – Sistema de Repertorios</title>
  <style>
  body[data-modulo="Coro"] #estado-sesion { border-left: 4px solid #B7791F; }
  .chip-modulo { display:inline-block; padding:1px 9px; border-radius:10px; font-size:12px; font-weight:700; background:#12306e; color:#fff; }
  body[data-modulo="Coro"] .chip-modulo { background:#B7791F; }
  body[data-modulo="Nex"] #estado-sesion { border-left: 4px solid #2B6CB0; } body[data-modulo="Nex"] .chip-modulo { background:#2B6CB0; }
  body[data-modulo="Inf"] #estado-sesion { border-left: 4px solid #2F855A; } body[data-modulo="Inf"] .chip-modulo { background:#2F855A; }
  .insignia { display:inline-block; min-width:20px; padding:1px 7px; border-radius:999px; background:var(--err); color:#fff; font-size:12px; font-weight:700; margin-left:6px; line-height:1.5; }
  #tabbar button.tab { position:relative; } #tabbar .tab .punto { position:absolute; top:6px; right:calc(50% - 22px); width:10px; height:10px; border-radius:50%; background:var(--err); }
    /* ===== Palermo Music v4.0 · tema «Escenario Oscuro» (todas las apariencias salen de estas variables) ===== */
    :root { --bg:#0d0f1a; --s:#171a2b; --s2:#20243a; --s3:#2a2f4a; --tx:#f2f3fb; --mu:#9aa1c4; --bd:#2f3556;
            --p:#7c5cff; --onp:#fff; --a:#22d3ee; --ona:#04222a; --ok:#34d399; --warn:#fbbf24; --err:#fb7185; --r:14px; --r2:10px;
            --fh:'CarlitoPM', Calibri, Helvetica, Arial, sans-serif; --sh:0 8px 24px rgba(0,0,0,.45); --fuente-lista:14px;
            /* alias de la versión anterior */ --primary:var(--p); --accent:var(--a); --ivory:var(--bg); --graphite:var(--tx); }
    * { box-sizing: border-box; }
    html { color-scheme: dark; }
    body { font-family: Helvetica, Arial, sans-serif; background: var(--bg); color: var(--tx); margin: 0; padding: 14px 14px 96px;
           display: flex; flex-direction: column; align-items: center; font-size: 16px; line-height: 1.4; }
    .header-container { width:100%; max-width:720px; background:#000; color:#fff; padding:12px 16px; border-radius:var(--r);
           display:flex; align-items:center; gap:14px; border-bottom:3px solid var(--a); box-shadow:var(--sh); margin-bottom:14px; }
    .header-container img { height:45px; }
    #popup-inicio:not(.oculto) { display:flex; }
    .card { background:var(--s); width:100%; max-width:720px; padding:16px; border-radius:var(--r); border:1px solid var(--bd); box-shadow:var(--sh); margin-bottom:14px; }
    h3 { margin:0 0 10px; color:var(--tx); font-family:var(--fh); font-size:22px; }
    button { width:100%; min-height:46px; padding:12px; border:none; border-radius:var(--r2); font-weight:bold; cursor:pointer; margin-bottom:8px; font-size:15px; font-family:inherit; }
    button:disabled { opacity:.5; cursor:not-allowed; }
    .btn-primary { background:var(--p); color:var(--onp); }
    .btn-accent { background:var(--a); color:var(--ona); }
    .btn-secondary { background:var(--s2); color:var(--tx); border:1px solid var(--bd); }
    .btn-danger { background:#be123c; color:#fff; }
    .btn-dark { background:var(--s3); color:var(--tx); }
    .btn-small { width:auto; padding:8px 14px; margin:0; font-size:14px; min-height:44px; }
    .fila { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 0; border-bottom:1px solid var(--bd); }
    .fila:last-child { border-bottom:none; }
    .pub-zona { display:flex; flex-direction:column; align-items:center; gap:4px; text-align:center; padding:26px 14px; margin:6px 0 10px;
                border:2px dashed var(--bd); border-radius:var(--r); background:var(--s2); color:var(--tx); cursor:pointer; font-size:14px; }
    .pub-zona .pub-ico { font-size:30px; }
    .pub-zona.arrastrando, #vista-publicidad:focus-within .pub-zona { border-color:var(--a); background:var(--s3); }
    .pub-input { position:absolute; width:1px; height:1px; opacity:0; overflow:hidden; clip:rect(0 0 0 0); }
    .pub-item { display:flex; align-items:center; gap:10px; padding:8px 0; border-bottom:1px solid var(--bd); }
    .pub-item img { width:56px; height:56px; object-fit:cover; border-radius:6px; background:var(--s2); flex:none; }
    .pub-item .pub-info { flex:1; min-width:0; font-size:14px; overflow-wrap:anywhere; }
    .pub-item .meta { font-size:12px; color:var(--mu); display:block; margin-top:2px; }
    .pub-item .pub-est { font-size:13px; white-space:nowrap; }
    .pub-ok { color:var(--ok); } .pub-err { color:var(--err); }
    .pub-popup { font-size:11px; font-weight:bold; color:#04130d; background:var(--ok); border-radius:10px; padding:2px 8px; white-space:nowrap; }
    .gu-fila { border-bottom:1px solid var(--bd); }
    .gu-fila summary { color:var(--tx); display:flex; justify-content:space-between; align-items:center; gap:8px; padding:10px 0; cursor:pointer; list-style:none; font-size:15px; margin:0; }
    .gu-fila summary::-webkit-details-marker { display:none; }
    .gu-fila summary::after { content:'▾'; color:var(--mu); margin-left:4px; }
    .gu-fila[open] summary::after { content:'▴'; }
    .gu-quien { flex:1; min-width:0; font-size:15px; overflow-wrap:anywhere; }
    .gu-quien .meta { font-size:12px; color:var(--mu); display:block; margin-top:2px; }
    .gu-ins-wrap { display:flex; flex-wrap:wrap; gap:4px; justify-content:flex-end; max-width:48%; }
    .gu-ins { font-size:11px; font-weight:bold; color:#fff; border-radius:10px; padding:2px 8px; white-space:nowrap; }
    .gu-ins.gu-cargo { background:var(--s3); color:var(--tx); }
    .gu-edit { padding:0 0 12px; }
    .gu-cargos { display:flex; flex-wrap:wrap; gap:6px 16px; margin:4px 0 10px; }
    .gu-chk { display:flex; align-items:center; gap:6px; font-size:15px; margin:0; font-weight:normal; }
    .gu-chk input { width:auto; margin:0; min-height:0; }
    .fila .nombre { flex:1; font-size:15px; }
    .fila .meta { font-size:12px; color:var(--mu); display:block; margin-top:2px; }
    .hero.ens { background:radial-gradient(circle at 85% 0%, #10b981 0%, #065f46 48%, #0b1f1a 100%); margin-top:10px; }
    .hero.ens small, .hero.ens p { color:#d1fae5; } .hero.ens h4 { font-size:22px; }
    .fila-ens { border-left:4px solid #34d399; } .acc-ens { display:flex; flex-wrap:wrap; gap:6px; align-items:center; flex:1 1 100%; margin-top:4px; }
    .ens-verde #mensaje-evento { border-left:4px solid #34d399; }
    .sg-pers { display:flex; justify-content:space-between; gap:8px; border-top:1px solid var(--bd); padding:6px 0; font-size:13.5px; } .sg-pers .meta { display:block; font-size:12px; color:var(--mu); }
    .ga-fila { display:flex; flex-wrap:wrap; gap:6px; align-items:center; border:1px solid var(--bd); border-radius:var(--r2); padding:8px 10px; margin:6px 0; background:var(--s); }
    .ga-fila .nombre { flex:1 1 100%; } .ga-fila .nombre b { display:block; } .ga-fila.cumplida { opacity:.75; border-style:dashed; }
    .ga-est { display:inline-block; font-size:11px; font-weight:bold; padding:1px 8px; border-radius:10px; background:var(--s3); }
    .gu-acc { display:inline-flex; gap:4px; flex-wrap:wrap; margin-top:4px; }
    .gu-acc button { min-height:30px; padding:2px 9px; font-size:12px; border-radius:14px; border:1px solid var(--bd); background:var(--s3); color:var(--tx); }
    .gu-acc button.si { background:#065f46; color:#d1fae5; border-color:#34d399; } .gu-acc button[disabled] { opacity:.5; }
    .tb { margin:8px 0 12px; border:1px solid var(--bd); border-radius:var(--r); padding:8px 10px; background:var(--s2); }
    .tb h4 { margin:0 0 4px; font-size:15px; } .tb .tb-per { font-size:12px; color:var(--mu); margin-bottom:6px; }
    .tb .tile.tb-ok { border-left:4px solid var(--ok); } .tb .tile.tb-aviso { border-left:4px solid var(--warn); } .tb .tile.tb-alerta { border-left:4px solid var(--err); }
    .tb .tile small { display:block; } .tb .tile .tb-est { font-size:11px; font-weight:bold; color:var(--mu); }
    .tb-fila { display:grid; grid-template-columns:minmax(70px,34%) 1fr auto; gap:8px; align-items:center; font-size:13px; margin:5px 0; }
    .tb-pista { background:var(--s3); border-radius:6px; height:10px; overflow:hidden; } .tb-relleno { background:var(--a); height:100%; border-radius:6px; }
    .tb-hall { list-style:none; margin:4px 0; padding:0; } .tb-hall li { display:flex; gap:8px; margin:5px 0; font-size:13.5px; line-height:1.35; }
    .tb-hall .tb-ico { flex:0 0 auto; font-weight:bold; min-width:1.3em; text-align:center; }
    .tb-hip { display:inline-block; font-size:11px; font-weight:bold; padding:1px 7px; border-radius:10px; background:var(--s3); color:var(--tx); border:1px dashed var(--mu); margin-right:4px; }
    .tb .meta { font-size:12px; color:var(--mu); }
    .set-titulo { margin:14px 0 2px; font-size:13px; font-weight:bold; color:var(--a); text-transform:uppercase; letter-spacing:.6px; }
    .aviso { font-size:13px; color:var(--mu); margin:6px 0; }
    .estado-ok { color:var(--ok); font-weight:bold; }
    pre { background:#080a12; color:#cbd5e1; padding:12px; border-radius:var(--r2); white-space:pre-wrap; overflow-wrap:anywhere; height:150px; overflow-y:auto; font-size:12px; font-family:monospace; margin:0; border:1px solid var(--bd); }
    input, select, textarea { width:100%; padding:11px; margin:4px 0 10px; border:1px solid var(--bd); border-radius:var(--r2); font-size:16px; background:var(--s2); color:var(--tx); font-family:inherit; }
    input::placeholder, textarea::placeholder { color:var(--mu); }
    input[type=checkbox], input[type=radio] { accent-color:var(--p); }
    .lista-sel .caja { text-align:left; background:var(--s2); color:var(--tx); font-weight:normal; font-size:15px; border:1px solid var(--bd); border-radius:var(--r2);
                       padding:11px; margin:4px 0 10px; width:100%; display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .lista-sel .caja::after { content:' ▾'; float:right; }
    .lista-sel .panel { max-height:260px; overflow-y:auto; border:1px solid var(--bd); border-radius:var(--r2); background:var(--s2); margin:-6px 0 10px; }
    .lista-sel .item { font-size:var(--fuente-lista); line-height:1.3; padding:10px; border-bottom:1px solid var(--bd); cursor:pointer; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .lista-sel .item:hover, .lista-sel .item.sel { background:var(--s3); }

    @font-face { font-family:'CarlitoPM'; font-weight:400; src:url(data:font/woff2;base64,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) format('woff2'); }
    @font-face { font-family:'CarlitoPM'; font-weight:700; src:url(data:font/woff2;base64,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) format('woff2'); }
    .grupo { border-top:1px solid var(--bd); padding-top:12px; margin-top:12px; }
    .grupo label { font-size:13px; font-weight:bold; color:var(--a); letter-spacing:.4px; }
    label { color:var(--mu); font-size:14px; }
    .botones { display:flex; gap:8px; }
    .botones button { margin-bottom:0; }
    #visor-pdf canvas { display:block; width:100%; margin:0 0 8px; border:1px solid var(--bd); border-radius:var(--r2); background:#fff; }
    #lista-selector { max-height:220px; overflow-y:auto; border:1px solid var(--bd); border-radius:var(--r2); padding:8px; background:var(--s2); }
    .badge-uso { display:inline-block; font-size:12px; font-weight:700; padding:1px 7px; border-radius:10px; background:var(--s3,#e8eef5); color:var(--tx); margin-left:4px; white-space:nowrap; }
    #lista-selector label { display:block; font-size:15px; margin-bottom:8px; cursor:pointer; color:var(--tx); }
    #lista-selector input { width:auto; margin:0 6px 0 0; }
    .set-card { border:1px solid var(--bd); border-radius:var(--r); padding:12px; margin:10px 0; background:var(--s2); }
    .set-card.activo { border-color:var(--a); background:var(--s3); }
    .set-card .set-nombre { font-weight:bold; margin:0 0 6px; }
    .cancion-fila { display:flex; align-items:center; gap:8px; padding:8px 0; border-bottom:1px solid var(--bd); }
    .cancion-fila .pos { width:22px; text-align:center; font-weight:bold; color:var(--a); }
    .cancion-fila .nombre { flex:1; font-size:15px; }
    .nota-in { width:100%; margin-top:4px; padding:8px; font-size:14px; border:1px dashed var(--mu); border-radius:var(--r2); background:var(--s2); }
    .nota-ev { display:inline-block; margin-left:6px; padding:1px 8px; font-size:12px; font-weight:bold; color:#3a2a00; background:var(--warn); border-radius:10px; vertical-align:middle; }
    .cancion-fila .meta { font-size:12px; color:var(--mu); display:block; margin-top:1px; }
    .mov { display:flex; gap:4px; }
    .mov button { width:44px; height:44px; padding:0; margin:0; font-size:16px; }
    .fila.usada { background:var(--s3); border-left:4px solid var(--a); padding-left:8px; }
    .badge-usada { color:var(--warn); font-weight:bold; }
    .tabla-mini { width:100%; border-collapse:collapse; font-size:14px; margin:6px 0 10px; }
    .tabla-mini th, .tabla-mini td { border:1px solid var(--bd); padding:6px 8px; text-align:left; vertical-align:top; }
    .tabla-mini th { background:var(--s2); color:var(--a); }
    .tabla-mini td.num, .tabla-mini th.num { text-align:center; }
    .tabla-scroll { overflow-x:auto; }
    .ins { display:inline-block; font-size:12px; font-weight:bold; border-radius:10px; padding:2px 9px; margin-left:4px; background:var(--s3); color:var(--tx); white-space:nowrap; }
    .ins.reemplazo { background:var(--warn); color:#3a2a00; } .ins.alerta { background:#9f1239; color:#ffe4e6; } .ins.ok { background:#065f46; color:#d1fae5; }
    .pres-ev { display:block; font-size:13px; color:var(--mu); margin-top:2px; }
    .fr-fila { display:flex; gap:6px; align-items:center; } .fr-fila select { flex:1; margin:0 0 6px; } .fr-fila input { width:70px; margin:0 0 6px; } .fr-fila button { width:44px; margin:0 0 6px; padding:8px 0; }
    .pos-lista { display:inline-block; width:22px; color:var(--a); font-weight:bold; }
    .oculto { display:none !important; }
    table.fq { border-collapse:separate; border-spacing:0; font-size:13px; }
    table.fq th, table.fq td { border-bottom:1px solid var(--bd); border-right:1px solid var(--bd); padding:4px 6px; text-align:center; background:var(--s); }
    table.fq thead th { position:sticky; top:0; z-index:2; background:var(--s2); }
    table.fq .fq-c1 { position:sticky; left:0; z-index:1; text-align:left; min-width:150px; max-width:190px; white-space:normal; background:var(--s); font-weight:600; }
    table.fq thead .fq-c1 { z-index:3; background:var(--s2); }
    table.fq th.fq-ev { height:74px; min-width:26px; padding:2px; } table.fq th.fq-ev span { writing-mode:vertical-rl; transform:rotate(180deg); font-size:12px; white-space:nowrap; }
    table.fq .fq-prox { background:#3b3200 !important; }
    table.fq td.fq-si { background:#12365a; color:#7dd3fc; font-weight:700; }
    table.fq .fq-0 { color:var(--mu); } table.fq .fq-1 { background:#064e3b; font-weight:700; } table.fq .fq-2 { background:#5b4300; font-weight:700; } table.fq .fq-3 { background:#7f1d1d; font-weight:700; }
    :focus-visible { outline:3px solid var(--a); outline-offset:2px; }
    .lista-sel .item:focus { background:var(--s3); outline:2px solid var(--a); outline-offset:-2px; }
    details summary { cursor:pointer; font-size:13px; color:var(--mu); margin-bottom:6px; }
    a { color:var(--a); }
    @media (prefers-reduced-motion: reduce) { * { animation:none !important; transition:none !important; scroll-behavior:auto !important; } }

    /* ---- Inicio ---- */
    .inicio-hola { display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px; }
    .inicio-hola small { color:var(--mu); display:block; font-size:13px; }
    .inicio-hola b { font-family:var(--fh); font-size:26px; line-height:1.1; }
    .avatar { width:46px; height:46px; border-radius:50%; background:var(--p); color:var(--onp); display:grid; place-items:center; font-weight:bold; flex:none; }
    .hero { background:radial-gradient(circle at 85% 0%, #7c5cff 0%, #2b1d6b 48%, #12142a 100%); color:#fff; border-radius:var(--r); padding:18px; box-shadow:var(--sh); margin-bottom:12px; }
    .hero small { color:#d9d3ff; font-size:12px; letter-spacing:.6px; text-transform:uppercase; display:block; }
    .hero h4 { font-family:var(--fh); font-size:26px; margin:6px 0 4px; line-height:1.15; }
    .hero p { margin:0 0 10px; color:#e6e2ff; font-size:14px; }
    .hero .botones { flex-wrap:wrap; }
    .hero .botones button { flex:1; min-width:140px; }
    .chip { display:inline-block; background:var(--s3); color:var(--tx); border-radius:20px; padding:3px 11px; font-size:13px; font-weight:bold; }
    .chip.ok { background:#065f46; color:#d1fae5; } .chip.pend { background:var(--warn); color:#3a2a00; } .chip.no { background:#9f1239; color:#ffe4e6; }
    .menu-tit { margin:16px 2px 8px; font-weight:bold; font-size:13px; letter-spacing:.8px; text-transform:uppercase; color:var(--mu); }
    .menu-grid { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
    .menu-grid button { margin:0; min-height:64px; text-align:left; display:flex; align-items:center; }
    .menu-grid .ancho { grid-column:1 / -1; }
    /* ---- Barra inferior ---- */
    #tabbar { position:fixed; left:0; right:0; bottom:0; z-index:40; display:flex; justify-content:center; background:var(--s); border-top:1px solid var(--bd); padding:6px 8px calc(6px + env(safe-area-inset-bottom)); }
    #tabbar .tabs { width:100%; max-width:720px; display:flex; gap:4px; }
    #tabbar button.tab { flex:1; margin:0; min-height:58px; background:transparent; color:var(--mu); border-radius:12px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:2px; font-size:12px; padding:6px 2px; }
    #tabbar button.tab.on { color:var(--a); background:var(--s2); }
    #tabbar svg { width:24px; height:24px; }
    /* ---- Calentamientos ---- */
    .calent { border-top:1px solid var(--bd); margin-top:12px; padding-top:12px; }
    h4.sec-ens { margin:18px 0 6px; font-family:var(--fh); font-size:19px; color:var(--a); border-top:1px solid var(--bd); padding-top:12px; }
    #cal-loop.on { background:var(--p); color:var(--onp); }
    .calent h5 { margin:0 0 4px; font-family:var(--fh); font-size:19px; }
    .guia-paso { border-left:3px solid var(--p); padding:2px 0 2px 12px; margin:14px 0; }
    .guia-paso h4 { margin:0 0 6px; font-size:16px; } .guia-paso ol, .guia-paso ul { margin:6px 0 6px 18px; padding:0; font-size:14px; line-height:1.45; }
    .guia-paso details { background:var(--s2); border-radius:var(--r); padding:8px 12px; margin:8px 0; } .guia-paso summary { cursor:pointer; font-weight:bold; }
    .seg-tabla { width:100%; border-collapse:collapse; font-size:13px; } .seg-tabla th, .seg-tabla td { padding:6px 8px; border-bottom:1px solid var(--bd); text-align:left; vertical-align:top; } .seg-tabla th { color:var(--mu); font-weight:600; font-size:12px; } .seg-tabla td.n { text-align:right; font-variant-numeric:tabular-nums; } .seg-scroll { overflow-x:auto; -webkit-overflow-scrolling:touch; }
    .guia-fila { display:flex; gap:8px; align-items:center; justify-content:space-between; flex-wrap:wrap; padding:8px 0; border-bottom:1px solid var(--s3); }
    .guia-fila label { display:flex; gap:8px; align-items:center; flex:1; min-width:150px; } .guia-fila input[type=checkbox] { width:22px; height:22px; flex:none; }
    .seg { display:flex; background:var(--s2); border-radius:var(--r); padding:4px; gap:2px; margin:8px 0; flex-wrap:wrap; }
    .seg button { flex:1; min-width:70px; margin:0; min-height:44px; padding:8px 4px; background:transparent; color:var(--mu); font-size:13px; border-radius:calc(var(--r) - 4px); }
    .seg button.on { background:var(--p); color:var(--onp); }
    .calent-player { display:flex; align-items:center; gap:12px; background:var(--s2); border:1px solid var(--bd); border-radius:var(--r); padding:12px; }
    .calent-player .info { flex:1; min-width:0; } .calent-player .info b { display:block; overflow-wrap:anywhere; }
    .calent-player .info span { font-size:13px; color:var(--mu); }
    .calent-player button { width:auto; min-width:90px; margin:0; }
    .calent audio { width:100%; margin-top:8px; }
    .calent-lista { margin-top:8px; display:flex; flex-direction:column; gap:6px; }
    .calent-lista button { margin:0; text-align:left; background:var(--s2); color:var(--tx); border:1px solid var(--bd); font-weight:normal; }
    .calent-lista button.on { border-color:var(--a); background:var(--s3); }
    .cal-chk { display:flex; align-items:center; gap:8px; padding:6px 0; font-size:15px; color:var(--tx); margin:0; }
    .cal-chk input { width:auto; margin:0; min-height:0; }
    button.tiles { width:100%; display:grid; grid-template-columns:repeat(3,1fr); gap:8px; background:transparent; padding:0; margin:0 0 12px; min-height:0; text-align:left; font-weight:normal; color:var(--tx); }
    .tile { background:var(--s); border:1px solid var(--bd); border-radius:var(--r); padding:10px 12px; display:block; }
    .tile small { display:block; color:var(--mu); font-size:12px; }
    .tile b { display:block; font-family:var(--fh); font-size:24px; line-height:1.2; }
    .tile i { display:block; font-style:normal; color:var(--mu); font-size:12px; }
    .tiles2 { display:grid; grid-template-columns:1fr 1fr; gap:10px; margin:10px 0; }
    .tiles2 .tile b { font-size:28px; }
    .barra { height:8px; border-radius:4px; background:var(--s3); overflow:hidden; } .barra span { display:block; height:100%; background:var(--a); }
    .as-fila { padding:10px 0; border-bottom:1px solid var(--bd); }
    .as-fila .seg { margin:6px 0 0; }
    .seg button.on.a { background:#065f46; color:#d1fae5; } .seg button.on.f { background:#9f1239; color:#ffe4e6; } .seg button.on.e { background:#92400e; color:#fef3c7; }
    .dis { opacity:.55; pointer-events:none; }
    .cal-vwrap { position:relative; margin-top:8px; }
    .cal-vwrap .cal-video { margin-top:0; }
    .cal-cargando { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; text-align:center; padding:10px; border-radius:var(--r); background:#000 center/cover no-repeat; color:#fff; font-size:14px; font-weight:700; text-shadow:0 1px 4px #000; z-index:2; pointer-events:none; }
    .cal-vwrap .oculto { display:none; }
    .cal-video { width:100%; aspect-ratio:16/9; border:0; border-radius:var(--r); margin-top:8px; background:#000; display:block; }
  </style>
  <script src="https://accounts.google.com/gsi/client" async defer></script>
<style id="pm-colores">
/* Navegación por color (Pantone aprox.): 2728 C eventos · 354 C ensayo · 1585 C calentamientos · 2665 C estudio · 3125 C catálogo · 7548 C estadísticas · 7421 C administración · 7545 C inicio */
:root{--c-eventos:#0047BB;--c-ensayo:#00B140;--c-calent:#FF6A13;--c-estudio:#7D55C7;--c-catalogo:#00AEC7;--c-stats:#FFC72C;--c-admin:#651D32;--c-inicio:#425563;--sec:var(--c-inicio)}
body[data-sec="eventos"]{--sec:var(--c-eventos)}
body[data-sec="ensayo"]{--sec:var(--c-ensayo)}
body[data-sec="calent"]{--sec:var(--c-calent)}
body[data-sec="estudio"]{--sec:var(--c-estudio)}
body[data-sec="catalogo"]{--sec:var(--c-catalogo)}
body[data-sec="stats"]{--sec:var(--c-stats)}
body[data-sec="admin"]{--sec:var(--c-admin)}
body[data-sec="inicio"]{--sec:var(--c-inicio)}
.card{border-top:5px solid var(--sec)}
.card>h2::before{content:"";display:inline-block;width:11px;height:11px;border-radius:50%;background:var(--sec);margin-right:8px;box-shadow:0 0 0 2px rgba(255,255,255,.35)}
#tabbar button.tab.on{box-shadow:inset 0 4px 0 var(--sec)}
#tabbar button.tab[data-tab="eventos"]{border-bottom:3px solid var(--c-eventos)}#tabbar button.tab[data-tab="ensayo"]{border-bottom:3px solid var(--c-ensayo)}#tabbar button.tab[data-tab="lectura"]{border-bottom:3px solid var(--c-estudio)}#tabbar button.tab[data-tab="calentar"]{border-bottom:3px solid var(--c-calent)}
#btn-eventos,#btn-nuevo-evento,#btn-ensambles{border-left:6px solid var(--c-eventos)!important}
#btn-nuevo-ensayo,#btn-asistencia,#btn-lista-asist{border-left:6px solid var(--c-ensayo)!important}
#btn-calent{border-left:6px solid var(--c-calent)!important}
#btn-estudio{border-left:6px solid var(--c-estudio)!important}
#btn-frecuencia,#btn-clasif,#btn-sync-previa,#btn-sync-diag,#btn-actualizar{border-left:6px solid var(--c-catalogo)!important}
#btn-stats,#btn-tabgrupo{border-left:6px solid var(--c-stats)!important}
#btn-usuarios,#btn-correo,#btn-publicidad{border-left:6px solid var(--c-admin)!important}
.usr-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}
#btn-qr,#btn-reportes{border-left:6px solid var(--c-inicio)!important}
</style>
<style id="pm-lector">
#est-lector{position:fixed;inset:0;z-index:1000;background:#dfe3ea;color:#1c2740;font-size:14px;overflow:hidden}
#est-lector.oculto,#est-flota.oculto{display:none!important}
#est-lector button,#est-lector select,#est-lector input{font:inherit}
#est-lector button{cursor:pointer;border:1px solid #cdd6ea;background:#fff;color:#1c2740;border-radius:8px}
#est-lector button:hover:not(:disabled){border-color:#0047BB}#est-lector button:disabled{opacity:.35;cursor:default}
.lec-cen{position:absolute;inset:0;background:#dfe3ea}
#est-lector #est-area{position:absolute;inset:0;max-height:none!important;overflow:auto;display:flex;padding:4px;background:transparent;border-radius:0}
#est-lector #est-wrap{margin:auto;display:block;width:fit-content;box-shadow:0 2px 16px rgba(0,0,0,.3)}
.lec-z{position:absolute;top:0;bottom:0;z-index:5;cursor:pointer;-webkit-tap-highlight-color:transparent}
.lec-z.izq{left:0;width:34%}.lec-z.cen{left:34%;width:32%}.lec-z.der{right:0;width:34%}
.lec-z.izq:active{background:linear-gradient(90deg,rgba(0,71,187,.12),transparent)}.lec-z.der:active{background:linear-gradient(270deg,rgba(0,71,187,.12),transparent)}
#est-lector.anota .lec-z,#est-lector.zoomed .lec-z{pointer-events:none}
.lec-cen.sin-zonas .lec-z.izq,.lec-cen.sin-zonas .lec-z.der{pointer-events:none}
/* único botón flotante: abre y cierra el menú */
.lec-fab{position:absolute;top:10px;right:10px;z-index:60;width:44px;height:44px;border-radius:50%!important;background:rgba(255,255,255,.88)!important;box-shadow:0 2px 10px rgba(0,0,0,.3);font-size:20px;opacity:.8;padding:0}
#est-lector.abre-izq .lec-fab{opacity:1;background:#0047BB!important;color:#fff!important;border-color:#0047BB!important}
/* indicador y aviso: translúcidos, dejan ver la partitura */
.lec-chip{position:absolute;left:50%;bottom:4px;transform:translateX(-50%);z-index:6;background:rgba(10,47,108,.32);color:#fff;border-radius:10px;padding:1px 8px;font-size:11px;pointer-events:none;white-space:nowrap}
.lec-aviso{position:absolute;left:50%;bottom:9%;transform:translateX(-50%);z-index:35;background:rgba(10,47,108,.14);color:rgba(10,47,108,.62);text-shadow:0 0 3px rgba(255,255,255,.9);border-radius:14px;padding:6px 18px;font-size:26px;font-weight:800;text-align:center;max-width:86vw;opacity:0;pointer-events:none}
.lec-aviso.v{animation:lecfade 1s ease-out forwards}
/* La navegación lateral sigue disponible también con el panel Sonoro abierto. */
#son-panel{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);z-index:40;width:min(96%,720px);box-sizing:border-box;background:rgba(10,47,108,.96);color:#fff;border-radius:12px;padding:8px 10px;box-shadow:0 4px 18px rgba(0,0,0,.35);font-size:14px}
#son-panel .son-cant{font-size:12px;flex:1 1 100%;min-height:15px}#son-panel .son-cant.bien{color:#86efac}#son-panel .son-cant.mal{color:#fdba74}
#son-panel .son-f{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:2px 0}
#son-panel button{width:auto;min-width:0;margin:0;background:#fff;color:#0a2f6c;border:0;border-radius:8px;padding:6px 12px;font-weight:700;font-size:14px}
#son-panel #son-x,#son-panel #son-min{background:transparent;color:#fff;font-size:18px;padding:0 6px}#son-panel #son-min{margin-left:auto}#son-panel.min{width:auto;padding:5px 8px}#son-panel.min .son-f:not(:first-child),#son-panel.min .son-t{display:none}#son-panel input[type=checkbox]{width:auto}#son-panel button{white-space:nowrap}#son-panel{max-height:52vh;overflow:auto}#son-ruta{font-size:12px;line-height:1.35;max-height:110px;overflow:auto;width:100%}#son-ruta:empty{display:none}#son-panel.min #son-ruta{display:none}#son-panel .son-f:first-child{flex-wrap:nowrap}#son-panel.min .son-f:first-child{gap:8px}@media(max-width:520px){#son-panel .son-tx{display:none}}
#son-panel label{display:flex;align-items:center;gap:4px;font-size:13px}
#son-panel select,#son-panel input{width:auto;min-width:0;max-width:150px;font-size:14px;padding:3px 5px;border-radius:6px;border:0}
#son-panel input[type=number]{width:60px}
#son-panel .son-tag{background:#ffb300;color:#000;border-radius:6px;padding:0 6px;font-size:11px;font-weight:700}
#son-panel #son-info{font-size:12px;opacity:.95;flex:1 1 100%}

#est-lector .lec-undo{position:absolute;left:50%;right:auto;bottom:24%;transform:translateX(-50%);z-index:36;width:auto;min-width:0;max-width:80%;margin:0;background:#0a2f6c;color:#fff;border:0;border-radius:18px;padding:9px 20px;font-size:16px;font-weight:700;box-shadow:0 2px 10px rgba(0,0,0,.3)}
@keyframes lecfade{0%{opacity:1}30%{opacity:1}100%{opacity:0}}
#est-aviso{position:absolute;left:8px;bottom:24px;z-index:6;color:#b45309;font-size:13px;background:rgba(255,255,255,.9);border-radius:8px;padding:0 6px}#est-aviso:empty{display:none}
/* menú */
.lec-izq{position:absolute;top:0;bottom:0;left:0;z-index:40;width:min(340px,86vw);background:#fff;display:flex;flex-direction:column;box-shadow:0 0 30px rgba(0,0,0,.35);transform:translateX(-105%);transition:transform .18s;overflow-y:auto;padding-bottom:10px}
#est-lector.abre-izq .lec-izq{transform:none}
.lec-ph{background:#0A2F6C;color:#fff;font-weight:700;padding:10px 12px;display:flex;justify-content:space-between;align-items:baseline;gap:8px;position:sticky;top:0;z-index:2}.lec-ph small{font-weight:400;opacity:.85}
.lec-sec{padding:0 10px}
.lec-h{font-size:11px;font-weight:700;color:#4a5878;text-transform:uppercase;letter-spacing:.4px;margin:10px 0 4px}
.lec-tools{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
.lt{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:46px;padding:4px 2px;line-height:1.1;border:1px solid transparent!important;background:transparent!important}
.lt i{font-style:normal;font-size:18px}.lt b{font-weight:500;font-size:10.5px}
.lt:hover:not(:disabled){background:#eef3ff!important}.lt.on{background:#0047BB!important;color:#fff!important}.lt.rojo{color:#DA291C!important}
.lec-fila{display:flex;align-items:center;gap:8px;padding:3px 0;font-size:12px;color:#4a5878}.lec-fila>span{width:62px;flex:0 0 auto}
.lec-fila input[type=range]{flex:1;min-width:0;accent-color:#0047BB}.lec-fila input[type=color]{width:34px;height:26px;border:0;padding:0;background:none}
.sw-c{width:20px!important;height:20px;min-width:20px!important;border-radius:50%!important;padding:0!important;border:2px solid #fff!important;box-shadow:0 0 0 1px #cdd6ea}
.lec-acc4{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;border-top:1px solid #eef1f7;margin-top:6px;padding-top:4px}
.lec-nav{display:flex;align-items:center;gap:3px;flex-wrap:wrap}
.ib{min-width:34px;height:34px;padding:0 6px;display:inline-flex;align-items:center;justify-content:center;font-size:16px;line-height:1}
.lec-pgin{width:38px;text-align:center;font-weight:700;padding:5px 2px;border:1px solid #cdd6ea;border-radius:8px;background:#fff;color:#0047BB}
.lec-tx{font-weight:700;color:#4a5878;font-size:13px}
.lec-sep{width:1px;height:22px;background:#dbe2f1;margin:0 3px}
.lec-izq select{width:100%;padding:6px 8px;border:1px solid #cdd6ea;border-radius:8px;background:#fff;color:#1c2740;font-size:13px}
#lec-lista{max-height:30vh;overflow:auto;margin-top:4px}
.lec-song{display:flex;gap:8px;align-items:center;width:100%;text-align:left;padding:7px 8px!important;margin:1px 0;border:0!important;background:transparent!important;font-size:14px;border-radius:6px!important}
.lec-song .n{font-weight:700;color:#0047BB;min-width:18px}.lec-song .t{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.lec-song.on{background:#dbe7ff!important;font-weight:700}
.lec-doc{padding:0 8px 6px 34px;font-size:12px;color:#4a5878}.lec-doc.oculto{display:none}.lec-doc select{margin-top:2px;padding:4px 6px}
.sw{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:5px 0;font-size:13px}
.sw input{-webkit-appearance:none;appearance:none;width:36px;height:20px;border-radius:10px;background:#cdd6ea;position:relative;flex:0 0 auto;cursor:pointer;margin:0;transition:background .15s}
.sw input::after{content:'';position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .15s;box-shadow:0 1px 2px rgba(0,0,0,.3)}
.sw input:checked{background:#0047BB}.sw input:checked::after{transform:translateX(16px)}
.lec-btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}.cb{padding:6px 10px;font-size:13px;display:inline-flex;align-items:center;gap:5px}
#est-flota{position:fixed;right:14px;bottom:14px;z-index:999;padding:12px 16px;border-radius:30px;border:0;background:#0047BB;color:#fff;font-weight:700;box-shadow:0 6px 20px rgba(0,0,0,.35);cursor:pointer}
body.leyendo #tabbar{display:none!important}
#vista-lista-asist .la-barra{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}
#vista-lista-asist .la-barra input,#vista-lista-asist .la-barra select{flex:1 1 150px;width:auto;margin:0;min-width:0}
#vista-lista-asist .la-cambios{font-size:13px;color:var(--mu)}
#vista-lista-asist .la-seg{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px}
#vista-lista-asist .la-seg button{width:auto;min-height:36px;padding:6px 12px;margin:0;font-size:14px}
#vista-lista-asist .la-seg button.on{background:var(--p);color:var(--onp)}
.la-scroll{overflow:auto;max-height:66vh;border:1px solid var(--bd);border-radius:10px;background:var(--s)}
table.la{border-collapse:separate;border-spacing:0;font-size:13px;min-width:100%}
table.la th,table.la td{border-bottom:1px solid var(--bd);padding:0;text-align:center;background:var(--s)}
table.la thead th{position:sticky;top:0;z-index:2;min-width:64px;padding:4px 2px;vertical-align:bottom;background:var(--s2)}
table.la th.nom,table.la td.nom{position:sticky;left:0;z-index:1;text-align:left;min-width:128px;max-width:170px;padding:6px 8px;background:var(--s2);border-right:1px solid var(--bd)}
table.la thead th.nom{z-index:3}
table.la td.nom b{display:block;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}table.la td.nom small{color:var(--mu);font-size:11px}
table.la th .d{font-weight:700}table.la th .n{font-weight:400;font-size:11px;color:var(--mu);max-width:78px;margin:0 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
table.la th button.col{width:auto;min-height:28px;padding:0 8px;margin:2px 0 0;font-size:13px;background:transparent;color:var(--tx);border:1px solid var(--bd);border-radius:6px}
table.la td.c label{display:flex;align-items:center;justify-content:center;min-height:40px;cursor:pointer;margin:0;position:relative}
table.la td.c input{width:22px;height:22px;margin:0;accent-color:var(--p)}
table.la td.c.auto label::after{content:'•';position:absolute;top:2px;right:8px;color:var(--ok,#22c55e);font-size:16px;line-height:1}
table.la td.c.cambio{background:rgba(124,92,255,.22)}
table.la td.c.dos{white-space:nowrap}table.la td.c.dos label{display:inline-flex;width:50%;min-height:40px;vertical-align:middle}table.la td.c.dos label.lx input{accent-color:var(--mu)}table.la th .sub{font-size:10px;color:var(--mu);display:flex;justify-content:space-around}
table.la th .alc{display:inline-block;font-size:10px;font-weight:800;border-radius:6px;padding:0 5px;margin:1px 0;background:rgba(120,140,255,.22);color:inherit}table.la th .alc.amb{background:rgba(70,200,150,.25)}
table.la td.c.nulo{color:var(--mu);opacity:.5}
table.la tfoot td{font-weight:700;background:var(--s2);position:sticky;bottom:0;padding:6px 2px}
#vista-elenco .el-barra{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}
#vista-elenco button{width:auto;min-height:36px;padding:6px 12px;margin:0;font-size:14px}
#vista-elenco .el-filtros{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}
#vista-elenco .el-filtros input[type=search]{flex:1 1 180px;width:auto;margin:0;min-width:0}
#vista-elenco .el-seg{display:flex;gap:3px;padding:3px;background:var(--s2);border:1px solid var(--bd);border-radius:10px}
#vista-elenco .el-seg button{background:transparent;color:var(--mu);border:0;padding:4px 10px;min-height:32px;font-size:13px}
#vista-elenco .el-seg button.on{background:var(--p);color:var(--onp)}
#vista-elenco .el-mas{display:flex;gap:6px}
#vista-elenco .el-lista{max-height:56vh;overflow:auto;border:1px solid var(--bd);border-radius:10px;background:var(--s)}
.el-m{border-bottom:1px solid var(--bd)}
.el-m.on{background:rgba(124,92,255,.14)}
.el-m label.el-chk{display:flex;align-items:center;gap:10px;min-height:44px;padding:6px 10px;margin:0;cursor:pointer}
.el-m input[type=checkbox]{width:22px;height:22px;margin:0;flex:none;accent-color:var(--p)}
.el-m .n{font-weight:600}.el-m small{margin-left:auto;color:var(--mu);font-size:12px;text-align:right}
.el-ed{display:flex;flex-wrap:wrap;gap:6px;padding:0 10px 8px 42px}
.el-ed select,.el-ed input,.el-g select,.el-g input{width:auto;flex:1 1 120px;min-width:0;min-height:36px;margin:0;padding:4px 6px;font-size:14px}
.el-g{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px;margin:6px 0;border:1px solid var(--bd);border-radius:10px;background:var(--s2)}
.el-g input[data-gf=nombre]{flex:2 1 170px}
.el-g button{background:transparent;border:1px solid var(--bd);color:var(--tx);padding:0 10px}
.el-vacio{display:block;padding:10px 12px;color:var(--mu);font-size:13px}
</style>

</head>
<body>

  <div class="header-container">
    <img id="logo" src="logo-palermo.png" alt="" style="height:112px;max-width:45vw;width:auto;object-fit:contain;" onerror="window.logoSiguiente?logoSiguiente(this):(this.style.display='none')">
    <div>
      <h2 style="margin:0;font-size:20px;">Palermo Music</h2>
      <span style="font-size:13px;color:var(--accent);">Sistema de Repertorios y Ensayo</span>
    </div>
  </div>

  <!-- Inicio de sesión -->
  <div class="card" style="text-align:center;">
    <div id="g_id_onload"
         data-client_id="397160158654-gtoftldvnl46amfdhbjucg844h5o4e2m.apps.googleusercontent.com"
         data-callback="manejarCredencial" data-auto_select="false"></div>
    <div class="g_id_signin" id="g-boton" data-type="standard" data-size="large" data-theme="outline"></div>
    <div id="estado-sesion" class="aviso" role="status" aria-live="polite">Inicie sesión con su cuenta de Google.</div>
    <button class="btn-primary btn-small oculto" id="btn-reintentar" type="button" style="margin-top:8px;">↻ Reintentar conexión</button>
    <button class="btn-secondary btn-small oculto" id="btn-modulo" style="margin-top:8px;">🔀 Cambiar de módulo</button>
    <button class="btn-secondary btn-small oculto" id="btn-salir" style="margin-top:8px;">Cerrar sesión</button>
  </div>

  <!-- Selector de módulos (solo si la persona pertenece a más de uno) -->
  <div class="card oculto" id="vista-modulos" style="text-align:center;">
    <h3>¿A qué módulo desea entrar?</h3>
    <div class="aviso">Cada módulo tiene sus propios repertorios, materiales, eventos, ensayos y registros. Puede cambiar de módulo cuando quiera.</div>
    <div id="mod-botones" class="botones" style="justify-content:center;"></div>
  </div>

  <div id="aviso-usuario" role="alert" class="card oculto" style="color:var(--err);font-size:14px;"></div>

  <!-- Inicio / menú principal -->
  <div class="oculto" id="menu">
    <div class="inicio-hola oculto"><div><small>Bienvenido</small><b id="ini-nombre"></b></div><div class="avatar" id="ini-avatar" aria-hidden="true"></div></div>
    <div class="hero" id="ini-hero">
      <small>Próximo evento</small>
      <h4 id="ini-ev-nombre">Buscando…</h4>
      <p id="ini-ev-detalle"></p>
      <div class="botones">
        <button class="btn-accent oculto" id="ini-confirmar" type="button">✔ Confirmar mi participación</button>
        <button class="btn-secondary oculto" id="ini-ver" type="button">Ver repertorio y voces del ensamble</button>
        <button class="btn-primary oculto" id="ini-guia" type="button">🧭 Guía de preparación</button>
      </div>
    </div>
    <div class="hero ens oculto" id="ini-hero-ens">
      <small>Próximo ensayo</small>
      <h4 id="ini-en-nombre"></h4>
      <p id="ini-en-detalle"></p>
      <div class="botones" id="ini-en-botones"></div>
    </div>
    <div class="aviso oculto" id="ini-ensayos"></div>
    <div class="card cld" id="cld">
      <button class="cld-cab" id="cld-cab" type="button" aria-expanded="false" aria-controls="cld-cuerpo"><span>🗓 Calendario de música</span><small id="cld-sub">Toque para ver</small><i aria-hidden="true">▾</i></button>
      <div id="cld-cuerpo" class="oculto">
        <div class="cld-barra">
          <button class="btn-secondary btn-small" id="cld-ant" type="button" aria-label="Anterior">‹</button>
          <button class="btn-secondary btn-small" id="cld-hoy" type="button">Hoy</button>
          <button class="btn-secondary btn-small" id="cld-sig" type="button" aria-label="Siguiente">›</button>
          <button class="btn-accent btn-small" id="cld-act" type="button" title="Traer de Google Calendar la última actualización (hoy y los 7 días siguientes)">🔄 Actualizar</button>
          <b id="cld-rango"></b>
          <span class="cld-modos" role="group" aria-label="Vista"><button type="button" data-modo="dia" aria-pressed="true">Día</button><button type="button" data-modo="semana" aria-pressed="false">Semana</button><button type="button" data-modo="agenda" aria-pressed="false">15 días</button></span>
        </div>
        <div id="cld-aviso"></div>
        <div id="cld-lista"></div>
        <div id="cld-detalle" class="oculto"></div>
      </div>
    </div>
    <div class="menu-tit oculto">Accesos</div>
    <div class="menu-grid oculto">
      <button class="btn-accent" id="btn-biblioteca">🎧 Práctica personal</button>
      <button class="btn-primary" id="btn-eventos">📅 Eventos Programados y Repertorio</button>
      <button class="btn-primary oculto" id="btn-estudio" type="button">🎼 Estudio Musical</button>   <!-- v6.1.2: fuera de la superficie (su función vive en la pestaña Partituras de la barra inferior) -->
    </div>
    <div id="bloque-mas">
      <div class="menu-tit">Para ti</div>
      <div class="menu-grid" id="grid-parati">
        <button class="btn-primary" id="btn-stats" type="button">📈 Mi estadística personal</button>
        <button class="btn-secondary" id="btn-frecuencia" type="button">📊 Frecuencia de cantos e histórico</button>
        <button class="btn-secondary" id="btn-qr" type="button">📶 QR de la red Wi-Fi</button>
        <button class="btn-secondary" id="btn-reportes" type="button">💬 Tu opinión <span id="ins-opinion" class="insignia oculto" aria-live="polite"></span></button>
      </div>
      <div class="menu-tit oculto">Entrenamiento vocal</div>
      <div class="menu-grid oculto" id="grid-entren">
        <button class="btn-accent" id="btn-calent-lib" type="button">🎙 Calentamientos</button>
      </div>
      <div class="menu-tit">Programación</div>
      <div class="menu-grid" id="grid-prog">
        <button class="btn-secondary oculto" id="btn-nuevo-evento" data-rol="programa">🗓 Eventos: crear, modificar y eliminar</button>
        <button class="btn-secondary oculto" id="btn-nuevo-ensayo" data-rol="programa">🗓 Ensayos: crear, modificar y eliminar</button>
        <button class="btn-secondary oculto" id="btn-ensambles" data-rol="montaje">🎼 Ensambles (esquemas de montaje)</button>
        <button class="btn-secondary oculto" id="btn-calent" data-rol="programa">🎙 Gestionar calentamientos (cargar y archivar)</button>
        <button class="btn-secondary oculto" id="btn-asistencia" data-rol="programa">✅ Informe de asistencia</button>
        <button class="btn-secondary oculto" id="btn-lista-asist" data-rol="asistencia">📝 Lista de asistencia (marcar por fecha)</button>
        <button class="btn-secondary oculto" id="btn-clasif" data-rol="programa">🏷️ Clasificar repertorio (propósito y energía)</button>
        <button class="btn-secondary oculto" id="btn-tabgrupo" data-rol="programa">📊 Tablero de la agrupación y de cada integrante</button>
      </div>
      <div class="menu-tit">Administración</div>
      <div class="menu-grid" id="grid-admin">
        <button class="btn-dark oculto" id="btn-sync" data-rol="sync">🔄 Sincronizar Catálogo de Recursos</button>
        <button class="btn-dark oculto" id="btn-actualizar" data-rol="programa">🔄 Actualizar contenido (Drive)</button>
        <div id="actualizar-res" class="aviso oculto" style="text-align:left;"></div>
        <button class="btn-secondary oculto" id="btn-sync-previa" data-rol="sync">🔎 Vista previa de la sincronización (no cambia nada)</button>
        <button class="btn-secondary oculto" id="btn-sync-diag" data-rol="sync">🩺 Diagnóstico del catálogo (pestañas, columnas y carpeta de Drive)</button>
        <button class="btn-secondary oculto" id="btn-publicidad" data-rol="publicidad">🖼️ Subir publicidad</button>
        <button class="btn-primary oculto" id="btn-usuarios" data-rol="gestionar">👥 Usuarios</button>
        <button class="btn-primary oculto" id="btn-seguimiento" data-rol="gestionar">📋 Seguimiento de participación (W1 / W2)</button>
        <button class="btn-secondary oculto" id="btn-rendimiento" data-rol="gestionar" type="button">⏱ Rendimiento de esta sesión</button>
        <button class="btn-secondary oculto" id="btn-guia-toggle" data-rol="admin" type="button">🧭 Guía de preparación</button>
        <button class="btn-secondary oculto" id="btn-correo" data-rol="admin">✉️ Correo remitente</button>
      </div>
    </div>
  </div>

  <!-- Calentamientos (gestión) -->
  <div class="card oculto" id="vista-calent">
    <h3>🎙 Calentamientos vocales</h3>
    <div class="aviso">Suba los <b>MP3</b> (máximo 8 MB) o los <b>videos</b> (MP4, MOV o WEBM, de cualquier tamaño) a la carpeta de Drive, dentro de la subcarpeta de cada grupo, y pulse «Sincronizar». Los videos se comparten con «cualquier persona con el enlace»; el enlace solo se entrega a quien confirmó su participación.</div>
    <div class="botones" id="cal-admin-btns">
      <button class="btn-secondary btn-small" id="cal-preparar" type="button">📁 Crear / abrir carpeta</button>
      <button class="btn-primary btn-small" id="cal-sincronizar" type="button">🔄 Sincronizar calentamientos</button>
    </div>
    <div class="aviso" id="cal-aviso"></div>
    <div class="grupo" id="cal-enlace-bloque">
      <label for="cal-en-titulo"><b>Agregar un video por enlace</b></label>
      <input type="text" id="cal-en-titulo" maxlength="80" placeholder="Título del ejercicio">
      <select id="cal-en-grupo"><option>Sopranos</option><option>Contraltos</option><option>Tenores</option><option>Bajos</option><option>General</option><option>Gramática musical</option></select>
      <input type="url" id="cal-en-url" maxlength="300" placeholder="Enlace de YouTube (video «no listado») o de Drive">
      <button class="btn-secondary btn-small" id="cal-en-add" type="button">➕ Agregar video</button>
      <div class="aviso">Solo se admiten enlaces de YouTube o de Google Drive. Un video «no listado» no aparece en búsquedas, pero quien tenga el enlace puede verlo.</div>
    </div>
    <div id="cal-lista"></div>
  </div>

  <!-- Calentamientos (para todos: solo reproducir) -->
  <div class="card oculto" id="vista-calent-lib">
    <h3>🎙 Calentamientos y técnica vocal</h3>
    <div class="aviso">Ejercicios de tu grupo de voces, en audio o video. Puedes repetirlos sin parar con «Repetir».</div>
    <div id="lib-calent"></div>
  </div>

  <!-- Reportes, ideas y solicitudes -->
  <div class="card oculto" id="vista-qr">
    <h3>📶 QR de la red Wi-Fi</h3>
    <div id="qr-visor"></div>
    <div class="aviso"><b>Cómo conectarte:</b> con la cámara de <b>otro</b> celular, apunta al QR y toca el aviso que aparece. Si el QR está en <b>este mismo</b> celular: toca la imagen para ampliarla, mantenla presionada para guardarla y ábrela con Google Lens (Android) o con la app Fotos (iPhone); según el modelo, el celular ofrecerá conectarse a la red.</div>
    <div id="qr-admin" class="oculto">
      <div class="set-titulo">Administrador: publicar un QR nuevo</div>
      <label for="qr-archivo"><b>Imagen del QR</b> (PNG o JPG)</label>
      <input type="file" id="qr-archivo" accept="image/*">
      <label for="qr-red"><b>Nombre de la red</b> (opcional)</label>
      <input type="text" id="qr-red" maxlength="60" placeholder="Ej: Palermo_Músicos">
      <label for="qr-nota"><b>Nota para los integrantes</b> (opcional)</label>
      <textarea id="qr-nota" rows="2" maxlength="300" placeholder="Ej: Solo para el equipo de alabanza"></textarea>
      <div class="botones"><button class="btn-primary" id="qr-subir" type="button">📤 Publicar / reemplazar QR</button><button class="btn-secondary" id="qr-quitar" type="button">🗑 Retirar QR</button></div>
      <div class="aviso" id="qr-msg"></div>
    </div>
  </div>

  <div id="qr-zoom" class="oculto" style="position:fixed;inset:0;z-index:50;background:#fff;display:flex;align-items:center;justify-content:center;padding:12px;"><img id="qr-zoom-img" alt="QR de la red Wi-Fi" style="max-width:100%;max-height:100%;"></div>

  <div class="card oculto" id="vista-reportes">
    <h3>💬 Tu opinión</h3>
    <div class="aviso">Cuéntanos un <b>fallo</b> que encontraste o una <b>sugerencia</b> para mejorar la app. La revisan los administradores y aquí verás en qué estado va tu reporte.</div>
    <label for="rp-tipo">¿Qué quieres enviar?</label>
    <select id="rp-tipo"><option value="Falla o error">Fallo (algo no funciona o es confuso)</option><option value="Sugerencia">Sugerencia (una mejora o idea)</option></select>
    <label for="rp-seccion">¿En qué parte de la app?</label>
    <select id="rp-seccion"><option>Inicio</option><option>Eventos</option><option>Repertorio</option><option>Ensayo</option><option>Calentamientos</option><option>Estadísticas</option><option>Asistencia</option><option>Usuarios</option><option selected>Otra</option></select>
    <label for="rp-asunto">Asunto</label>
    <input type="text" id="rp-asunto" maxlength="100" placeholder="Ej.: No suena el audio del canto 2">
    <label for="rp-detalle">Detalle</label>
    <textarea id="rp-detalle" rows="5" maxlength="1500" placeholder="Si es una falla: ¿qué estabas haciendo y qué esperabas que pasara? No escribas contraseñas."></textarea>
    <button class="btn-primary" id="rp-enviar" type="button">Enviar</button>
    <div class="aviso" id="rp-msg" aria-live="polite"></div>
    <div class="set-titulo">Mis reportes</div>
    <div id="rp-mios"></div>
    <div id="rp-admin" class="oculto">
      <div class="set-titulo">Reportes recibidos (administradores y programadores)</div>
      <select id="rp-filtro"><option value="">Todos los estados</option><option>Nuevo</option><option>Recibido</option><option>En revisión</option><option>Resuelto</option><option>Descartado</option></select>
      <div id="tb-opinion"></div>
      <div id="rp-lista"></div>
    </div>
  </div>

  <!-- Mis estadísticas -->
  <div class="card oculto" id="vista-stats">
    <h3>📈 Mis estadísticas personales</h3>
    <div class="botones" style="align-items:center;">
      <button class="btn-secondary btn-small" id="st-prev" type="button" aria-label="Mes anterior">‹</button>
      <b id="st-mes" style="flex:1;text-align:center;"></b>
      <button class="btn-secondary btn-small" id="st-sig" type="button" aria-label="Mes siguiente">›</button>
    </div>
    <div id="tb-persona"></div>
    <div id="st-contenido"></div>
  </div>

  <!-- Tomar asistencia -->
  <div class="card oculto" id="vista-asistencia">
    <h3 id="as-titulo">Asistencia</h3>
    <div class="aviso" id="as-sub"></div>
    <div class="botones">
      <button class="btn-secondary btn-small" id="as-todos" type="button">Marcar a todos «Asistió»</button>
      <button class="btn-secondary btn-small" id="as-limpiar" type="button">Limpiar marcas</button>
    </div>
    <div id="as-lista"></div>
    <div class="aviso" id="as-resumen"></div>
    <div class="botones">
      <button class="btn-primary" id="as-guardar" type="button">Guardar asistencia</button>
      <button class="btn-secondary" id="as-volver" type="button">← Volver</button>
    </div>
  </div>

  <!-- Informe de asistencia -->
  <div class="card oculto" id="vista-gestor-act">
    <h3 id="ga-titulo">Eventos</h3>
    <div class="aviso" id="ga-aviso"></div>
    <button class="btn-primary" id="ga-crear" type="button">➕ Crear</button>
    <div id="ga-lista"></div>
  </div>

  <div class="card oculto" id="vista-clasif">
    <style>
      .cl-wrap{overflow:auto;max-height:68vh;border:1px solid var(--bd);border-radius:10px;margin-top:8px}
      .cl-tabla{border-collapse:separate;border-spacing:0;width:100%;min-width:640px;font-size:14px}
      .cl-tabla th,.cl-tabla td{border-bottom:1px solid var(--bd);border-right:1px solid var(--bd);padding:6px 4px;text-align:center;background:var(--s)}
      .cl-tabla thead th{position:sticky;top:0;z-index:2;background:var(--s3);color:var(--tx);font-size:13px}
      .cl-tabla th.cl-t,.cl-tabla td.cl-t{position:sticky;left:0;z-index:1;text-align:left;min-width:150px;max-width:210px;background:var(--s2)}
      .cl-tabla thead th.cl-t{z-index:3;background:var(--s3)}
      .cl-tabla th.cl-p{height:118px;width:44px;padding:4px 2px}
      .cl-tabla th.cl-p span{display:inline-block;writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap}
      .cl-tabla .cl-u{width:56px;color:var(--mu);font-size:12px}
      .cl-tabla .cl-e{width:64px}
      .cl-tabla input[type=checkbox]{width:20px;height:20px;margin:0;accent-color:var(--c-catalogo,#00AEC7);cursor:pointer}
      .cl-tabla input[type=number]{width:48px;margin:0;padding:5px 2px;text-align:center;font-size:15px}
      .cl-tabla tr.cl-pend td.cl-t{box-shadow:inset 5px 0 0 #FFC72C}
      .cl-tabla tr:hover td{filter:brightness(1.12)}
    </style>
    <h3>🏷️ Clasificación del repertorio</h3>
    <div class="aviso">Marque con ✔ los <b>propósitos</b> de cada canto y escriba su <b>energía</b> (1 muy baja · 2 baja · 3 moderada · 4 alta · 5 muy alta). Cada cambio se guarda al instante y sirve para todos los eventos. La barra amarilla marca los cantos sin clasificar: nada se asume.</div>
    <div id="cl-resumen" class="aviso"></div>
    <input type="search" id="cl-buscar" placeholder="Buscar canción…" autocomplete="off">
    <div class="botones">
      <select id="cl-f-prop" aria-label="Filtrar por propósito" style="margin:0;"></select>
      <select id="cl-f-ene" aria-label="Filtrar por energía" style="margin:0;"></select>
      <select id="cl-orden" aria-label="Ordenar" style="margin:0;">
        <option value="titulo">Orden: título</option><option value="ene-asc">Energía ↑</option><option value="ene-desc">Energía ↓</option>
        <option value="uso-asc">Uso 60 días ↑</option><option value="uso-desc">Uso 60 días ↓</option><option value="pend">Pendientes primero</option>
      </select>
    </div>
    <label style="display:block;margin:6px 0;"><input type="checkbox" id="cl-solo-pend" style="width:auto;margin-right:6px;">Solo pendientes de clasificar</label>
    <div id="cl-lista"></div>
  </div>

  <div class="card oculto" id="vista-tabgrupo">
    <h3>📊 Tablero de la agrupación</h3>
    <div class="aviso">Resumen y análisis de la agrupación activa. Para ver otra agrupación use el selector de la cabecera. Elija un integrante para ver su tablero individual.</div>
    <label for="tg-persona">Ver</label>
    <select id="tg-persona"><option value="">Toda la agrupación</option></select>
    <div id="tg-contenido"></div>
  </div>

  <div class="card oculto" id="vista-asist-informe">
    <h3>✅ Informe de asistencia</h3>
    <div class="botones" style="align-items:flex-end;flex-wrap:wrap;">
      <div><label for="ai-desde" style="font-size:12px;">Desde</label><input type="date" id="ai-desde"></div>
      <div><label for="ai-hasta" style="font-size:12px;">Hasta</label><input type="date" id="ai-hasta"></div>
      <button class="btn-primary btn-small" id="ai-generar" type="button">Generar</button>
    </div>
    <div id="tb-asistencia"></div>
    <div id="ai-contenido"></div>
  </div>

  <!-- Biblioteca -->
  <div class="card oculto" id="vista-biblioteca">
    <h3>Práctica personal</h3>
    <div class="seg" id="ens-seg">
      <button type="button" data-ens-sec="calent" class="on">🎙 Calentamiento y técnica</button>
      <button type="button" data-ens-sec="rep">🎧 Estudio de repertorio</button>
    </div>
    <div id="ens-sec-calent"><div id="ens-calent"></div></div>
    <div id="ens-sec-rep" class="oculto">
      <div class="aviso">Elige un canto para escuchar los audios de tu parte y abrir la partitura.</div>
      <input type="search" id="buscar-biblioteca" placeholder="Buscar canción…" autocomplete="off">
      <div id="lista-biblioteca"></div>
    </div>
  </div>

  <!-- v6.5.0: Seguimiento de participación -->
  <div class="card oculto" id="vista-rendimiento">
    <h3>⏱ Rendimiento de esta sesión</h3>
    <div class="aviso">Mide cuánto tarda cada consulta al servidor <b>desde este dispositivo y esta conexión</b>, desde que abrió la app. Los datos no se envían a ningún sitio. Úselo en su teléfono con datos móviles para saber cómo lo vive un usuario real. p50 = tiempo típico; p95 = los casos lentos.</div>
    <div id="rend-tabla" style="overflow-x:auto;"></div>
    <div class="botones" style="flex-wrap:wrap;"><button class="btn-secondary btn-small" id="rend-copiar" type="button">Copiar informe</button><button class="btn-secondary btn-small" id="rend-cerrar" type="button">Cerrar</button></div>
  </div>
  <div class="card oculto" id="vista-seguimiento">
    <h3>📋 Seguimiento de participación</h3>
    <div class="aviso" id="seg-nota">Muestra por semana (lunes a domingo) quién ingresó, cuántas veces, cuántos cantos abrió para ensayar y cuántos minutos practicó, y quién respondió a cada evento.</div>
    <div class="botones" style="flex-wrap:wrap;">
      <div style="flex:1 1 130px;min-width:0;"><label for="seg-desde" style="font-size:12px;">Desde</label><input type="date" id="seg-desde"></div>
      <div style="flex:1 1 130px;min-width:0;"><label for="seg-hasta" style="font-size:12px;">Hasta</label><input type="date" id="seg-hasta"></div>
      <div style="flex:1 1 130px;min-width:0;"><label for="seg-grupo" style="font-size:12px;">Grupo</label><select id="seg-grupo"><option value="">Todos</option><option>W1</option><option>W2</option></select></div>
    </div>
    <div class="botones">
      <button class="btn-accent btn-small" id="seg-consultar" type="button">Consultar</button>
      <button class="btn-secondary btn-small" id="seg-csv" type="button">⬇ Descargar registro (Excel)</button>
      <button class="btn-secondary btn-small" id="seg-cerrar" type="button">Cerrar</button>
    </div>
    <div id="seg-res"></div>
  </div>

  <!-- v6.4.0: Guía de preparación -->
  <div class="card oculto ens-verde" id="vista-guia">
    <h3>🧭 Guía de preparación</h3>
    <div class="aviso"><b>Sección temporal.</b> Esta guía es una ayuda mientras el equipo se acostumbra a usar la app; quien administra la apagará cuando ya no haga falta. Sigue los cuatro pasos en orden: 1 · confirma tu participación, 2 · elige para qué te preparas, 3 · calienta, 4 · ensaya todos los temas.</div>
    <div id="guia-p12"></div>
    <div id="guia-p34"></div>
  </div>

  <!-- Eventos -->
  <div class="card oculto" id="vista-eventos">
    <h3 id="titulo-eventos">Eventos Programados y Repertorio</h3>
    <div class="seg" id="ev-seg"><button type="button" data-ev-clase="Evento" class="on">📅 Eventos</button><button type="button" data-ev-clase="Ensayo">🎼 Ensayos</button></div>
    <div id="lista-eventos"></div>
  </div>

  <!-- Repertorio de un evento -->
  <div class="card oculto" id="vista-repertorio">
    <h3 id="titulo-evento">Repertorio</h3>
    <div id="mensaje-evento" class="aviso"></div>
    <div id="rep-calent"></div>
    <h4 class="sec-ens" id="rep-h-estudio">Estudio de repertorio</h4>
    <div id="lista-repertorio"></div>
    <div id="panel-ensayos-mios"></div>
    <div id="panel-participacion"></div>
    <div id="rep-calent-admin"></div>
    <div id="panel-sesiones"></div>
    <div id="acciones-evento" style="margin-top:10px;"></div>
  </div>

  <!-- Crear evento -->
  <div class="card oculto" id="vista-formulario">
    <h3 id="titulo-formulario">Programar nuevo evento</h3>
    <label for="in-nombre"><b id="lbl-nombre">Nombre del evento / culto</b></label>
    <input type="text" id="in-nombre" maxlength="120" placeholder="Ej: Culto dominical">
    <label for="in-fecha"><b>Fecha</b></label>
    <input type="date" id="in-fecha">
    <div id="bloque-ens-hora">
      <div class="aviso" id="hora-ayuda">Hora de inicio (opcional): si la indica, las personas podrán <b>registrar su asistencia al evento</b> durante los primeros 30 minutos desde esa hora.</div>
      <div class="botones" style="flex-wrap:wrap;align-items:flex-end;"><div><label for="in-hora" style="font-size:12px;"><b>Inicia</b></label><input type="time" id="in-hora"></div><div><label for="in-hora-fin" style="font-size:12px;"><b>Termina</b></label><input type="time" id="in-hora-fin"></div><div style="flex:1;min-width:150px;"><label for="in-lugar" style="font-size:12px;"><b>Lugar</b></label><input type="text" id="in-lugar" maxlength="80" placeholder="Opcional"></div></div>
      <div class="grupo" id="bloque-copiar"><label for="in-copiar"><b>Usar el repertorio de un evento</b></label><select id="in-copiar"><option value="">— Elegir un evento —</option></select><button class="btn-secondary btn-small" id="btn-copiar" type="button">📋 Copiar sus sets y cantos</button><div class="aviso">Copia los sets y cantos del evento elegido (con sus recursos de estudio); después puede quitar o agregar cantos. No se copian personas ni presentadores.</div></div>
      <div class="aviso">Antes del ensayo, cada persona puede <b>confirmar o cancelar su asistencia previa</b>. A la hora de inicio se abre el <b>registro de asistencia</b> (cada persona marca que está participando en el ensayo) y permanece abierto 30 minutos; también puede marcarla quien programa. No se programan personas ni presentadores. Los cantos que agregue serán el repertorio de estudio de este ensayo.</div>
    </div>
    <label for="in-mensaje"><b>Mensaje general para el equipo</b></label>
    <textarea id="in-mensaje" rows="2" maxlength="1000" placeholder="Indicaciones o notas generales"></textarea>
    <div class="solo-evento"><label for="in-ensamble"><b>Ensamble (esquema de montaje)</b></label>
    <select id="in-ensamble"><option value="">— Sin ensamble (definir a mano) —</option></select>
    <div class="aviso" id="aviso-ensamble"></div>
    <div id="bloque-guardar-ens" class="oculto" style="margin:6px 0;"><label style="display:flex;gap:8px;align-items:center;font-weight:600;"><input type="checkbox" id="in-guardar-ens" style="width:20px;height:20px;"> Guardar esta estructura como ensamble para reutilizarla</label>
    <input type="text" id="in-nombre-ens" maxlength="80" placeholder="Nombre del ensamble (por defecto, el del evento)" class="oculto"><div class="aviso oculto" id="aviso-guardar-ens">Se guardan el alcance y las funciones de abajo. Podrá cambiarle el nombre después en «Ensambles».</div></div>
    <label for="in-alcance"><b>Alcance del evento (quiénes registran su asistencia)</b></label>
    <select id="in-alcance">
      <option value="Todos">Todos (Worship 1 y Worship 2)</option>
      <option value="Worship 1">Worship 1</option>
      <option value="Worship 2">Worship 2</option>
      <option value="Worship 3">Worship 3</option>
    </select>
    <div class="aviso">Los instrumentistas, las voces líderes y el Departamento pueden confirmar en cualquiera de las tres opciones. Al programar los cantos podrá asignar a un cantante de otro Worship si hace falta.</div>
    </div>
    <div class="grupo solo-evento">
      <label><b>Funciones requeridas</b> (opcional)</label>
      <div id="funciones-req"></div>
      <button class="btn-secondary btn-small" id="btn-add-funcion" type="button">➕ Agregar función requerida</button>
      <div class="aviso">Solo las funciones que agregue se consideran requeridas. Si no agrega ninguna, no se declara ninguna vacante.</div>
    </div>
    <div class="grupo solo-evento">
      <label for="in-publicidad"><b>Publicidad o anuncios</b> (opcional)</label>
      <textarea id="in-publicidad" rows="2" maxlength="1000" placeholder="Solo si hay contenido para el informe"></textarea>
      <label for="in-espiritual"><b>Información espiritual</b> (opcional)</label>
      <textarea id="in-espiritual" rows="2" maxlength="1000" placeholder="Solo si hay contenido para el informe"></textarea>
    </div>

    <div class="grupo">
      <label><b>Sets y orden de los cantos</b> <span class="aviso" id="contador-seleccion"></span></label>
      <div id="constructor-sets"></div>
      <button class="btn-secondary" id="btn-add-set">➕ Agregar set</button>
    </div>

    <div class="grupo">
      <label for="sel-orden">Orden automático (de lo más tranquilo a lo más dinámico)</label>
      <select id="sel-orden">
        <option value="tipo_energia" selected>Por tipo y luego energía (1 → 5)</option>
        <option value="funcion_energia">Por función (Apertura → Cierre) y luego energía</option>
        <option value="energia_asc">Solo energía, de menor a mayor</option>
        <option value="energia_desc">Solo energía, de mayor a menor</option>
      </select>
      <button class="btn-secondary" id="btn-ordenar-todos">↕ Ordenar todos los sets automáticamente</button>
      <div class="aviso">También puede ordenar un set con su propio botón y mover cada canto con ▲ ▼.</div>
    </div>

    <div class="grupo">
      <label for="sel-set-activo"><b>Agregar cantos al set:</b></label>
      <select id="sel-set-activo"></select>
      <input type="search" id="buscar-selector" placeholder="Buscar canción…" autocomplete="off">
      <div class="aviso" style="margin:4px 0;">Orden: de menos a más usados en los últimos 60 días (eventos realizados). El número junto al canto son sus usos.</div>
      <div id="lista-selector"></div>
    </div>

    <div class="grupo">
      <label>Sugerencia de cantos (solo ayuda: usted decide, reemplaza y reordena)</label>
      <div class="botones">
        <select id="sug-proposito" style="margin:0;" aria-label="Propósito del momento">
          <option value="">Cualquier propósito</option>
          <option>Doxología</option><option>Oración</option><option>Diezmos y Ofrendas</option><option>Invocación</option>
          <option>Adoración</option><option>Alabanza</option><option>Juvenil</option><option>Dar Gloria</option>
        </select>
        <select id="sug-orden" style="margin:0;" aria-label="Orden por energía">
          <option value="">Sin ordenar por energía</option>
          <option value="asc">Energía de menor a mayor</option>
          <option value="desc">Energía de mayor a menor</option>
        </select>
      </div>
      <div class="aviso" style="margin-top:6px;">Criterios, en este orden: 1) menos usados en los últimos 60 días en eventos realizados; 2) propósito elegido (solo cantos ya clasificados con él); 3) energía. No se asume ningún dato que no esté registrado.</div>
      <button class="btn-secondary" id="btn-sugerir" style="margin-top:8px;">⚡ Sugerir canciones</button>
    </div>
    <button class="btn-primary" id="btn-guardar-evento">💾 Guardar evento</button>
    <button class="btn-secondary oculto" id="btn-cancelar-edicion">Cancelar edición</button>
  </div>

  <!-- Registro de usuarios (solo admin) -->
  <div class="card oculto" id="vista-usuarios">
    <h3>Usuarios</h3>
    <div class="usr-tabs"><button type="button" class="btn-small btn-secondary" data-usr-tab="gestion">🛠️ Integrantes</button><button type="button" class="btn-small btn-primary oculto" data-usr-tab="registro" data-rol="admin">📝 Registro y pendientes</button></div>
    <div id="estado-registro" class="aviso"></div>
    <label for="sel-horas"><b>Duración al abrir la ventana</b></label>
    <select id="sel-horas">
      <option value="1">1 hora</option><option value="24" selected>24 horas</option>
      <option value="168">7 días</option><option value="0">Hasta que yo la cierre</option>
    </select>
    <div class="botones">
      <button class="btn-primary" id="btn-abrir-registro">🔓 Abrir registro</button>
      <button class="btn-danger" id="btn-cerrar-registro">🔒 Cerrar registro</button>
    </div>
    <div class="aviso" style="margin-top:8px;">Con la ventana abierta, quien entre con este enlace queda como <b>Pendiente</b> (sin permisos). Cerrada, nadie nuevo se registra.<br>
      Enlace: <b id="enlace-registro" style="overflow-wrap:anywhere;"></b></div>
    <button class="btn-secondary btn-small" id="btn-copiar-enlace" style="margin-top:6px;">📋 Copiar enlace</button>
    <div class="grupo">
      <label><b>Solicitudes pendientes</b> <span class="aviso" id="contador-pendientes"></span></label>
      <div id="lista-pendientes"></div>
      <div class="botones" style="margin-top:8px;">
        <button class="btn-accent" id="btn-activar-todos">✅ Activar todos</button>
        <button class="btn-secondary" id="btn-actualizar-pendientes">↻ Actualizar</button>
      </div>
      <div class="aviso">Los usuarios activados solo pueden ver repertorios y ensayar. Para darles un cargo (editor, programador o administrador) use la pestaña «Integrantes».</div>
    </div>
  </div>

  <!-- Gestión de usuarios (administrador y programador) -->
  <div class="card oculto" id="vista-estudio">
    <style>
      .est-claro{background:#fbfaf6;color:#243048;border-radius:14px;padding:12px}
      .est-claro select,.est-claro input[type=text]{background:#fff;color:#243048;border:1px solid #cfd6e6;border-radius:8px;padding:8px;max-width:100%}
      .est-claro .eb{background:#fff;color:#243048;border:1px solid #cfd6e6;border-radius:8px;padding:8px 10px;margin:2px;cursor:pointer;font-size:14px}
      .est-claro .eb.on{background:#dfe9ff;border-color:#4d7cfe}
      .est-claro h3{margin:10px 0 6px;font-size:15px}
      .est-item{border:1px solid #e0e4ee;border-radius:10px;padding:8px;margin:6px 0;background:#fff}
      .est-doc{display:inline-block;margin:2px 10px 2px 0;font-size:13px}
      #est-area{overflow:auto;max-height:78vh;background:#e8e6df;border-radius:10px;padding:4px}
      #est-wrap{position:relative;display:inline-block;background:#fff}
      #est-pdf,#est-ink{display:block}#est-ink{position:absolute;left:0;top:0}
      #est-visor:fullscreen{background:#fbfaf6;padding:8px;overflow:auto}#est-visor:fullscreen #est-area{max-height:calc(100vh - 110px)}
    
      .est-ev{border:1px solid #e0e4ee;border-radius:10px;padding:8px;margin:8px 0;background:#fff}.est-fila{margin:4px 0;display:flex;gap:6px;align-items:center;flex-wrap:wrap}
    </style>
    <style>
      #vista-estudio{--ev:var(--c-estudio,#7D55C7)}
      .est-claro .eb.on{background:var(--ev);color:#fff;border-color:var(--ev)}
      .est-claro .eb.ic{min-width:40px;height:40px;padding:0 6px;font-size:18px;display:inline-flex;align-items:center;justify-content:center;margin:0}
      [data-est="set-leer"],[data-est="ev-leer"],[data-est="leer-cat"]{background:var(--ev)!important;color:#fff!important;border-color:var(--ev)!important;font-weight:700}
      .est-ev.ev{border-left:6px solid var(--c-eventos,#0047BB)}.est-ev.en{border-left:6px solid var(--c-ensayo,#00B140)}
      .est-top{display:flex;gap:6px;align-items:center}
      .est-top .salir{background:#fff;border-color:#cfc3ea;color:#4a3a78;font-weight:700}
      .est-chips{display:flex;gap:5px;overflow-x:auto;flex:1;padding:2px;scrollbar-width:thin}
      .est-chips button{flex:0 0 auto;min-width:36px;height:36px;border-radius:18px;border:1px solid #cfc3ea;background:#fff;color:#4a3a78;font-weight:700;cursor:pointer}
      .est-chips button.on{background:var(--ev);color:#fff;border-color:var(--ev)}
      .est-enc{font-size:12px;white-space:nowrap;color:#4a3a78}
      .est-tit{margin:4px 2px;font-size:15px;display:flex;justify-content:space-between;gap:8px;align-items:baseline}
      #est-titulo{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .est-av{color:#b45309;font-size:13px}
      #est-area{max-height:calc(100vh - 215px);max-height:calc(100dvh - 215px)}
      #est-barra{position:sticky;bottom:0;z-index:6;background:rgba(251,250,246,.97);border-top:3px solid var(--ev);padding:6px 4px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -6px 16px rgba(0,0,0,.14);margin-top:6px}
      .est-nav{display:flex;gap:6px;align-items:stretch;justify-content:center}
      .est-nav .nav{flex:1;max-width:120px;height:54px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:20px;line-height:1;background:#efeaf8;border-color:#cfc3ea;margin:0}
      .est-nav .nav small{font-size:11px;margin-top:2px}
      .est-nav .nav.grande{flex:1.7;max-width:180px;background:var(--ev);color:#fff;border-color:var(--ev)}
      .est-nav .nav:disabled{opacity:.35}
      .est-pg{display:flex;align-items:center;gap:3px;font-weight:700;color:#4a3a78}.est-pg input{width:44px;text-align:center;font-size:16px;padding:6px 2px}
      .est-tools,.est-herr{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:6px}
      .est-grp{display:inline-flex;gap:2px;padding:2px;border-radius:12px;background:#efeaf8;align-items:center}
      .est-grp .eb{border:0;background:transparent}.est-grp .eb.on{background:var(--ev);color:#fff}
      .est-grp input[type=color]{width:34px;height:34px;border:0;padding:0;background:none}.est-grp input[type=range]{width:70px}
      .eb.tog{font-weight:700}
      .est-mas{position:relative}.est-mas summary{list-style:none;cursor:pointer;background:#fff;border:1px solid #cfd6e6;border-radius:8px;color:#243048}.est-mas summary::-webkit-details-marker{display:none}
      .est-menu-mas{position:absolute;right:0;bottom:46px;background:#fff;border:1px solid #cfd6e6;border-radius:12px;padding:6px;display:flex;flex-direction:column;gap:4px;min-width:200px;box-shadow:0 8px 24px rgba(0,0,0,.22);z-index:9}
      .est-menu-mas .eb{text-align:left}.est-menu-mas .peligro{color:#DA291C}
      .est-zona{position:absolute;top:0;bottom:0;width:22%;display:flex;align-items:center;justify-content:center;touch-action:pan-x pan-y pinch-zoom;cursor:pointer;color:var(--ev);font-size:44px;opacity:0;transition:opacity .15s;user-select:none;-webkit-tap-highlight-color:transparent}
      .est-zona.izq{left:0}.est-zona.der{right:0}
      .est-zona:hover,.est-zona:active{opacity:.55;background:linear-gradient(90deg,rgba(125,85,199,.18),transparent)}.est-zona.der:hover,.est-zona.der:active{background:linear-gradient(270deg,rgba(125,85,199,.18),transparent)}
      #est-wrap.anota .est-zona{display:none}
      body.leyendo #tabbar{display:none!important}
    </style>
    <style id="pm-compacto">
      /* v6.1.5 — diseño compacto de Partituras: cada función con su componente (segmentado, fila de lista, botón de ancho propio, interruptor) */
      #vista-estudio .est-claro button,#vista-estudio .est-claro .eb{width:auto;min-height:36px;padding:6px 12px;margin:0;font-size:14px;font-weight:600;border-radius:8px}
      #vista-estudio .est-claro h3{color:#243048;font-size:12px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;margin:12px 0 6px}
      #vista-estudio .est-claro label{color:#243048}
      #vista-estudio .est-claro input[type=search]{background:#fff;color:#243048;border:1px solid #cfd6e6;border-radius:8px;padding:8px;max-width:100%}
      @media (max-width:440px){#est-menu .lg{display:none}}
      #vista-estudio .est-claro input[type=checkbox]{width:18px;height:18px;margin:0 8px 0 0;flex:none}
      .est-sw{display:flex;align-items:center;margin:4px 0;font-size:14px}
      .est-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}
      #vista-estudio .est-claro .est-row input,#vista-estudio .est-claro .est-row select{flex:1 1 150px;width:auto;min-width:0;margin:0}
      #vista-estudio .est-seg{display:flex;flex-wrap:wrap;gap:3px;padding:3px;background:#eceff6;border-radius:10px;margin-bottom:8px}
      #vista-estudio .est-seg .eb{flex:1 1 auto;border:0;background:transparent;color:#4a5573}
      #vista-estudio .est-seg .eb.on{background:var(--ev);color:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2)}
      #vista-estudio .est-claro .est-ev{padding:8px 10px}
      #vista-estudio .est-fila select{flex:1 1 150px;width:auto;min-width:0}
      #vista-estudio .est-item{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid #e8ebf3}
      #vista-estudio .est-item b{flex:1 1 100%;font-size:14px}
      #vista-estudio .est-item select{flex:1 1 150px;width:auto;min-width:0}
      /* Un canto */
      #uno-grupos:empty{display:none}.uno-grupo1{display:inline-block;font-weight:700;color:#4a3a78;margin:0 0 6px}
      #est-p-uno input[type=search]{width:100%;margin:0 0 6px}
      .uno-lista{max-height:36vh;overflow:auto;border:1px solid #e0e4ee;border-radius:10px;background:#fff}
      #vista-estudio .est-claro .uno-fila{display:flex;align-items:center;width:100%;min-height:38px;padding:6px 12px;border:0;border-bottom:1px solid #eef0f6;border-radius:0;background:#fff;color:#243048;text-align:left;font-weight:500}
      #vista-estudio .est-claro .uno-fila.on{background:#efeaf8;box-shadow:inset 3px 0 0 var(--ev);font-weight:700}
      .uno-vacio{display:block;padding:10px 12px;color:#5b647f;font-size:13px}
      #uno-det{margin-top:10px;border:1px solid #e0e4ee;border-radius:10px;background:#fff;padding:8px 10px}
      .uno-tit{font-weight:700;font-size:15px;color:#243048;margin-bottom:2px}
      .uno-rec{display:flex;align-items:center;gap:8px;padding:5px 0;border-bottom:1px solid #eef0f6}
      .uno-rec .ic{flex:none}.uno-rec .nom{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#243048;font-size:14px}
      .uno-rec .par{flex:none;font-size:11px;color:#5b647f;background:#eef1f7;border-radius:8px;padding:1px 7px}
      .uno-ahora{font-size:13px;color:#4a3a78;margin:8px 0 4px;font-weight:600}#uno-audio{width:100%}
    
    /* ===== v6.2.0 · Capa de refinamiento visual (solo apariencia; no cambia estructura ni funciones) ===== */
    :root { --sh:0 10px 30px rgba(3,4,14,.55); --ring:0 0 0 3px rgba(34,211,238,.45); --glass:rgba(19,22,38,.95); }
    html { -webkit-text-size-adjust:100%; }
    body { background:radial-gradient(900px 480px at 85% -8%, rgba(124,92,255,.20), transparent 60%), radial-gradient(700px 420px at -10% 8%, rgba(34,211,238,.10), transparent 60%), var(--bg); background-attachment:fixed;
           -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility; }
    /* Coherencia: el bloque de inicio tenía 769 px y la cabecera 720 px; ahora comparten el mismo ancho */
    #menu .hero, #menu .menu-grid, #bloque-mas, #menu .menu-tit, #menu .aviso, .inicio-hola { width:100%; max-width:720px; margin-left:auto; margin-right:auto; }
    .header-container { background:linear-gradient(120deg,#05060f 0%,#141036 55%,#241b63 100%); border:1px solid rgba(124,92,255,.28); border-bottom:2px solid var(--a); border-radius:18px; }
    .header-container h1, .header-container .titulo, .header-container b { letter-spacing:.3px; }
    .card { border-radius:18px; border:1px solid rgba(124,92,255,.16); background:linear-gradient(180deg,var(--s) 0%, #131627 100%); }
    h3 { letter-spacing:.2px; }
    button { transition:transform .12s ease, box-shadow .18s ease, background-color .18s ease, filter .18s ease, border-color .18s ease; -webkit-tap-highlight-color:transparent; }
    button:not(:disabled):active { transform:scale(.975); }
    @media (hover:hover) { button:not(:disabled):hover { filter:brightness(1.08); } .btn-primary:not(:disabled):hover { box-shadow:0 6px 18px rgba(124,92,255,.42); } .btn-accent:not(:disabled):hover { box-shadow:0 6px 18px rgba(34,211,238,.32); } }
    .btn-primary { background:linear-gradient(135deg,#8b6dff,#6a4cf0); box-shadow:0 4px 14px rgba(124,92,255,.30); }
    .btn-accent { background:linear-gradient(135deg,#3be0f5,#1cc3dc); }
    .btn-secondary { background:var(--s2); border-color:rgba(154,161,196,.22); }
    button:focus-visible, a:focus-visible, select:focus-visible, input:focus-visible, textarea:focus-visible, summary:focus-visible { outline:none; box-shadow:var(--ring); }
    input, select, textarea { transition:border-color .18s ease, box-shadow .18s ease; }
    .hero { border:1px solid rgba(255,255,255,.10); box-shadow:0 14px 36px rgba(60,40,160,.35); }
    .menu-tit { letter-spacing:1.4px; font-size:12px; opacity:.9; }
    .menu-grid button { border-radius:14px; box-shadow:0 2px 10px rgba(0,0,0,.28); }
    #tabbar { background:var(--glass); -webkit-backdrop-filter:saturate(1.4) blur(14px); backdrop-filter:saturate(1.4) blur(14px); border-top:1px solid rgba(124,92,255,.22); }
    .fila { border-bottom-color:rgba(154,161,196,.14); }
    ::-webkit-scrollbar { width:10px; height:10px; } ::-webkit-scrollbar-thumb { background:#2f3556; border-radius:10px; border:2px solid var(--bg); } ::-webkit-scrollbar-track { background:transparent; }
    @media (prefers-reduced-motion:reduce) { *, *::before, *::after { transition:none !important; animation:none !important; scroll-behavior:auto !important; } }
  </style>
<!-- v6.5.0 · Look & feel «Obsidian & Sapphire Glass» (solo apariencia). Fuentes con carga no bloqueante; si no cargan, se usa la fuente del sistema. -->
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700&display=swap" media="print" onload="this.media='all'">
<style id="pm-calendario">
  .cld { padding:0; overflow:hidden; min-width:0; max-width:100%; box-sizing:border-box; width:100%; }
  #cld-cuerpo { min-width:0; max-width:100%; }
  #menu { min-width:0; max-width:100%; }
  .cld { contain:inline-size; }
  .cld-cab { all:unset; box-sizing:border-box; width:100%; display:flex; align-items:center; gap:10px; padding:12px 14px; cursor:pointer; font-weight:600; color:var(--tx); }
  .cld-cab span { flex:0 1 auto; } .cld-cab small { flex:1 1 auto; color:var(--mu); font-weight:400; font-size:12px; text-align:right; }
  .cld-cab i { font-style:normal; transition:transform .15s; color:var(--mu); } .cld.abierto .cld-cab i { transform:rotate(180deg); }
  .cld-cab:focus-visible { outline:2px solid var(--a); outline-offset:-2px; }
  #cld-cuerpo { padding:0 12px 12px; }
  .cld-barra { display:flex; flex-wrap:wrap; align-items:center; gap:6px; margin-bottom:8px; } .cld-barra > b { flex:1 1 120px; min-width:0; font-size:14px; }
  .cld-modos { display:inline-flex; border:1px solid var(--bd); border-radius:8px; overflow:hidden; }
  .cld-modos button { all:unset; box-sizing:border-box; padding:6px 10px; font-size:13px; cursor:pointer; color:var(--mu); } .cld-modos button[aria-pressed="true"] { background:var(--a); color:#fff; }
  .cld-modos button:focus-visible { outline:2px solid var(--a); outline-offset:-2px; }
  #cld-lista { overflow-x:auto; max-width:100%; min-width:0; border-radius:8px; }
  .cld-rej { --cols:44px 1fr; display:block; }
  .cld-fila { display:grid; grid-template-columns:var(--cols); }
  .cld-hora { position:sticky; left:0; z-index:3; background:var(--s2, #111827); font-size:10px; color:var(--mu); text-align:right; padding-right:4px; }
  .cld-horas { position:relative; } .cld-horas span { position:absolute; right:4px; transform:translateY(-50%); }
  .cld-cabdias { border-bottom:1px solid var(--bd); } .cld-dia { text-align:center; padding:4px 0; } .cld-dia small { display:block; color:var(--mu); font-size:11px; text-transform:uppercase; } .cld-dia b { display:inline-block; min-width:26px; line-height:26px; border-radius:13px; font-size:15px; }
  .cld-dia.hoy b { background:var(--a); color:#fff; }
  .cld-todo { border-bottom:1px solid var(--bd); } .cld-celda { padding:2px; border-left:1px solid var(--bd); min-width:0; } .cld-hora { line-height:1.1; }
  .cld-chip { all:unset; box-sizing:border-box; display:block; width:100%; margin:1px 0; padding:2px 5px; font-size:11px; border-radius:4px; cursor:pointer; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--tx); }
  .cld-cuerpo { max-height:520px; overflow-y:auto; overflow-x:hidden; }
  .cld-col { position:relative; border-left:1px solid var(--bd); background-image:repeating-linear-gradient(to bottom, transparent 0, transparent 47px, var(--bd) 47px, var(--bd) 48px); } .cld-col.hoy { background-color:rgba(59,130,246,.06); }
  .cld-ev { all:unset; box-sizing:border-box; position:absolute; overflow:hidden; padding:2px 4px; border-radius:5px; font-size:11px; line-height:1.2; cursor:pointer; color:var(--tx); border-left:3px solid; }
  .cld-ev b { display:block; font-weight:600; } .cld-ev small { display:block; opacity:.85; font-size:10px; }
  .cld-ev:focus-visible, .cld-chip:focus-visible { outline:2px solid var(--a); }
  .cld-gcal { background:rgba(59,130,246,.30); border-color:#3B82F6; } .cld-evt { background:rgba(34,197,94,.28); border-color:#22C55E; } .cld-ens { background:rgba(245,158,11,.30); border-color:#F59E0B; } .cld-per { background:rgba(148,163,184,.25); border-color:#94A3B8; }
  .cld-ahora { position:absolute; left:0; right:0; height:0; border-top:2px solid #EF4444; z-index:2; pointer-events:none; } .cld-ahora::before { content:''; position:absolute; left:-4px; top:-5px; width:8px; height:8px; border-radius:4px; background:#EF4444; }
  #cld-detalle { margin-top:8px; padding:8px 10px; border:1px solid var(--bd); border-radius:8px; } .cld-desc { white-space:pre-wrap; font-size:13px; margin:4px 0; }
</style>
<style id="pm-obsidian">
/* 1. Tokens: se reasignan las variables que ya usa toda la app, así cada pantalla hereda el estilo */
:root{
  --bg-canvas:#090A0F; --bg-sidebar:#0E1017; --bg-surface:#131620; --bg-elevated:#1A1E2C; --bg-overlay:rgba(19,22,32,.85);
  --border-hairline:rgba(255,255,255,.07); --border-highlight:rgba(255,255,255,.14); --inner-specular:inset 0 1px 0 0 rgba(255,255,255,.06);
  --accent-primary:#3B82F6; --accent-hover:#2563EB; --accent-soft:rgba(59,130,246,.14); --accent-border:rgba(59,130,246,.35);
  --accent-glow:radial-gradient(circle at 50% 0%, rgba(59,130,246,.15), transparent 70%);
  --text-primary:#F8FAFC; --text-secondary:#94A3B8; --text-muted:#64748B;
  --status-success:#10B981; --status-success-bg:rgba(16,185,129,.12); --status-warning:#F59E0B; --status-warning-bg:rgba(245,158,11,.12); --status-danger:#EF4444; --status-danger-bg:rgba(239,68,68,.12);
  --radius-sm:8px; --radius-md:12px; --radius-lg:16px; --radius-pill:9999px; --transition-fast:160ms cubic-bezier(.2,0,0,1);
  /* puente hacia las variables de la app */
  --bg:var(--bg-canvas); --s:var(--bg-surface); --s2:var(--bg-elevated); --s3:#212638; --tx:var(--text-primary); --mu:var(--text-secondary); --bd:var(--border-hairline);
  --p:var(--accent-primary); --onp:#fff; --a:#60A5FA; --ona:#fff; --ok:var(--status-success); --warn:var(--status-warning); --err:var(--status-danger);
  --r:var(--radius-lg); --r2:var(--radius-sm); --fh:'Plus Jakarta Sans','Inter','CarlitoPM',system-ui,sans-serif; --sh:0 8px 30px -10px rgba(0,0,0,.6); --glass:var(--bg-overlay);
  --ring:0 0 0 3px var(--accent-soft);
}
body{background:radial-gradient(900px 420px at 80% -10%, rgba(59,130,246,.10), transparent 65%), var(--bg-canvas); background-attachment:fixed; color:var(--text-primary);
  font-family:'Inter',system-ui,-apple-system,'Segoe UI',Roboto,Helvetica,Arial,sans-serif; font-size:14px; line-height:1.45; -webkit-font-smoothing:antialiased; -moz-osx-font-smoothing:grayscale}
h1,h2,h3,.font-display{font-family:var(--fh); letter-spacing:-.02em; color:var(--text-primary)}
h3{font-size:19px} .hero h4{font-family:var(--fh); letter-spacing:-.02em}
.aviso,.meta{color:var(--text-secondary)}
/* 2. Cabecera y tarjetas (Nivel 2) */
.header-container{background:var(--bg-sidebar); border:1px solid var(--border-hairline); border-bottom:2px solid var(--accent-primary); border-radius:var(--radius-lg); box-shadow:var(--inner-specular)}
.card{background:var(--bg-surface); border:1px solid var(--border-hairline); border-top:2px solid color-mix(in srgb, var(--sec) 80%, transparent); border-radius:var(--radius-lg); box-shadow:var(--inner-specular); transition:border-color var(--transition-fast)}
.card:hover{border-color:var(--border-highlight)}
.card>h2::before{box-shadow:none}
.hero{background:var(--accent-glow), var(--bg-surface); border:1px solid var(--accent-border); border-radius:var(--radius-lg); box-shadow:var(--inner-specular), 0 8px 30px -10px rgba(59,130,246,.18); color:var(--text-primary)}
.hero small{color:var(--text-secondary)} .hero p{color:var(--text-secondary)}
.hero.ens{background:radial-gradient(circle at 50% 0%, rgba(16,185,129,.15), transparent 70%), var(--bg-surface); border-color:rgba(16,185,129,.35); box-shadow:var(--inner-specular), 0 8px 30px -10px rgba(16,185,129,.16)}
.hero.ens small,.hero.ens p{color:var(--text-secondary)}
/* 3. Botones */
button{font-family:inherit; font-weight:600; font-size:14px; border-radius:var(--radius-sm); transition:all var(--transition-fast)}
.btn-primary,.btn-accent{background:var(--accent-primary); color:#fff; border:1px solid rgba(255,255,255,.12); box-shadow:inset 0 1px 0 rgba(255,255,255,.2), 0 2px 8px rgba(59,130,246,.3)}
@media (hover:hover){.btn-primary:not(:disabled):hover,.btn-accent:not(:disabled):hover{background:var(--accent-hover); transform:translateY(-1px); filter:none; box-shadow:inset 0 1px 0 rgba(255,255,255,.2), 0 4px 14px rgba(59,130,246,.38)}
  .btn-secondary:not(:disabled):hover,.btn-dark:not(:disabled):hover{border-color:var(--border-highlight); background:#212638; filter:none}}
.btn-secondary,.btn-dark{background:var(--bg-elevated); color:var(--text-primary); border:1px solid var(--border-hairline)}
.btn-danger{background:var(--status-danger-bg); color:#FCA5A5; border:1px solid rgba(239,68,68,.4)}
.menu-grid button{border-radius:var(--radius-md); box-shadow:none; border-left-width:3px!important}
.menu-tit{color:var(--text-secondary); letter-spacing:.08em; font-size:11px; opacity:1}
button:focus-visible,a:focus-visible,select:focus-visible,input:focus-visible,textarea:focus-visible,summary:focus-visible{outline:none; box-shadow:var(--ring)}
/* 4. Campos (Nivel 3) */
input,select,textarea{background:var(--bg-sidebar); border:1px solid var(--border-hairline); border-radius:var(--radius-md); color:var(--text-primary)}
input::placeholder,textarea::placeholder{color:var(--text-muted)}
input:focus,select:focus,textarea:focus{border-color:var(--accent-primary); box-shadow:var(--ring); outline:none}
/* 5. Píldoras, segmentos, filas */
.chip{background:rgba(255,255,255,.06); color:var(--text-secondary); border-radius:var(--radius-pill); font-size:12px; font-weight:600; padding:2px 10px}
.chip.ok{background:var(--status-success-bg); color:#6EE7B7} .chip.pend{background:var(--status-warning-bg); color:#FCD34D} .chip.no{background:var(--status-danger-bg); color:#FCA5A5}
.insignia{background:var(--status-danger); font-variant-numeric:tabular-nums}
.seg{background:var(--bg-sidebar); border:1px solid var(--border-hairline); border-radius:var(--radius-md)}
.seg button{border-radius:var(--radius-sm); color:var(--text-secondary)}
.seg button.on{background:var(--accent-primary); color:#fff; box-shadow:0 2px 12px rgba(59,130,246,.35)}
.seg button.on.a{background:var(--status-success-bg); color:#6EE7B7; box-shadow:none} .seg button.on.f{background:var(--status-danger-bg); color:#FCA5A5; box-shadow:none} .seg button.on.e{background:var(--status-warning-bg); color:#FCD34D; box-shadow:none}
.fila,.gu-fila,.pub-item,.guia-fila{border-bottom-color:var(--border-hairline)}
@media (hover:hover){.fila:hover{background:rgba(255,255,255,.02)}}
.pub-zona{background:var(--bg-sidebar); border-color:var(--border-highlight)}
.guia-paso{border-left-color:var(--accent-primary)} .guia-paso details{background:var(--bg-sidebar); border:1px solid var(--border-hairline)}
/* 6. Barra inferior (completa; solo cambia la apariencia) */
#tabbar{background:var(--bg-overlay); -webkit-backdrop-filter:blur(16px); backdrop-filter:blur(16px); border-top:1px solid var(--border-highlight)}
#tabbar button.tab{color:var(--text-secondary); border-radius:var(--radius-md)}
#tabbar button.tab.on{background:var(--accent-soft); color:#93C5FD}
#tabbar button.tab[data-tab]{border-bottom-width:2px}
/* 7. Ventanas emergentes (Nivel 4) */
#popup-inicio{background:rgba(5,6,10,.7)!important; -webkit-backdrop-filter:blur(6px); backdrop-filter:blur(6px)}
#popup-inicio>*{background:var(--bg-overlay); border:1px solid var(--border-highlight); border-radius:var(--radius-lg); box-shadow:var(--inner-specular), 0 24px 48px rgba(0,0,0,.65)}
::-webkit-scrollbar-thumb{background:#262B3D; border-color:var(--bg-canvas)}
.tabular-data,table.la td,.insignia,.chip{font-variant-numeric:tabular-nums}
table.la td.c.cambio{background:var(--accent-soft)} .el-m.on{background:var(--accent-soft)}
/* 8. Partituras: el panel claro pasa a oscuro (el lector de PDF mantiene su fondo de papel) */
.est-claro{background:var(--bg-surface); color:var(--text-primary); border:1px solid var(--border-hairline); border-radius:var(--radius-md)}
.est-claro select,.est-claro input[type=text],#vista-estudio .est-claro input[type=search]{background:var(--bg-sidebar); color:var(--text-primary); border:1px solid var(--border-hairline); border-radius:var(--radius-md)}
.est-claro .eb,#vista-estudio .est-claro .eb{background:var(--bg-elevated); color:var(--text-primary); border:1px solid var(--border-hairline); border-radius:var(--radius-sm)}
.est-claro .eb.on,#vista-estudio .est-claro .eb.on{background:var(--accent-primary); color:#fff; border-color:var(--accent-border)}
#vista-estudio .est-claro h3{color:var(--text-secondary)} #vista-estudio .est-claro label{color:var(--text-primary)}
#vista-estudio .est-seg{background:var(--bg-sidebar); border:1px solid var(--border-hairline); border-radius:var(--radius-md)}
#vista-estudio .est-seg .eb{background:transparent; color:var(--text-secondary); border:0}
#vista-estudio .est-seg .eb.on{background:var(--accent-primary); color:#fff; box-shadow:0 2px 12px rgba(59,130,246,.35)}
.est-ev,#vista-estudio .est-claro .est-ev{background:var(--bg-sidebar); border:1px solid var(--border-hairline)}
.est-ev.ev{border-left:3px solid var(--c-eventos,#0047BB)} .est-ev.en{border-left:3px solid var(--c-ensayo,#00B140)}
#vista-estudio .est-item{border-bottom-color:var(--border-hairline)}
.uno-grupo1,.uno-ahora{color:var(--text-secondary)}
.uno-lista,#uno-det{background:var(--bg-sidebar); border:1px solid var(--border-hairline); border-radius:var(--radius-md)}
#vista-estudio .est-claro .uno-fila{background:transparent; color:var(--text-primary); border-bottom:1px solid var(--border-hairline)}
#vista-estudio .est-claro .uno-fila.on{background:var(--accent-soft); box-shadow:inset 3px 0 0 var(--accent-primary)}
.uno-vacio{color:var(--text-secondary)} .uno-tit,.uno-rec .nom{color:var(--text-primary)} .uno-rec{border-bottom-color:var(--border-hairline)}
.uno-rec .par{background:rgba(255,255,255,.06); color:var(--text-secondary); border-radius:var(--radius-pill)}
</style>
    <h2>🎼 Partituras</h2>
    <div id="est-admin" class="oculto est-claro" style="margin-bottom:10px">
      <h3>Acceso a Partituras (administrador)</h3>
      <label class="est-sw"><input type="checkbox" id="est-instr"> Habilitar a todos los instrumentistas</label>
      <label class="est-sw"><input type="checkbox" id="est-global"> Habilitar a todos los usuarios</label>
      <div class="est-row"><input type="text" id="est-correo" placeholder="correo@ejemplo.com" aria-label="Correo de la persona">
        <button class="eb" data-est="dar" type="button">Habilitar</button><button class="eb" data-est="quitar" type="button">Retirar</button></div>
      <div id="est-autorizados" style="font-size:13px;margin-top:4px"></div>
    </div>
    <div class="est-claro">
      <div id="est-menu" class="est-seg" role="tablist"><button class="eb on" data-est="tab-prog" type="button" aria-label="Eventos y ensayos" title="Eventos y ensayos">📅 Eventos<span class="lg"> y ensayos</span></button><button class="eb" data-est="tab-uno" type="button" title="Escoger un solo canto del catálogo">🎵 Un canto</button><button class="eb" data-est="tab-cat" type="button" title="Mi set del catálogo">📚 Mi set</button></div>
      <div id="est-p-prog"><div id="est-prog-lista"></div></div>
      <div id="est-p-uno" class="oculto">
        <h3>Un canto del catálogo</h3>
        <div id="uno-grupos" aria-label="Grupo del canto"></div>
        <input type="search" id="uno-buscar" placeholder="Buscar canción…" aria-label="Buscar canción en el catálogo">
        <div id="uno-lista" class="uno-lista"></div>
        <div id="uno-det" class="oculto">
          <div class="uno-tit"></div>
          <div id="uno-recs"></div>
          <div id="uno-repro" class="oculto"><div class="uno-ahora" id="uno-ahora"></div><audio id="uno-audio" controls preload="none"></audio></div>
        </div>
      </div>
      <div id="est-p-cat" class="oculto">
        <h3>Mis sets (máximo 10 temas)</h3>
        <div class="est-row"><select id="est-rep" aria-label="Set"></select><input type="text" id="est-nombre" placeholder="Nombre del set" maxlength="60" aria-label="Nombre del set"></div>
        <div class="est-row"><button class="eb" data-est="nuevo" type="button">Nuevo</button><button class="eb" data-est="guardar" type="button">Guardar</button><button class="eb" data-est="borrar" type="button">Eliminar</button></div>
        <h3>Catálogo del repertorio</h3>
        <div class="est-row"><input type="search" id="est-buscar" placeholder="Buscar canción…" aria-label="Buscar canción en el catálogo"><select id="est-cat" aria-label="Canción"></select></div>
        <div class="est-row"><button class="eb" data-est="anadir" type="button">Añadir al set</button><button class="eb" data-est="abrir-cat" type="button">📖 Abrir ahora</button><span id="est-cuenta" style="font-size:13px"></span></div>
        <div id="est-items"></div>
        <div class="est-row"><button class="eb" data-est="leer-cat" type="button">📖 Leer este set</button></div>
      </div>
    </div>
  </div>

  <div class="card oculto" id="vista-lista-asist">
    <h3>📝 Lista de asistencia: ensayos y eventos</h3>
    <div id="la-grupos"></div>
    <div class="aviso" id="la-sub">Marque con ✓ a quienes asistieron y no registraron su asistencia. Las casillas con punto (•) las marcó la propia persona. En cada fecha hay dos casillas por persona: <b>Esp.</b> (se esperaba que asistiera, según quién fue citado; puede ajustarla) y <b>Asist.</b> (asistió realmente). Bajo la fecha se indica el grupo: <b>W1</b>, <b>W2</b> o <b>W1 + W2</b>. Los eventos aparecen desde el mismo día.</div>
    <div class="la-barra">
      <input type="search" id="la-buscar" placeholder="Buscar persona…" aria-label="Buscar persona">
      <select id="la-dias" aria-label="Periodo"><option value="30">Últimos 30 días</option><option value="45" selected>Últimos 45 días</option><option value="90">Últimos 90 días</option><option value="180">Últimos 180 días</option></select>
      <button class="btn-accent btn-small" id="la-guardar" type="button" disabled>💾 Guardar</button>
      <span id="la-cambios" class="la-cambios"></span>
    </div>
    <div id="la-tabla" class="la-scroll" tabindex="0" aria-label="Lista de asistencia"></div>
  </div>

  <div class="card oculto" id="vista-elenco">
    <h3 id="el-titulo">📋 Elenco</h3>
    <div class="aviso" id="el-sub"></div>
    <div class="el-barra">
      <button class="btn-accent btn-small" id="el-guardar" type="button" disabled>💾 Guardar</button>
      <button class="btn-secondary btn-small" id="el-volver" type="button">← Evento</button>
      <button class="btn-secondary btn-small" id="el-traer" type="button" title="Marca a quienes ya confirmaron su participación o fueron asignados">↺ Marcar a los confirmados</button>
      <span id="el-cambios" class="la-cambios"></span>
    </div>
    <div class="aviso" id="el-resumen"></div>
    <div class="set-titulo">Integrantes del equipo</div>
    <div class="el-filtros">
      <input type="search" id="el-buscar" placeholder="Buscar por nombre o posición…" aria-label="Buscar integrante">
      <div class="el-seg" id="el-seg"><button type="button" class="on" data-elfn="Todos">Todos</button><button type="button" data-elfn="Cantante">Cantantes</button><button type="button" data-elfn="Instrumentista">Instrumentistas</button><button type="button" data-elfn="Otro">Otros</button></div>
      <span class="el-mas"><button type="button" id="el-vis-si" class="btn-secondary btn-small">☑ Marcar visibles</button><button type="button" id="el-vis-no" class="btn-secondary btn-small">☐ Quitar visibles</button></span>
    </div>
    <div id="el-lista" class="el-lista" role="group" aria-label="Integrantes del equipo"></div>
    <div class="set-titulo">Invitados (no hacen parte del equipo)</div>
    <div class="aviso">Escriba a quienes participarán en este evento sin ser del equipo, con su función y posición. Aparecen en el programa marcados como invitados.</div>
    <div id="el-inv"></div>
    <button type="button" class="btn-secondary btn-small" id="el-inv-add">➕ Agregar invitado</button>
    <div class="aviso" style="margin-top:10px;">Mientras este listado tenga personas, <b>el programa, el informe y la lista de asistencia usan este listado</b>; si lo deja vacío, vuelve a usarse lo confirmado.</div>
    <datalist id="el-dl-pos"></datalist>
  </div>

  <div class="card oculto" id="vista-frecuencia">
    <h3>Frecuencia de cantos</h3>
    <div id="tb-frecuencia"></div>
    <div class="aviso" id="fq-resumen"></div>
    <div class="botones" style="margin:6px 0;"><input type="search" id="fq-buscar" placeholder="Buscar canto…" aria-label="Buscar canto" style="margin:0;">
      <select id="fq-filtro" aria-label="Filtro" style="margin:0;"><option value="todos">Todos los cantos</option><option value="usados">Solo los programados</option><option value="sinusar">Nunca programados</option></select></div>
    <div class="botones"><button class="btn-accent btn-small" id="fq-csv" type="button">⬇ Descargar para Excel (CSV)</button></div>
    <div class="aviso">Cada columna es un evento, de la fecha más antigua (izquierda) a la más reciente (derecha). ● = el canto se programó ese día. Las columnas de fecha futura aparecen en dorado.</div>
    <div id="fq-tabla" tabindex="0" aria-label="Tabla de frecuencia de cantos" style="overflow:auto;max-height:70vh;border:1px solid var(--bd);border-radius:6px;"></div>
  </div>

  <div class="card oculto" id="vista-ensambles">
    <h3>Ensambles (esquemas de montaje)</h3>
    <div class="aviso">Un ensamble define a qué Worship va dirigido un evento y qué funciones se necesitan (puede combinar varias, con su cantidad). Se aplica al programar un evento y se puede reutilizar, duplicar y modificar. Al aplicarlo, el evento guarda su propia copia.</div>
    <div id="ens-lista"></div>
    <div class="botones"><button class="btn-accent" id="ens-nuevo" type="button">➕ Nuevo ensamble</button></div>
    <div id="fn-bloque" style="margin-top:12px;border-top:1px solid var(--bd);padding-top:10px;">
      <h3>Funciones de instrumentistas</h3>
      <div class="aviso">Cree aquí las funciones que falten (Pianista, Trombonista, Bajista…). Después asígnelas a cada músico en Usuarios › Integrantes (columna «Parte», con Worship = BANDA) y úselas al armar ensambles y eventos. Las voces (Soprano, Contralto, Tenor, Bajo, Voz Lid.) ya existen.</div>
      <div id="fn-lista"></div>
      <label for="fn-nombre"><b>Nueva función</b></label>
      <input type="text" id="fn-nombre" maxlength="40" placeholder="Ej.: Trombonista" autocomplete="off">
      <div class="botones"><button class="btn-accent" id="fn-crear" type="button">➕ Crear función</button></div>
      <div class="aviso" id="fn-aviso" aria-live="polite"></div>
    </div>
    <div id="ens-form" class="oculto" style="margin-top:12px;border-top:1px solid var(--bd);padding-top:10px;">
      <h3 id="ens-form-titulo">Nuevo ensamble</h3>
      <label for="ens-nombre"><b>Nombre</b></label><input type="text" id="ens-nombre" maxlength="80" placeholder="Ej.: Sábado W1 completo">
      <label for="ens-desc">Descripción (opcional)</label><input type="text" id="ens-desc" maxlength="300">
      <label for="ens-alcance"><b>Dirigido a</b> (quiénes confirman; instrumentistas, voces líderes y Departamento siempre pueden)</label><select id="ens-alcance"></select>
      <label><b>Funciones requeridas</b> (agregue todas las que necesite)</label>
      <div id="ens-funciones"></div>
      <button class="btn-secondary btn-small" id="ens-add-funcion" type="button">➕ Agregar función</button>
      <div class="botones" style="margin-top:10px;"><button class="btn-accent" id="ens-guardar" type="button">💾 Guardar ensamble</button><button class="btn-secondary" id="ens-cancelar" type="button">Cancelar</button></div>
      <div class="aviso" id="ens-aviso"></div>
    </div>
  </div>

  <div class="card oculto" id="vista-correo">
    <h3>Correo remitente de los informes</h3>
    <div class="aviso">Elija desde qué cuenta se envían los informes por correo. Puede cambiarlo cuando quiera.</div>
    <div id="cm-cuerpo"></div>
  </div>

  <div class="card oculto" id="vista-gestion">
    <h3>Usuarios</h3>
    <div class="usr-tabs"><button type="button" class="btn-small btn-primary" data-usr-tab="gestion">🛠️ Integrantes</button><button type="button" class="btn-small btn-secondary oculto" data-usr-tab="registro" data-rol="admin">📝 Registro y pendientes</button></div>
    <div id="gu-resumen" class="aviso"></div>
    <div id="gu-modulos" class="card oculto" style="margin:0 0 8px;"></div>
    <details class="gu-fila" id="gu-nuevo"><summary><b>➕ Agregar integrante a este módulo</b></summary><div class="gu-edit">
      <label for="gu-n-correo">Correo de Google</label><input type="email" id="gu-n-correo" placeholder="nombre@gmail.com" autocomplete="off">
      <label for="gu-n-nombre">Nombre (solo si es una persona nueva)</label><input type="text" id="gu-n-nombre" maxlength="80">
      <label for="gu-n-parte">Función / categoría en este módulo</label><select id="gu-n-parte"></select>
      <button class="btn-accent" id="btn-gu-agregar" type="button">Agregar a este módulo</button>
      <div class="aviso">Si la persona ya tiene cuenta (por ejemplo en el otro módulo), se le añade este módulo <b>sin duplicar su cuenta</b> y sin cambiar nada de su otro módulo.</div>
    </div></details>
    <div class="botones" style="margin:6px 0 10px;">
      <button class="btn-primary btn-small" id="btn-tablero" type="button">📊 Tablero del equipo</button>
      <button class="btn-primary btn-small" id="btn-actividad" type="button">📈 Actividad de uso</button>
    </div>
    <div class="botones" style="margin:6px 0;">
      <input type="search" id="gu-buscar" placeholder="Buscar por nombre o correo" aria-label="Buscar usuario" style="margin:0;">
    </div>
    <label for="gu-filtro" style="font-size:13px;"><b>Mostrar</b></label>
    <select id="gu-filtro">
      <option value="">Todos</option><option value="Pendiente">Pendientes</option><option value="Activo">Activos</option><option value="Inactivo">Inactivos</option>
      <option value="__cargo">Con algún cargo</option>
    </select>
    <div id="gu-lista"></div>
    <button class="btn-secondary" id="btn-gu-actualizar">↻ Actualizar</button>
    <div class="aviso">Toque un usuario para ver y cambiar su estado y sus cargos. Los cambios se guardan en la hoja Usuarios y quedan registrados en la hoja Cambios. Solo un administrador puede dar o quitar el cargo de Administrador.</div>
  </div>

  <!-- Tablero del equipo musical (v3.13.0) -->
  <div class="card oculto" id="vista-tablero">
    <h3>Tablero del equipo musical</h3>
    <div id="tb-contenido"></div>
    <button class="btn-secondary" id="btn-tb-actualizar" type="button">↻ Actualizar</button>
    <button class="btn-secondary" data-volver-gestion="1" type="button">← Volver a Usuarios</button>
  </div>

  <!-- Actividad de uso (v3.13.0) -->
  <div class="card oculto" id="vista-actividad">
    <h3>Actividad de uso de la aplicación</h3>
    <div class="botones">
      <div style="flex:1"><label for="ac-desde" style="font-size:12px;">Desde</label><input type="date" id="ac-desde"></div>
      <div style="flex:1"><label for="ac-hasta" style="font-size:12px;">Hasta</label><input type="date" id="ac-hasta"></div>
    </div>
    <div class="botones">
      <div style="flex:1"><label for="ac-worship" style="font-size:12px;">Área / Worship</label><select id="ac-worship"></select></div>
      <div style="flex:1"><label for="ac-parte" style="font-size:12px;">Función</label><select id="ac-parte"></select></div>
      <div style="flex:1"><label for="ac-estado" style="font-size:12px;">Estado</label><select id="ac-estado"><option value="">Todos</option><option>Activo</option><option>Inactivo</option></select></div>
    </div>
    <button class="btn-accent" id="btn-ac-consultar" type="button">Consultar</button>
    <div id="tb-actividad"></div>
    <div id="ac-contenido"></div>
    <button class="btn-secondary" data-volver-gestion="1" type="button">← Volver a Usuarios</button>
  </div>

  <!-- Publicidad: subir imágenes a la carpeta de publicidad (Administrador y Programador) -->
  <div class="card oculto" id="vista-publicidad">
    <h3>Subir publicidad</h3>
    <label class="pub-zona" id="pub-zona" for="pub-archivo">
      <span class="pub-ico" aria-hidden="true">🖼️</span>
      <b id="pub-titulo-zona">Arrastre las imágenes aquí</b>
      <span>o toque para elegirlas desde su galería o sus carpetas</span>
    </label>
    <input type="file" id="pub-archivo" class="pub-input" accept="image/*" multiple>
    <div id="pub-cola"></div>
    <div class="botones">
      <button class="btn-accent" id="btn-pub-subir" disabled>⬆ Subir a la carpeta de publicidad</button>
      <button class="btn-secondary" id="btn-pub-limpiar" disabled>Quitar todas</button>
    </div>
    <div class="grupo">
      <label><b>Imágenes en la carpeta</b> <span class="aviso" id="pub-total"></span></label>
      <div id="pub-lista"></div>
      <button class="btn-secondary" id="btn-pub-actualizar">↻ Actualizar</button>
    </div>
    <div class="aviso">El mensaje de bienvenida muestra la imagen <b>más reciente</b> de esta carpeta (hasta 3 MB). Las fotos grandes se reducen automáticamente en su dispositivo antes de subirlas. Formatos: JPG, PNG, WEBP y GIF.</div>
  </div>

  <!-- Panel de ensayo (único; lo usan la biblioteca y los eventos) -->
  <div class="card oculto" id="panel-ensayo">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
      <h3 id="titulo-ensayo" style="margin:0;">Ensayo</h3>
      <button class="btn-secondary btn-small" id="btn-cerrar-panel">✕ Cerrar</button>
    </div>
    <div id="sin-recursos" class="aviso oculto">Esta canción no tiene recursos disponibles para su parte.</div>

    <div class="grupo" id="bloque-audio">
      <label for="sel-audio">🎧 Audio (MP3)</label>
      <select id="sel-audio"></select>
      <div class="botones">
        <button class="btn-primary" id="btn-abrir-audio">▶ Cargar audio</button>
        <button class="btn-secondary" id="btn-cerrar-audio">✕ Cerrar audio</button>
      </div>
      <div id="zona-audio" class="oculto" style="margin-top:8px;">
        <audio id="audio" controls controlsList="nodownload" style="width:100%;"></audio>
        <button class="btn-secondary" id="btn-loop" style="margin-top:6px;">🔁 Repetir: NO</button>
        <button class="btn-secondary oculto" id="btn-desc-audio" data-desc="1" style="margin-top:6px;">⬇ Descargar audio (con marca)</button>
      </div>
      <div id="bloque-secuencia" style="margin-top:14px;padding-top:10px;border-top:1px dashed var(--bd);">
        <label>🎼 Secuencia de ensayo</label>
        <div class="aviso">Elija una parte arriba y pulse «Agregar». Puede repetir la misma parte cuantas veces quiera (ej.: Tenor Voz I → Coro → Voz II → Coro → Puente → Coro final). Se reproducen una tras otra.</div>
        <button class="btn-accent" id="btn-seq-agregar" style="margin-top:6px;">＋ Agregar a la secuencia el audio elegido</button>
        <div id="seq-lista"></div>
        <div id="seq-estado" class="aviso" aria-live="polite"></div>
        <div class="botones">
          <button class="btn-primary" id="btn-seq-play">▶ Reproducir secuencia</button>
          <button class="btn-secondary" id="btn-seq-stop">⏹ Detener</button>
        </div>
        <div class="botones">
          <button class="btn-secondary" id="btn-seq-loop">🔁 Repetir toda la secuencia: NO</button>
          <button class="btn-secondary" id="btn-seq-vaciar">🗑 Vaciar</button>
        </div>
      </div>
    </div>

    <div class="grupo" id="bloque-pdf">
      <label for="sel-pdf">📄 Partitura o letra (PDF)</label>
      <select id="sel-pdf"></select>
      <div class="botones">
        <button class="btn-primary" id="btn-abrir-pdf">📖 Abrir documento</button>
        <button class="btn-secondary oculto" id="btn-estudiar" type="button">🎼 Estudiar con anotaciones</button>
        <button class="btn-secondary" id="btn-cerrar-pdf">✕ Cerrar documento</button>
        <button class="btn-secondary oculto" id="btn-desc-pdf" data-desc="1">⬇ Descargar PDF (con marca)</button>
      </div>
      <div id="visor-pdf" class="oculto" style="margin-top:10px;"></div>
    </div>
  </div>

  <datalist id="sugerencias-nota">
    <option value="Oración"><option value="Diezmos"><option value="Ofrendas"><option value="Doxología"><option value="Imposición">
    <option value="Lectura bíblica"><option value="Bienvenida"><option value="Himno de apertura"><option value="Cena del Señor"><option value="Bendición final">
  </datalist>

  <!-- ¿Participa en el próximo evento? -->
  <div id="vista-pendiente" class="oculto" style="position:fixed;inset:0;background:rgba(0,0,0,.65);z-index:75;display:flex;align-items:center;justify-content:center;padding:14px;">
    <div style="max-width:460px;width:100%;background:var(--s);color:var(--tx);border-radius:12px;padding:16px;">
      <h3 style="margin-top:0;">¿Participa en este evento?</h3>
      <div id="pen-cuerpo"></div>
      <div class="aviso oculto" id="pen-oblig"><b>Debe responder para continuar.</b> Mientras no lo haga no podrá abrir el material de ensayo ni el repertorio. Si no puede asistir, elija «No podré asistir».</div>
      <div class="botones" style="margin-top:12px;flex-direction:column;">
        <button class="btn-accent" id="pen-si" type="button">✔ Confirmar mi asistencia</button>
        <button class="btn-secondary" id="pen-no" type="button">✖ No podré asistir</button>
        <button class="btn-secondary" id="pen-luego" type="button">Decidir después</button>
      </div>
      <div class="aviso" id="pen-aviso"></div>
    </div>
  </div>

  <!-- Informe oficial -->
  <div id="vista-informe" class="oculto" style="position:fixed;inset:0;background:rgba(0,0,0,.8);z-index:61;align-items:flex-start;justify-content:center;padding:12px;overflow:auto;">
    <div style="max-width:680px;width:100%;background:var(--s);color:var(--tx);border-radius:10px;padding:12px;">
      <img id="img-informe" alt="Informe oficial del programa" style="display:block;width:100%;height:auto;border:1px solid var(--bd);">
      <div class="botones" style="margin-top:10px;">
        <button class="btn-primary" id="btn-inf-pdf" type="button">📄 Guardar PDF</button>
        <button class="btn-secondary" id="btn-inf-png" type="button">🖼️ Guardar imagen</button>
        <button class="btn-accent" id="btn-inf-correo" type="button">✉️ Enviar por correo…</button>
        <button class="btn-primary" id="btn-inf-comp-pdf" type="button">📤 Compartir PDF</button>
        <button class="btn-primary" id="btn-inf-comp-png" type="button">📤 Compartir imagen</button>
      </div>
      <div id="inf-correo" class="oculto" style="margin-top:8px;">
        <label for="inf-para">Para (separe con comas)</label>
        <textarea id="inf-para" rows="2" placeholder="correo1@ejemplo.com, correo2@ejemplo.com"></textarea>
        <div id="inf-destinos" class="aviso" style="display:none;"></div>
        <label for="inf-asunto">Asunto</label><input type="text" id="inf-asunto" maxlength="150">
        <label for="inf-msg">Mensaje (opcional)</label><textarea id="inf-msg" rows="3" maxlength="2000"></textarea>
        <div class="aviso" id="inf-remitente"></div>
        <button class="btn-accent" id="btn-inf-enviar" type="button">Enviar</button>
      </div>
      <div class="aviso" id="inf-aviso"></div>
      <button class="btn-secondary" id="btn-inf-cerrar" type="button">✕ Cerrar</button>
    </div>
  </div>

  <!-- Imagen de bienvenida -->
  <div id="popup-inicio" class="oculto" style="position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:50;align-items:center;justify-content:center;padding:16px;">
    <div style="position:relative;max-width:560px;width:100%;max-height:92vh;background:#000;border-radius:10px;overflow:auto;">
      <button id="popup-cerrar" aria-label="Cerrar" style="position:absolute;top:6px;right:6px;width:40px;height:40px;border-radius:50%;margin:0;padding:0;background:#fff;color:#000;font-size:20px;">✕</button>
      <img id="popup-img" alt="Aviso" style="display:block;width:100%;height:auto;">
    </div>
  </div>

  <!-- Consola de estado -->
  <div class="card oculto" id="card-log">
    <details open>
      <summary>Estado del sistema</summary>
      <pre id="log">Estado del sistema:</pre>
    </details>
  </div>

  <div style="font-size:11px;color:var(--mu);text-align:center;margin:6px 0 20px;">
    Documentos protegidos bajo derechos institucionales de Palermo Music.
  </div>

  <div id="est-lector" class="oculto" role="dialog" aria-label="Lector de partituras">
  <div id="lec-cen" class="lec-cen">
    <div id="est-area" class="oculto"><div id="est-wrap"><canvas id="est-pdf"></canvas><canvas id="est-ink"></canvas></div></div>
    <div class="lec-z izq" data-lec-z="-1" title="Toque: página anterior · 3 toques: partitura anterior"></div>
    <div class="lec-z cen" data-lec-z="0"></div>
    <div class="lec-z der" data-lec-z="1" title="Toque: página siguiente · 3 toques: partitura siguiente"></div>
    <div id="est-aviso"></div><div id="lec-aviso" class="lec-aviso"></div><button id="lec-undo" class="lec-undo oculto" type="button">↩ Deshacer</button><div id="lec-chip" class="lec-chip"></div>
    <button id="lec-fab" class="lec-fab" type="button" data-est="fab" title="Abrir el menú" aria-label="Abrir o cerrar el menú" aria-expanded="false">⋯</button>
  </div>
  <aside class="lec-izq" id="lec-izq" aria-label="Menú del lector">
    <div class="lec-ph"><span>🎵 MIS REPERTORIOS</span><small><span id="est-titulo"></span> <span id="est-estado"></span></small></div>
    <div class="lec-sec">
      <div class="lec-h">Herramientas</div>
      <div class="lec-tools">
        <button class="lt on" type="button" data-est-tool="mano" title="Mano: leer y mover la partitura (sin dibujar)"><i>✋</i><b>Mano</b></button>
        <button class="lt" type="button" data-est-tool="p" title="Lápiz"><i>✏️</i><b>Lápiz</b></button>
        <button class="lt" type="button" data-est-tool="h" title="Marcador semitransparente"><i>🖍</i><b>Marcador</b></button>
        <button class="lt" type="button" data-est-tool="t" title="Texto"><i>🔤</i><b>Texto</b></button>
        <button class="lt" type="button" data-est-tool="l" title="Línea recta"><i>╱</i><b>Línea</b></button>
        <button class="lt" type="button" data-est-tool="a" title="Flecha"><i>➚</i><b>Flecha</b></button>
        <button class="lt" id="lec-fig" type="button" data-est="figura" title="Figura: rectángulo; un segundo toque cambia a elipse"><i>▭</i><b>Figura</b></button>
        <button class="lt" type="button" data-est-tool="b" title="Borrador: toca una anotación para quitarla"><i>🧽</i><b>Borrador</b></button>
        <button class="lt" type="button" data-est-tool="s" title="Seleccionar y mover una anotación"><i>⬚</i><b>Seleccionar</b></button>
        <button class="lt" type="button" data-est="eliminar-sel" title="Eliminar la anotación seleccionada"><i>🗑</i><b>Quitar</b></button>
      </div>
      <div class="lec-fila"><span>Color</span>
        <button class="sw-c" type="button" data-c="#d62828" style="background:#d62828" title="Rojo"></button><button class="sw-c" type="button" data-c="#0047BB" style="background:#0047BB" title="Azul"></button><button class="sw-c" type="button" data-c="#00B140" style="background:#00B140" title="Verde"></button><button class="sw-c" type="button" data-c="#FF6A13" style="background:#FF6A13" title="Naranja"></button><button class="sw-c" type="button" data-c="#111111" style="background:#111" title="Negro"></button>
        <input type="color" id="est-color" value="#d62828" title="Otro color (se recuerda el último)"></div>
      <div class="lec-fila"><span>Grosor</span><input type="range" id="est-grosor" min="1" max="12" value="3"></div>
      <div class="lec-fila"><span>Opacidad</span><input type="range" id="est-op" min="20" max="100" value="100"></div>
      <div class="lec-acc4">
        <button class="lt" type="button" data-est="undo" title="Deshacer"><i>↶</i><b>Deshacer</b></button>
        <button class="lt" type="button" data-est="redo" title="Rehacer"><i>↷</i><b>Rehacer</b></button>
        <button class="lt rojo" type="button" data-est="limpiar" title="Limpiar las anotaciones de esta página (el PDF no se toca)"><i>🧹</i><b>Limpiar página</b></button>
        <button class="lt rojo" type="button" data-est="limpiar-doc" title="Limpiar todas las anotaciones de esta partitura (pide confirmación)"><i>🗑</i><b>Limpiar todo</b></button>
      </div>
    </div>
    <div class="lec-sec">
      <div class="lec-h">Página</div>
      <div class="lec-nav">
        <button class="ib" type="button" data-est="cprev" title="Partitura anterior">⏮</button><button class="ib" type="button" data-est="prev" title="Página anterior">◀</button>
        <input type="text" id="est-pag" class="lec-pgin" inputmode="numeric" aria-label="Ir a la página"><span id="est-total" class="lec-tx"></span>
        <button class="ib" type="button" data-est="next" title="Página siguiente">▶</button><button class="ib" type="button" data-est="cnext" title="Partitura siguiente">⏭</button>
        <div class="lec-sep"></div>
        <button class="ib" type="button" data-est="zm" title="Alejar">−</button><button class="ib" type="button" data-est="ajuste" title="Ver la hoja completa">⤢</button><button class="ib" type="button" data-est="zp" title="Acercar">＋</button><button class="ib" type="button" data-est="full" title="Pantalla completa">⛶</button>
      </div>
    </div>
    <div class="lec-sec">
      <div class="lec-h">Temas</div>
      <select id="lec-rep" title="Cambiar de repertorio"></select>
      <div id="lec-lista"></div>
    </div>
    <div class="lec-sec">
      <div class="lec-h">Opciones</div>
      <label class="sw"><span>Al terminar una partitura, pasar a la siguiente</span><input type="checkbox" id="est-encadenar" role="switch"></label>
      <label class="sw"><span>Tocar el costado de la pantalla pasa la página</span><input type="checkbox" id="lec-zonas" role="switch"></label>
      <div class="lec-btns">
        <button class="cb oculto" type="button" data-desc="1" data-est="export-orig" title="Descargar esta partitura o letra con marca de agua (sin anotaciones)">⬇ Descargar</button><button class="cb oculto" type="button" data-desc="1" data-est="export-pdf" title="Descargar el PDF con tus anotaciones y la marca de agua">⤓ PDF anotado</button>
        <button class="cb" type="button" data-est="resp-exp" title="Guardar un respaldo de tus anotaciones">⤓ Respaldo</button>
        <button class="cb" type="button" data-est="resp-imp" title="Restaurar anotaciones desde un respaldo">⤒ Restaurar</button>
        <input type="file" id="est-resp-file" accept=".json,application/json" class="oculto">
      </div>
      <div class="lec-btns">
        <button class="cb oculto" type="button" id="son-abrir" data-est="son-abrir" title="Estudio Sonoro: oír las notas de la partitura (alfa)">🎹 Sonoro</button>
      </div>
      <div class="lec-btns">
        <button class="cb" type="button" data-est="lec-liberar" title="Liberar: seguir usando la app; el lector queda en una burbuja">🔓 Liberar</button>
        <button class="cb" type="button" data-est="lec-cerrar" title="Cerrar el lector">✕ Cerrar lector</button>
      </div>
    </div>
  </aside>
</div>
<button id="est-flota" class="oculto" type="button" title="Volver al lector de partituras">🎼 Volver al lector <span id="est-flota-t"></span></button>

<nav id="tabbar" class="oculto" aria-label="Navegación principal"><div class="tabs">
    <button class="tab on" data-tab="inicio" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg><span>Inicio</span></button>
    <button class="tab" data-tab="eventos" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><span>Eventos</span></button>
    <button class="tab oculto" data-tab="lectura" type="button" aria-label="Lectura de partituras"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg><span>Partituras</span></button>
    <button class="tab" data-tab="ensayo" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="5" height="7" rx="2"/><rect x="16" y="14" width="5" height="7" rx="2"/></svg><span>Práctica</span></button>
    <button class="tab" data-tab="calentar" type="button" aria-label="Calentamientos vocales"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span>Calentar</span></button>
    <button class="tab" data-tab="mas" type="button"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/></svg><span>Más</span></button>
  </div></nav>

<script>
  // v4.5.0: el visor de PDF (≈300 KB) se descarga solo la primera vez que se abre un PDF, no al arrancar.
  let _pdfjsPromesa = null;
  function cargarPdfJs() {
    if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
    if (_pdfjsPromesa) return _pdfjsPromesa;
    _pdfjsPromesa = new Promise((ok, mal) => {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
      s.onload = () => { try { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'; } catch (e) {} ok(window.pdfjsLib); };
      s.onerror = () => { _pdfjsPromesa = null; mal(new Error('No se pudo cargar el visor de PDF. Revise la conexión e intente de nuevo.')); };
      document.head.appendChild(s);
    });
    return _pdfjsPromesa;
  }

  const API_URL = 'https://script.google.com/macros/s/AKfycbxxcG1cmHhAxffQTFz1P1XYJhpcswbtNec-XSz2xZkpXI3tSLm578aOwUBOOhCwJRKZZg/exec';

  const VERSION_SERVIDOR_ESPERADA = 'v7.1.1';
  const BUILD_PAGINA = 'página 2026-12-18 · 15:30';      // se muestra al iniciar sesión: sirve para comprobar qué versión carga cada dispositivo
  let PRECARGA_OK = false, SONORO_OK = false;        // el servidor entiende «precarga» y «actividad_apertura» (v6.10+)
  let MODULO = '';                 // módulo activo: '' (aún sin elegir) | 'Worship' | 'Coro'
  let ICONOS_MOD = { Worship: '🎸' }, NOMBRES_MOD = { Worship: 'Worship' };
  const nombreMod = m => ((ICONOS_MOD[m] || '') + ' ' + (NOMBRES_MOD[m] || m)).trim();
  let PUEDE_DESCARGAR = false, PUEDE_ESTUDIO = false;
  const esGrupo = () => !!MODULO && MODULO !== 'Worship';          // «agrupación adicional» (Coro u otra): no usa Worship 1/2/3
  // contexto del ensayo que se está viendo: permite abrir el material de SUS cantos sin responder antes el próximo evento
  const ctxEns = () => (esEnsVista() && vistaEv ? { ctxEvento: vistaEv.idEvento } : {});
  let ID_TOKEN = null;
  /* ---- Persistencia local (sesión propia y estado de trabajo) ---- */
  // v6.1.0: la sesión y la agrupación se guardan en DOS lugares (localStorage y sessionStorage): si el navegador bloquea o limpia uno
  // (ventanas integradas, modo privado, ahorro de memoria), la recarga al cambiar de agrupación no obliga a iniciar sesión otra vez.
  const lsGet = k => { let v = null; try { v = localStorage.getItem(k); } catch (e) {} if (v == null) { try { v = sessionStorage.getItem('ls_' + k); } catch (e) {} } return v; };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} try { sessionStorage.setItem('ls_' + k, v); } catch (e) {} };
  const lsDel = k => { try { localStorage.removeItem(k); } catch (e) {} try { sessionStorage.removeItem('ls_' + k); } catch (e) {} };
  let SESION = lsGet('pm_sesion') || null;     // token de sesión emitido por el servidor (sin vencimiento práctico)
  let ultimoContacto = Date.now();
  const ESTADO_CLAVE = 'pm_estado', RESTAURAR_HORAS = 24 * 30;
  let est = {};
  function estadoGuardar(parcial) { est = Object.assign(est, parcial, { ts: Date.now() }); lsSet(ESTADO_CLAVE, JSON.stringify(est)); }
  let rol = '';
  let permisos = { programar: false, reordenar: false, sincronizar: false, usuarios: false };   // los define el servidor
  let ocupado = false;
  let catalogo = [];            // canciones disponibles (solo con recursos)
  let setsEv = [{ nombre: 'Set 1', mensaje: '', canciones: [], notas: {} }];   // constructor de evento: sets con cantos en orden
  let setActivo = 0;            // set al que se agregan los cantos
  let eventoEditando = null;    // {idEvento, estado} si se edita un evento existente
  let recursos = [];            // recursos de la canción abierta
  let cancionAbierta = '';      // id de la canción del panel de ensayo
  let claveEvento = '';         // clave de idempotencia del evento en curso
  let urlAudio = null;
  let pdfActual = null;
  let idRender = 0;

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const programa = () => !!permisos.programar;

  // el logo puede llamarse de varias formas en GitHub: prueba nombres habituales antes de ocultarlo
  const LOGOS = ['logo-palermo.png', 'logo.png', 'logo.jpg', 'logo.jpeg', 'logo.svg', 'Logo.png', 'logo.webp'];
  function logoSiguiente(img) {
    const i = Number(img.dataset.i || 0) + 1; img.dataset.i = i;
    if (i < LOGOS.length) img.src = LOGOS[i]; else img.style.display = 'none';
  }
  function log(msg) {
    if (!permisos.programar && /^(No se|Error|AVISO)/.test(msg)) {   // quien no ve la consola igual debe enterarse de un fallo
      $('aviso-usuario').textContent = '⚠ ' + msg; $('aviso-usuario').classList.remove('oculto');
    }
    const el = $('log');
    el.textContent += '\n> ' + msg;
    el.scrollTop = el.scrollHeight;
  }

  const ERRORES = {
    FUNCION_INVALIDA: 'Esa voz o función no existe.', PERSONA_NO_EN_EVENTO: 'Esa persona no figura como participante de este evento.', ENSAYO_SIN_PERSONAS: 'Un ensayo no programa personas.',
    SOLO_ADMIN_GENERAL: 'Solo un administrador general puede hacer esto.',
    MODULO_NO_AUTORIZADO: 'Su cuenta no pertenece a este módulo o está inactiva en él.',
    MODULO_INVALIDO: 'El módulo indicado no existe.',
    WORSHIP_NO_APLICA_AL_CORO: 'La pertenencia a Worship no se usa en el Coro.',
    SOLO_ADMIN_GENERAL_TOCA_ADMIN_GENERAL: 'Solo un administrador general puede modificar a otro administrador general.',
    SIN_MODULOS: 'La persona quedaría sin ningún módulo. Use «Inactivo» en su lugar.',
    CORREO_INVALIDO: 'El correo no es válido.',
    NO_AUTORIZADO: 'Su cuenta no está autorizada o está inactiva. Si cree que es un error, comuníquese con el administrador.',
    USUARIO_PENDIENTE: 'Su registro está PENDIENTE: un administrador debe activar su cuenta. Vuelva a entrar cuando se lo indiquen.',
    REGISTRO_RECIBIDO: 'Su solicitud quedó registrada como PENDIENTE. Avise al administrador para que active su cuenta y vuelva a entrar después.',
    REGISTRO_LLENO: 'Hay demasiadas solicitudes pendientes. Avise al administrador.',
    NO_AUTORIZADO_PARA_SINCRONIZAR: 'No tiene permiso para sincronizar el catálogo.',
    SIN_USUARIOS_SELECCIONADOS: 'No hay usuarios seleccionados.',
    TOKEN_INVALIDO: 'La sesión de Google no es válida. Inicie sesión de nuevo.',
    TOKEN_EXPIRADO: 'La sesión de Google venció. Inicie sesión de nuevo.',
    SIN_TOKEN: 'Primero inicie sesión con Google.',
    SIN_PERMISO_PARTE: 'Este archivo no corresponde a su parte.',
    RECURSO_NO_REGISTRADO: 'El archivo ya no está en la carpeta de esta canción. Cierre y vuelva a abrir el panel.',
    CANCION_NO_DISPONIBLE: 'La canción no está disponible (sin MP3/PDF o inactiva).',
    SOLO_ADMIN: 'Solo un administrador puede hacer esto.',
    QR_NO_DISPONIBLE: 'El QR publicado ya no está disponible.',
    SOLO_IMAGENES: 'El archivo no es una imagen válida (JPG, PNG, WEBP o GIF).',
    IMAGEN_NO_ENCONTRADA: 'Esa imagen ya no está en la carpeta (¿otra persona la movió?). Actualice la lista.',
    IMAGEN_MUY_GRANDE: 'La imagen pesa más de 3 MB.',
    CARPETA_NO_ACCESIBLE: 'El servidor no puede abrir la carpeta de publicidad en Drive.',
    SIN_PERMISO_CARPETA: 'El servidor no tiene permiso para guardar en la carpeta de publicidad. Comparta la carpeta con la cuenta propietaria del script como Editor.',
    CARPETA_LLENA: 'La carpeta de publicidad ya tiene demasiadas imágenes. Borre algunas desde Drive.',
    SIN_ARCHIVO: 'No se recibió ningún archivo.',
    ARCHIVO_INVALIDO: 'El archivo está dañado o no se pudo leer.',
    SIN_PERMISO: 'Solo un administrador o programador activo puede usar la gestión de usuarios.',
    NO_AUTOMODIFICAR: 'No puede modificar su propia cuenta.',
    SOLO_ADMIN_TOCA_ADMIN: 'Solo un administrador puede modificar a otro administrador.',
    SOLO_ADMIN_OTORGA_ADMIN: 'Solo un administrador puede dar o quitar el cargo de Administrador.',
    ULTIMO_ADMIN: 'Debe quedar al menos un administrador activo.',
    NO_AUTOELIMINAR: 'No puede eliminar su propia cuenta.',
    CORREO_YA_EXISTE: 'Ese correo ya pertenece a otra cuenta. Si es una cuenta duplicada, elimínela primero.',
    MISMO_CORREO: 'El correo nuevo es igual al actual.',
    ACCION_INVALIDA: 'El servidor todavía no tiene esta función: instale la «Nueva versión» del Apps Script con el Codigo.gs más reciente.',
    CONFIRMACION_REQUERIDA: 'La confirmación no coincide con el correo. No se eliminó nada.',
    USUARIO_EN_OTROS_MODULOS: 'Esta persona tiene acceso a otros módulos: solo un administrador general puede eliminarla por completo. Use «Quitar de este módulo».',
    SOLO_ADMIN_GENERAL_TOCA_ADMIN_GENERAL: 'Solo un administrador general puede modificar o eliminar a otro administrador general.',
    CAMBIO_CONCURRENTE: 'Otra persona modificó a este usuario mientras tanto. Actualice la lista y repita el cambio.',
    OCUPADO: 'El sistema está ocupado. Intente de nuevo en unos segundos.',
    USUARIO_NO_ENCONTRADO: 'Ese usuario ya no está en la hoja Usuarios.',
    ESTADO_INVALIDO: 'El estado elegido no es válido.',
    NO_AUTORIZADO_PARA_PROGRAMAR: 'No tiene permiso para programar eventos.',
    NO_AUTORIZADO_ASISTENCIA: 'Solo administradores y programadores pueden tomar la lista de asistencia en este grupo.',
    SESION_FUTURA: 'Ese ensayo aún no ha ocurrido.',
    NO_AUTORIZADO_PARA_BORRAR: 'No tiene permiso para archivar eventos.',
    SINCRONIZACION_EN_CURSO: 'Ya hay una sincronización en curso. Espere un momento.',
    TIEMPO_AGOTADO: 'Se agotó el tiempo leyendo Drive. No se escribió nada; intente de nuevo.',
    FECHA_INVALIDA: 'La fecha no es válida.',
    FALTA_NOMBRE: 'Falta el nombre del evento.',
    NO_ELEGIBLE: 'Su perfil no está habilitado para confirmar en este evento (revise su Worship y función).',
    EVENTO_NO_PUBLICADO: 'El evento aún no está publicado: la confirmación se abre al publicarlo.',
    EVENTO_PASADO: 'El evento ya pasó: no se puede cambiar la confirmación.',
    EVENTO_NO_ENCONTRADO: 'El evento ya no existe o no está disponible.',
    CAMBIO_FECHA_CON_REGISTROS: 'El evento tiene confirmaciones o asistencias: confirme el cambio de fecha.',
    PROPOSITO_INVALIDO: 'Propósito no válido.', ENERGIA_INVALIDA: 'La energía debe ser un número de 1 a 5.', SIN_CAMBIOS: 'No hay cambios que guardar.',
    CANCION_NO_ENCONTRADA: 'El canto ya no está en el catálogo.',
    ALCANCE_INVALIDO: 'El alcance del evento no es válido.',
    PERSONA_NO_ACTIVA: 'Esa persona no está activa en la aplicación.',
    PERSONA_SIN_FUNCION_MUSICAL: 'Esa persona es administrativa y no tiene función musical.',
    WORSHIP_INVALIDO: 'El Worship elegido no está en la lista de valores válidos.',
    PARTE_INVALIDA: 'La función elegida no está en la lista de valores válidos.',
    FALTA_COLUMNA_WORSHIP: 'La hoja Usuarios no tiene la columna «Worship».',
    FALTA_COLUMNA_PARTE_USUARIO: 'La hoja Usuarios no tiene la columna «Parte Usuario».',
    PRESENTADOR_NO_PARTICIPA: 'Solo puede presentar un canto quien está programado (confirmado o asignado) para cantar en este evento.',
    SIN_PARTICIPANTES_PROGRAMADOS: 'Aún no hay cantantes programados en este evento: confirme o asigne personal antes de elegir presentadores.',
    EVENTO_SIN_CANTOS: 'El evento no tiene cantos para asignar presentadores.',
    PERIODO_INVALIDO: 'La fecha inicial no puede ser posterior a la final.'
  };
  Object.assign(ERRORES, { NOMBRE_FUNCION_INVALIDO: 'Escriba un nombre de al menos 3 letras, sin los signos ; ni :', FUNCION_RESERVADA: 'Ese nombre está reservado para una voz o un cargo que ya existe.', FUNCION_EXISTENTE: 'Esa función ya existe.', DEMASIADAS_FUNCIONES_PROPIAS: 'Se alcanzó el máximo de funciones creadas.', FUNCION_NO_ENCONTRADA: 'No se encontró la función.', FUNCION_EN_USO_USUARIOS: 'No se puede archivar: hay músicos con esa función. Cámbieles la Parte primero.', FUNCION_EN_USO_ENSAMBLES: 'No se puede archivar: la usa un ensamble activo. Quítela del ensamble primero.', DESTINATARIO_INVALIDO: 'Hay correos con formato no válido.', SIN_DESTINATARIOS: 'Falta al menos un destinatario.',
    DEMASIADOS_DESTINATARIOS: 'Máximo 10 destinatarios por envío.', PDF_INVALIDO: 'El PDF generado no es válido. Vuelva a generar el informe.',
    PDF_MUY_GRANDE: 'El PDF es demasiado grande para enviarlo.', CUOTA_DIARIA_INSUFICIENTE: 'Se agotó la cuota diaria de correos de la cuenta remitente. Intente mañana o cambie de remitente.',
    PARTICIPACION_PENDIENTE: 'Antes de ensayar debe responder si participará en el próximo evento.', EVENTO_NO_CUMPLIDO: 'Solo se pueden eliminar eventos cuya fecha ya pasó. Use «Archivar» para los demás.',
    ENVIO_FALLIDO: 'El servicio de correo rechazó el envío.',
    CUENTA_NO_CONECTADA: 'Aún no hay una cuenta conectada.', CORREO_INVALIDO: 'El correo escrito no es válido.', FALTA_SECRETO_OAUTH: 'Falta guardar OAUTH_CLIENT_SECRET en las propiedades del script.',
    MODO_INVALIDO: 'Modo de remitente no válido.', SIN_PERMISO: 'No tiene permiso para esta acción.' });
  Object.assign(ERRORES, { VIDEO_NO_DISPONIBLE: 'El video no está disponible.', TITULO_INVALIDO: 'Escriba un título de al menos 3 letras.', GRUPO_INVALIDO: 'Elija un grupo de la lista.', ENLACE_NO_ADMITIDO: 'Solo se admiten enlaces de YouTube o de Google Drive.', ENLACE_REPETIDO: 'Ese enlace ya está en la lista.', SESION_NO_ENCONTRADA: 'No se encontró esa sesión.', SESION_FUTURA: 'Todavía no se puede marcar: la asistencia se abre el día de la sesión.', SESION_CANCELADA: 'Esa sesión está cancelada.',
    HORA_INVALIDA: 'La hora no es válida (use el formato 19:00).', ENSAYO_REPETIDO: 'Ya hay un ensayo en esa fecha y hora.', DEMASIADOS_ENSAYOS: 'Se alcanzó el máximo de ensayos por evento.',
    SIN_MARCAS: 'No hay marcas para guardar.', DEMASIADAS_MARCAS: 'Demasiadas marcas en un solo envío.', FUERA_DE_LISTA: 'Esa persona no estaba convocada a esta sesión.', MARCA_REPETIDA: 'Una persona aparece dos veces.',
    SEGUNDOS_INVALIDOS: 'Tiempo de estudio no válido.', CARPETA_CALENTAMIENTOS_NO_PREPARADA: 'Primero cree la carpeta de calentamientos.', CALENTAMIENTO_NO_APLICA: 'El calentamiento vocal no aplica a su función.',
    CALENTAMIENTO_NO_DISPONIBLE: 'Ese ejercicio ya no está disponible.', SIN_PERMISO_GRUPO: 'Ese ejercicio es de otro grupo de voces.', CALENTAMIENTO_NO_ENCONTRADO: 'No se encontró el ejercicio.',
    IDS_INVALIDOS: 'La selección no es válida.', IDS_REPETIDOS: 'Hay ejercicios repetidos en la selección.', DEMASIADOS_CALENTAMIENTOS: 'Máximo 30 ejercicios por evento.' });
  Object.assign(ERRORES, { HORA_REQUERIDA: 'Indique la hora de inicio del ensayo.', HORA_FIN_REQUERIDA: 'Indique la hora en que termina el ensayo.', HORA_FIN_INVALIDA: 'La hora de fin debe ser posterior a la de inicio.',
    VENTANA_NO_ABIERTA: 'Aún no se abre el registro de asistencia: se habilita a la hora de inicio y dura 30 minutos.', ENSAYO_CERRADO: 'El registro de este ensayo ya cerró (30 minutos desde la hora de inicio). Para confirmar o cancelar ahora, hable con quien programa.', YA_REGISTRO_ASISTENCIA: 'Ya registraste tu asistencia a este ensayo, por eso no se puede cancelar. Si fue un error, avise a quien programa.', NO_ES_ENSAYO: 'Esta actividad no es un ensayo.', VENTANA_CERRADA: 'El registro ya cerró (dura 30 minutos desde la hora de inicio). Avise a quien programa.', DESCARGA_NO_AUTORIZADA: 'No tienes autorización para descargar. Solicítala al administrador.',
    NO_CONVOCADO: 'Para registrar tu asistencia primero debes confirmar tu participación en el evento.', YA_MARCADA: 'Tu asistencia ya fue marcada por quien programa.', SOLO_ENSAYOS: 'El registro propio es solo para ensayos.',
    ENSAYO_SIN_HORARIO: 'Este ensayo no tiene horario: lo marca quien programa.', SESION_CANCELADA: 'Este ensayo fue cancelado.', SESION_NO_ENCONTRADA: 'No se encontró el ensayo.',
    TIPO_REPORTE_INVALIDO: 'Elige qué quieres enviar.', ASUNTO_INVALIDO: 'Escribe un asunto de al menos 4 letras.', DETALLE_INVALIDO: 'Cuéntanos un poco más (mínimo 10 caracteres).',
    DEMASIADOS_REPORTES_HOY: 'Alcanzaste el máximo de reportes por hoy. Intenta mañana.', REPORTE_NO_ENCONTRADO: 'No se encontró el reporte.' });
  Object.assign(ERRORES, { SESION_REVOCADA: 'Esta sesión se cerró desde otro dispositivo o por el administrador. Pulse el botón de Google para entrar de nuevo.', SESION_EXPIRADA: 'La sesión venció por inactividad. Pulse el botón de Google para entrar de nuevo.', SESION_INVALIDA: 'La sesión ya no es válida. Pulse el botón de Google para entrar de nuevo.' });
  const textoError = e => ERRORES[e] || ERRORES[String(e || '').split(':')[0]] || String(e || 'Error desconocido');

  function manejarCredencial(resp) {
    ID_TOKEN = resp.credential;
    SESION = null; lsDel('pm_sesion');          // un inicio de sesión explícito con Google reemplaza la sesión guardada
    log('Sesión de Google recibida.');
    quienRobusto();
  }

  /* v6.9.0 — Sesión robusta. Solo un rechazo DEFINITIVO del servidor (SESION_*, TOKEN_*) borra la sesión guardada; un fallo de red o una respuesta
   * transitoria del servidor NUNCA la borra: se reintenta solo y se ofrece «Reintentar». Cada pérdida definitiva queda anotada (sin datos personales). */
  function anotarPerdidaSesion(error, accion) { try { lsSet('pm_diag_sesion', JSON.stringify({ t: new Date().toISOString(), error: String(error).slice(0, 60), accion: accion, modulo: MODULO || '' })); } catch (e) {} }
  function ultimaPerdidaSesion() { try { return JSON.parse(lsGet('pm_diag_sesion') || 'null'); } catch (e) { return null; } }
  const mostrarGoogle = si => { const g = $('g-boton'); if (g) g.classList.toggle('oculto', !si); };
  const TRANSITORIO = /exception|service|timed? ?out|tiempo|l[ií]mite|quota|cuota|internal|temporar|unavailable|network|overload|sobrecarg/i;
  let ERR_API = '';      // v6.2.1: causa del último fallo de conexión (se muestra al iniciar sesión en lugar de un mensaje genérico)
  async function api(accion, extra, reintento) {
    if (!ID_TOKEN && !SESION) { log('Inicie sesión con Google primero.'); return null; }
    const t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    let medOk = false;
    try {
      const cred = SESION ? { sesion: SESION } : { token: ID_TOKEN };
      const res = await fetch(API_URL, {
        method: 'POST', redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(Object.assign({ accion: accion }, cred, MODULO ? { modulo: MODULO } : {}, extra || {}))
      });
      const txt = await res.text();
      let r;
      try { r = JSON.parse(txt); }
      catch (e) {
        const crudo = String(txt || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 140);
        ERR_API = 'El servidor respondió algo que no es una respuesta de la app (HTTP ' + res.status + '): «' + crudo + '». Casi siempre es el despliegue: en Apps Script → Implementar → Administrar implementaciones, «Quién tiene acceso» debe ser «Cualquier persona», y debe existir una versión nueva del código; si pegó código nuevo, ejecute una función del editor una vez y acepte los permisos.';
        log('Respuesta no válida del servidor (¿despliegue desactualizado?): ' + txt.slice(0, 120)); return null;
      }
      ultimoContacto = Date.now(); ERR_API = ''; medOk = !!r.ok;
      if (r.sesion) { SESION = r.sesion; lsSet('pm_sesion', SESION); }   // el servidor renueva la ventana en cada respuesta
      if (!r.ok && /^SESION_(INVALIDA|EXPIRADA|REVOCADA)/.test(String(r.error))) {
        anotarPerdidaSesion(r.error, accion);
        SESION = null; lsDel('pm_sesion');
        if (ID_TOKEN && !reintento) return api(accion, extra, true);     // aún hay credencial de Google en memoria
      }
      if (!r.ok && r.error === 'PARTICIPACION_PENDIENTE' && r.evento) exigirParticipacion(r.evento);
      if (!r.ok && /^(TOKEN_|SIN_TOKEN|SESION_(INVALIDA|EXPIRADA|REVOCADA))/.test(String(r.error))) {
        if (!/^SESION_/.test(String(r.error))) anotarPerdidaSesion(r.error, accion);
        ID_TOKEN = null; SESION = null; lsDel('pm_sesion');
        $('menu').classList.add('oculto'); mostrarGoogle(true); $('btn-reintentar').classList.add('oculto');
        $('estado-sesion').textContent = 'La sesión venció (' + String(r.error).split(':')[0] + '). Pulse el botón de Google para entrar de nuevo.';
        try { google.accounts.id.prompt(); } catch (e) {}
      }
      return r;
    } catch (e) {
      ERR_API = 'No hubo conexión con el servidor (' + e.message + '). Revise su internet y que la dirección /exec del archivo sea la del despliegue vigente; abra esa dirección en el navegador: debe decir «API de repertorios activa».';
      log('Error de red: ' + e.message);
      return null;
    } finally { medir(accion, ((window.performance && performance.now) ? performance.now() : Date.now()) - t0, medOk); }
  }
  /* v6.6.0 — Registro de tiempos de las llamadas (solo en este dispositivo, en memoria; no se envía a ningún sitio y no
   * guarda datos personales: únicamente nombre de la acción, milisegundos y si respondió bien). */
  const MEDIDAS = [];
  function medir(accion, ms, ok) { MEDIDAS.push({ a: accion, ms: Math.round(ms), ok: ok, t: Date.now() }); if (MEDIDAS.length > 300) MEDIDAS.shift(); }
  function resumenMedidas() {
    const por = {}; MEDIDAS.forEach(m => { (por[m.a] = por[m.a] || []).push(m); });
    const pct = (arr, p) => { const s = arr.slice().sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(p * s.length))]; };
    return Object.keys(por).map(a => { const v = por[a], ms = v.map(x => x.ms);
      return { accion: a, n: v.length, p50: pct(ms, 0.5), p95: pct(ms, 0.95), max: Math.max.apply(null, ms), fallos: v.filter(x => !x.ok).length }; })
      .sort((x, y) => y.p50 - x.p50);
  }

  // Ejecuta una acción deshabilitando los botones para evitar dobles clics
  async function conOcupado(fn) {
    if (ocupado) return;
    ocupado = true;
    document.querySelectorAll('button').forEach(b => { b.dataset.prev = b.disabled ? '1' : '0'; b.disabled = true; });
    try { await fn(); }
    finally {
      document.querySelectorAll('button').forEach(b => { if (b.dataset.prev === '1' || b.dataset.prev === '0') { b.disabled = b.dataset.prev === '1'; delete b.dataset.prev; } });   // v4.8.0: los botones creados durante la operación conservan su estado (antes quedaban habilitados)
      ocupado = false;
    }
  }

  const VISTAS = ['vista-estudio', 'vista-biblioteca', 'vista-eventos', 'vista-repertorio', 'vista-formulario', 'vista-usuarios', 'vista-gestion', 'vista-tablero', 'vista-actividad', 'vista-publicidad', 'vista-correo', 'vista-ensambles', 'vista-frecuencia', 'vista-calent', 'vista-stats', 'vista-asistencia', 'vista-asist-informe', 'vista-calent-lib', 'vista-reportes', 'vista-qr', 'vista-tabgrupo', 'vista-gestor-act', 'vista-clasif', 'vista-lista-asist', 'vista-elenco', 'vista-guia', 'vista-seguimiento', 'vista-rendimiento'];
  function mostrarVista(id) {
    const estabaOculta = $(id).classList.contains('oculto');
    VISTAS.forEach(v =>
      $(v).classList.toggle('oculto', v !== id));
    estadoGuardar({ vista: id });
    marcarTab(id);
    if ($('cal-video') && !(calEstado && CONT_CALENT[calEstado.cont] === id)) detenerVideoCalent();     // un video no sigue sonando fuera de su pantalla
    if (typeof ajustarHero === 'function') ajustarHero();
    irAVista(id, estabaOculta);
  }
  // Lleva la pantalla al submenú abierto: si queda por debajo del menú principal, el usuario no se entera de que se abrió
  function irAVista(id, forzar) {
    const el = $(id);
    const pos = () => el.getBoundingClientRect().top;
    // Si la vista es corta, la página no tiene recorrido suficiente para dejarla arriba: se añade un espacio al final
    const espacio = () => {
      let e = $('espacio-scroll');
      if (!e) { e = document.createElement('div'); e.id = 'espacio-scroll'; document.body.appendChild(e); }
      e.style.height = '0px';
      const objetivo = pos() + window.scrollY - 8, maximo = document.documentElement.scrollHeight - window.innerHeight;
      e.style.height = Math.max(0, Math.ceil(objetivo - maximo)) + 'px';
    };
    const ir = suave => { espacio(); window.scrollTo({ top: Math.max(0, pos() + window.scrollY - 8), behavior: suave ? 'smooth' : 'auto' }); };
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (!forzar && pos() < 120) return;       // ya visible (p. ej. al refrescar dentro de la misma vista)
      ir(true);
      setTimeout(() => { if (Math.abs(pos() - 8) > 24) ir(false); }, 700);   // corrige si el contenido cambió de altura
    }));
  }

  /* ---------------- Sesión ---------------- */
  /* ---------------- Módulos (Worship / Coro) ---------------- */
  async function resolverModulo() {
    if (!MODULO) {
      let m = '';
      try { const q = (new URLSearchParams(location.search).get('m') || '').toLowerCase(); m = ({ coro: 'Coro', adu: 'Coro', nex: 'Nex', inf: 'Inf', worship: 'Worship' })[q] || ''; } catch (e) {}
      MODULO = m || lsGet('pm_modulo') || '';
    }
    let r = await api('quien');
    if (r && !r.ok && r.error === 'MODULO_NO_AUTORIZADO' && MODULO) { MODULO = ''; lsDel('pm_modulo'); r = await api('quien'); }   // el módulo guardado ya no le corresponde
    if (!(r && r.ok)) return r;
    const disp = Array.isArray(r.modulos) && r.modulos.length ? r.modulos : [r.modulo || 'Worship'];
    r.modulos = disp; window.__mods = disp; ES_ADMIN_GENERAL = !!r.adminGeneral; if (r.iconos) ICONOS_MOD = r.iconos; if (r.nombresModulo) NOMBRES_MOD = r.nombresModulo;
    if (disp.length > 1 && disp.indexOf(MODULO) < 0) { mostrarSelectorModulos(r, disp); return { selector: true }; }
    const elegido = disp.indexOf(MODULO) >= 0 ? MODULO : disp[0];
    MODULO = elegido; lsSet('pm_modulo', elegido);
    if (r.modulo !== elegido) { r = await api('quien'); if (r && r.ok) r.modulos = disp; }
    return r;
  }
  let ES_ADMIN_GENERAL = false;
  function mostrarSelectorModulos(r, disp) {
    
    $('menu').classList.add('oculto'); VISTAS.forEach(v => $(v).classList.add('oculto')); $('card-log').classList.add('oculto');
    $('estado-sesion').innerHTML = 'Hola <b>' + esc(r.nombre) + '</b> · elija el módulo.';
    $('mod-botones').innerHTML = disp.map(m => '<button class="btn-primary" type="button" data-mod="' + esc(m) + '" style="min-width:140px;">' + esc(nombreMod(m)) + '</button>').join('');
    $('vista-modulos').classList.remove('oculto'); $('btn-salir').classList.remove('oculto'); $('btn-modulo').classList.add('oculto');
  }
  function cambiarModulo(m) {
    lsSet('pm_modulo', m || ''); if (!m) lsDel('pm_modulo');
    lsDel(ESTADO_CLAVE);                       // la pantalla guardada pertenecía al otro módulo
    location.reload();                         // recarga limpia: ningún dato de un módulo queda en pantalla en el otro
  }
  $('mod-botones').addEventListener('click', ev => { const b = ev.target.closest('[data-mod]'); if (b) cambiarModulo(b.dataset.mod); });
  $('btn-modulo').onclick = () => { lsDel('pm_modulo'); lsDel(ESTADO_CLAVE); location.href = location.pathname; };
  function ajustarModuloUI(r) {
    document.body.dataset.modulo = r.modulo || 'Worship';
    if ((r.modulo && r.modulo !== 'Worship')) {
      $('in-alcance').innerHTML = '<option value="Todos">Todos (integrantes de ' + esc(NOMBRES_MOD[r.modulo] || r.modulo) + ')</option>';
      document.title = 'Palermo · ' + (NOMBRES_MOD[r.modulo] || r.modulo);
    }
    $('btn-modulo').classList.toggle('oculto', !(r.modulos && r.modulos.length > 1));
    $('vista-modulos').classList.add('oculto');
  }

  async function quien() {
    const r = await resolverModulo();
    if (r && r.selector) { mostrarGoogle(false); return { selector: true }; }
    if (r && r.ok) {
      mostrarGoogle(false); $('btn-reintentar').classList.add('oculto');
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}    // pide al navegador no borrar la sesión guardada por falta de espacio
      ajustarModuloUI(r);
      rol = r.rol;
      permisos = r.permisos || { programar: false, reordenar: false, sincronizar: false, usuarios: false };
      $('card-log').classList.toggle('oculto', !permisos.programar);   // usuarios sin cargo no ven el estado del sistema
      $('estado-sesion').innerHTML = 'Hola <b>' + esc(r.nombre) + '</b>' + (r.modulos && r.modulos.length > 1 ? ' · <span class="chip-modulo">' + esc(nombreMod(r.modulo || 'Worship')) + '</span>' : '') + ' · rol: <b>' + esc(r.rol) + '</b>' + (r.adminGeneral ? ' (administrador general)' : '');
      $('menu').classList.remove('oculto');
      document.querySelectorAll('[data-rol]').forEach(b => {
        const need = b.dataset.rol;
        const ok = (need === 'admin' && permisos.usuarios) || (need === 'programa' && permisos.programar) || (need === 'sync' && permisos.sincronizar) ||
          (need === 'montaje' && permisos.reordenar) || (need === 'asistencia' && permisos.asistencia) || (need === 'gestionar' && permisos.gestionar) || (need === 'publicidad' && permisos.publicidad);
        b.classList.toggle('oculto', !ok);
      });
      const sinCalent = !permisos.programar && r.clasificacion && r.clasificacion.tipo === 'instrumentista';     // el calentamiento vocal no aplica a instrumentistas
      document.querySelector('#tabbar .tab[data-tab="calentar"]').classList.toggle('oculto', !!sinCalent);
      GUIA_ACTIVA = r.guiaActiva !== false; pintarToggleGuia();
      PUEDE_DESCARGAR = !!r.puedeDescargar; PUEDE_ESTUDIO = !!r.estudio; document.querySelectorAll('[data-est="tab-cat"]').forEach(x => x.classList.toggle('oculto', !r.estudio)); $('btn-estudio').classList.toggle('oculto', !(r.estudio || r.puedeDescargar)); document.querySelector('#tabbar .tab[data-tab="lectura"]').classList.toggle('oculto', !(r.estudio || r.puedeDescargar)); $('btn-estudiar').classList.toggle('oculto', !r.estudio); EST_MODS = r.modulos || [MODULO]; window.__correoActual = r.email || ''; refrescarBotonesDescarga(); actualizarInsigniaOpinion();
      mostrarPopupInicio(); revisarPendientes(); iniciarInicio(r);
      $('btn-salir').classList.remove('oculto');
      { const mv = /^v(\d+)\.(\d+)/.exec(String(r.version || '')); PRECARGA_OK = !!mv && (+mv[1] > 6 || (+mv[1] === 6 && +mv[2] >= 10)); SONORO_OK = !!r.estudioSonoro; const bs = document.getElementById('son-abrir'); if (bs) bs.classList.toggle('oculto', !SONORO_OK); }
      log('Perfil verificado: ' + r.rol + (r.version ? ' · servidor ' + r.version : '') + ' · ' + BUILD_PAGINA);
      $('estado-sesion').innerHTML += '<br><small>Versión de la ' + esc(BUILD_PAGINA) + ' · servidor ' + esc(r.version || 'desconocido') + '</small>';
      if (!String(r.version || '').startsWith(VERSION_SERVIDOR_ESPERADA)) {
        $('estado-sesion').innerHTML += '<br><b style="color:var(--err)">⚠ El servidor está desactualizado (' + esc(r.version || 'desconocido') +
          '; se espera ' + esc(VERSION_SERVIDOR_ESPERADA) + '). En Apps Script: Implementar → Administrar implementaciones → lápiz → Nueva versión.</b>';
        log('AVISO: servidor desactualizado. Publique una nueva versión del Código.gs.');
      }
      restaurarEstado();
      return { ok: true };
    } else {
      const trans = !r || TRANSITORIO.test(String(r.error || ''));
      $('menu').classList.add('oculto');
      $('btn-salir').classList.add('oculto');
      $('estado-sesion').textContent = r ? textoError(r.error) : ('No se pudo verificar la sesión. ' + ERR_API).trim();
      log($('estado-sesion').textContent);
      return { ok: false, transitorio: trans && !!(SESION || ID_TOKEN) };
    }
  }
  /* Entra (o restaura) con hasta 4 intentos escalonados: un fallo momentáneo del servidor no debe sacar a nadie de su sesión. */
  let quienEnCurso = false;
  async function quienRobusto() {
    if (quienEnCurso) return; quienEnCurso = true;
    try {
      $('btn-reintentar').classList.add('oculto');
      if (SESION || ID_TOKEN) mostrarGoogle(false);
      const esperas = [0, 1500, 4000, 8000]; let res = null;
      for (let i = 0; i < esperas.length; i++) {
        if (esperas[i]) { $('estado-sesion').textContent = 'Reconectando con el servidor… (intento ' + (i + 1) + ' de ' + esperas.length + ')'; await new Promise(s => setTimeout(s, esperas[i])); }
        res = await quien();
        if (!res || res.ok || res.selector || !res.transitorio) break;
      }
      if (res && !res.ok && !res.selector) {
        if (res.transitorio) {       // sigue sin responder: la sesión se conserva; no se pide Google
          $('estado-sesion').textContent = ('No se pudo conectar con el servidor. Su sesión sigue guardada: pulse «Reintentar conexión». ' + ERR_API).trim();
          $('btn-reintentar').classList.remove('oculto'); mostrarGoogle(false);
        } else { mostrarGoogle(!SESION); }
      }
    } finally { quienEnCurso = false; }
  }
  $('btn-reintentar').onclick = () => quienRobusto();

  /* ---------------- Restaurar lo que se estaba haciendo ---------------- */
  let restaurado = false;
  async function restaurarEstado() {
    if (restaurado) return; restaurado = true;
    let p = null; try { p = JSON.parse(lsGet(ESTADO_CLAVE) || 'null'); } catch (e) {}
    if (!p || !p.vista || Date.now() - Number(p.ts || 0) > RESTAURAR_HORAS * 3600000) return;
    est = Object.assign({}, p);
    await conOcupado(async () => {
      log('Restaurando su última pantalla…');
      try {
        if (p.vista === 'vista-biblioteca') { if (await cargarCatalogo()) { mostrarVista('vista-biblioteca'); pintarBiblioteca(); await cargarEnsayoCalent(); } }
        else if (p.vista === 'vista-eventos') await cargarEventos();
        else if (p.vista === 'vista-guia') await abrirGuia('');
        else if (p.vista === 'vista-repertorio' && p.evento) await verEvento(p.evento.id, p.evento.nombre);
        else if (p.vista === 'vista-estudio' && !$('btn-estudio').classList.contains('oculto')) await abrirEstudio();   // v6.1.2: Partituras también se restaura
        else if (p.vista === 'vista-usuarios' && permisos.usuarios) await cargarRegistro();
        else if (p.vista === 'vista-gestion' && permisos.gestionar) await cargarGestion();
        else if (p.vista === 'vista-publicidad' && permisos.publicidad) { mostrarVista('vista-publicidad'); pintarCola(); await cargarListaPublicidad(); }
        if (p.cancion && ['vista-biblioteca', 'vista-repertorio'].includes(p.vista)) {
          await abrirEnsayo(p.cancion.id, p.cancion.titulo);
          if (cancionAbierta === p.cancion.id) {
            if (p.audio && recursos.some(x => x.idArchivo === p.audio && x.tipo === 'MP3')) {
              $('sel-audio').value = p.audio; refrescarListas(); await cargarAudioSel({ auto: false, t: Number(p.t) || 0 });
            }
            if (p.pdf && recursos.some(x => x.idArchivo === p.pdf && x.tipo === 'PDF')) {
              $('sel-pdf').value = p.pdf; refrescarListas(); await cargarPdfSel();
            }
          }
        }
        log('Pantalla restaurada.');
      } catch (e) { log('No se pudo restaurar la pantalla anterior: ' + e.message); }
    });
  }

  $('btn-salir').onclick = () => {
    if (SESION) { try { fetch(API_URL, { method: 'POST', redirect: 'follow', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'cerrar_sesion', sesion: SESION }) }).catch(() => {}); } catch (e) {} }   // revoca ESTA sesión en el servidor
    SESION = null; ID_TOKEN = null; lsDel('pm_sesion'); lsDel(ESTADO_CLAVE); est = {}; restaurado = false; try { estLimpiarCaches(true); sonCerrar(); SON.pag = {}; SON.tok = -1; } catch (e) { }   // las secuencias (seq_*) se conservan
    mostrarGoogle(true); $('btn-reintentar').classList.add('oculto'); cerrarPanel(); $('menu').classList.add('oculto'); $('btn-salir').classList.add('oculto'); $('btn-modulo').classList.add('oculto'); $('vista-modulos').classList.add('oculto'); MODULO = ''; lsDel('pm_modulo');
    VISTAS.forEach(v => $(v).classList.add('oculto'));
    try { google.accounts.id.disableAutoSelect(); } catch (e) {}
    $('estado-sesion').textContent = 'Sesión cerrada. Inicie sesión con su cuenta de Google.';
    window.scrollTo({ top: 0 });
  };

  // Mantiene viva la sesión: renueva al volver a la app tras un rato y mientras haya audio sonando
  async function latido() { if (SESION && Date.now() - ultimoContacto > 20 * 60000) { await api('quien'); } }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) latido(); });
  window.addEventListener('pageshow', latido);
  setInterval(() => { if (!document.hidden || !$('audio').paused) latido(); }, 5 * 60000);

  /* ---------------- Biblioteca ---------------- */
  async function cargarCatalogo() {
    const r = await api('listar_canciones_catalogo');
    if (!r || !r.ok) { log('No se pudo cargar el catálogo: ' + textoError(r && r.error)); return false; }
    catalogo = r.canciones || [];
    return true;
  }

  function pintarBiblioteca() {
    const q = $('buscar-biblioteca').value.trim().toLowerCase();
    const lista = catalogo.filter(c => !q || c.titulo.toLowerCase().includes(q));
    $('lista-biblioteca').innerHTML = lista.length
      ? lista.map(c => '<div class="fila"><span class="nombre">' + esc(c.titulo) + '</span>' +
          '<button class="btn-accent btn-small" data-ensayo="' + esc(c.idCancion) + '" data-titulo="' + esc(c.titulo) + '">▶ Ensayar</button></div>').join('')
      : '<p class="aviso">' + (catalogo.length ? 'Sin resultados.' :
          'No hay canciones con recursos. Un administrador debe sincronizar el catálogo con Drive.') + '</p>';
  }

  $('btn-biblioteca').onclick = () => conOcupado(async () => {
    log('Cargando canciones disponibles…');
    cerrarPanel();
    if (await cargarCatalogo()) {
      mostrarVista('vista-biblioteca'); pintarBiblioteca(); await cargarEnsayoCalent();
      log(catalogo.length + ' canciones disponibles.');
    }
  });
  $('buscar-biblioteca').oninput = pintarBiblioteca;

  /* ---------------- Eventos ---------------- */
  let claseVista = 'Evento', claseForm = 'Evento';
  const esEnsVista = () => !!(vistaEv && vistaEv.r && vistaEv.r.evento && vistaEv.r.evento.clase === 'Ensayo');
  $('btn-eventos').onclick = () => conOcupado(() => cargarEventos('Evento'));
  $('btn-estudio').onclick = () => conOcupado(abrirEstudio);      // v6.1.2: «Estudio Musical» no tenía función asignada
  $('ev-seg').addEventListener('click', e => { const b = e.target.closest('button[data-ev-clase]'); if (b) conOcupado(() => cargarEventos(b.dataset.evClase)); });

  async function cargarEventos(clase) {
    if (clase === 'Evento' || clase === 'Ensayo') claseVista = clase;
    const ens = claseVista === 'Ensayo';
    log(ens ? 'Consultando ensayos…' : 'Consultando eventos…');
    cerrarPanel();
    $('titulo-eventos').textContent = ens ? 'Ensayos Programados y Repertorio de estudio' : 'Eventos Programados y Repertorio';
    document.querySelectorAll('#ev-seg button').forEach(b => b.classList.toggle('on', b.dataset.evClase === claseVista));
    const r = await api('listar_eventos', { clase: claseVista });
    if (!r || !r.ok) { log('No se pudieron cargar los eventos: ' + textoError(r && r.error)); return; }
    const mapaEns = {}; if (ens) { const rm = await api('mis_ensayos', {}); if (rm && rm.ok) rm.ensayos.filter(x => x.actividad).forEach(x => { mapaEns[x.idEvento] = x; }); }
    $('lista-eventos').innerHTML = r.eventos.length
      ? r.eventos.map(e => '<div class="fila' + (ens ? ' fila-ens' : '') + '"><span class="nombre"><b>' + (ens ? '🎼 ' : '') + esc(e.nombre) + '</b>' +
          '<span class="meta">' + esc(ens ? fmtFechaHora(e.fecha, (e.hora || '') + (e.horaFin ? '–' + e.horaFin : '')) + (e.lugar ? ' · ' + e.lugar : '') : e.fecha) + (e.alcance && e.alcance !== 'Todos' ? ' · ' + esc(e.alcance) : '') + (programa() && e.estado ? ' · ' + esc(e.estado) : '') + '</span></span>' +
          '<button class="btn-accent btn-small" data-evento="' + esc(e.idEvento) + '" data-nombre="' + esc(e.nombre) + '">' + (ens ? 'Ver ensayo' : 'Ver evento') + '</button>' +
          (ens && mapaEns[e.idEvento] ? '<div class="acc-ens"><span class="meta">' + esc(textoEstadoEnsayo(mapaEns[e.idEvento])) + ' · ' + esc(textoRegistro(mapaEns[e.idEvento])) + '</span>' + accionesEnsayo(mapaEns[e.idEvento]) + '</div>' :
            '<button class="btn-secondary btn-small" data-ev-conf="' + esc(e.idEvento) + '" type="button">✔ Confirmar asistencia</button>' +
            (e.hora ? '<button class="btn-secondary btn-small" data-ev-marcar="' + esc(e.idEvento) + '" type="button">🕘 Registrar asistencia</button>' : '')) +
          (permisos.reordenar && e.fecha < hoyLocal() ? '<button class="btn-danger btn-small" data-eliminar="' + esc(e.idEvento) + '" data-nombre="' + esc(e.nombre) + '" data-fecha="' + esc(e.fecha) + '" type="button" aria-label="Eliminar evento cumplido">🗑 Eliminar</button>' : '') + '</div>').join('')
      : '<p class="aviso">' + (ens ? 'No hay ensayos programados.' : 'No hay eventos programados.') + '</p>';
    mostrarVista('vista-eventos');
  }

  async function verEvento(idEvento, nombre) {
    log('Cargando repertorio de «' + nombre + '»…');
    cerrarPanel();
    const r = await api('evento_activo', { idEvento: idEvento });
    if (!r || !r.ok) { log('No se pudo cargar el repertorio: ' + textoError(r && r.error)); return; }
    $('titulo-evento').textContent = nombre;
    const ev = r.evento; vistaEv = { idEvento: idEvento, nombre: nombre, r: r };
    const esEns = !!(ev && ev.clase === 'Ensayo'); $('vista-repertorio').classList.toggle('ens-verde', esEns);
    $('mensaje-evento').textContent = ev ? ((esEns ? '🎼 Ensayo · ' + fmtFechaHora(ev.fecha, (ev.hora || '') + (ev.horaFin ? '–' + ev.horaFin : '')) + (ev.lugar ? ' · ' + ev.lugar : '') : (ev.fecha || '')) + (ev.alcance ? ' · ' + ev.alcance : '') + (ev.mensaje ? ' · ' + ev.mensaje : '')) : '';
    let html = '';
    const sets = (r.sets || []).filter(s => s.canciones.length);
    sets.forEach(s => {
      if (sets.length > 1) html += '<div class="set-titulo">' + esc(s.nombreSet || ('Set ' + s.numeroSet)) + '</div>';
      s.canciones.forEach((c, n) => {
        html += '<div class="fila"><span class="nombre"><span class="pos-lista">' + (n + 1) + '.</span>' + esc(c.titulo) + (c.nota ? '<span class="nota-ev">' + esc(c.nota) + '</span>' : '') +
          ((c.presentadores || []).length ? '<span class="pres-ev">🎤 Presentan: ' + c.presentadores.map(x => esc(x.nombre)).join(' y ') + '</span>' : '') + '</span>' +
          '<button class="btn-accent btn-small" data-ensayo="' + esc(c.idCancion) + '" data-titulo="' + esc(c.titulo) + '">▶ Ensayar</button></div>';
      });
    });
    $('lista-repertorio').innerHTML = html || '<p class="aviso">Este ' + (esEns ? 'ensayo' : 'evento') + ' no tiene canciones con recursos disponibles.</p>';
    if (programa() && r.ocultas > 0) {
      $('lista-repertorio').innerHTML += '<p class="aviso">⚠ ' + r.ocultas + ' canción(es) del evento no tienen recursos y no se muestran.</p>';
    }
    $('acciones-evento').innerHTML = programa()
      ? (esEns ? '' : '<button class="btn-primary" id="btn-informe" style="margin-bottom:8px;">📄 Informe oficial (PDF / correo)</button>') + '<div class="botones">' + (permisos.reordenar && sets.length ? '<button class="btn-primary btn-small" id="btn-reordenar">↕ Cambiar el orden de los cantos</button>' : '') + '<button class="btn-accent btn-small" data-editar="' + esc(idEvento) + '">✏️ Editar orden y sets</button>' +
        '<button class="btn-danger btn-small" data-archivar="' + esc(idEvento) + '">🗂 Archivar ' + (esEns ? 'ensayo' : 'evento') + '</button>' +
        (permisos.reordenar && ev && ev.fecha < hoyLocal() ? '<button class="btn-danger btn-small" data-eliminar="' + esc(idEvento) + '" data-nombre="' + esc(nombre) + '" data-fecha="' + esc(ev.fecha) + '" type="button">🗑 Eliminar (conserva historial)</button>' : '') + '</div>' : '';
    estadoGuardar({ evento: { id: idEvento, nombre: nombre } });
    $('panel-participacion').innerHTML = '';
    mostrarVista('vista-repertorio');
    cargarParticipacion(idEvento); cargarCalentEvento(idEvento); cargarSesiones(idEvento); cargarEnsayosMios(idEvento);
    log('Repertorio cargado.');
  }

  async function archivarEvento(id) {
    if (!confirm('¿Archivar? Dejará de mostrarse en la lista (los datos se conservan).')) return;
    const r = await api('borrar_evento', { idEvento: id });
    if (r && r.ok) { log(r.mensaje); await cargarEventos(); }
    else log('No se pudo archivar: ' + textoError(r && r.error));
  }

  /* ---------------- Programar / editar evento ---------------- */
  const FUNCION_ORDEN = ['apertura', 'adoracion', 'alabanza', 'transicion', 'cierre'];
  const TIPO_ORDEN = ['himno', 'canto', 'coro_e', 'alabanza'];
  const clv = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const rango = (lista, v) => { const i = lista.indexOf(clv(v)); return i < 0 ? 99 : i; };
  const infoCancion = id => catalogo.find(c => c.idCancion === id);
  const MAX_SETS_UI = 6, MAX_CANC_UI = 30;

  // Clave de orden: lo más tranquilo/espiritual primero, lo más dinámico al final
  function claveOrden(c, criterio) {
    const e = Number(c.energia) || 3;
    if (criterio === 'funcion_energia') return [rango(FUNCION_ORDEN, c.funcion), e];
    if (criterio === 'energia_asc') return [e, 0];
    if (criterio === 'energia_desc') return [-e, 0];
    return [rango(TIPO_ORDEN, c.tipo), e];                     // tipo_energia
  }
  function ordenarIds(ids, criterio) {
    return ids.slice().sort((a, b) => {
      const A = infoCancion(a) || {}, B = infoCancion(b) || {};
      const ka = claveOrden(A, criterio), kb = claveOrden(B, criterio);
      return (ka[0] - kb[0]) || (ka[1] - kb[1]) || String(A.titulo || '').localeCompare(String(B.titulo || ''), 'es');
    });
  }

  function metaCancion(c) {
    if (!c) return '';
    const p = [];
    if (c.tipo) p.push(c.tipo);
    if (c.propositos && c.propositos.length) p.push(c.propositos.join(' / '));
    if (c.energia) p.push('Energía ' + c.energia);
    return p.join(' · ');
  }
  // Un canto puede estar en varios sets (pero no repetido dentro del mismo set)
  const setsDeCancion = id => setsEv.map((s, i) => (s.canciones.includes(id) ? i : -1)).filter(i => i >= 0);
  const enSetActivo = id => !!(setsEv[setActivo] && setsEv[setActivo].canciones.includes(id));
  const totalCantos = () => setsEv.reduce((n, s) => n + s.canciones.length, 0);

  function pintarConstructor(foco) {
    $('constructor-sets').innerHTML = setsEv.map((s, i) => {
      const filas = s.canciones.map((id, j) => {
        const c = infoCancion(id);
        return '<div class="cancion-fila"><span class="pos">' + (j + 1) + '</span>' +
          '<span class="nombre">' + esc(c ? c.titulo : id) + '<span class="meta">' + esc(metaCancion(c)) + '</span>' +
          '<input type="text" class="nota-in" list="sugerencias-nota" maxlength="80" placeholder="Comentario (ej. Oración, Diezmos…)" data-nota="' + i + '" data-id="' + esc(id) + '" value="' + esc((s.notas || {})[id] || '') + '" aria-label="Comentario del canto"></span>' +
          '<span class="mov">' +
          '<button class="btn-secondary" data-subir="' + i + ':' + j + '" title="Subir" aria-label="Subir"' + (j === 0 ? ' disabled' : '') + '>▲</button>' +
          '<button class="btn-secondary" data-bajar="' + i + ':' + j + '" title="Bajar" aria-label="Bajar"' + (j === s.canciones.length - 1 ? ' disabled' : '') + '>▼</button>' +
          '<button class="btn-danger" data-quitar="' + i + ':' + j + '" title="Quitar" aria-label="Quitar">✕</button></span></div>';
      }).join('');
      return '<div class="set-card' + (i === setActivo ? ' activo' : '') + '" data-set="' + i + '">' +
        '<input type="text" class="set-nombre" data-setnombre="' + i + '" maxlength="80" value="' + esc(s.nombre) + '" aria-label="Nombre del set ' + (i + 1) + '">' +
        (filas || '<div class="aviso">Sin cantos todavía. Agréguelos desde la lista de abajo.</div>') +
        '<div class="botones" style="margin-top:8px;">' +
        '<button class="btn-secondary btn-small" data-ordenar-set="' + i + '"' + (s.canciones.length < 2 ? ' disabled' : '') + '>↕ Ordenar este set</button>' +
        (setsEv.length > 1 ? '<button class="btn-danger btn-small" data-quitar-set="' + i + '">🗑 Quitar set</button>' : '') +
        '</div></div>';
    }).join('');
    pintarSelectSet();
    pintarSelector();
    $('btn-add-set').disabled = setsEv.length >= MAX_SETS_UI;
    $('contador-seleccion').textContent = '(' + totalCantos() + ' cantos en ' + setsEv.length + ' set' + (setsEv.length === 1 ? '' : 's') + ')';
    if (foco) { const b = document.querySelector('[' + foco.attr + '="' + foco.val + '"]'); if (b && !b.disabled) b.focus(); }
  }

  function pintarSelectSet() {
    if (setActivo >= setsEv.length) setActivo = setsEv.length - 1;
    $('sel-set-activo').innerHTML = setsEv.map((s, i) =>
      '<option value="' + i + '"' + (i === setActivo ? ' selected' : '') + '>' + esc(s.nombre || ('Set ' + (i + 1))) + '</option>').join('');
  }

  function pintarSelector() {
    const q = $('buscar-selector').value.trim().toLowerCase();
    const lista = catalogo.filter(c => !q || c.titulo.toLowerCase().includes(q))
      .sort((a, b) => (a.usos60 || 0) - (b.usos60 || 0) || a.titulo.localeCompare(b.titulo, 'es'));   // v5.0.0: de menor a mayor uso en 60 días; empate = alfabético
    $('lista-selector').innerHTML = lista.length
      ? lista.map(c => {
          const en = setsDeCancion(c.idCancion), aqui = enSetActivo(c.idCancion);
          return '<div class="fila' + (en.length ? ' usada' : '') + '"><span class="nombre">' + esc(c.titulo) + ' <span class="badge-uso" title="Veces en eventos realizados en los últimos 60 días">' + (c.usos60 || 0) + '× / 60 d</span><span class="meta">' + esc(metaCancion(c)) +
            (en.length ? ' <span class="badge-usada">· ✓ Elegido en: ' + en.map(i => esc(setsEv[i].nombre || ('Set ' + (i + 1)))).join(', ') + '</span>' : '') + '</span></span>' +
            '<button class="btn-accent btn-small" data-agregar="' + esc(c.idCancion) + '"' + (aqui ? ' disabled' : '') + '>' + (aqui ? '✓ En este set' : '＋ Agregar') + '</button></div>';
        }).join('')
      : '<span class="aviso">No hay canciones con recursos disponibles.</span>';
  }

  function notasDe(s) {   // solo comentarios de cantos que siguen en el set
    const o = {}; s.canciones.forEach(id => { const t = ((s.notas || {})[id] || '').trim(); if (t) o[id] = t; }); return o;
  }
  function nuevoConstructor() {
    setsEv = [{ nombre: 'Set 1', mensaje: '', canciones: [], notas: {} }]; setActivo = 0; eventoEditando = null; funcReq = [];
    Object.keys(sugeridas).forEach(k => { delete sugeridas[k]; });
    $('buscar-selector').value = '';
  }
  function configurarFormulario() {
    const ens = claseForm === 'Ensayo';
    $('titulo-formulario').textContent = eventoEditando ? (ens ? 'Editar el ensayo' : 'Editar repertorio del evento') : (ens ? 'Programar nuevo ensayo' : 'Programar nuevo evento');
    $('btn-guardar-evento').textContent = eventoEditando ? '💾 Guardar cambios' : (ens ? '💾 Guardar ensayo' : '💾 Guardar evento');
    $('bloque-ens-hora').classList.remove('oculto'); $('hora-ayuda').classList.toggle('oculto', ens);   // v4.6.0: los eventos también pueden tener hora de inicio (opcional)
    $('lbl-nombre').textContent = ens ? 'Nombre del ensayo' : 'Nombre del evento / culto';
    $('bloque-copiar').classList.toggle('oculto', !ens);
    document.querySelectorAll('#vista-formulario .solo-evento').forEach(e => e.classList.toggle('oculto', ens));
    $('btn-cancelar-edicion').classList.toggle('oculto', !eventoEditando);
  }

  /* ---- v4.8.0: administración de eventos y de ensayos con las mismas opciones: crear, modificar, eliminar ---- */
  let gaClase = 'Evento';
  async function pintarGestorAct() {
    const ens = gaClase === 'Ensayo', r = await api('listar_eventos', { clase: gaClase, todos: true });
    if (!r || !r.ok) { $('ga-lista').innerHTML = '<div class="aviso">No se pudo cargar: ' + esc(textoError(r && r.error)) + '</div>'; return; }
    const hoy = hoyLocal(), prox = r.eventos.filter(e => e.fecha >= hoy), pas = r.eventos.filter(e => e.fecha < hoy).reverse();
    const fila = e => '<div class="ga-fila' + (e.fecha < hoy ? ' cumplida' : '') + '"><span class="nombre"><b>' + esc(e.nombre) + '</b><span class="meta">' +
      esc(ens ? fmtFechaHora(e.fecha, (e.hora || '') + (e.horaFin ? '–' + e.horaFin : '')) + (e.lugar ? ' · ' + e.lugar : '') : (e.hora ? fmtFechaHora(e.fecha, e.hora) : e.fecha)) +
      (e.alcance && e.alcance !== 'Todos' ? ' · ' + esc(e.alcance) : '') + '</span> ' + (e.fecha < hoy ? '<span class="ga-est">Cumplido · ya no lo ven los usuarios</span>' : '<span class="ga-est">' + esc(e.estado || 'Programado') + '</span>') + '</span>' +
      '<button class="btn-accent btn-small" data-ga-ver="' + esc(e.idEvento) + '" data-nombre="' + esc(e.nombre) + '" type="button">Ver</button>' +
      '<button class="btn-secondary btn-small" data-ga-mod="' + esc(e.idEvento) + '" type="button">✏ Modificar</button>' +
      '<button class="btn-danger btn-small" data-ga-del="' + esc(e.idEvento) + '" data-nombre="' + esc(e.nombre) + '" data-fecha="' + esc(e.fecha) + '" type="button">🗑 Eliminar</button></div>';
    $('ga-lista').innerHTML = '<div class="set-titulo">Próximos (' + prox.length + ')</div>' + (prox.length ? prox.map(fila).join('') : '<p class="aviso">No hay ' + (ens ? 'ensayos' : 'eventos') + ' próximos.</p>') +
      '<div class="set-titulo">Cumplidos (' + pas.length + ')</div>' + (pas.length ? pas.map(fila).join('') : '<p class="aviso">Ninguno.</p>');
  }
  async function abrirGestorAct(clase) {
    gaClase = clase; cerrarPanel(); const ens = clase === 'Ensayo';
    $('ga-titulo').textContent = ens ? '🗓 Ensayos: crear, modificar y eliminar' : '🗓 Eventos: crear, modificar y eliminar';
    $('ga-crear').textContent = ens ? '➕ Crear ensayo (con horario y lugar)' : '➕ Crear evento';
    $('ga-aviso').textContent = 'Los usuarios solo ven las actividades próximas: al pasar la fecha dejan de mostrarse. Aquí usted ve todas.';
    $('ga-lista').innerHTML = ''; mostrarVista('vista-gestor-act'); await pintarGestorAct();
  }
  $('btn-nuevo-evento').onclick = () => conOcupado(() => abrirGestorAct('Evento'));
  $('btn-nuevo-ensayo').onclick = () => conOcupado(() => abrirGestorAct('Ensayo'));
  $('ga-crear').onclick = () => conOcupado(() => abrirNuevo(gaClase));
  $('ga-lista').addEventListener('click', ev => {
    const v = ev.target.closest('[data-ga-ver]'), m = ev.target.closest('[data-ga-mod]'), d = ev.target.closest('[data-ga-del]');
    if (v) conOcupado(() => verEvento(v.dataset.gaVer, v.dataset.nombre));
    else if (m) conOcupado(() => editarEvento(m.dataset.gaMod));
    else if (d) conOcupado(async () => {
      const pasado = d.dataset.fecha < hoyLocal();
      if (pasado && permisos.reordenar) { await eliminarEventoUI(d.dataset.gaDel, d.dataset.nombre, d.dataset.fecha); return; }
      if (!confirm('¿Eliminar «' + d.dataset.nombre + '» (' + d.dataset.fecha + ')?\n\n• Deja de mostrarse a todos.\n• Sus datos y los cantos programados se conservan en el historial (informe de frecuencia).')) return;
      const r = await api(pasado && permisos.reordenar ? 'evento_eliminar' : 'borrar_evento', { idEvento: d.dataset.gaDel });
      log(r && r.ok ? (r.mensaje || 'Eliminado.') : 'No se pudo eliminar: ' + textoError(r && r.error)); await pintarGestorAct(); });
  });
  async function poblarCopiar() {
    const r = await api('listar_eventos', { clase: 'Evento' });
    $('in-copiar').innerHTML = '<option value="">— Elegir un evento —</option>' + (r && r.ok ? r.eventos.map(e => '<option value="' + esc(e.idEvento) + '">' + esc(e.fecha + ' · ' + e.nombre) + '</option>').join('') : '');
  }
  $('btn-copiar').onclick = () => conOcupado(async () => {
    const id = $('in-copiar').value; if (!id) { alert('Elija primero un evento.'); return; }
    if (setsEv.some(x => x.canciones.length) && !confirm('Se reemplazarán los sets y cantos actuales por los del evento. ¿Continuar?')) return;
    const r = await api('evento_activo', { idEvento: id });
    if (!r || !r.ok || !r.evento) { alert(textoError(r && r.error)); return; }
    const sets = (r.sets || []).slice().sort((a, b) => a.numeroSet - b.numeroSet).filter(x => x.canciones.length);
    if (!sets.length) { alert('Ese evento no tiene cantos.'); return; }
    setsEv = sets.map(x => ({ nombre: x.nombreSet || ('Set ' + x.numeroSet), mensaje: '', canciones: x.canciones.map(c => c.idCancion).filter(i => infoCancion(i)), notas: {} }));
    setActivo = 0; setsEv.forEach(x => { x.metaSug = x.canciones.length || undefined; });
    pintarConstructor(); log('Se copiaron ' + setsEv.length + ' set(s) del evento «' + r.evento.nombre + '». Ajuste lo que necesite y guarde el ensayo.');
  });
  async function abrirNuevo(clase) {
    cerrarPanel(); claseForm = clase;
    nuevoConstructor(); claveEvento = '';
    $('in-nombre').value = ''; $('in-fecha').value = ''; $('in-mensaje').value = ''; $('in-hora').value = ''; $('in-hora-fin').value = ''; $('in-lugar').value = '';
    $('in-alcance').value = 'Todos'; $('in-publicidad').value = ''; $('in-espiritual').value = '';
    await cargarFuncionesKnown(); pintarFuncReq(); await poblarEnsambles('');
    configurarFormulario();
    mostrarVista('vista-formulario');
    if (clase === 'Ensayo') await poblarCopiar();
    if (await cargarCatalogo()) { pintarConstructor(); log('Agregue cantos a cada set, ordénelos automáticamente o con ▲ ▼.'); }
  }

  async function editarEvento(idEvento) {
    log('Cargando el evento para editar…');
    cerrarPanel();
    if (!(await cargarCatalogo())) return;
    const r = await api('evento_activo', { idEvento: idEvento });
    if (!r || !r.ok || !r.evento) { log('No se pudo cargar el evento: ' + textoError(r && r.error)); return; }
    if (r.ocultas > 0 && !confirm(r.ocultas + ' canción(es) de este evento no tienen recursos y no se pueden editar aquí: se QUITARÁN al guardar. ¿Continuar?')) return;
    nuevoConstructor();
    const sets = (r.sets || []).slice().sort((a, b) => a.numeroSet - b.numeroSet);
    setsEv = sets.length ? sets.map(s => ({ idSet: s.idSet, nombre: s.nombreSet || ('Set ' + s.numeroSet), mensaje: s.mensajeSet || '',
      canciones: s.canciones.map(c => c.idCancion).filter(id => infoCancion(id)),
      notas: Object.fromEntries(s.canciones.filter(c => c.nota && infoCancion(c.idCancion)).map(c => [c.idCancion, c.nota])) })) : setsEv;
    setsEv.forEach(x => { x.metaSug = x.canciones.length || undefined; });
    eventoEditando = { idEvento: r.evento.idEvento, estado: r.evento.estado || '' };
    claseForm = r.evento.clase === 'Ensayo' ? 'Ensayo' : 'Evento'; $('in-hora').value = r.evento.hora || ''; $('in-hora-fin').value = r.evento.horaFin || ''; $('in-lugar').value = r.evento.lugar || '';
    $('in-nombre').value = r.evento.nombre || ''; $('in-fecha').value = r.evento.fecha || ''; $('in-mensaje').value = r.evento.mensaje || '';
    $('in-alcance').value = r.evento.alcance || 'Todos'; $('in-publicidad').value = r.evento.publicidad || ''; $('in-espiritual').value = r.evento.infoEspiritual || '';
    await cargarFuncionesKnown(); await poblarEnsambles(r.evento.idEnsamble || '');
    funcReq = (r.evento.funcionesRequeridas || '').split(';').map(x => { const i = x.lastIndexOf(':'); return i > 0 ? { funcion: x.slice(0, i).trim(), cantidad: parseInt(x.slice(i + 1), 10) || 1 } : null; }).filter(Boolean);
    pintarFuncReq();
    configurarFormulario(); mostrarVista('vista-formulario'); if (claseForm === 'Ensayo') await poblarCopiar(); pintarConstructor();
    log('Edite el orden y guarde los cambios.');
  }

  $('buscar-selector').oninput = pintarSelector;
  $('sel-set-activo').onchange = () => { setActivo = Number($('sel-set-activo').value) || 0; pintarConstructor(); };
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset && t.dataset.nota !== undefined) {              // comentario en el constructor
      const st = setsEv[Number(t.dataset.nota)]; if (!st) return; st.notas = st.notas || {};
      if (t.value.trim()) st.notas[t.dataset.id] = t.value; else delete st.notas[t.dataset.id];
    } else if (t.dataset && t.dataset.rnota !== undefined && vistaEv && vistaEv.orden) {   // comentario al reordenar
      const [si, ci] = t.dataset.rnota.split(':').map(Number); vistaEv.orden[si].items[ci].nota = t.value;
    }
  });
  $('btn-add-set').onclick = () => {
    if (setsEv.length >= MAX_SETS_UI) return;
    setsEv.push({ nombre: 'Set ' + (setsEv.length + 1), mensaje: '', canciones: [], notas: {} });
    setActivo = setsEv.length - 1; pintarConstructor();
  };
  $('btn-ordenar-todos').onclick = () => {
    const crit = $('sel-orden').value;
    setsEv.forEach(s => { s.canciones = ordenarIds(s.canciones, crit); });
    pintarConstructor(); log('Todos los sets se ordenaron automáticamente.');
  };
  $('btn-cancelar-edicion').onclick = () => conOcupado(cargarEventos);

  const SUG_N = 5, sugeridas = {};      // sugeridas: ids ya propuestos en esta edición (aunque se hayan quitado): no se vuelven a proponer
  $('btn-sugerir').onclick = () => conOcupado(async () => {
    const s = setsEv[setActivo]; if (!s) return;
    const meta = Math.min(MAX_CANC_UI, s.metaSug || SUG_N), faltan = meta - s.canciones.length;
    if (faltan <= 0) { log('«' + s.nombre + '» ya tiene sus ' + s.canciones.length + ' canciones. Quite las que no le gusten y vuelva a pulsar para completarlo.'); return; }
    const excluir = Object.keys(sugeridas); setsEv.forEach(x => x.canciones.forEach(id => excluir.push(id)));     // todo lo de ESTE evento (otros sets incluidos) y lo ya propuesto
    const r = await api('sugerir_canciones', { proposito: $('sug-proposito').value, orden: $('sug-orden').value, cantidad: faltan, excluir: excluir,
      idEvento: eventoEditando ? eventoEditando.idEvento : '', fecha: $('in-fecha').value, clase: claseForm });
    if (r && r.ok && r.sugerencias) {
      let n = 0;
      r.sugerencias.forEach(x => { sugeridas[x.idCancion] = true; if (!enSetActivo(x.idCancion) && s.canciones.length < MAX_CANC_UI) { s.canciones.push(x.idCancion); n++; } });
      s.metaSug = Math.max(meta, s.canciones.length);
      pintarConstructor();
      if (r.sinClasificar) log('Hay ' + r.sinClasificar + ' canto(s) sin propósito registrado que no se sugirieron: clasifíquelos en «Clasificar repertorio».');
      log(n ? 'Se agregaron ' + n + ' canción(es) a «' + s.nombre + '» (menos usadas en 60 días' + ($('sug-proposito').value ? ', con propósito ' + $('sug-proposito').value : '') + ($('sug-orden').value ? ', ordenadas por energía' : '') + '). Puede quitarlas, reemplazarlas o reordenarlas.' : 'No hay más cantos que cumplan: pruebe otro propósito o clasifique más cantos.');
      if (r.agotado && n) log('Solo había ' + n + ' disponibles con esas condiciones.');
    } else log('No se pudieron obtener sugerencias: ' + textoError(r && r.error));
  });

  $('btn-guardar-evento').onclick = () => conOcupado(async () => {
    const nombre = $('in-nombre').value.trim(), fecha = $('in-fecha').value;
    const esE = claseForm === 'Ensayo';
    if (!nombre || !fecha) { alert('Ingrese el nombre y la fecha ' + (esE ? 'del ensayo.' : 'del evento.')); return; }
    if (esE && (!$('in-hora').value || !$('in-hora-fin').value || $('in-hora-fin').value <= $('in-hora').value)) { alert('Indique la hora de inicio y una hora de fin posterior.'); return; }
    const sets = setsEv.filter(s => s.canciones.length).map((s, i) => ({
      idSet: s.idSet, numeroSet: i + 1, nombreSet: (s.nombre || '').trim() || ('Set ' + (i + 1)), mensajeSet: s.mensaje || '', canciones: s.canciones.slice(), notas: notasDe(s) }));
    if (!sets.length && !confirm('No eligió canciones. ¿Guardar el evento vacío?')) return;
    const vacios = setsEv.length - sets.length;
    if (sets.length && vacios > 0 && !confirm(vacios + ' set(s) sin cantos no se guardarán. ¿Continuar?')) return;
    const comun = { nombreEvento: nombre, fechaEvento: fecha, mensajeGeneral: $('in-mensaje').value.trim(), sets: sets,
      alcance: $('in-alcance').value, idEnsamble: $('in-ensamble').value, funcionesRequeridas: funcReq.filter(f => f.funcion), publicidad: $('in-publicidad').value.trim(), infoEspiritual: $('in-espiritual').value.trim() };
    if (esE) { delete comun.funcionesRequeridas; delete comun.idEnsamble; delete comun.publicidad; delete comun.infoEspiritual; delete comun.alcance; }
    if (esE) Object.assign(comun, { clase: 'Ensayo', hora: $('in-hora').value, horaFin: $('in-hora-fin').value, lugar: $('in-lugar').value.trim() });
    else Object.assign(comun, { hora: $('in-hora').value, horaFin: $('in-hora-fin').value, lugar: $('in-lugar').value.trim() });
    let r;
    if (eventoEditando) {
      const baseAct = Object.assign({ idEvento: eventoEditando.idEvento, estado: eventoEditando.estado || 'Programado' }, comun);
      r = await api('actualizar_evento', baseAct);
      if (r && !r.ok && r.error === 'CAMBIO_FECHA_CON_REGISTROS') {
        const im = r.impacto || {};
        if (!confirm('Va a cambiar la fecha de ' + r.fechaAnterior + ' a ' + r.fechaNueva + '.\n\nEste ' + (esE ? 'ensayo' : 'evento') + ' ya tiene ' + (im.confirmaciones || 0) + ' confirmación(es) y ' + (im.asistencias || 0) + ' registro(s) de asistencia. Se CONSERVAN y quedarán asociados a la nueva fecha; el cambio queda registrado con la fecha anterior.' + (im.sesionesAdicionales ? '\nLas ' + im.sesionesAdicionales + ' sesión(es) adicional(es) tienen fecha propia y no se mueven.' : '') + '\n\n¿Confirmar el cambio de fecha?')) { log('Cambio de fecha cancelado: no se guardó nada.'); return; }
        r = await api('actualizar_evento', Object.assign({ confirmarCambioFecha: true }, baseAct));
      }
    } else {
      if (!claveEvento) claveEvento = (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2);
      const gEns = !esE && $('in-guardar-ens').checked && !$('in-ensamble').value && comun.funcionesRequeridas && comun.funcionesRequeridas.length;
      if (!esE && $('in-guardar-ens').checked && !gEns) { alert('Para guardar el ensamble defina al menos una función requerida.'); return; }
      r = await api('guardar_evento', Object.assign({ idempotencia: claveEvento, estado: 'Programado' }, comun, gEns ? { guardarComoEnsamble: { nombre: $('in-nombre-ens').value.trim() || nombre } } : {}));
      if (r && r.ok && r.ensamble) log(r.ensamble.ok ? 'Ensamble «' + r.ensamble.nombre + '» guardado para reutilizar (renómbrelo en «Ensambles» si lo desea).' : 'El evento se guardó, pero no se pudo guardar el ensamble: ' + textoError(r.ensamble.error));
    }
    if (r && r.ok) {
      claveEvento = ''; eventoEditando = null;
      log(eventoEditando === null && r.repetido ? 'El evento ya estaba guardado (reintento detectado): ' + r.idEvento : (r.mensaje || 'Evento guardado.') + ' ' + r.idEvento);
      alert(esE ? 'Ensayo guardado.' : 'Evento guardado.'); await cargarEventos(claseForm);
    } else { log('No se guardó el evento: ' + textoError(r && r.error)); alert('No se pudo guardar: ' + textoError(r && r.error)); }
  });


  /* ---------------- v3.13.0: funciones requeridas del evento ---------------- */
  let funcReq = [], funcionesKnown = [];
  async function cargarFuncionesKnown() {
    const r = await api('funciones_requeribles');
    if (r && r.ok) { funcionesKnown = r.funciones || []; funcionesPropias = r.propias || []; }
  }
  let funcionesPropias = [];
  function pintarFuncReq() {
    $('funciones-req').innerHTML = funcReq.map((f, i) =>
      '<div class="fr-fila"><select data-fr-f="' + i + '" aria-label="Función">' +
      (funcionesKnown.indexOf(f.funcion) < 0 && f.funcion ? [f.funcion].concat(funcionesKnown) : funcionesKnown).map(n => '<option' + (n === f.funcion ? ' selected' : '') + '>' + esc(n) + '</option>').join('') +
      '</select><input type="number" min="1" max="20" value="' + esc(f.cantidad) + '" data-fr-n="' + i + '" aria-label="Cantidad">' +
      '<button class="btn-danger" data-fr-quitar="' + i + '" type="button" aria-label="Quitar">✕</button></div>').join('');
  }
  $('btn-add-funcion').onclick = () => {
    if (!funcionesKnown.length) { alert('No se pudo cargar la lista de funciones.'); return; }
    const usadas = funcReq.map(f => f.funcion), libre = funcionesKnown.find(n => usadas.indexOf(n) < 0);
    if (!libre) return;
    funcReq.push({ funcion: libre, cantidad: 1 }); pintarFuncReq();
  };
  document.addEventListener('change', e => {
    const t = e.target; if (!t.dataset) return;
    if (t.id === 'rem-funcion') { cargarCandidatosRem(); return; }
    if (t.dataset.persFn !== undefined) { const c = t.dataset.persFn, nueva = t.value, ant = t.dataset.actual; conOcupado(() => editarParticipanteUI(c, nueva, ant, t)); return; }
    if (t.dataset.frF !== undefined) funcReq[Number(t.dataset.frF)].funcion = t.value;
    if (t.dataset.frN !== undefined) funcReq[Number(t.dataset.frN)].cantidad = Math.max(1, Math.min(20, parseInt(t.value, 10) || 1));
  });

  /* ---------------- v3.13.0: participación, reemplazos y presentadores ---------------- */
  let part = null;
  const MOTIVOS = {
    FUNCION_NO_REQUERIDA: 'Su función no es una de las requeridas para este evento. Si debe participar, un programador puede asignarlo.',
    NOMBRE_DUPLICADO: 'Ya existe un ensamble activo con ese nombre.', FALTAN_FUNCIONES: 'Agregue al menos una función requerida.', ENSAMBLE_NO_ENCONTRADO: 'No se encontró el ensamble.', ENSAMBLE_ARCHIVADO: 'Ese ensamble está archivado.', DEMASIADOS_ENSAMBLES: 'Se alcanzó el máximo de ensambles.',
    FUERA_DE_ALCANCE: 'Este evento es de otro Worship: usted no necesita confirmar.',
    EVENTO_NO_PUBLICADO: 'La confirmación se abre cuando el evento esté publicado.',
    SIN_WORSHIP: 'Su perfil aún no tiene Worship asignado. Avise al administrador.',
    SIN_FUNCION_MUSICAL: 'Su perfil no tiene una función musical que confirmar.',
    INACTIVO: 'Su cuenta no está activa.'
  };
  let segEns = null;
  function pintarSeguimientoEns(sg) {
    const R = sg.resumen, tile = (a, b, c) => '<div class="tile"><small>' + a + '</small><b>' + b + '</b>' + (c ? '<i>' + c + '</i>' : '') + '</div>';
    const fila = x => '<div class="sg-pers"><span>' + esc(x.nombre) + '<span class="meta">' + esc([x.funcion, x.worship].filter(Boolean).join(' · ')) + '</span>' +
      (x.respuesta !== 'Sin respuesta' ? '<span class="meta">' + esc(x.respuesta) + (x.respondioEn ? ' el ' + esc(fmtCorto(x.respondioEn)) : '') + ' · ' + esc(x.via) + '</span>' : '') + '</span>' +
      '<span style="text-align:right;">' + (x.asistencia ? '<span class="chip ' + (x.asistencia === 'Asistió' ? 'ok' : x.asistencia === 'Faltó' ? 'no' : 'pend') + '">' + esc(x.asistencia) + '</span><span class="meta">' + esc(x.marcadoPor) + (x.marcadoEn ? ' · ' + esc(hhmm(x.marcadoEn)) : '') + '</span>' : '<span class="meta">Sin registro</span>') + '</span></div>';
    const grupo = (tit, f, abierto) => { const l = sg.personas.filter(f); return '<details' + (abierto ? ' open' : '') + '><summary><b>' + tit + ' (' + l.length + ')</b></summary>' + (l.map(fila).join('') || '<div class="meta">Nadie.</div>') + '</details>'; };
    return '<div class="grupo"><label>Seguimiento de asistencia al ensayo</label>' +
      '<div class="aviso">Asistencia previa = confirmación o cancelación en la app antes del ensayo. Registro de asistencia = marca de participación (' + esc(textoRegistro(sg)) + '). El detalle muestra cuándo y cómo se hizo cada cosa.</div>' +
      '<div class="tiles2">' + tile('Confirmaron', R.confirmaron + ' / ' + R.habilitados, 'asistencia previa') + tile('Cancelaron', R.cancelaron) + tile('Sin respuesta', R.sinRespuesta) +
      tile('Asistieron', R.asistieron, 'por sí mismos ' + R.registroPropio + ' · marcados por quien programa ' + R.marcadosPorPrograma) + '</div>' +
      (R.asistieronSinConfirmar ? '<div class="meta">' + R.asistieronSinConfirmar + ' persona(s) asistieron sin haber confirmado antes.</div>' : '') +
      grupo('Confirmaron', x => x.respuesta === 'Confirmó', true) + grupo('Cancelaron', x => x.respuesta === 'Canceló', false) + grupo('Sin respuesta', x => x.respuesta === 'Sin respuesta', false) + '</div>';
  }
  async function cargarParticipacion(idEvento) {
    try {
      const r = await api('participacion_evento', { idEvento: idEvento });
      if (!r || !r.ok) { part = null; $('panel-participacion').innerHTML = '<div class="aviso">No se pudo cargar la participación: ' + esc(textoError(r && r.error)) + '</div>'; return; }
      part = r; segEns = null;
      if (esEnsVista() && programa()) { const sg = await api('ensayo_seguimiento', { idEvento: idEvento }); if (sg && sg.ok) segEns = sg; }
      if (programa() && !funcionesKnown.length) await cargarFuncionesKnown();
      pintarParticipacion();
    } catch (e) { part = null; }
  }
  const marcaCondicion = (p) => '';   // v6.2.0: la persona no lleva etiquetas (ni «Titular», ni «Reemplazo», ni «Invitado»)
  function filaPersona(p) {
    const editable = !!(permisos.reordenar && p.correo && !p.delElenco && part && part.funciones && part.funciones.length);
    const selFn = editable ? '<select class="sel-pers-fn" data-pers-fn="' + esc(p.correo) + '" data-actual="' + esc(p.funcion) + '" aria-label="Voz o función de ' + esc(p.nombre) + '" style="max-width:150px;font-size:13px;">' +
      (part.funciones.indexOf(p.funcion) < 0 ? [p.funcion].concat(part.funciones) : part.funciones).map(f => '<option' + (f === p.funcion ? ' selected' : '') + '>' + esc(f) + '</option>').join('') + '</select>' : '';
    return '<div class="fila"><span class="nombre">' + esc(p.nombre) + '<span class="meta">' + (editable ? '' : esc(p.funcion)) + (esGrupo() || !p.worship ? '' : (editable ? '' : ' · ') + esc(p.worship)) + (p.tambien ? ' · también: ' + esc(p.tambien.split(';').map(x => x.trim()).filter(Boolean).join(', ')) : '') + '</span>' + (editable ? selFn : '') + '</span>' +
      '<span>' + marcaCondicion(p) +
      (editable && !p.idReemplazo ? ' <button class="btn-secondary btn-small" data-pers-quitar="' + esc(p.correo) + '" type="button">Quitar</button>' : '') +
      (programa() && p.delElenco ? ' <button class="btn-secondary btn-small" data-elenco-abrir="1" type="button">Editar</button>' : '') +
      (permisos.reordenar && p.idReemplazo && !p.delElenco ? ' <button class="btn-secondary btn-small" data-rem-retirar="' + esc(p.idReemplazo) + '" type="button">Retirar</button>' : '') + '</span></div>';
  }
  function pintarParticipacion() {
    pintarParticipacionBase();
    if (programa() && part) $('panel-participacion').insertAdjacentHTML('afterbegin', '<div class="botones" style="margin-bottom:8px;"><button class="btn-primary btn-small" type="button" data-elenco-abrir="1">📋 Elenco: listado de participantes' + (part.usaElenco ? ' ✔' : '') + '</button></div>' + (part.usaElenco ? '<div class="aviso">Este ' + (esEnsVista() ? 'ensayo' : 'evento') + ' usa el <b>listado del elenco</b> (programa, informe y asistencia).</div>' : ''));
  }
  function pintarParticipacionBase() {
    const p = part; if (!p) { $('panel-participacion').innerHTML = ''; return; }
    if (esEnsVista() && programa() && segEns) { $('panel-participacion').innerHTML = pintarSeguimientoEns(segEns); return; }
    if (esEnsVista()) {          // un ensayo no programa personas: solo se muestran quienes ya confirmaron
      const conf = p.cantantes.concat(p.instrumentistas, p.otros);
      $('panel-participacion').innerHTML = programa() ? '<div class="grupo"><label>Confirmaron su asistencia (' + conf.length + ')</label>' + (conf.map(x => '<div class="fila"><span class="nombre">' + esc(x.nombre) + '<span class="meta">' + esc(x.funcion) + '</span></span></div>').join('') || '<div class="aviso">Nadie ha confirmado todavía. La asistencia también se puede marcar al tomar lista.</div>') + '</div>' : '';
      return;
    }
    let h = '<div class="grupo"><label>Voces del ensamble</label>' +
      '<div class="aviso">Alcance: <b>' + esc(p.evento.alcance) + '</b>. Abrir el repertorio o una partitura <b>no</b> confirma su asistencia: debe pulsar «Confirmar».</div>';
    if (p.puedoConfirmar) {
      h += '<div class="fila"><span class="nombre">Mi participación: <b>' + esc(p.miEstado) + '</b></span>' +
        (p.miEstado === 'Confirmado'
          ? '<button class="btn-danger btn-small" data-part="cancelar" type="button">Cancelar</button>'
          : '<button class="btn-accent btn-small" data-part="confirmar" type="button">✔ Confirmar mi participación</button>') + '</div>';
    } else if (p.motivoNoConfirmar) h += '<div class="aviso">' + esc(MOTIVOS[p.motivoNoConfirmar] || p.motivoNoConfirmar) + '</div>';
    h += '<div class="aviso">Habilitados: <b>' + p.resumen.habilitados + '</b> · Confirmados: <b>' + p.resumen.confirmados + '</b> · Asignados: <b>' + (p.resumen.asignados || 0) + '</b> · Sin confirmar: <b>' + p.resumen.pendientes + '</b></div>';
    h += '<div class="set-titulo">Cantantes (' + p.cantantes.length + ')</div>' + (p.cantantes.map(filaPersona).join('') || '<div class="aviso">Nadie ha confirmado todavía.</div>');
    h += '<div class="set-titulo">Instrumentistas (' + p.instrumentistas.length + ')</div>' + (p.instrumentistas.map(filaPersona).join('') || '<div class="aviso">Nadie ha confirmado todavía.</div>');
    if (p.otros.length) h += '<div class="set-titulo">Dirección y otros</div>' + p.otros.map(filaPersona).join('');
    if (p.requeridas.length) {
      h += '<div class="set-titulo">Voces requeridas del ensamble</div><div class="tabla-scroll"><table class="tabla-mini"><tr><th>Voz</th><th class="num">Requeridas</th><th class="num">Cubiertas</th><th>Estado</th></tr>' +
        p.requeridas.map(r => '<tr><td>' + esc(r.funcion) + '</td><td class="num">' + r.requeridas + '</td><td class="num">' + r.cubiertas + '</td><td>' +
          (r.pendientes ? '<span class="ins alerta">Faltan ' + r.pendientes + '</span>' : '<span class="ins ok">Cubierta</span>') + '</td></tr>').join('') + '</table></div>';
    }
    if (permisos.reordenar) {
      h += '<div class="set-titulo">Asignar personal (cantantes o instrumentistas)</div>' +
        '<label for="rem-funcion" style="font-size:12px;">Función a cubrir</label><select id="rem-funcion">' +
        (funcionesKnown.length ? funcionesKnown : p.requeridas.map(r => r.funcion)).map(n => { const v = p.vacantes.find(x => x.funcion === n); return '<option value="' + esc(n) + '">' + esc(n) + (v ? ' (faltan ' + v.pendientes + ')' : '') + '</option>'; }).join('') + '</select>' +
        '<label for="rem-persona" style="font-size:12px;">Persona (activa)</label><select id="rem-persona"><option value="">— cargando —</option></select>' +
        '<button class="btn-accent btn-small" id="btn-rem-asignar" type="button">Asignar</button>' +
        '<div class="aviso">Puede asignar a cualquier persona activa. Solo se marca como «Reemplazo» a quien es de un Worship distinto al del evento.</div>';
    }
    if (programa()) {
      if (p.pendientes && p.pendientes.length) h += '<details><summary>Habilitados sin confirmar (' + p.pendientes.length + ')</summary><div class="aviso">' + p.pendientes.map(x => esc(x.nombre) + ' (' + esc(x.funcion) + ')').join(' · ') + '</div></details>';
      if (!esEnsVista()) h += '<div class="set-titulo">Presentadores de los cantos</div>' +
        '<div class="botones" style="flex-wrap:wrap;"><button class="btn-primary btn-small" data-pres="vacios" type="button">🎲 Sortear los que faltan</button>' +
        '<button class="btn-secondary btn-small" data-pres="todos" type="button">🎲 Volver a sortear todos</button>' +
        '<button class="btn-secondary btn-small" data-pres="editar" type="button">✏️ Editar presentadores</button></div>' +
        '<div class="aviso">Cada canto lleva 1 presentador, elegido solo entre los cantantes programados en este evento (el primero de cada set prefiere una voz líder). El sorteo se hace una vez y queda guardado.</div>';
    }
    h += '</div>';
    $('panel-participacion').innerHTML = h;
    if (permisos.reordenar) cargarCandidatosRem();
  }
  async function cargarCandidatosRem() {
    const sel = $('rem-persona'); if (!sel || !part) return;
    const fn = $('rem-funcion') ? $('rem-funcion').value : '';
    const r = await api('reemplazo_candidatos', { idEvento: part.evento.idEvento, funcion: fn });
    if (!$('rem-persona')) return;
    if (!r || !r.ok) { $('rem-persona').innerHTML = '<option value="">No se pudo cargar</option>'; return; }
    $('rem-persona').innerHTML = '<option value="">— Elija una persona —</option>' + r.candidatos.map(c =>
      '<option value="' + esc(c.correo) + '"' + (c.yaEnEvento ? ' disabled' : '') + '>' + esc(c.nombre || c.correo) + ' · ' + esc(c.funcion) + (esGrupo() ? '' : ' · ' + esc(c.worship || 'sin Worship')) +
      (c.fueraAlcance ? ' (otro Worship)' : '') + (c.yaEnEvento ? ' — ' + esc(c.yaEnEvento) : '') + '</option>').join('');
    candidatosCache = r.candidatos;
  }
  let candidatosCache = [];
  async function accionParticipacion(a) {
    const r = await api(a === 'confirmar' ? 'participacion_confirmar' : 'participacion_cancelar', { idEvento: part.evento.idEvento });
    if (r && r.ok) { log(r.mensaje || 'Listo.'); } else { alert(textoError(r && r.error)); log('No se pudo actualizar la participación: ' + textoError(r && r.error)); }
    await cargarParticipacion(part.evento.idEvento);
  }
  async function asignarReemplazoUI() {
    const funcion = $('rem-funcion').value, correo = $('rem-persona').value;
    if (!funcion || !correo) { alert('Elija la función y la persona.'); return; }
    const c = candidatosCache.find(x => x.correo === correo);
    if (c && c.fueraAlcance && !confirm((c.nombre || correo) + ' pertenece a otro Worship (' + (c.worship || 'sin Worship') + '). ¿Asignarlo de todas formas?')) return;
    const r = await api('reemplazo_asignar', { idEvento: part.evento.idEvento, funcion: funcion, correo: correo });
    if (r && r.ok) log(r.mensaje || 'Reemplazo asignado.'); else { alert(textoError(r && r.error)); log('No se asignó el reemplazo: ' + textoError(r && r.error)); }
    await cargarParticipacion(part.evento.idEvento);
  }
  async function editarParticipanteUI(correo, funcion, anterior, sel, quitar) {
    const nom = (part.cantantes.concat(part.instrumentistas, part.otros).find(x => x.correo === correo) || {}).nombre || correo;
    if (quitar ? !confirm('¿Quitar a ' + nom + ' de este evento?') : !confirm('¿Cambiar a ' + nom + ' de «' + anterior + '» a «' + funcion + '» solo en este evento?\n(Su perfil no se modifica.)')) {
      if (sel) sel.value = anterior; return;
    }
    const r = await api('participacion_editar', quitar ? { idEvento: part.evento.idEvento, correo: correo, quitar: true } : { idEvento: part.evento.idEvento, correo: correo, funcion: funcion });
    if (r && r.ok) log(r.mensaje || 'Listo.'); else { const m = ERRORES[r && r.error] || textoError(r && r.error); alert('No se pudo: ' + m); log('No se pudo: ' + m); }
    await cargarParticipacion(part.evento.idEvento);
  }
  async function retirarReemplazoUI(id) {
    if (!confirm('¿Retirar este reemplazo?')) return;
    const r = await api('reemplazo_retirar', { idEvento: part.evento.idEvento, idReemplazo: id });
    log(r && r.ok ? (r.mensaje || 'Reemplazo retirado.') : 'No se pudo retirar: ' + textoError(r && r.error));
    await cargarParticipacion(part.evento.idEvento);
  }
  const textoAdvertencias = a => (a || []).map(x => '• ' + x.detalle).join('\n');
  async function sortearUI(soloVacios) {
    if (!soloVacios && !confirm('Se descartarán los presentadores actuales y se sortearán de nuevo. ¿Continuar?')) return;
    const r = await api('presentadores_sortear', { idEvento: vistaEv.idEvento, soloVacios: soloVacios });
    if (r && r.ok) { log(r.mensaje); if (r.advertencias && r.advertencias.length) alert('Presentadores guardados con advertencias:\n' + textoAdvertencias(r.advertencias)); }
    else { alert(textoError(r && r.error)); log('No se pudo sortear: ' + textoError(r && r.error)); }
    await verEvento(vistaEv.idEvento, vistaEv.nombre);
  }
  let edicionPres = null;
  async function editarPresentadoresUI() {
    const cantantes = (part && part.cantantes) || [];   // solo quienes están programados (confirmados o asignados) en este evento
    if (!cantantes.length) { alert(textoError('SIN_PARTICIPANTES_PROGRAMADOS')); return; }
    edicionPres = { cantantes: cantantes };
    let html = '';
    (vistaEv.r.sets || []).filter(s => s.canciones.length).forEach(s => {
      html += '<div class="set-titulo">' + esc(s.nombreSet || ('Set ' + s.numeroSet)) + '</div>';
      s.canciones.forEach((c, n) => {
        const act = (c.presentadores || []).map(x => x.correo)[0] || '';
        const sel = '<select data-pres-set="' + esc(s.idSet) + '" data-pres-can="' + esc(c.idCancion) + '" data-pres-k="0" style="margin:2px 0;"><option value="">— sin asignar —</option>' +
          cantantes.map(x => '<option value="' + esc(x.correo) + '"' + (x.correo === act ? ' selected' : '') + '>' + esc(x.nombre) + ' · ' + esc(x.funcion) + ' · ' + esc(x.worship || '') + '</option>').join('') + '</select>';
        html += '<div class="fila" style="display:block;"><span class="nombre"><span class="pos-lista">' + (n + 1) + '.</span>' + esc(c.titulo) + (n === 0 ? ' <span class="ins">1.º del set: prefiera una voz líder</span>' : '') + '</span>' + sel + '</div>';
      });
    });
    $('lista-repertorio').innerHTML = html;
    $('panel-participacion').innerHTML = '';
    $('acciones-evento').innerHTML = '<div class="botones"><button class="btn-primary btn-small" data-pres="guardar" type="button">💾 Guardar presentadores</button><button class="btn-secondary btn-small" data-pres="cancelar" type="button">Cancelar</button></div>';
  }
  async function guardarPresentadoresUI() {
    const mapa = {};
    document.querySelectorAll('#lista-repertorio select[data-pres-k]').forEach(sel => {
      const k = sel.dataset.presSet + '|' + sel.dataset.presCan; mapa[k] = mapa[k] || { idSet: sel.dataset.presSet, idCancion: sel.dataset.presCan, p1: '' };
      mapa[k].p1 = sel.value;
    });
    const r = await api('presentadores_guardar', { idEvento: vistaEv.idEvento, asignaciones: Object.values(mapa) });
    if (r && r.ok) { log(r.mensaje); if (r.advertencias && r.advertencias.length) alert('Guardado con advertencias:\n' + textoAdvertencias(r.advertencias)); }
    else { alert(textoError(r && r.error)); log('No se guardaron los presentadores: ' + textoError(r && r.error)); return; }
    await verEvento(vistaEv.idEvento, vistaEv.nombre);
  }

  /* ---------------- v4.7.0: tableros de resumen y análisis ---------------- */
  const TB_ICO = { ok: '✔', aviso: '⚠', alerta: '⛔', info: 'ℹ' }, TB_EST = { ok: 'En meta', aviso: 'Atención', alerta: 'Alerta' };
  const tbTok = {};
  function tbSvg(s) {
    const p = ((s && s.puntos) || []).filter(x => x.y != null && x.y !== ''); if (p.length < 2) return '';
    const W = 300, H = 80, pad = 8, ys = p.map(x => Number(x.y) || 0), mx = Math.max.apply(null, ys.concat([1])), mn = Math.min.apply(null, ys.concat([0]));
    const X = i => pad + i * (W - 2 * pad) / (p.length - 1), Y = v => H - pad - (v - mn) * (H - 2 * pad) / ((mx - mn) || 1);
    const pts = p.map((x, i) => X(i).toFixed(1) + ',' + Y(ys[i]).toFixed(1)).join(' ');
    return '<div class="set-titulo">' + esc(s.titulo) + '</div><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(s.titulo + ': ' + p.map(x => x.texto || x.y).join('; ')) + '" style="width:100%;max-width:420px;height:auto;">' +
      '<polyline points="' + pts + '" fill="none" stroke="var(--a)" stroke-width="2"/>' + p.map((x, i) => '<circle cx="' + X(i).toFixed(1) + '" cy="' + Y(ys[i]).toFixed(1) + '" r="3" fill="var(--a)"/>').join('') + '</svg>' +
      '<div class="meta">' + esc(String(p[0].x)) + ' → ' + esc(String(p[p.length - 1].x)) + ' · máximo ' + mx + (s.unidad ? ' ' + esc(s.unidad) : '') + '</div>' +
      '<details><summary class="meta">Ver valores</summary><ul class="tb-hall">' + p.map(x => '<li>' + esc(x.texto || (x.x + ': ' + x.y)) + '</li>').join('') + '</ul></details>';
  }
  function pintarTablero(t) {
    const per = t.periodo ? (t.periodo.desde ? t.periodo.desde + ' a ' + t.periodo.hasta : (t.periodo.mes ? nombreMes(t.periodo.mes) : '')) : '';
    let h = '<div class="tb"><h4>' + esc(t.titulo || 'Resumen') + '</h4>' + (per ? '<div class="tb-per">Periodo: ' + esc(per) + '</div>' : '');
    const kp = (t.kpis || []).filter(Boolean);
    if (kp.length) h += '<div class="tiles2">' + kp.map(k => '<div class="tile' + (k.tono ? ' tb-' + esc(k.tono) : '') + '"><small>' + esc(k.etiqueta) + '</small><b>' + esc(String(k.valor)) + '</b>' +
      (k.detalle ? '<i>' + esc(k.detalle) + '</i>' : '') + (TB_EST[k.tono] ? '<span class="tb-est">' + TB_ICO[k.tono] + ' ' + TB_EST[k.tono] + '</span>' : '') + '</div>').join('') + '</div>';
    if ((t.hallazgos || []).length) h += '<div class="set-titulo">Análisis</div><ul class="tb-hall">' + t.hallazgos.map(x => '<li><span class="tb-ico" aria-hidden="true">' + (TB_ICO[x.nivel] || 'ℹ') + '</span><span>' +
      (x.tipo === 'hipotesis' ? '<span class="tb-hip">Hipótesis</span>' : '') + esc(x.texto) + '</span></li>').join('') + '</ul>';
    (t.barras || []).forEach(b => {
      if (!b.items || !b.items.length) return;
      const mx = b.unidad === '%' ? 100 : Math.max.apply(null, b.items.map(i => Number(i.valor) || 0).concat([1]));
      h += '<div class="set-titulo">' + esc(b.titulo) + '</div>' + b.items.map(i => '<div class="tb-fila"><span>' + esc(i.etiqueta) + '</span><span class="tb-pista"><span class="tb-relleno" style="display:block;width:' +
        Math.max(0, Math.min(100, Math.round(100 * (Number(i.valor) || 0) / mx))) + '%"></span></span><span><b>' + esc(String(i.valor)) + (b.unidad === '%' ? ' %' : '') + '</b>' + (i.texto ? ' <span class="meta">' + esc(i.texto) + '</span>' : '') + '</span></div>').join('');
    });
    h += tbSvg(t.serie);
    if ((t.reconocimiento || []).length) h += '<div class="set-titulo">Constancia destacada</div><ul class="tb-hall">' + t.reconocimiento.map(x => '<li><span class="tb-ico" aria-hidden="true">✔</span><span>' + esc(x) + '</span></li>').join('') + '</ul>';
    (t.notas || []).filter(Boolean).forEach(n => { h += '<div class="meta" style="margin-top:6px;">' + esc(n) + '</div>'; });
    return h + '</div>';
  }
  async function mostrarTablero(caso, params, idCont) {
    const c = $(idCont); if (!c) return null; const tok = tbTok[idCont] = (tbTok[idCont] || 0) + 1;
    c.innerHTML = '<div class="aviso">Calculando resumen y análisis…</div>';
    let r = null; try { r = await api('tablero', Object.assign({ caso: caso }, params || {})); } catch (e) { r = null; }
    if (tok !== tbTok[idCont]) return null;
    if (!r || !r.ok) { c.innerHTML = '<div class="aviso">No se pudo calcular el resumen: ' + esc(textoError(r && r.error)) + '</div>'; return null; }
    c.innerHTML = pintarTablero(r); return r;
  }
  let tgGrupo = null;
  async function abrirTabGrupo() {
    cerrarPanel(); mostrarVista('vista-tabgrupo'); $('tg-persona').innerHTML = '<option value="">Toda la agrupación</option>';
    const r = await mostrarTablero('agrupacion', {}, 'tg-contenido'); tgGrupo = r;
    if (r) $('tg-persona').innerHTML = '<option value="">Toda la agrupación</option>' + (r.personas || []).map(x => '<option value="' + esc(x.correo) + '">' + esc(x.nombre) + '</option>').join('');
  }
  $('btn-tabgrupo').onclick = () => conOcupado(abrirTabGrupo);

  /* ---------------- v5.0.0: tablero de clasificación del repertorio ---------------- */
  let clDatos = [], clProps = [];
  async function abrirClasif() {
    cerrarPanel();
    const r = await api('catalogo_clasificacion');
    if (!r || !r.ok) { log('No se pudo cargar el repertorio: ' + textoError(r && r.error)); return; }
    clDatos = r.canciones || []; clProps = r.propositos || [];
    $('cl-f-prop').innerHTML = '<option value="">Todos los propósitos</option><option value="_sin">Sin propósito</option>' + clProps.map(p => '<option>' + esc(p) + '</option>').join('');
    $('cl-f-ene').innerHTML = '<option value="">Toda energía</option><option value="0">Sin energía</option>' + [1, 2, 3, 4, 5].map(n => '<option value="' + n + '">Energía ' + n + '</option>').join('');
    mostrarVista('vista-clasif'); pintarClasif();
  }
  function resumenClasif() {
    $('cl-resumen').textContent = clDatos.length + ' cantos · ' + clDatos.filter(c => !c.clasificada).length + ' pendientes de clasificar (' + clDatos.filter(c => !c.propositos.length).length + ' sin propósito, ' + clDatos.filter(c => !c.energia).length + ' sin energía).';
  }
  function pintarClasif() {
    const q = $('cl-buscar').value.trim().toLowerCase(), fp = $('cl-f-prop').value, fe = $('cl-f-ene').value, solo = $('cl-solo-pend').checked, ord = $('cl-orden').value;
    resumenClasif();
    let l = clDatos.filter(c => (!q || c.titulo.toLowerCase().includes(q)) && (!solo || !c.clasificada) &&
      (!fp || (fp === '_sin' ? !c.propositos.length : c.propositos.indexOf(fp) >= 0)) && (fe === '' || c.energia === Number(fe)));
    const t = (a, b) => a.titulo.localeCompare(b.titulo, 'es');
    l = l.slice().sort(ord === 'ene-asc' ? (a, b) => (a.energia || 99) - (b.energia || 99) || t(a, b) : ord === 'ene-desc' ? (a, b) => b.energia - a.energia || t(a, b) :
      ord === 'uso-asc' ? (a, b) => a.usos60 - b.usos60 || t(a, b) : ord === 'uso-desc' ? (a, b) => b.usos60 - a.usos60 || t(a, b) :
      ord === 'pend' ? (a, b) => (a.clasificada ? 1 : 0) - (b.clasificada ? 1 : 0) || t(a, b) : t);
    const cab = '<tr><th class="cl-t">Canción</th><th class="cl-u" title="Veces programado en los últimos 60 días">Uso 60 d</th>' + clProps.map(p => '<th class="cl-p"><span>' + esc(p) + '</span></th>').join('') + '<th class="cl-e">Energía<br>1–5</th></tr>';
    const filas = l.map(c => '<tr data-cl-fila="' + esc(c.idCancion) + '"' + (c.clasificada ? '' : ' class="cl-pend"') + '><td class="cl-t"><b>' + esc(c.titulo) + '</b>' + (c.activa ? '' : ' <span class="meta">(inactivo)</span>') + '</td><td class="cl-u">' + c.usos60 + '×</td>' +
      clProps.map(p => '<td class="cl-p"><input type="checkbox" data-cl-prop="' + esc(c.idCancion) + '" data-p="' + esc(p) + '" aria-label="' + esc(c.titulo + ' · ' + p) + '"' + (c.propositos.indexOf(p) >= 0 ? ' checked' : '') + '></td>').join('') +
      '<td class="cl-e"><input type="number" min="1" max="5" step="1" inputmode="numeric" data-cl-ene="' + esc(c.idCancion) + '" value="' + (c.energia || '') + '" aria-label="Energía de ' + esc(c.titulo) + '"></td></tr>').join('');
    $('cl-lista').innerHTML = l.length ? '<div class="cl-wrap"><table class="cl-tabla"><thead>' + cab + '</thead><tbody>' + filas + '</tbody></table></div>' : '<span class="aviso">Ningún canto cumple el filtro.</span>';
  }
  // Una fila se actualiza sola (sin repintar la tabla): no se pierde el lugar ni el foco al marcar varias casillas seguidas.
  function actualizarFilaClasif(c) {
    resumenClasif();
    const tr = Array.prototype.slice.call(document.querySelectorAll('#cl-lista [data-cl-fila]')).filter(x => x.dataset.clFila === c.idCancion)[0]; if (!tr) return;
    tr.querySelectorAll('[data-cl-prop]').forEach(i => { i.checked = c.propositos.indexOf(i.dataset.p) >= 0; });
    const e = tr.querySelector('[data-cl-ene]'); if (e) e.value = c.energia || '';
    tr.classList.toggle('cl-pend', !c.clasificada);
  }
  let clCola = Promise.resolve();      // los guardados van en fila: ningún clic se pierde aunque se marque muy rápido
  function guardarClasif(id, cambio) {
    const c = clDatos.filter(x => x.idCancion === id)[0]; if (!c) return;
    const previo = { propositos: c.propositos.slice(), energia: c.energia, clasificada: c.clasificada };
    if (cambio.propositos) c.propositos = cambio.propositos.slice();          // se refleja de inmediato; si el servidor lo rechaza, se revierte
    if (cambio.energia !== undefined) c.energia = cambio.energia;
    c.clasificada = c.propositos.length > 0 && c.energia > 0; actualizarFilaClasif(c);
    clCola = clCola.then(async () => {
      const r = await api('clasificar_cancion', Object.assign({ idCancion: id }, cambio));
      if (r && r.ok) { c.propositos = r.propositos || []; c.energia = r.energia || 0; c.clasificada = c.propositos.length > 0 && c.energia > 0; }
      else { log('No se guardó la clasificación: ' + textoError(r && r.error)); Object.assign(c, previo); }
      actualizarFilaClasif(c);
    }).catch(() => { });
    return clCola;
  }
  $('btn-clasif').onclick = () => conOcupado(abrirClasif);
  ['cl-buscar', 'cl-f-prop', 'cl-f-ene', 'cl-orden', 'cl-solo-pend'].forEach(i => { $(i).addEventListener('input', pintarClasif); $(i).addEventListener('change', pintarClasif); });
  $('cl-lista').addEventListener('change', e => {
    const t = e.target;
    if (t.dataset.clProp !== undefined) {
      const c = clDatos.filter(x => x.idCancion === t.dataset.clProp)[0]; if (!c) return;
      guardarClasif(c.idCancion, { propositos: t.checked ? c.propositos.concat([t.dataset.p]) : c.propositos.filter(x => x !== t.dataset.p) });
    } else if (t.dataset.clEne !== undefined) {
      const c = clDatos.filter(x => x.idCancion === t.dataset.clEne)[0], v = t.value.trim(), n = v === '' ? 0 : Number(v);
      if (v !== '' && !(Number.isInteger(n) && n >= 1 && n <= 5)) { log('La energía debe ser un número entero de 1 a 5.'); if (c) t.value = c.energia || ''; return; }
      guardarClasif(t.dataset.clEne, { energia: n });
    }
  });
  $('tg-persona').onchange = () => conOcupado(async () => {
    const c = $('tg-persona').value;
    if (!c) { if (tgGrupo) { $('tg-contenido').innerHTML = pintarTablero(tgGrupo); } else await mostrarTablero('agrupacion', {}, 'tg-contenido'); }
    else await mostrarTablero('persona', { correo: c }, 'tg-contenido');
  });

  /* ---------------- v3.13.0: tablero del equipo y actividad de uso ---------------- */
  async function cargarTablero() {
    const r = await api('tablero_usuarios');
    if (!r || !r.ok) { alert('No se pudo cargar el tablero: ' + textoError(r && r.error)); return; }
    const v = r.voces, filas = ['Soprano', 'Contralto', 'Tenor', 'Bajo', 'Voz Lid.'];
    let h = '<div class="aviso">Calculado de la hoja Usuarios (solo usuarios <b>Activos</b>) · ' + esc(r.generado) + '</div>' +
      '<div class="aviso">Usuarios: <b>' + r.totales.usuarios + '</b> · Activos <b>' + r.totales.activos + '</b> · Inactivos <b>' + r.totales.inactivos + '</b> · Pendientes <b>' + r.totales.pendientes + '</b></div>' +
      '<div class="set-titulo">Voces por Worship</div><table class="tabla-mini"><tr><th>Voz</th><th class="num">W1</th><th class="num">W2</th></tr>' +
      filas.map(f => '<tr><td>' + esc(f) + '</td><td class="num">' + v.W1[f] + '</td><td class="num">' + v.W2[f] + '</td></tr>').join('') + '</table>';
    const lista = o => Object.keys(o).length ? '<table class="tabla-mini">' + Object.keys(o).sort().map(k => '<tr><td>' + esc(k) + '</td><td class="num">' + o[k] + '</td></tr>').join('') + '</table>' : '<div class="aviso">Sin integrantes activos.</div>';
    h += '<div class="set-titulo">Instrumentistas activos (' + r.totalInstrumentistas + ')</div>' + lista(r.instrumentistas) +
      '<div class="set-titulo">Departamento (aparte de los equipos)</div>' + lista(r.departamento) +
      '<div class="aviso">Administrativos: <b>' + r.administrativos + '</b> · Directores: <b>' + r.directores + '</b> · Voces líderes fuera de W1/W2: <b>' + r.lideresFueraDeW1W2 + '</b> · Activos sin clasificar: <b>' + r.sinClasificar + '</b></div>' +
      '<div class="set-titulo">Usuarios activos por categoría y función</div>' + lista(r.porCategoria) +
      '<div class="set-titulo">Funciones con baja disponibilidad (menos de ' + r.umbral + ' activos)</div>' +
      (r.bajaDisponibilidad.length ? '<table class="tabla-mini"><tr><th>Área</th><th>Función</th><th class="num">Activos</th><th>Nivel</th></tr>' + r.bajaDisponibilidad.map(b =>
        '<tr><td>' + esc(b.area) + '</td><td>' + esc(b.funcion) + '</td><td class="num">' + b.activos + '</td><td><span class="ins ' + (b.nivel === 'SIN_INTEGRANTES' ? 'alerta' : 'reemplazo') + '">' + (b.nivel === 'SIN_INTEGRANTES' ? 'Sin integrantes' : 'Baja') + '</span></td></tr>').join('') + '</table>' : '<div class="aviso">Ninguna.</div>');
    $('tb-contenido').innerHTML = h; mostrarVista('vista-tablero');
  }
  function llenarFiltrosActividad() {
    const l = (guDatos && guDatos.listas) || { worship: [], partes: [] };
    $('ac-worship').innerHTML = '<option value="">Todas</option>' + l.worship.map(x => '<option>' + esc(x) + '</option>').join('');
    $('ac-parte').innerHTML = '<option value="">Todas</option>' + l.partes.map(x => '<option>' + esc(x) + '</option>').join('');
  }
  async function consultarActividad() {
    const r = await api('informe_actividad', { desde: $('ac-desde').value, hasta: $('ac-hasta').value, worship: $('ac-worship').value, parte: $('ac-parte').value, estado: $('ac-estado').value });
    if (!r || !r.ok) { alert('No se pudo cargar la actividad: ' + textoError(r && r.error)); return; }
    $('ac-desde').value = r.desde; $('ac-hasta').value = r.hasta;
    mostrarTablero('actividad', { desde: r.desde, hasta: r.hasta, worship: $('ac-worship').value, parte: $('ac-parte').value, estado: $('ac-estado').value }, 'tb-actividad');
    $('ac-contenido').innerHTML = '<div class="aviso">Periodo ' + esc(r.desde) + ' a ' + esc(r.hasta) + ' · ' + r.usuarios.length + ' usuario(s) · ' +
      (r.registroDesde ? 'registro disponible desde ' + esc(r.registroDesde) : 'todavía no hay registros de actividad') + '</div><div class="aviso">' + esc(r.nota) + '</div>' +
      '<div class="tabla-scroll"><table class="tabla-mini"><tr><th>Nombre</th><th>Worship</th><th>Función</th><th>Último acceso</th><th class="num">Accesos</th><th class="num">Ensayos</th><th class="num">Estudio</th><th>Última actividad</th></tr>' +
      r.usuarios.map(u => '<tr><td>' + esc(u.nombre || u.correo) + '<br><span class="meta" style="font-size:11px;color:var(--mu);">' + esc(u.correo) + (u.estado !== 'Activo' ? ' · ' + esc(u.estado) : '') + '</span></td><td>' + esc(u.worship) + '</td><td>' + esc(u.parte) + '</td><td>' +
        esc(u.ultimoAcceso || '—') + '</td><td class="num">' + u.accesos + '</td><td class="num">' + u.ensayos + '</td><td class="num">' + fmtMin(u.estudioMin) + '</td><td>' + esc(u.ultimaActividad || '—') + '</td></tr>').join('') + '</table></div>';
  }
  $('btn-tablero').onclick = () => conOcupado(cargarTablero);
  $('btn-tb-actualizar').onclick = () => conOcupado(cargarTablero);
  $('btn-actividad').onclick = () => conOcupado(async () => { llenarFiltrosActividad(); $('ac-contenido').innerHTML = ''; mostrarVista('vista-actividad'); await consultarActividad(); });
  $('btn-ac-consultar').onclick = () => conOcupado(consultarActividad);

  /* ---------------- Imagen de bienvenida ---------------- */
  let popupPedido = false;
  async function mostrarPopupInicio() {
    if (popupPedido) return; popupPedido = true;
    try { if (sessionStorage.getItem('popup_visto')) return; } catch (e) {}
    const r = await api('popup_inicio');
    if (!r || !r.ok || !r.hay) { if (r && r.motivo === 'IMAGEN_MUY_GRANDE') log('AVISO: la imagen de bienvenida supera 3 MB y no se muestra.'); return; }
    $('popup-img').src = 'data:' + r.tipo + ';base64,' + r.base64;
    $('popup-inicio').classList.remove('oculto');
    try { sessionStorage.setItem('popup_visto', '1'); } catch (e) {}
  }
  $('popup-cerrar').onclick = () => $('popup-inicio').classList.add('oculto');
  $('popup-inicio').onclick = e => { if (e.target === $('popup-inicio')) $('popup-inicio').classList.add('oculto'); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') $('popup-inicio').classList.add('oculto'); });

  /* ---------------- Programa y repertorio como imagen (para compartir) ---------------- */

  /* ---------------- Informe oficial (plantilla «Programa Worship») ---------------- */
  const INF = { azul: '#0f1d4a', oro: '#e8b830', servicios: ['#1f4e9c', '#1d6b3a', '#5b2a86', '#8a4b0f', '#0a6b78', '#8a1c3b'],
    personas: ['#1f5fbf', '#d62828', '#1d7a3b', '#c26a00', '#7b2cbf', '#0a7f8c', '#a31d5a', '#4d5b00'] };
  let archivoInforme = null, bytesInforme = null;
  function cargarLogoInforme() {
    return new Promise(res => {
      let i = 0; const im = new Image();
      im.onload = () => res(im.naturalWidth ? im : null);
      im.onerror = () => { i++; if (i < LOGOS.length) im.src = LOGOS[i]; else res(null); };
      im.src = LOGOS[0];
    });
  }
  const INF_SERV = ['PROGRAMA DE SERVICIO', 'SEGUNDO SERVICIO', 'CULTO JOVEN'];
  const INF_ORDEN = ['soprano', 'contralto', 'tenor', 'bajo', 'l'];
  async function dibujarInforme(ev, sets, part, especiales) {
    try { await Promise.all([document.fonts.load('400 20px CarlitoPM'), document.fonts.load('700 20px CarlitoPM')]); } catch (e) {}
    const logo = await cargarLogoInforme();
    const F = 'CarlitoPM, Calibri, Arial, sans-serif', DW = 1224, OUT = 2048, K = OUT / DW;
    const LX = 35, LW = 735, RX = 792, RW = 410;
    const GR = esGrupo(), NM = GR ? String(NOMBRES_MOD[MODULO] || MODULO) : '';
    const cv0 = document.createElement('canvas'), x0 = cv0.getContext('2d');
    const medir = (t, sz, bold) => { x0.font = (bold ? '700 ' : '400 ') + sz + 'px ' + F; return x0.measureText(t).width; };
    const envolver = (t, sz, ancho, bold) => { const out = [];
      String(t || '').split(/\n/).forEach(par => { let lin = '';
        par.split(/\s+/).filter(Boolean).forEach(p => { const pr = lin ? lin + ' ' + p : p; if (medir(pr, sz, bold) > ancho && lin) { out.push(lin); lin = p; } else lin = pr; });
        out.push(lin); }); return out; };
    const colorDe = {}; let ncol = 0;
    const col = n => { const k = String(n || '').toLowerCase(); if (!k) return '#1b2a4e'; if (!(k in colorDe)) colorDe[k] = INF.personas[ncol++ % INF.personas.length]; return colorDe[k]; };
    // ----- datos -----
    const clave = f => { const s = String(f || '').toLowerCase().replace(/[íi]/g, 'i'); const i = INF_ORDEN.findIndex(o => s.indexOf(o) === 0); return i < 0 ? 9 : i; };
    const vac = (part && part.vacantes) || [];
    const esVoz = f => /soprano|contralto|tenor|bajo|l[ií]der|voz/i.test(f) && !/instrumento/i.test(f);
    const filaDe = p => ({ rol: String(p.funcion || ''), nombre: p.nombre, reemplazo: p.condicion === 'Reemplazo', invitado: p.condicion === 'Invitado' });
    const pendDe = v => Array.from({ length: v.pendientes }, () => ({ rol: String(v.funcion), pend: true }));
    const vacVoz = vac.filter(v => esVoz(v.funcion)), vacIns = vac.filter(v => !esVoz(v.funcion));
    // v6.2.0: una persona con funciones adicionales («también») aparece además en el grupo de cada una
    const extrasDe = [].concat((part && part.cantantes) || [], (part && part.instrumentistas) || [], (part && part.otros) || []).reduce((a, p) => a.concat(String(p.tambien || '').split(';').map(x => x.trim()).filter(Boolean).map(x => ({ rol: x, nombre: p.nombre }))), []);
    let filasVoz = ((part && part.cantantes) || []).map(filaDe).concat(extrasDe.filter(x => esVoz(x.rol)), [].concat.apply([], vacVoz.map(pendDe)));
    let filasIns = ((part && part.instrumentistas) || []).map(filaDe).concat(extrasDe.filter(x => !esVoz(x.rol)), [].concat.apply([], vacIns.map(pendDe)));
    filasVoz.sort((a, b) => clave(a.rol) - clave(b.rol));
    if (!filasVoz.length) filasVoz = ['Soprano', 'Soprano', 'Contralto', 'Contralto', 'Tenor', 'Tenor', 'Bajo', 'Bajo', 'Líder', 'Líder'].map(r => ({ rol: r, vacio: true }));
    if (!filasIns.length) filasIns = ['Piano', 'Violín I', 'Violín II', 'Guitarra', 'Percusión'].map(r => ({ rol: r, vacio: true }));
    const objetivo = (ev.mensaje || '').trim();
    const CAB = 58, SUB = 36, RH = 34, PR = 34, GAP = 22;
    const bloques = sets.map((s, i) => {
      const propio = (s.nombreSet || '').trim(), esDef = !propio || /^set\s*\d+$/i.test(propio);
      const nombre = esDef ? (INF_SERV[i] || (propio || 'SET ' + (i + 1)).toUpperCase()) : propio.toUpperCase();
      const msgL = (s.mensajeSet || '').trim() ? envolver(s.mensajeSet.trim(), 16, LW - 30, false).slice(0, 2) : [];
      const h = CAB + (msgL.length ? msgL.length * 22 + 8 : 0) + SUB + s.canciones.length * RH;
      return { s, nombre, msgL, h, color: INF.servicios[i % INF.servicios.length], icono: i % 3 };
    });
    // ----- v7.1.0: ESPECIALES (actividades del Calendario de Google del mismo día) para audiovisuales -----
    const ETQ = [['nombre', /^(agrupaci[oó]n|persona|grupo|nombre|participante)s?(\s+o\s+(persona|agrupaci[oó]n))?$/], ['Responsable', /^(responsable|encargad[oa]|contacto|l[ií]der)$/],
      ['Intervenciones', /^(n[uú]mero de |no\.? de |cantidad de )?(intervenciones|participaciones|presentaciones|n[uú]meros|temas|canciones)$/], ['Personas', /^(n[uú]mero de |no\.? de |cantidad de )?(personas|participantes|integrantes)$/],
      ['Conexiones', /^(tipo de )?(conexi[oó]n|conexiones)$/], ['Instrumentos', /^instrumentos?$/], ['Acompañamiento', /^acompa(n|ñ)amientos?$/], ['Adicional', /^(requerimientos?( t[eé]cnicos?)?|adicional(es)?|observaci[oó]n(es)?|notas?|otros?)$/]];
    const sinAc = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const parsearEspecial = it => {
      const campos = {}, otros = [], libres = [];
      String(it.descripcion || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').split(/\n+/).forEach(l => {
        l = l.trim(); if (!l) return; const m = /^([^:]{2,40}):\s*(.*)$/.exec(l);
        if (m) { const k = sinAc(m[1]).trim(), e = ETQ.filter(q => q[1].test(k))[0]; if (e) { campos[e[0]] = campos[e[0]] ? campos[e[0]] + ' · ' + m[2] : m[2]; return; } otros.push(m[1].trim() + ': ' + m[2]); return; }
        libres.push(l); });
      const lin = [];
      ['Responsable', 'Intervenciones', 'Personas', 'Acompañamiento', 'Conexiones', 'Instrumentos', 'Adicional'].forEach(k => { if (campos[k] && campos[k].trim()) lin.push([k, campos[k].trim()]); });
      otros.forEach(o => { const i = o.indexOf(': '); lin.push([o.slice(0, i), o.slice(i + 2)]); });
      if (libres.length) lin.push(['Detalle', libres.join(' ')]);
      if (it.lugar) lin.push(['Lugar', it.lugar]);
      return { titulo: (campos.nombre || it.titulo || '').trim(), hora: it.todoElDia ? '' : (it.hora || ''), lin: lin };
    };
    const claveEv = sinAc(ev.nombre).trim();
    const esp = (especiales || []).filter(it => sinAc(it.titulo).trim() !== claveEv).slice(0, 6).map(parsearEspecial).map(e => {
      const filas = []; e.lin.forEach(l => envolver(l[0] + ': ' + l[1], 17, RW - 36, false).slice(0, 3).forEach((t, i) => filas.push({ t: t, lab: i === 0 ? l[0].length + 2 : 0, l0: l[0] })));
      return { e: e, filas: filas, h: 34 + filas.length * 22 + 8 }; });
    const altoEsp = esp.length ? CAB + esp.reduce((a, b) => a + b.h, 0) + 8 + GAP : 0;
    const altoIzq = bloques.reduce((a, b) => a + b.h + GAP, 0);
    const altoDer = (CAB + filasVoz.length * PR + GAP) + (CAB + filasIns.length * PR + GAP) + altoEsp;
    const HH = 205, Y0 = HH + 14, YB = Y0 + Math.max(altoIzq, altoDer) + 6, BH = 142, FOOT = 92, H = YB + BH + 22 + FOOT;
    // ----- dibujo -----
    const cv = document.createElement('canvas'); cv.width = OUT; cv.height = Math.round(H * K);
    const x = cv.getContext('2d'); x.scale(K, K); x.textBaseline = 'middle';
    const fondo = x.createLinearGradient(0, 0, 0, H); fondo.addColorStop(0, '#ffffff'); fondo.addColorStop(1, '#eef3fb'); x.fillStyle = fondo; x.fillRect(0, 0, DW, H);
    const T = (t, px, py, o) => { o = o || {}; let sz = o.size || 20; t = String(t || ''); const mw = o.max || 9999;
      const set = () => { x.font = (o.italic ? 'italic ' : '') + (o.bold ? '700 ' : '400 ') + sz + 'px ' + (o.fam || F); };
      set(); while (x.measureText(t).width > mw && sz > 11) { sz--; set(); }
      while (x.measureText(t).width > mw && t.length > 3) t = t.slice(0, -2).trimEnd() + '…';
      x.fillStyle = o.color || '#14213d'; x.textAlign = o.align || 'left'; x.fillText(t, px, py); };
    const rr = (cx, cy, cw, ch, r) => { x.beginPath(); if (x.roundRect) x.roundRect(cx, cy, cw, ch, r); else x.rect(cx, cy, cw, ch); };
    const circulo = (cx, cy, r, color) => { x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fillStyle = color; x.fill(); x.lineWidth = 3; x.strokeStyle = '#fff'; x.stroke(); };
    const gente = (cx, cy, s, c) => { x.fillStyle = c; [[-s * .55, 0.1], [s * .55, 0.1], [0, -0.1]].forEach(p => { x.beginPath(); x.arc(cx + p[0], cy - s * .45 + p[1] * s, s * .26, 0, 7); x.fill();
      x.beginPath(); x.ellipse(cx + p[0], cy + s * .45 + p[1] * s, s * .4, s * .3, 0, Math.PI, 0); x.fill(); }); };
    const icono = (tipo, cx, cy, color) => { circulo(cx, cy, 30, color); x.fillStyle = '#fff'; x.strokeStyle = '#fff'; x.lineWidth = 3;
      if (tipo === 0) { x.beginPath(); x.moveTo(cx, cy - 12); x.lineTo(cx, cy + 14); x.moveTo(cx, cy - 12); x.quadraticCurveTo(cx - 12, cy - 16, cx - 20, cy - 10); x.lineTo(cx - 20, cy + 12); x.quadraticCurveTo(cx - 12, cy + 7, cx, cy + 14);
        x.quadraticCurveTo(cx + 12, cy + 7, cx + 20, cy + 12); x.lineTo(cx + 20, cy - 10); x.quadraticCurveTo(cx + 12, cy - 16, cx, cy - 12); x.stroke(); }
      else if (tipo === 1) { x.beginPath(); x.ellipse(cx - 7, cy + 11, 7, 5, -0.3, 0, 7); x.fill(); x.fillRect(cx - 1, cy - 14, 3.5, 25); x.beginPath(); x.moveTo(cx + 2, cy - 14); x.quadraticCurveTo(cx + 14, cy - 10, cx + 12, cy + 2); x.lineTo(cx + 2, cy - 5); x.fill(); }
      else gente(cx, cy + 1, 15, '#fff'); };
    // encabezado
    const g = x.createLinearGradient(0, 0, DW, HH); g.addColorStop(0, '#08153b'); g.addColorStop(.55, '#102b6b'); g.addColorStop(1, '#0a1c4d'); x.fillStyle = g; x.fillRect(0, 0, DW, HH);
    [[700, 40, 190, 'rgba(120,170,255,.28)'], [980, 30, 150, 'rgba(160,200,255,.22)'], [420, 150, 160, 'rgba(90,140,230,.16)']].forEach(l => { const rg = x.createRadialGradient(l[0], l[1], 0, l[0], l[1], l[2]); rg.addColorStop(0, l[3]); rg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = rg; x.fillRect(0, 0, DW, HH); });
    if (logo) { const lh = 150, lw = Math.min(205, lh * logo.naturalWidth / logo.naturalHeight); x.save(); x.globalCompositeOperation = 'lighten'; x.drawImage(logo, 28, (HH - lh) / 2 - 4, lw, lh); x.restore(); }
    else { T('PALERMO', 35, 90, { size: 44, bold: true, color: '#fff' }); T('CENTRO DE INFLUENCIA', 35, 126, { size: 17, color: '#e8b830' }); T('IGLESIA ADVENTISTA DEL SÉPTIMO DÍA', 35, 150, { size: 11, color: '#fff' }); }
    x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(236, 38, 2, 140);
    T(GR ? 'PROGRAMA · ' + NM.toUpperCase() : 'SERVICIO DE ADORACIÓN', 275, 68, { size: 64, bold: true, color: '#fff', max: 660 });
    T('Adoramos juntos a Dios que transforma y nos llama.', 275, 124, { size: 30, color: '#fff', max: 640 });
    x.beginPath(); x.moveTo(330, 186); x.quadraticCurveTo(600, 140, 860, 170); x.lineWidth = 4; x.strokeStyle = INF.oro; x.stroke();
    const dm = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(ev.fecha || '')); const DIAS = ['DOMINGO', 'LUNES', 'MARTES', 'MIÉRCOLES', 'JUEVES', 'VIERNES', 'SÁBADO'], MES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];
    const dd = dm ? new Date(+dm[1], +dm[2] - 1, +dm[3]) : null;
    rr(962, 62, 240, 96, 22); x.fillStyle = 'rgba(255,255,255,.96)'; x.fill();
    rr(980, 82, 40, 40, 6); x.fillStyle = '#12306e'; x.fill(); x.fillStyle = '#fff'; x.fillRect(984, 96, 32, 22); x.fillStyle = '#12306e'; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) x.fillRect(987 + b * 10, 99 + a * 7, 7, 4);
    T(dd ? DIAS[dd.getDay()] : '', 1032, 90, { size: 28, bold: true, color: '#0f2a5e', max: 160 });
    T(dd ? dd.getDate() + ' ' + MES[dd.getMonth()] + ' ' + dd.getFullYear() : String(ev.fecha || ''), 1032, 118, { size: 21, bold: true, color: '#27408b', max: 160 });
    T(String(ev.nombre || ''), 1082 + 0, 144, { size: 14, color: '#5a6b94', align: 'center', max: 200 });
    // sets
    let y = Y0;
    bloques.forEach(b => {
      const c1 = 120, c3 = 204, c2 = LW - c1 - c3;
      rr(LX, y, LW, b.h, 14); x.fillStyle = '#fff'; x.fill();
      const gc = x.createLinearGradient(LX, 0, LX + LW, 0); gc.addColorStop(0, b.color); gc.addColorStop(1, '#0b1f55');
      x.save(); rr(LX, y, LW, b.h, 14); x.clip(); x.fillStyle = gc; x.fillRect(LX, y, LW, CAB); x.restore();
      T(b.nombre, LX + 112, y + CAB / 2 + 1, { size: 29, bold: true, color: '#fff', max: LW - 112 - 190 });
      x.beginPath(); x.arc(LX + LW - 168, y + CAB / 2, 11, 0, 7); x.lineWidth = 2; x.strokeStyle = '#fff'; x.stroke(); x.beginPath(); x.moveTo(LX + LW - 168, y + CAB / 2 - 6); x.lineTo(LX + LW - 168, y + CAB / 2); x.lineTo(LX + LW - 162, y + CAB / 2 + 3); x.stroke();
      T((b.s.hora || '').trim() || 'Hora por definir', LX + LW - 148, y + CAB / 2 + 1, { size: 18, color: '#fff', max: 140 });
      let yy = y + CAB;
      if (b.msgL.length) { b.msgL.forEach((l, i) => T(l, LX + 16, yy + 16 + i * 22, { size: 16, italic: true, color: '#44507a', max: LW - 30 })); yy += b.msgL.length * 22 + 8; }
      x.fillStyle = '#eaf0fb'; x.fillRect(LX, yy, LW, SUB); const hy = yy + SUB / 2 + 1;
      T('No.', LX + c1 / 2, hy, { size: 21, bold: true, align: 'center', color: '#0f2a5e' }); T('Canto / Himno', LX + c1 + c2 / 2, hy, { size: 22, bold: true, align: 'center', color: '#0f2a5e' }); T('Presenta', LX + c1 + c2 + c3 / 2, hy, { size: 21, bold: true, align: 'center', color: '#0f2a5e' });
      yy += SUB; let n = 0;
      b.s.canciones.forEach((c, i) => {
        x.fillStyle = i % 2 ? '#f5f8fe' : '#fff'; x.fillRect(LX, yy, LW, RH); x.fillStyle = '#c3d0ea'; x.fillRect(LX, yy, LW, 1);
        const cy = yy + RH / 2 + 1, ley = (c.nota || '').trim();
        if (ley) T(ley, LX + c1 / 2, cy, { size: 19, bold: true, align: 'center', color: '#0f2a5e', max: c1 - 8 }); else { n++; T(String(n), LX + c1 / 2, cy, { size: 22, bold: true, align: 'center', color: '#0f2a5e' }); }
        T(c.titulo, LX + c1 + 16, cy, { size: 23, color: '#14213d', max: c2 - 28 });
        const pr = (c.presentadores || []).slice(0, 1).map(p => p.nombre);
        if (pr.length) { let sz = 19; const total = () => pr.reduce((a, nm) => a + medir(nm, sz, true), 0) + (pr.length > 1 ? medir(' / ', sz, false) : 0);
          while (total() > c3 - 14 && sz > 11) sz--; let px = LX + c1 + c2 + c3 / 2 - total() / 2;
          pr.forEach((nm, k) => { if (k) { T(' / ', px, cy, { size: sz, color: '#8791ad' }); px += medir(' / ', sz, false); } T(nm, px, cy, { size: sz, bold: true, color: col(nm) }); px += medir(nm, sz, true); }); }
        yy += RH; });
      x.fillStyle = '#c3d0ea'; x.fillRect(LX + c1, y + CAB + (b.msgL.length ? b.msgL.length * 22 + 8 : 0) + SUB, 1, b.s.canciones.length * RH); x.fillRect(LX + c1 + c2, y + CAB + (b.msgL.length ? b.msgL.length * 22 + 8 : 0) + SUB, 1, b.s.canciones.length * RH);
      rr(LX, y, LW, b.h, 14); x.lineWidth = 1.6; x.strokeStyle = b.color; x.stroke();
      icono(b.icono, LX + 48, y + CAB / 2, b.color);
      y += b.h + GAP; });
    // paneles derechos
    let yr = Y0;
    const panel = (tit, filas, tipo) => { const h = CAB + filas.length * PR, lc = 160;
      rr(RX, yr, RW, h, 14); x.fillStyle = '#fff'; x.fill();
      x.save(); rr(RX, yr, RW, h, 14); x.clip(); const gp = x.createLinearGradient(RX, 0, RX + RW, 0); gp.addColorStop(0, '#12306e'); gp.addColorStop(1, '#0a1c4d'); x.fillStyle = gp; x.fillRect(RX, yr, RW, CAB); x.restore();
      T(tit, RX + 108, yr + CAB / 2 + 1, { size: 29, bold: true, color: '#fff', max: RW - 120 });
      filas.forEach((f, i) => { const ry = yr + CAB + i * PR; x.fillStyle = i % 2 ? '#f5f8fe' : '#fff'; x.fillRect(RX, ry, RW, PR); x.fillStyle = '#c3d0ea'; x.fillRect(RX, ry, RW, 1);
        x.fillStyle = '#eaf0fb'; x.fillRect(RX, ry, lc, PR); x.fillStyle = '#c3d0ea'; x.fillRect(RX + lc, ry, 1, PR);
        T(f.rol, RX + 14, ry + PR / 2 + 1, { size: 22, bold: true, color: '#0f2a5e', max: lc - 20 });
        if (f.pend) T('Por confirmar', RX + lc + 12, ry + PR / 2 + 1, { size: 18, italic: true, color: '#8a93ad', max: RW - lc - 20 });
        else if (!f.vacio) T(f.nombre, RX + lc + 12, ry + PR / 2 + 1, { size: 21, bold: true, color: col(f.nombre), max: RW - lc - 20 }); });
      rr(RX, yr, RW, h, 14); x.lineWidth = 1.6; x.strokeStyle = '#12306e'; x.stroke();
      circulo(RX + 48, yr + CAB / 2, 30, '#12306e'); if (tipo === 'v') gente(RX + 48, yr + CAB / 2 + 1, 15, '#fff'); else { x.fillStyle = '#fff'; rr(RX + 30, yr + CAB / 2 - 15, 36, 30, 3); x.fill(); x.fillStyle = '#12306e'; for (let k = 0; k < 4; k++) x.fillRect(RX + 38 + k * 8, yr + CAB / 2 - 15, 3, 18); }
      yr += h + GAP; };
    panel('CANTANTES', filasVoz, 'v'); panel('INSTRUMENTOS', filasIns, 'i');
    if (esp.length) {      // panel ESPECIALES: debajo de los instrumentistas
      const h = altoEsp - GAP;
      rr(RX, yr, RW, h, 14); x.fillStyle = '#fff'; x.fill();
      x.save(); rr(RX, yr, RW, h, 14); x.clip(); x.fillStyle = '#7a4b00'; x.fillRect(RX, yr, RW, CAB); x.restore();
      T('ESPECIALES', RX + 108, yr + CAB / 2 + 1, { size: 29, bold: true, color: '#fff', max: RW - 120 });
      let ey = yr + CAB;
      esp.forEach((b, i) => {
        x.fillStyle = i % 2 ? '#fff8e8' : '#fffdf6'; x.fillRect(RX, ey, RW, b.h); x.fillStyle = '#ecd9a0'; x.fillRect(RX, ey, RW, 1);
        T(b.e.titulo || 'Actividad', RX + 14, ey + 18, { size: 22, bold: true, color: '#7a4b00', max: RW - 28 - (b.e.hora ? 70 : 0) });
        if (b.e.hora) T(b.e.hora, RX + RW - 14, ey + 18, { size: 18, bold: true, color: '#7a4b00', align: 'right', max: 64 });
        b.filas.forEach((f, k) => { const fy = ey + 42 + k * 22;
          if (f.lab) { const eti = f.l0 + ': '; T(eti, RX + 18, fy, { size: 17, bold: true, color: '#0f2a5e' }); x.font = '700 17px ' + F; T(f.t.slice(f.lab), RX + 18 + x.measureText(eti).width, fy, { size: 17, color: '#1c2747', max: RW - 40 - x.measureText(eti).width }); }
          else T(f.t, RX + 18, fy, { size: 17, color: '#1c2747', max: RW - 36 }); });
        ey += b.h; });
      rr(RX, yr, RW, h, 14); x.lineWidth = 1.6; x.strokeStyle = '#7a4b00'; x.stroke();
      circulo(RX + 48, yr + CAB / 2, 30, '#7a4b00'); T('★', RX + 48, yr + CAB / 2 + 2, { size: 28, bold: true, color: '#fff', align: 'center' });
      yr += h + GAP; }
    // pie informativo
    rr(LX, YB, LW, BH, 16); const cr = x.createLinearGradient(0, YB, 0, YB + BH); cr.addColorStop(0, '#fffaf0'); cr.addColorStop(1, '#fbf0d4'); x.fillStyle = cr; x.fill(); x.lineWidth = 1.5; x.strokeStyle = '#ecd9a0'; x.stroke();
    gente(LX + 62, YB + BH / 2, 22, '#12306e');
    T(GR ? NM.toUpperCase() : 'EQUIPO DE WORSHIP', LX + 118, YB + 34, { size: 24, bold: true, color: '#0f2a5e', max: 230 }); T('Dirigido a:', LX + 118, YB + 66, { size: 20, color: '#33415f' });
    T(GR ? 'Todos los integrantes' : (ev.alcance && ev.alcance !== 'Todos' ? String(ev.alcance) : 'Todos los equipos'), LX + 118, YB + 98, { size: 26, bold: true, color: '#12306e', max: 240 });
    x.fillStyle = '#e1c985'; x.fillRect(LX + 378, YB + 18, 2, BH - 36);
    x.fillStyle = '#12306e'; rr(LX + 408, YB + 30, 40, 52, 5); x.fill(); x.fillStyle = '#fff'; for (let k = 0; k < 3; k++) { x.fillRect(LX + 416, YB + 42 + k * 12, 5, 4); x.fillRect(LX + 425, YB + 43 + k * 12, 16, 2.5); }
    T('TIPO DE SERVICIO', LX + 464, YB + 34, { size: 24, bold: true, color: '#0f2a5e', max: 260 }); T('Servicio:', LX + 464, YB + 66, { size: 20, color: '#33415f' });
    T(bloques.map(b => b.nombre.charAt(0) + b.nombre.slice(1).toLowerCase()).join(' / '), LX + 464, YB + 98, { size: 22, bold: true, color: '#12306e', max: LW - 464 - 14 });
    rr(RX - 2, YB, RW + 2, BH, 16); const am = x.createLinearGradient(0, YB, 0, YB + BH); am.addColorStop(0, '#fbd45a'); am.addColorStop(1, '#f3b92a'); x.fillStyle = am; x.fill();
    circulo(RX + 36, YB + 30, 22, '#12306e'); T('i', RX + 36, YB + 31, { size: 30, bold: true, color: '#fff', align: 'center' });
    T('NOTAS IMPORTANTES', RX + 70, YB + 30, { size: 23, bold: true, color: '#0f2a5e', max: RW - 80 });
    const notas = ['Preparar y confirmar participación.', 'Revisar tiempos y transiciones.', 'Trabajar en unidad y oración.'];
    if (objetivo) notas.unshift(envolver(objetivo, 17, RW - 62, false)[0] + (envolver(objetivo, 17, RW - 62, false).length > 1 ? '…' : ''));
    notas.slice(0, 4).forEach((nt, i) => { const ny = YB + 64 + i * (notas.length > 3 ? 22 : 26); x.fillStyle = '#0f2a5e'; x.beginPath(); x.arc(RX + 24, ny, 3.5, 0, 7); x.fill(); T(nt, RX + 38, ny, { size: 18, color: '#1c2747', max: RW - 52 }); });
    // pie
    const FY = H - FOOT, gf = x.createLinearGradient(0, FY, DW, H); gf.addColorStop(0, '#0a1c4d'); gf.addColorStop(1, '#12306e');
    x.fillStyle = gf; x.beginPath(); x.moveTo(0, FY + 30); x.quadraticCurveTo(300, FY - 10, DW * .6, FY + 20); x.quadraticCurveTo(DW * .85, FY + 40, DW, FY + 8); x.lineTo(DW, H); x.lineTo(0, H); x.closePath(); x.fill();
    x.beginPath(); x.moveTo(0, FY + 24); x.quadraticCurveTo(300, FY - 18, DW * .6, FY + 12); x.quadraticCurveTo(DW * .85, FY + 32, DW, FY); x.lineWidth = 4; x.strokeStyle = INF.oro; x.stroke();
    const SF = 'Georgia, "Times New Roman", serif', t1 = 'Adoración que conecta, servicio que ', t2 = 'bendice';
    x.font = 'italic 38px ' + SF; const w1 = x.measureText(t1).width; x.font = 'italic 700 38px ' + SF; const w2 = x.measureText(t2).width; const sx = DW / 2 - (w1 + w2) / 2;
    x.textAlign = 'left'; x.font = 'italic 38px ' + SF; x.fillStyle = '#fff'; x.fillText(t1, sx, H - 38); x.font = 'italic 700 38px ' + SF; x.fillStyle = INF.oro; x.fillText(t2, sx + w1, H - 38);
    return cv;
  }
  function pdfDeJpeg(jpeg, wPx, hPx) {
    const wPt = Math.round(wPx * 0.75 * 100) / 100, hPt = Math.round(hPx * 0.75 * 100) / 100;
    const enc = s => { const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i) & 255; return b; };
    const partes = [], offs = []; let pos = 0;
    const add = b => { partes.push(b); pos += b.length; };
    const obj = (n, cuerpo) => { offs[n] = pos; add(enc(n + ' 0 obj\n' + cuerpo + '\nendobj\n')); };
    add(enc('%PDF-1.4\n'));
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>'); obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + wPt + ' ' + hPt + '] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
    offs[4] = pos; add(enc('4 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + wPx + ' /Height ' + hPx + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.length + ' >>\nstream\n'));
    add(jpeg); add(enc('\nendstream\nendobj\n'));
    const cont = 'q ' + wPt + ' 0 0 ' + hPt + ' 0 0 cm /Im0 Do Q';
    obj(5, '<< /Length ' + cont.length + ' >>\nstream\n' + cont + '\nendstream');
    const xr = pos; let t = 'xref\n0 6\n0000000000 65535 f \n';
    for (let i = 1; i <= 5; i++) t += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
    add(enc(t + 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF'));
    const out = new Uint8Array(pos); let o = 0; partes.forEach(p => { out.set(p, o); o += p.length; }); return out;
  }
  function bytesABase64(u8) { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }
  async function generarInforme() {
    if (!vistaEv || !vistaEv.r || !vistaEv.r.evento) { log('Abra un evento primero.'); return; }
    const r = vistaEv.r, sets = (r.sets || []).filter(s => s.canciones.length);
    if (!sets.length) { alert('El evento no tiene cantos para mostrar.'); return; }
    if (r.ocultas > 0 && !confirm(r.ocultas + ' canción(es) del evento no tienen recursos y no saldrán en el informe. ¿Continuar?')) return;
    log('Generando el informe oficial…');
    let part = null;
    try { const p = await api('participacion_evento', { idEvento: r.evento.idEvento }); if (p && p.ok) part = p; } catch (e) {}
    let esp = [];      // v7.1.0: actividades del Calendario de Google del día del evento (Especiales para audiovisuales)
    try { const c = await api('calendario_listar', { desde: r.evento.fecha, hasta: r.evento.fecha, completo: true }); if (c && c.ok) esp = (c.items || []).filter(i => i.origen === 'calendario' && !i.personal); } catch (e) {}
    const cv = await dibujarInforme(r.evento, sets, part, esp);
    const jpg = await new Promise(res => cv.toBlob(res, 'image/jpeg', 0.92)), png = await new Promise(res => cv.toBlob(res, 'image/png'));
    if (!jpg || !png) { log('No se pudo generar el informe.'); return; }
    bytesInforme = pdfDeJpeg(new Uint8Array(await jpg.arrayBuffer()), cv.width, cv.height);
    const base = 'Programa_' + String(r.evento.fecha || 'evento');
    archivoInforme = { png: new File([png], base + '.png', { type: 'image/png' }), pdfNombre: base + '.pdf', idEvento: r.evento.idEvento, nombre: r.evento.nombre, fecha: r.evento.fecha };
    const im = $('img-informe'); if (im.dataset.url) URL.revokeObjectURL(im.dataset.url);
    im.src = URL.createObjectURL(png); im.dataset.url = im.src;
    $('inf-correo').classList.add('oculto'); $('inf-aviso').textContent = '';
    $('btn-inf-correo').classList.toggle('oculto', !permisos.reordenar);      // v6.1.4: guardar y compartir para todos; enviar por correo solo con permiso (el servidor lo vuelve a exigir)
    $('inf-asunto').value = 'Programa ' + (esGrupo() ? (NOMBRES_MOD[MODULO] || MODULO) : 'Worship') + ' · ' + r.evento.nombre + ' · ' + r.evento.fecha;
    $('vista-informe').classList.remove('oculto'); $('vista-informe').scrollTop = 0;
    log('Informe listo.');
  }
  function descargarBlob(blob, nombre) { const u = URL.createObjectURL(blob), a = document.createElement('a'); a.href = u; a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); }
  $('btn-inf-cerrar').onclick = () => $('vista-informe').classList.add('oculto');
  $('btn-inf-png').onclick = () => { if (archivoInforme) descargarBlob(archivoInforme.png, archivoInforme.png.name); };
  $('btn-inf-pdf').onclick = () => { if (archivoInforme && bytesInforme) descargarBlob(new Blob([bytesInforme], { type: 'application/pdf' }), archivoInforme.pdfNombre); };
  $('btn-inf-correo').onclick = async () => {
    $('inf-correo').classList.toggle('oculto'); $('inf-aviso').textContent = '';
    if (!$('inf-correo').classList.contains('oculto')) {
      $('inf-remitente').textContent = 'Consultando remitente…';
      const r = await api('correo_remitente', {});
      $('inf-remitente').textContent = r && r.ok ? 'Se enviará desde: ' + r.remitente : 'No se pudo consultar el remitente: ' + textoError(r && r.error);
      api('correo_destinos', {}).then(d => { if (d && d.ok) pintarDestinos(d.destinos); }).catch(() => {});
    }
  };
  /* v6.2.0: correos usados antes (memorizados en el servidor): un toque los agrega; la × los olvida */
  function pintarDestinos(l) {
    const c = $('inf-destinos'); if (!c) return; l = l || [];
    c.style.display = l.length ? '' : 'none';
    c.innerHTML = l.length ? 'Usados antes: ' + l.map(x => '<span style="display:inline-flex;gap:2px;margin:2px 4px 2px 0;"><button type="button" class="btn-secondary btn-small" data-dest-add="' + esc(x.c) + '">' + esc(x.c) + '</button><button type="button" class="btn-secondary btn-small" data-dest-del="' + esc(x.c) + '" aria-label="Olvidar ' + esc(x.c) + '" title="Olvidar este correo">×</button></span>').join('') : '';
  }
  $('inf-destinos').addEventListener('click', async e => {
    const a = e.target.closest('[data-dest-add]'), d = e.target.closest('[data-dest-del]');
    if (a) { const v = a.dataset.destAdd, t = $('inf-para'), ya = t.value.split(/[\s,;]+/).filter(Boolean).map(x => x.toLowerCase()); if (ya.indexOf(v) < 0) t.value = (t.value.trim() ? t.value.trim().replace(/[,;]\s*$/, '') + ', ' : '') + v; }
    if (d && confirm('¿Olvidar ' + d.dataset.destDel + '? Solo se quita de esta lista de sugerencias.')) { const r = await api('correo_destino_quitar', { correo: d.dataset.destDel }); if (r && r.ok) pintarDestinos(r.destinos); }
  });
  async function enviarInformeUI() {
    if (!archivoInforme || !bytesInforme) return;
    const dest = $('inf-para').value.trim();
    if (!dest) { $('inf-aviso').textContent = 'Escriba al menos un correo destinatario.'; return; }
    const lista = dest.split(/[\s,;]+/).filter(Boolean);
    if (!confirm('Se enviará el informe «' + archivoInforme.nombre + '» a:\n\n' + lista.join('\n') + '\n\n' + $('inf-remitente').textContent + '\n\n¿Confirmar el envío?')) return;
    const base = { idEvento: archivoInforme.idEvento, destinatarios: dest, asunto: $('inf-asunto').value, mensaje: $('inf-msg').value, pdfBase64: bytesABase64(bytesInforme) };
    $('btn-inf-enviar').disabled = true; $('inf-aviso').textContent = 'Enviando…';
    try {
      let r = await api('informe_enviar', base);
      if (r && r.error === 'DESTINATARIOS_EXTERNOS') {
        if (confirm('Estos correos NO pertenecen a usuarios activos de la app:\n\n' + r.externos.join('\n') + '\n\n¿Enviar de todos modos?')) r = await api('informe_enviar', Object.assign({ confirmarExternos: true }, base));
        else { $('inf-aviso').textContent = 'Envío cancelado.'; return; }
      }
      if (r && r.ok) { if (r.destinos) pintarDestinos(r.destinos); $('inf-aviso').textContent = '✔ ' + r.aviso + ' Remitente: ' + r.remitente + '. Destinatarios: ' + r.destinatarios.join(', ') + '.'; log('Informe aceptado para envío a ' + r.destinatarios.length + ' destinatario(s).'); }
      else $('inf-aviso').textContent = '✖ No se envió. ' + textoError(r && r.error) + (r && r.invalidos ? ' (' + r.invalidos.join(', ') + ')' : '') + (r && r.detalle ? ' Detalle: ' + r.detalle : '');
    } catch (e) { $('inf-aviso').textContent = '✖ No se envió: ' + e.message; }
    finally { $('btn-inf-enviar').disabled = false; }
  }
  $('btn-inf-enviar').onclick = enviarInformeUI;

  /* ---- Remitente del correo (solo administrador) ---- */
  let cfgCorreo = null;
  function pintarCorreo() {
    const c = cfgCorreo; if (!c) return;
    const op = (v, t) => '<label style="display:flex;gap:8px;align-items:flex-start;margin:6px 0;"><input type="radio" name="cm" value="' + v + '" ' + (c.modo === v ? 'checked' : '') + ' style="width:auto;margin:3px 0 0;"><span>' + t + '</span></label>';
    $('cm-cuerpo').innerHTML = '<div class="aviso">Remitente actual: <b>' + esc(c.remitenteActual || '—') + '</b></div>' +
      op('propietario', '<b>Cuenta propietaria</b> del sistema' + (c.propietario ? ' (' + esc(c.propietario) + ')' : '') + '. Es la opción por defecto.') +
      op('conectada', '<b>Otra cuenta de Google</b> que usted autoriza' + (c.conectada ? ' (conectada: ' + esc(c.conectada) + ')' : ' (aún no conectada)') + '.') +
      '<label for="cm-cuenta"><b>Correo de la cuenta remitente</b></label><input type="email" id="cm-cuenta" placeholder="nombre@gmail.com" autocomplete="off" value="' + esc(c.conectada || c.remitenteSugerido || '') + '">' +
      (c.remitenteSugerido ? '<div class="aviso">Remitente deseado: <b>' + esc(c.remitenteSugerido) + '</b> — ' + (c.remitenteCumple ? '✔ es el remitente actual.' : '✖ todavía NO es el remitente actual: pulse «Conectar / cambiar cuenta» y autorice con esa cuenta.') + '</div>' : '') +
      '<div class="aviso">Escriba la cuenta de Google que enviará los informes. Google le pedirá a esa cuenta que autorice el envío (sin eso no se puede enviar desde ella). Si en Google elige otra cuenta, no se guarda nada.</div>' +
      '<div class="botones"><button class="btn-primary btn-small" id="cm-conectar" type="button">🔗 Conectar / cambiar cuenta</button>' +
      (c.conectada ? '<button class="btn-secondary btn-small" id="cm-desconectar" type="button">Desconectar</button>' : '') + '<button class="btn-secondary btn-small" id="cm-probar" type="button">✉ Enviarme un correo de prueba</button></div>' +
      (c.secretoOauthListo ? '' : '<div class="aviso">Para conectar otra cuenta falta guardar el «secreto de cliente» OAuth en las propiedades del script (propiedad <b>OAUTH_CLIENT_SECRET</b>) y autorizar esta dirección de retorno en Google Cloud: <b>' + esc(c.urlRedireccion) + '</b>. Vea las instrucciones de entrega.</div>') +
      '<div class="botones" style="margin-top:10px;"><button class="btn-accent" id="cm-guardar" type="button">💾 Guardar remitente</button></div><div class="aviso" id="cm-aviso"></div>';
  }
  async function cargarCorreo() {
    const r = await api('correo_config', {});
    if (!r || !r.ok) { log('No se pudo cargar la configuración de correo: ' + textoError(r && r.error)); return; }
    cfgCorreo = r; pintarCorreo(); mostrarVista('vista-correo');
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !b.id || b.id.indexOf('cm-') !== 0) return;
    if (b.id === 'cm-guardar') conOcupado(async () => {
      const sel = document.querySelector('input[name=cm]:checked'); if (!sel) { $('cm-aviso').textContent = 'Elija una opción.'; return; }
      const r = await api('correo_config_guardar', { modo: sel.value });
      if (r && r.ok) { cfgCorreo = r; pintarCorreo(); $('cm-aviso').textContent = '✔ Guardado. Remitente actual: ' + r.remitenteActual; }
      else $('cm-aviso').textContent = '✖ ' + textoError(r && r.error);
    });
    if (b.id === 'cm-conectar') conOcupado(async () => {
      const cuenta = ($('cm-cuenta').value || '').trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cuenta)) { $('cm-aviso').textContent = '✖ Escriba primero el correo de la cuenta remitente (por ejemplo nombre@gmail.com).'; return; }
      const r = await api('correo_conectar_url', { cuenta: cuenta });
      if (r && r.ok) {
        $('cm-aviso').innerHTML = 'Pulse para abrir Google con <b>' + esc(cuenta) + '</b> y autorizar el envío: <a class="btn-accent btn-small" id="cm-abrir" href="' + esc(r.url) + '" target="_blank" rel="noopener" style="display:inline-block;margin:4px 0;">Abrir Google</a><br>Al terminar, vuelva aquí y pulse <button class="btn-secondary btn-small" id="cm-recargar" type="button">Recargar</button>';
      } else $('cm-aviso').textContent = '✖ ' + textoError(r && r.error);
    });
    if (b.id === 'cm-probar') conOcupado(async () => {
      $('cm-aviso').textContent = 'Enviando prueba…';
      const r = await api('correo_probar', {});
      $('cm-aviso').textContent = r && r.ok ? '✔ Prueba aceptada para envío a ' + r.destino + ' desde ' + r.remitente + (r.cumple ? '' : ' (no es la cuenta deseada).') + ' Revise su bandeja (y spam): ese es el comprobante real.' : '✖ No se envió. ' + textoError(r && r.error) + (r && r.detalle ? ' Detalle: ' + r.detalle : '');
    });
    if (b.id === 'cm-recargar') conOcupado(cargarCorreo);
    if (b.id === 'cm-desconectar' && confirm('¿Desconectar la cuenta de correo? Los envíos volverán a la cuenta propietaria.')) conOcupado(async () => {
      const r = await api('correo_desconectar', {}); if (r && r.ok) { cfgCorreo = r; pintarCorreo(); }
    });
  });
  $('btn-correo').onclick = () => conOcupado(async () => { cerrarPanel(); await cargarCorreo(); });

  /* ---------------- v3.15.0: Ensambles (esquemas de montaje) ---------------- */
  let ensambles = [], ensForm = null;
  const textoFunciones = fs => (fs || []).map(f => f.funcion + ' ×' + f.cantidad).join(' · ') || 'sin funciones';
  async function cargarEnsambles() {
    const r = await api('ensambles_listar', {});
    if (r && r.ok) ensambles = r.ensambles || []; else { ensambles = []; log('No se pudieron cargar los ensambles: ' + textoError(r && r.error)); }
    return ensambles;
  }
  async function poblarEnsambles(seleccion) {
    await cargarEnsambles();
    const sel = $('in-ensamble'), activos = ensambles.filter(e => e.estado === 'Activo');
    const extra = seleccion && !activos.some(e => e.idEnsamble === seleccion) ? ensambles.filter(e => e.idEnsamble === seleccion) : [];
    sel.innerHTML = '<option value="">— Sin ensamble (definir a mano) —</option>' + activos.concat(extra).map(e =>
      '<option value="' + esc(e.idEnsamble) + '">' + esc(e.nombre) + (e.estado === 'Archivado' ? ' (archivado)' : '') + ' · ' + esc(e.alcance) + '</option>').join('');
    sel.value = seleccion || '';
    const arch = ensambles.filter(e => e.estado === 'Archivado').length;
    $('aviso-ensamble').textContent = activos.length ? '' : (arch ? 'No hay ensambles activos: tiene ' + arch + ' archivado' + (arch > 1 ? 's' : '') + '. Reactívelo en el menú «Ensambles» (♻ Reactivar) para poder elegirlo aquí.' : 'Aún no hay ensambles. Cree uno en el menú «Ensambles» o marque «Guardar esta estructura como ensamble» más abajo.');
    pintarGuardarEns();
  }
  function pintarGuardarEns() {
    const visible = !eventoEditando && claseForm !== 'Ensayo' && !$('in-ensamble').value;
    $('bloque-guardar-ens').classList.toggle('oculto', !visible);
    if (!visible) $('in-guardar-ens').checked = false;
    const on = visible && $('in-guardar-ens').checked;
    $('in-nombre-ens').classList.toggle('oculto', !on); $('aviso-guardar-ens').classList.toggle('oculto', !on);
    if (on && !$('in-nombre-ens').value) $('in-nombre-ens').value = $('in-nombre').value.trim();
  }
  $('in-guardar-ens').onchange = pintarGuardarEns;
  $('in-ensamble').onchange = () => {
    const e = ensambles.find(x => x.idEnsamble === $('in-ensamble').value);
    pintarGuardarEns();
    if (!e) { $('aviso-ensamble').textContent = ''; return; }
    $('in-alcance').value = e.alcance; funcReq = e.funciones.map(f => ({ funcion: f.funcion, cantidad: f.cantidad })); pintarFuncReq();
    $('aviso-ensamble').textContent = 'Ensamble aplicado: ' + e.alcance + ' · ' + textoFunciones(e.funciones) + '. Puede ajustar el alcance o las funciones solo para este evento.';
  };
  function pintarListaEnsambles() {
    const lista = $('ens-lista');
    if (!ensambles.length) { lista.innerHTML = '<div class="aviso">Todavía no hay ensambles. Pulse «Nuevo ensamble».</div>'; return; }
    lista.innerHTML = ensambles.map(e => '<div class="set-card' + (e.estado === 'Archivado' ? '' : '') + '" style="' + (e.estado === 'Archivado' ? 'opacity:.6;' : '') + '">' +
      '<div><b>' + esc(e.nombre) + '</b> <span class="ins ' + (e.estado === 'Activo' ? 'ok' : '') + '">' + esc(e.estado) + '</span></div>' +
      '<div class="meta">Dirigido a: <b>' + esc(e.alcance) + '</b></div>' +
      '<div class="meta">' + esc(textoFunciones(e.funciones)) + '</div>' + (e.descripcion ? '<div class="meta"><i>' + esc(e.descripcion) + '</i></div>' : '') +
      '<div class="botones" style="margin-top:6px;"><button class="btn-primary btn-small" data-ens-editar="' + esc(e.idEnsamble) + '" type="button">✏️ Editar</button>' +
      '<button class="btn-secondary btn-small" data-ens-dup="' + esc(e.idEnsamble) + '" type="button">📑 Duplicar</button>' +
      '<button class="btn-secondary btn-small" data-ens-arch="' + esc(e.idEnsamble) + '" data-a="' + (e.estado === 'Activo' ? '1' : '0') + '" type="button">' + (e.estado === 'Activo' ? '🗄 Archivar' : '♻ Reactivar') + '</button></div></div>').join('');
  }
  function pintarFormEnsamble() {
    const f = ensForm; if (!f) { $('ens-form').classList.add('oculto'); return; }
    $('ens-form').classList.remove('oculto');
    $('ens-form-titulo').textContent = f.id ? 'Editar ensamble' : 'Nuevo ensamble';
    $('ens-nombre').value = f.nombre; $('ens-desc').value = f.descripcion;
    $('ens-alcance').innerHTML = (esGrupo() ? ['Todos'] : ['Todos', 'Worship 1', 'Worship 2', 'Worship 3']).map(a => '<option' + (a === f.alcance ? ' selected' : '') + '>' + esc(a) + '</option>').join('');
    $('ens-funciones').innerHTML = f.funciones.map((x, i) =>
      '<div class="fr-fila"><select data-ef-f="' + i + '" aria-label="Función">' + (funcionesKnown.indexOf(x.funcion) < 0 && x.funcion ? [x.funcion].concat(funcionesKnown) : funcionesKnown).map(n => '<option' + (n === x.funcion ? ' selected' : '') + '>' + esc(n) + '</option>').join('') +
      '</select><input type="number" min="1" max="20" value="' + esc(x.cantidad) + '" data-ef-n="' + i + '" aria-label="Cantidad"><button class="btn-danger" data-ef-quitar="' + i + '" type="button" aria-label="Quitar">✕</button></div>').join('');
    $('ens-aviso').textContent = '';
  }
  function sincronizarFormEnsamble() { if (!ensForm) return; ensForm.nombre = $('ens-nombre').value; ensForm.descripcion = $('ens-desc').value; ensForm.alcance = $('ens-alcance').value; }
  function abrirFormEnsamble(e) {
    ensForm = e ? { id: e.idEnsamble, nombre: e.nombre, descripcion: e.descripcion, alcance: e.alcance, funciones: e.funciones.map(f => ({ funcion: f.funcion, cantidad: f.cantidad })) }
      : { id: '', nombre: '', descripcion: '', alcance: 'Todos', funciones: [] };
    pintarFormEnsamble(); $('ens-form').scrollIntoView({ block: 'start', behavior: 'smooth' });
  }
  async function abrirEnsambles() {
    cerrarPanel(); await cargarFuncionesKnown();
    await cargarEnsambles(); ensForm = null; pintarListaEnsambles(); pintarFormEnsamble(); pintarFunciones(); mostrarVista('vista-ensambles');
  }
  $('btn-ensambles').onclick = () => conOcupado(abrirEnsambles);
  $('ens-nuevo').onclick = () => abrirFormEnsamble(null);
  $('ens-cancelar').onclick = () => { ensForm = null; pintarFormEnsamble(); };
  $('ens-add-funcion').onclick = () => {
    if (!ensForm) return; sincronizarFormEnsamble(); const usadas = ensForm.funciones.map(f => f.funcion), libre = funcionesKnown.find(n => usadas.indexOf(n) < 0);
    if (!libre) { $('ens-aviso').textContent = 'Ya agregó todas las funciones disponibles.'; return; }
    ensForm.funciones.push({ funcion: libre, cantidad: 1 }); pintarFormEnsamble();
  };
  $('ens-guardar').onclick = () => conOcupado(async () => {
    if (!ensForm) return;
    ensForm.nombre = $('ens-nombre').value.trim(); ensForm.descripcion = $('ens-desc').value.trim(); ensForm.alcance = $('ens-alcance').value;
    if (!ensForm.nombre) { $('ens-aviso').textContent = 'Escriba un nombre para el ensamble.'; return; }
    if (!ensForm.funciones.length) { $('ens-aviso').textContent = 'Agregue al menos una función requerida.'; return; }
    const r = await api('ensamble_guardar', { idEnsamble: ensForm.id, nombre: ensForm.nombre, descripcion: ensForm.descripcion, alcance: ensForm.alcance, funciones: ensForm.funciones });
    if (r && r.ok) { log(r.mensaje || 'Ensamble guardado.'); await cargarEnsambles(); ensForm = null; pintarListaEnsambles(); pintarFormEnsamble(); }
    else $('ens-aviso').textContent = '✖ ' + textoError(r && r.error);
  });
  $('vista-ensambles').addEventListener('change', e => {
    const t = e.target; if (!ensForm || !t.dataset) return;
    if (t.dataset.efF !== undefined) ensForm.funciones[Number(t.dataset.efF)].funcion = t.value;
    if (t.dataset.efN !== undefined) ensForm.funciones[Number(t.dataset.efN)].cantidad = Math.max(1, Math.min(20, parseInt(t.value, 10) || 1));
  });
  $('vista-ensambles').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.efQuitar !== undefined && ensForm) { sincronizarFormEnsamble(); ensForm.funciones.splice(Number(d.efQuitar), 1); pintarFormEnsamble(); }
    if (d.ensEditar) abrirFormEnsamble(ensambles.find(x => x.idEnsamble === d.ensEditar));
    if (d.ensDup) conOcupado(async () => { const r = await api('ensamble_duplicar', { idEnsamble: d.ensDup }); if (r && r.ok) { await cargarEnsambles(); pintarListaEnsambles(); log('Ensamble duplicado. Edite la copia para ajustarla.'); } else log('No se pudo duplicar: ' + textoError(r && r.error)); });
    if (d.ensArch) conOcupado(async () => { const r = await api('ensamble_archivar', { idEnsamble: d.ensArch, archivar: d.a === '1' }); if (r && r.ok) { await cargarEnsambles(); pintarListaEnsambles(); } else log('No se pudo cambiar el estado: ' + textoError(r && r.error)); });
  });

  /* ---- v3.17.0: crear funciones de instrumentistas ---- */
  function pintarFunciones() {
    const l = $('fn-lista');
    if (!funcionesPropias.length) { l.innerHTML = '<div class="aviso">Aún no ha creado funciones nuevas.</div>'; return; }
    l.innerHTML = funcionesPropias.map(f => '<div class="set-card" style="' + (f.estado === 'Archivada' ? 'opacity:.6;' : '') + '"><div><b>' + esc(f.nombre) + '</b> <span class="ins ' + (f.estado === 'Activa' ? 'ok' : '') + '">' + esc(f.estado) + '</span></div>' +
      '<div class="meta">' + f.usuarios + ' músico(s) · ' + f.ensambles + ' ensamble(s) activo(s)</div>' +
      '<div class="botones" style="margin-top:6px;"><button class="btn-secondary btn-small" data-fn-arch="' + esc(f.nombre) + '" data-a="' + (f.estado === 'Activa' ? '1' : '0') + '" type="button">' + (f.estado === 'Activa' ? '🗄 Archivar' : '♻ Reactivar') + '</button></div></div>').join('');
  }
  async function crearFuncionUI() {
    const nombre = $('fn-nombre').value.trim(); $('fn-aviso').textContent = '';
    if (!nombre) { $('fn-aviso').textContent = 'Escriba el nombre de la función.'; $('fn-nombre').focus(); return; }
    const r = await api('funcion_crear', { nombre: nombre });
    if (r && r.ok) {
      $('fn-nombre').value = ''; await cargarFuncionesKnown(); if (ensForm) { sincronizarFormEnsamble(); pintarFormEnsamble(); }
      pintarFunciones(); $('fn-aviso').textContent = '✔ ' + (r.mensaje || 'Función creada.'); log(r.mensaje || 'Función creada.'); $('fn-nombre').focus();
    } else $('fn-aviso').textContent = '✖ ' + textoError(r && r.error);
  }
  $('fn-crear').onclick = () => conOcupado(crearFuncionUI);
  $('fn-nombre').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); conOcupado(crearFuncionUI); } });
  $('fn-lista').addEventListener('click', e => {
    const b = e.target.closest('button[data-fn-arch]'); if (!b) return;
    conOcupado(async () => { const r = await api('funcion_archivar', { nombre: b.dataset.fnArch, archivar: b.dataset.a === '1' });
      if (r && r.ok) { await cargarFuncionesKnown(); pintarFunciones(); $('fn-aviso').textContent = '✔ ' + r.mensaje; } else $('fn-aviso').textContent = '✖ ' + textoError(r && r.error); });
  });

  /* ---- Vía 1: al ingresar, preguntar la asistencia a quien cumple las condiciones ---- */
  let pendientesRevisados = false, colaPend = [];
  const pospuestos = () => { try { return JSON.parse(sessionStorage.getItem('pm_pen_luego') || '[]'); } catch (e) { return []; } };
  const posponer = id => { try { sessionStorage.setItem('pm_pen_luego', JSON.stringify(pospuestos().concat([id]))); } catch (e) {} };
  async function revisarPendientes() {
    if (pendientesRevisados) return; pendientesRevisados = true;
    try {
      const r = await api('participacion_pendiente', {});
      if (!r || !r.ok) return;
      const omit = pospuestos(); colaPend = (r.pendientes || []).filter(p => omit.indexOf(p.idEvento) < 0);
      mostrarSiguientePendiente();
    } catch (e) {}
  }
  function mostrarSiguientePendiente() {
    const p = colaPend[0]; const m = $('vista-pendiente');
    if (!p) { m.classList.add('oculto'); return; }
    $('pen-cuerpo').innerHTML = 'Para el evento <b>' + esc(p.nombre) + '</b> (' + esc(p.fecha) + ' · ' + esc(p.alcance) + ') usted cumple las condiciones para participar como <b>' + esc(p.funcion) + '</b>.<br>¿Podrá asistir?';
    $('pen-aviso').textContent = ''; m.classList.remove('oculto');
    $('pen-luego').classList.toggle('oculto', !!p.obligatorio);
    $('pen-oblig').classList.toggle('oculto', !p.obligatorio);
    setTimeout(() => $('pen-si').focus(), 30);
  }
  function exigirParticipacion(ev) {           // el servidor negó un ensayo: hay que responder primero
    if (!$('vista-pendiente').classList.contains('oculto') && colaPend[0] && colaPend[0].idEvento === ev.idEvento) return;
    colaPend = [Object.assign({}, ev, { obligatorio: true })].concat(colaPend.filter(x => x.idEvento !== ev.idEvento)); mostrarSiguientePendiente();
  }
  async function responderPendiente(accion) {
    const p = colaPend[0]; if (!p) return;
    if (accion === 'luego') { if (p.obligatorio) return; posponer(p.idEvento); colaPend.shift(); mostrarSiguientePendiente(); return; }
    $('pen-aviso').textContent = 'Guardando…';
    const r = await api(accion === 'si' ? 'participacion_confirmar' : 'participacion_declinar', { idEvento: p.idEvento });
    if (r && r.ok) { log((p.obligatorio ? 'Listo: ya puede continuar con el ensayo. ' : '') + (accion === 'si' ? 'Asistencia confirmada para «' + p.nombre + '».' : 'Registrado: no podrá asistir a «' + p.nombre + '».')); colaPend.shift(); mostrarSiguientePendiente(); cargarInicio(); }
    else $('pen-aviso').textContent = '✖ ' + textoError((r && (r.motivo || r.error)) || '');
  }
  $('pen-si').onclick = () => responderPendiente('si'); $('pen-no').onclick = () => responderPendiente('no'); $('pen-luego').onclick = () => responderPendiente('luego');

  /* ================= v4.0.0: navegación inferior, Inicio, calentamientos, estadísticas y asistencia ================= */
  const MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const nombreMes = ym => { const p = ym.split('-').map(Number); const n = MESES_ES[p[1] - 1] || ''; return n.charAt(0).toUpperCase() + n.slice(1) + ' ' + p[0]; };
  const mesMas = (ym, d) => { const p = ym.split('-').map(Number), dt = new Date(p[0], p[1] - 1 + d, 1); return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0'); };
  const fmtMin = m => { m = Math.round(m || 0); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) + ' min' : ''); };
  const fmtFechaHora = (f, h) => { const p = String(f || '').split('-'); return (p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : f) + (h ? ' · ' + h : ''); };
  const pctTxt = v => (v == null ? '—' : v + ' %');

  /* ---- Barra inferior ---- */
  const SEC_DE_VISTA = {'vista-eventos': 'eventos', 'vista-repertorio': 'eventos', 'vista-formulario': 'eventos', 'vista-gestor-act': 'eventos', 'vista-ensambles': 'eventos', 'vista-biblioteca': 'ensayo', 'vista-asistencia': 'ensayo', 'vista-asist-informe': 'ensayo', 'vista-lista-asist': 'ensayo', 'vista-guia': 'ensayo', 'vista-elenco': 'eventos', 'vista-calent': 'calent', 'vista-calent-lib': 'calent', 'vista-estudio': 'estudio', 'vista-clasif': 'catalogo', 'vista-frecuencia': 'catalogo', 'vista-stats': 'stats', 'vista-tablero': 'stats', 'vista-tabgrupo': 'stats', 'vista-actividad': 'stats', 'vista-seguimiento': 'stats', 'vista-usuarios': 'admin', 'vista-gestion': 'admin', 'vista-correo': 'admin', 'vista-publicidad': 'admin'};
  const TAB_DE_VISTA = { 'vista-estudio': 'lectura',  'vista-eventos': 'eventos', 'vista-repertorio': 'eventos', 'vista-formulario': 'eventos', 'vista-biblioteca': 'ensayo', 'vista-guia': 'ensayo', 'vista-calent-lib': 'calentar', 'vista-stats': 'mas', 'vista-frecuencia': 'mas', 'vista-qr': 'mas', 'vista-reportes': 'mas', 'vista-tabgrupo': 'mas', 'vista-gestor-act': 'mas', 'vista-clasif': 'mas' };
  function marcarTab(vista) {
    document.body.dataset.sec = vista ? (SEC_DE_VISTA[vista] || 'inicio') : 'inicio'; if (vista !== 'vista-estudio') { document.body.classList.remove('leyendo'); if (typeof lecLiberar === 'function' && !$('est-lector').classList.contains('oculto')) lecLiberar(); }   // color de la sección activa
    const t = vista ? (TAB_DE_VISTA[vista] || 'mas') : 'inicio';
    document.querySelectorAll('#tabbar .tab').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  }
  function ocultarVistas() { VISTAS.forEach(v => $(v).classList.add('oculto')); }
  /* v6.9.0 — «Inicio» deja el menú principal con TODO recogido: calendario contraído (vista Día), listas desplegables del menú cerradas, panel de ensayo cerrado. */
  function recogerTodo() {
    calendarioRecoger();
    document.querySelectorAll('#menu details[open]').forEach(d => d.removeAttribute('open'));
    if (!$('panel-ensayo').classList.contains('oculto')) cerrarPanel();
  }
  function irInicio() { ocultarVistas(); recogerTodo(); setTimeout(ajustarHero, 0); marcarTab(''); estadoGuardar({ vista: '' }); window.scrollTo({ top: 0, behavior: 'smooth' }); cargarInicio(); }
  document.querySelectorAll('#tabbar .tab').forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.tab;
    if (t === 'inicio') irInicio();
    else if (t === 'eventos') conOcupado(cargarEventos);
    else if (t === 'lectura') conOcupado(abrirEstudio);
    else if (t === 'ensayo') $('btn-biblioteca').click();
    else if (t === 'calentar') $('btn-calent-lib').click();
    else {
      ocultarVistas(); marcarTab('mas'); $('bloque-mas').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }));
  new MutationObserver(() => $('tabbar').classList.toggle('oculto', $('menu').classList.contains('oculto'))).observe($('menu'), { attributes: true, attributeFilter: ['class'] });
  function ajustarBloques() {      // oculta los títulos de bloques sin botones visibles para este rol
    ['grid-prog', 'grid-admin'].forEach(id => {
      const g = $(id), vis = Array.prototype.some.call(g.children, b => !b.classList.contains('oculto'));
      g.classList.toggle('oculto', !vis); g.previousElementSibling.classList.toggle('oculto', !vis);
    });
  }

  /* ---- Inicio ---- */
  let iniEvento = null;
  function iniciarInicio(r) {
    const partes = String(r.nombre || '').trim().split(/\s+/).filter(Boolean);
    $('ini-nombre').textContent = partes[0] || 'músico';
    $('ini-avatar').textContent = ((partes[0] || '?').charAt(0) + (partes[1] || '').charAt(0)).toUpperCase();
    ajustarBloques(); cargarInicio(); estudioEnviarPendiente();
  }
  function ajustarHero() {      // si ese mismo evento ya está abierto, el botón sobra
    if (!iniEvento) return;
    const abierto = typeof vistaEv !== 'undefined' && vistaEv && vistaEv.idEvento === iniEvento.idEvento && !$('vista-repertorio').classList.contains('oculto');
    $('ini-ver').classList.toggle('oculto', abierto);
  }
  async function cargarInicio() {
    try {
      // v6.6.0: una sola llamada trae eventos, ensayos y la participación del próximo evento. Si el servidor aún no la
      // conoce (versión anterior) o falla, se usan las llamadas de siempre.
      let re, ren, p = null, lote = null;
      const d = await api('inicio_datos', { hoy: hoyLocal() });
      if (d && d.ok && d.eventos && d.ensayos) { lote = d; re = d.eventos; ren = d.ensayos; p = d.participacion; }
      else { [re, ren] = await Promise.all([api('listar_eventos'), api('mis_ensayos', {})]); }
      pintarEnsayosInicio(ren);
      const hoy = hoyLocal();
      const prox = re && re.ok ? (re.eventos || []).filter(e => e.fecha >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha))[0] : null;
      iniEvento = prox || null;
      $('ini-confirmar').classList.add('oculto'); $('ini-ver').classList.add('oculto'); $('ini-guia').classList.add('oculto');
      if (!prox) { $('ini-ev-nombre').textContent = 'Sin eventos próximos'; $('ini-ev-detalle').textContent = 'Cuando se programe uno, aparecerá aquí.'; return; }
      $('ini-ev-nombre').textContent = prox.nombre; $('ini-ver').classList.remove('oculto'); $('ini-guia').classList.toggle('oculto', !GUIA_ACTIVA); ajustarHero();
      let det = fmtFechaHora(prox.fecha) + (prox.alcance && prox.alcance !== 'Todos' ? ' · ' + prox.alcance : '');
      if (!lote || !p) p = await api('participacion_evento', { idEvento: prox.idEvento });
      if (p && p.ok && (p.puedoConfirmar || p.miEstado === 'Confirmado')) {
        det += ' · ' + (p.miEstado === 'Confirmado' ? 'Tu participación: confirmada' : 'Falta tu confirmación');
        if (p.puedoConfirmar && p.miEstado !== 'Confirmado') $('ini-confirmar').classList.remove('oculto');
      }
      $('ini-ev-detalle').textContent = det;
    } catch (e) { /* el Inicio nunca debe romper la sesión */ }
  }
  /* ---- Calendario (v6.8.0, solo lectura): desplegable, cerrado por defecto; Día / Semana como Google Calendar / Agenda de 15 días ---- */
  const DIAS_ES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], DIAS_CORTO = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const fechaDeTexto = s => { const p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); };
  const textoDeFecha = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const sumaDias = (s, n) => { const d = fechaDeTexto(s); d.setDate(d.getDate() + n); return textoDeFecha(d); };
  const lunesDeTexto = s => { const d = fechaDeTexto(s); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return textoDeFecha(d); };
  const etiquetaDia = s => { const d = fechaDeTexto(s); return DIAS_ES[d.getDay()] + ' ' + d.getDate() + ' de ' + MESES_ES[d.getMonth()]; };
  const mesCorto = s => MESES_ES[fechaDeTexto(s).getMonth()].slice(0, 3);
  const CAL = { modo: 'dia', ancla: '', abierto: false, seq: 0, items: [], cache: {} };
  const PX_H = 48, MIN_DIA = 1440;
  const minDe = h => { const p = String(h).split(':'); return (+p[0]) * 60 + (+p[1] || 0); };
  function itemHora(x) { return (x.todoElDia || !x.hora) ? 'Todo el día' : (x.hora + (x.horaFin ? '–' + x.horaFin : '')); }
  function claseItem(x) { return x.personal ? 'cld-per' : x.origen === 'app' ? (x.clase === 'Ensayo' ? 'cld-ens' : 'cld-evt') : 'cld-gcal'; }
  function marcaItem(x) { return x.origen === 'app' ? (x.clase === 'Ensayo' ? 'Ensayo · app' : 'Evento · app') : (x.personal ? 'Disponibilidad' : 'Calendario'); }
  function itemHtml(x, conDesc) {
    const det = (conDesc && x.descripcion) ? '<div class="cld-desc">' + esc(x.descripcion) + '</div>' : '';
    return '<div class="fila" style="display:block;padding:8px 0;"><span class="nombre" style="display:block;">' + esc(x.titulo) + '</span><span class="meta">' + esc(itemHora(x)) + (x.lugar ? ' · ' + esc(x.lugar) : '') + ' · ' + marcaItem(x) + '</span>' + det + '</div>';
  }
  function enDia(x, d) { return x.fecha <= d && (x.fechaFin || x.fecha) >= d; }
  function carriles(ev) {      // reparte eventos que se solapan en columnas, como Google Calendar
    ev.sort((a, b) => a.ini - b.ini || b.fin - a.fin);
    const grupos = []; let tope = -1;
    ev.forEach(e => { if (e.ini >= tope) grupos.push([]); grupos[grupos.length - 1].push(e); tope = Math.max(tope, e.fin); });
    grupos.forEach(g => { const fines = []; g.forEach(e => { let k = fines.findIndex(f => f <= e.ini); if (k < 0) { k = fines.length; fines.push(0); } fines[k] = e.fin; e.col = k; }); g.forEach(e => { e.n = fines.length; }); });
    return ev;
  }
  function cuadriculaHtml(items, dias, hoy) {
    const n = dias.length, minCol = n === 1 ? 0 : 66, cols = '44px repeat(' + n + ', minmax(' + minCol + 'px, 1fr))';
    const lista = []; let primero = 1e9;
    const colsEv = dias.map(d => carriles(items.filter(x => !x.todoElDia && x.hora && enDia(x, d) && !(x.fecha < d && (x.fechaFin || x.fecha) === d && minDe(x.horaFin || '00:00') === 0)).map(x => {
      const ini = x.fecha < d ? 0 : minDe(x.hora);
      let fin = (x.fechaFin || x.fecha) > d ? MIN_DIA : (x.horaFin ? minDe(x.horaFin) : ini + 60); if (fin <= ini) fin = Math.min(MIN_DIA, ini + 60);
      primero = Math.min(primero, ini); lista.push(x); return { x: x, ini: ini, fin: fin }; })));
    const todo = dias.map(d => items.filter(x => (x.todoElDia || !x.hora) && enDia(x, d)));
    let s = '<div class="cld-rej" style="--cols:' + cols + ';min-width:' + (n === 1 ? 0 : 44 + n * minCol) + 'px;">';
    s += '<div class="cld-fila cld-cabdias"><div class="cld-hora"></div>' + dias.map(d => { const f = fechaDeTexto(d); return '<div class="cld-dia' + (d === hoy ? ' hoy' : '') + '"><small>' + DIAS_CORTO[f.getDay()] + '</small><b>' + f.getDate() + '</b></div>'; }).join('') + '</div>';
    if (todo.some(t => t.length)) s += '<div class="cld-fila cld-todo"><div class="cld-hora">todo<br>el día</div>' + todo.map(t => '<div class="cld-celda">' + t.map(x => '<button type="button" class="cld-chip ' + claseItem(x) + '" data-k="' + CAL.items.indexOf(x) + '">' + esc(x.titulo) + '</button>').join('') + '</div>').join('') + '</div>';
    s += '<div class="cld-cuerpo" id="cld-scroll"><div class="cld-fila cld-grid" style="height:' + (24 * PX_H) + 'px;"><div class="cld-hora cld-horas">' + Array.from({ length: 24 }, (_, i) => '<span style="top:' + (i * PX_H) + 'px">' + (i ? String(i).padStart(2, '0') + ':00' : '') + '</span>').join('') + '</div>';
    dias.forEach((d, i) => {
      s += '<div class="cld-col' + (d === hoy ? ' hoy' : '') + '">' + colsEv[i].map(e => '<button type="button" class="cld-ev ' + claseItem(e.x) + '" data-k="' + CAL.items.indexOf(e.x) + '" style="top:' + (e.ini * PX_H / 60) + 'px;height:' + Math.max(18, (e.fin - e.ini) * PX_H / 60 - 1) + 'px;left:calc(' + (e.col * 100 / e.n) + '% + 1px);width:calc(' + (100 / e.n) + '% - 3px);"><b>' + esc(e.x.titulo) + '</b>' + ((e.fin - e.ini) >= 45 ? '<small>' + esc(e.x.hora + (e.x.horaFin ? '–' + e.x.horaFin : '')) + '</small>' : '') + '</button>').join('');
      if (d === hoy) { const ah = new Date(); s += '<div class="cld-ahora" style="top:' + ((ah.getHours() * 60 + ah.getMinutes()) * PX_H / 60) + 'px;"></div>'; }
      s += '</div>';
    });
    return { html: s + '</div></div></div>', primero: primero };
  }
  function agendaHtml(items, desde, hasta) {
    let s = '', hay = false;
    for (let d = desde; d <= hasta; d = sumaDias(d, 1)) {
      const del = items.filter(x => enDia(x, d)); if (!del.length) continue; hay = true;
      s += '<div style="margin-top:10px;"><b' + (d === CAL.hoy ? ' style="color:var(--a);"' : '') + '>' + esc(etiquetaDia(d)) + (d === CAL.hoy ? ' · hoy' : '') + '</b>' + del.map(x => itemHtml(x, true)).join('') + '</div>';
    }
    return hay ? s : '<p class="meta">No hay actividades en estos 15 días.</p>';
  }
  function calRango() {
    const a = CAL.ancla || hoyLocal();
    if (CAL.modo === 'dia') return [a, a];
    if (CAL.modo === 'semana') { const d = lunesDeTexto(a); return [d, sumaDias(d, 6)]; }
    return [a, sumaDias(a, 14)];
  }
  function calPintar() {
    const r = CAL.datos, rg = calRango(), hoy = CAL.hoy || hoyLocal();
    $('cld-rango').textContent = CAL.modo === 'dia' ? etiquetaDia(rg[0]) : (fechaDeTexto(rg[0]).getDate() + ' ' + mesCorto(rg[0]) + ' – ' + fechaDeTexto(rg[1]).getDate() + ' ' + mesCorto(rg[1]));
    $('cld-sub').textContent = 'Toque para ocultar';
    $('cld-aviso').innerHTML = r && !r.calendarioOk ? '<div class="aviso">No se pudo leer el calendario de Google (' + esc(r.calendarioError) + '). Se muestran solo los eventos de la app. Si es la primera vez, el administrador debe autorizar el acceso a Calendar al instalar la nueva versión.</div>' : '';
    $('cld-detalle').classList.add('oculto'); $('cld-detalle').innerHTML = '';
    CAL.items = r ? r.items : [];
    if (CAL.modo === 'agenda') { $('cld-lista').innerHTML = agendaHtml(CAL.items, rg[0], rg[1]); return; }
    const dias = []; for (let d = rg[0]; d <= rg[1]; d = sumaDias(d, 1)) dias.push(d);
    const c = cuadriculaHtml(CAL.items, dias, hoy); $('cld-lista').innerHTML = c.html;
    const sc = $('cld-scroll'); if (sc) { const ref = dias.indexOf(hoy) >= 0 ? Math.min(c.primero, new Date().getHours() * 60 - 60) : c.primero; sc.scrollTop = Math.max(0, (ref >= 1e9 ? 420 : Math.max(0, ref)) * PX_H / 60 - 12); }
  }
  async function calendarioConsultar() {
    const mi = ++CAL.seq, rg = calRango(), clave = rg[0] + '|' + rg[1], c = CAL.cache[clave];
    $('cld-rango').textContent = '…';
    if (c && Date.now() - c.t < 60000) { CAL.datos = c.r; CAL.hoy = c.r.hoy; calPintar(); return; }
    $('cld-lista').innerHTML = '<p class="meta">Cargando…</p>';
    const r = await api('calendario_listar', { desde: rg[0], hasta: rg[1] });
    if (mi !== CAL.seq) return;       // llegó una respuesta vieja: se ignora
    if (!r || !r.ok) { $('cld-lista').innerHTML = '<p>No se pudo cargar el calendario: ' + esc(textoError(r && r.error)) + '</p>'; return; }
    CAL.cache[clave] = { t: Date.now(), r: r }; CAL.datos = r; CAL.hoy = r.hoy; calPintar();
  }
  function calendarioRecoger() {
    CAL.seq++; CAL.ancla = ''; calModo('dia');
    if (!CAL.abierto) return;
    CAL.abierto = false; $('cld-cab').setAttribute('aria-expanded', 'false'); $('cld-cuerpo').classList.add('oculto'); $('cld').classList.remove('abierto');
    $('cld-sub').textContent = 'Toque para ver'; $('cld-detalle').classList.add('oculto'); $('cld-detalle').innerHTML = '';
  }
  function calModo(m) { CAL.modo = m; document.querySelectorAll('#cld .cld-modos button').forEach(b => b.setAttribute('aria-pressed', b.dataset.modo === m ? 'true' : 'false')); }
  $('cld-cab').onclick = () => {
    CAL.abierto = !CAL.abierto; $('cld-cab').setAttribute('aria-expanded', CAL.abierto ? 'true' : 'false'); $('cld-cuerpo').classList.toggle('oculto', !CAL.abierto); $('cld').classList.toggle('abierto', CAL.abierto);
    if (!CAL.abierto) { $('cld-sub').textContent = 'Toque para ver'; return; }
    if (!CAL.ancla) CAL.ancla = hoyLocal(); calendarioConsultar();      // se consulta SOLO al desplegar
  };
  document.querySelectorAll('#cld .cld-modos button').forEach(b => { b.onclick = () => { calModo(b.dataset.modo); calendarioConsultar(); }; });
  $('cld-hoy').onclick = () => { CAL.ancla = hoyLocal(); calendarioConsultar(); };
  const calMover = n => { const paso = CAL.modo === 'dia' ? 1 : CAL.modo === 'semana' ? 7 : 15; CAL.ancla = sumaDias(CAL.ancla || hoyLocal(), n * paso); calendarioConsultar(); };
  /* v7.1.2: «Actualizar» trae de Google Calendar lo último (vista actual + hoy y los 7 días siguientes), saltándose la memoria de 60 s */
  $('cld-act').onclick = () => conOcupado(async () => {
    const b = $('cld-act'); b.disabled = true; const txt = b.textContent; b.textContent = '⏳ Actualizando…';
    try {
      CAL.cache = {}; await calendarioConsultar();
      const h = CAL.hoy || hoyLocal(), r7 = await api('calendario_listar', { desde: h, hasta: sumaDias(h, 7) });
      const hora = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
      if (r7 && r7.ok) {
        CAL.cache[h + '|' + sumaDias(h, 7)] = { t: Date.now(), r: r7 };
        const g = r7.items.filter(i => i.origen === 'calendario' && !i.personal).length;
        $('cld-aviso').insertAdjacentHTML('afterbegin', '<div class="aviso">✔ Actualizado a las ' + hora + '. Del ' + h + ' al ' + sumaDias(h, 7) + ': ' + g + ' actividad(es) del calendario de Google' + (r7.calendarioOk ? '.' : ' (no se pudo leer Google: ' + esc(r7.calendarioError) + ').') + '</div>');
        log('Calendario actualizado a las ' + hora + ' (' + g + ' actividad(es) en 7 días).');
      } else $('cld-aviso').insertAdjacentHTML('afterbegin', '<div class="aviso">✖ No se pudo actualizar: ' + esc(textoError(r7 && r7.error)) + '</div>');
    } finally { b.disabled = false; b.textContent = txt; }
  });
  $('cld-ant').onclick = () => calMover(-1); $('cld-sig').onclick = () => calMover(1);
  $('cld-lista').addEventListener('click', ev => {
    const b = ev.target.closest('[data-k]'); if (!b) return; const x = CAL.items[+b.dataset.k]; if (!x) return;
    const d = $('cld-detalle'); d.innerHTML = '<b>' + esc(x.titulo) + '</b>' + '<div class="meta">' + esc(etiquetaDia(x.fecha)) + ' · ' + esc(itemHora(x)) + (x.lugar ? ' · ' + esc(x.lugar) : '') + ' · ' + marcaItem(x) + '</div>' + (x.descripcion ? '<div class="cld-desc">' + esc(x.descripcion) + '</div>' : '') + '<button class="btn-secondary btn-small" type="button" id="cld-det-x">Cerrar</button>';
    d.classList.remove('oculto'); $('cld-det-x').onclick = () => d.classList.add('oculto');
  });
  $('ini-ver').onclick = () => { if (iniEvento) conOcupado(() => verEvento(iniEvento.idEvento, iniEvento.nombre)); };
  $('ini-confirmar').onclick = () => conOcupado(async () => {
    if (!iniEvento) return;
    const r = await api('participacion_confirmar', { idEvento: iniEvento.idEvento });
    if (r && r.ok) { log('Participación confirmada.'); await cargarInicio(); } else log('No se pudo confirmar: ' + textoError(r && (r.motivo || r.error)));
  });

  /* ---------------- v6.4.0: Guía de preparación (confirmar → elegir → calentar → ensayar todos los temas) ---------------- */
  const GUIA = { items: [], sel: '' };
  let GUIA_ACTIVA = true;     // v6.5.0: interruptor global (lo define el administrador desde el menú Administración)
  async function abrirGuia(idPre) {
    if (!GUIA_ACTIVA) { log('La guía de preparación está apagada.'); return; }
    const hoy = hoyLocal();
    const [re, ren] = await Promise.all([api('listar_eventos'), api('mis_ensayos', {})]);
    const items = [];
    if (re && re.ok) (re.eventos || []).filter(e => e.fecha >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha)).slice(0, 3).forEach(e => items.push({ clase: 'Evento', idEvento: e.idEvento, nombre: e.nombre, fecha: e.fecha, hora: '', alcance: e.alcance || '' }));
    const vistos = {};
    if (ren && ren.ok) (ren.ensayos || []).filter(e => e.actividad && (e.ventana !== 'cerrada' || e.fecha >= hoy) && !vistos[e.idEvento] && (vistos[e.idEvento] = 1)).forEach(e => items.push({ clase: 'Ensayo', idEvento: e.idEvento, nombre: e.nombreEvento, fecha: e.fecha, hora: e.hora || '', e: e }));
    await Promise.all(items.filter(x => x.clase === 'Evento').map(async x => { try { const p = await api('participacion_evento', { idEvento: x.idEvento }); if (p && p.ok) x.part = p; } catch (e) {} }));
    items.sort((a, b) => (a.fecha + (a.hora || '')).localeCompare(b.fecha + (b.hora || '')));
    GUIA.items = items;
    GUIA.sel = items.some(x => x.idEvento === idPre) ? idPre : (items.some(x => x.idEvento === GUIA.sel) ? GUIA.sel : (items[0] ? items[0].idEvento : ''));
    mostrarVista('vista-guia'); guiaPintarP12();
    await guiaCargarSel();
  }
  function guiaEstadoHtml(it) {
    const id = esc(it.idEvento);
    if (it.clase === 'Ensayo') {
      const e = it.e, partes = [];
      if (e.miEstado) partes.push('<span class="chip ' + (e.miEstado === 'Asistió' ? 'ok' : e.miEstado === 'Faltó' ? 'no' : 'pend') + '">Asistencia: ' + esc(e.miEstado) + '</span>');
      else if (e.convocado) { partes.push('<span class="chip ok">✔ Confirmada</span>'); if (e.ventana !== 'cerrada') partes.push('<button class="btn-secondary btn-small" data-guia-canc="' + id + '" type="button">Cancelar</button>'); }
      else if (e.puedeConfirmar && e.ventana !== 'cerrada') partes.push('<button class="btn-accent btn-small" data-guia-conf="' + id + '" type="button">✔ Confirmar mi asistencia</button>');
      else partes.push('<span class="chip">' + esc(textoEstadoEnsayo(e)) + '</span>');
      return partes.join(' ') + '<span class="meta" style="flex-basis:100%;font-size:12px;color:var(--mu);">' + esc(textoRegistro(e)) + '</span>';
    }
    const p = it.part;
    if (!p) return '<span class="chip">Estado no disponible</span>';
    if (p.miEstado === 'Confirmado') return '<span class="chip ok">✔ Confirmada</span> <button class="btn-secondary btn-small" data-guia-canc="' + id + '" type="button">Cancelar</button>';
    if (p.puedoConfirmar) return (p.miEstado === 'Cancelado' ? '<span class="chip no">No podrás participar</span> ' : '') + '<button class="btn-accent btn-small" data-guia-conf="' + id + '" type="button">✔ Confirmar mi participación</button>' +
      (p.miEstado === 'Cancelado' ? '' : ' <button class="btn-secondary btn-small" data-guia-dec="' + id + '" type="button">No podré</button>');
    return '<span class="chip">' + esc(p.motivoNoConfirmar === 'EVENTO_NO_PUBLICADO' ? 'Aún no publicado' : 'No estás convocado') + '</span>';
  }
  function guiaPintarP12() {
    const c = $('guia-p12');
    if (!GUIA.items.length) { c.innerHTML = '<div class="aviso">No hay eventos ni ensayos próximos. Cuando se programe uno, aparecerá aquí.</div>'; $('guia-p34').innerHTML = ''; return; }
    const ico = it => it.clase === 'Ensayo' ? '🎼' : '📅';
    const cuando = it => fmtFechaHora(it.fecha, it.hora ? it.hora : '');
    c.innerHTML = '<div class="guia-paso"><h4>1 · Confirma tu participación</h4><div class="aviso">Confirmar le dice a quien programa que cuenta contigo (el ensayo además tiene su propio registro de asistencia el día de la sesión). Confirma cada actividad en la que vas a estar.</div>' +
      GUIA.items.map(it => '<div class="guia-fila"><span class="nombre" style="flex:1;min-width:150px;">' + ico(it) + ' ' + esc(it.nombre) + '<span class="meta" style="display:block;font-size:12px;color:var(--mu);">' + esc(cuando(it)) + (it.alcance && it.alcance !== 'Todos' ? ' · ' + esc(it.alcance) : '') + '</span></span><span style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' + guiaEstadoHtml(it) + '</span></div>').join('') + '</div>' +
      '<div class="guia-paso"><h4>2 · Elige para qué te vas a preparar</h4><div class="seg" id="guia-sel">' +
      GUIA.items.map(it => '<button type="button" data-guia-sel="' + esc(it.idEvento) + '" class="' + (it.idEvento === GUIA.sel ? 'on' : '') + '">' + ico(it) + ' ' + esc(it.nombre) + ' · ' + esc(fmtFechaHora(it.fecha)) + '</button>').join('') + '</div>' +
      '<div class="aviso">Sugerencia: prepárate primero para lo más próximo en el calendario.</div></div>';
  }
  const GUIA_VOZ = {
    soprano: 'Soprano: no subas a la zona aguda antes de haber calentado; cierra con arpegios ligeros hacia arriba, sin forzar.',
    contralto: 'Contralto: cuida el paso entre el registro medio y el agudo sin empujar la voz de pecho.',
    tenor: 'Tenor: trabaja con volumen bajo la zona de cambio de registro, usando vocales cerradas (u, o).',
    bajo: 'Bajo: empieza en tu zona media cómoda y baja poco a poco; mantén el apoyo del aire también en las notas graves.'
  };
  function guiaRutinaHtml(cal) {
    const aplica = !!(cal && cal.ok && cal.ambito && cal.ambito.aplica), g = aplica ? String(cal.ambito.grupoPropio || '') : '';
    const k = clv(g).replace(/s$/, '');
    const tip = Object.keys(GUIA_VOZ).filter(x => k.indexOf(x) === 0 || (x === 'contralto' && k === 'alto'))[0];
    let h = '<div class="guia-paso"><h4>3 · Calienta antes de ensayar</h4>';
    if (aplica) {
      h += '<details open><summary>Rutina sugerida (10–12 min)' + (g ? ' · tu grupo: ' + esc(g) : '') + '</summary><ol>' +
        '<li><b>Cuerpo y respiración (2 min):</b> de pie, hombros sueltos; inhala 4 tiempos por la nariz y exhala 6–8 tiempos en «sss».</li>' +
        '<li><b>Activación suave (2–3 min):</b> masaje de mandíbula, labios vibrantes («brrr») y sirena de grave a agudo con volumen bajo.</li>' +
        '<li><b>Vocalización (3–4 min):</b> escalas de cinco notas en «mi-a-o» o «nu-nu», subiendo de medio en medio tono, dentro de tu registro cómodo.</li>' +
        '<li><b>Dicción y afinación (2 min):</b> un trabalenguas lento y afina la primera nota del primer canto.</li>' +
        '<li><b>Aplicación (1–2 min):</b> canta suave el primer pasaje del primer canto.</li></ol>' +
        (tip ? '<div class="aviso">' + esc(GUIA_VOZ[tip]) + '</div>' : '') +
        '<div class="aviso">Es una guía general de buena práctica vocal, no un tratamiento: si hay dolor o ronquera, detente y descansa.</div></details>' +
        '<div id="guia-calent"></div>';
    } else {
      h += '<div class="aviso">No hay calentamiento vocal asignado a tu grupo para esta actividad. Si tocas un instrumento: afina, haz escalas lentas con metrónomo (5 min) y repite despacio los cambios difíciles de los temas.</div>';
    }
    return h + '</div>';
  }
  function guiaTemasHtml(it, r) {
    const sets = ((r && r.ok && r.sets) || []).filter(s => s.canciones.length);
    const ens = it.clase === 'Ensayo';
    let n = 0, filas = '';
    sets.forEach(s => {
      if (sets.length > 1) filas += '<div class="set-titulo">' + esc(s.nombreSet || ('Set ' + s.numeroSet)) + '</div>';
      s.canciones.forEach((c, i) => {
        n++;
        filas += '<div class="guia-fila"><span style="flex:1;min-width:150px;">' + (i + 1) + '. ' + esc(c.titulo) + '</span>' +
          '<button class="btn-accent btn-small" data-ensayo="' + esc(c.idCancion) + '" data-titulo="' + esc(c.titulo) + '" type="button">▶ Ensayar</button></div>';
      });
    });
    let h = '<div class="guia-paso"><h4>4 · Ensaya todos los temas</h4>';
    if (!n) return h + '<div class="aviso">Esta actividad todavía no tiene canciones con recursos disponibles.</div></div>';
    h += '<div class="aviso">Son <b>' + n + '</b> temas. Calcula entre ' + (n * 10) + ' y ' + (n * 15) + ' min en total (10–15 min por tema); es mejor repartirlo en varios días que hacerlo todo en una sola sesión.</div>' +
      '<details open><summary>Método para cada tema</summary><ol>' +
      '<li><b>Escucha completa</b> una vez, sin cantar, siguiendo la letra o la partitura.</li>' +
      '<li><b>Escucha solo tu parte</b> (audio de tu voz o instrumento) y marca los pasajes difíciles.</li>' +
      '<li><b>Canta o toca tu parte con el audio</b>, frase por frase; repite 3 veces, despacio, cada pasaje difícil.</li>' +
      '<li><b>Revisa con la partitura o letra:</b> respiraciones, entradas, finales y cambios.</li>' +
      '<li><b>Hazlo sin el audio de tu parte:</b> comprueba que entras y sales a tiempo.</li>' +
      '<li><b>Pasada completa</b> con el audio del ensamble; si sale bien, pasa al siguiente tema.</li></ol>' +
      '<div class="aviso">Orden sugerido: empieza por los temas que menos dominas, mientras la voz está fresca tras el calentamiento, y termina con una pasada de todo ' + (n > 1 ? 'el repertorio' : 'el tema') + ' en el orden en que se cantará.</div></details>' +
      filas +
      '<div class="aviso">' + (ens ? 'Llega al ensayo con todos los temas repasados y tus dudas anotadas.' : 'Antes del evento, repasa el repertorio completo en el orden en que se canta.') + '</div></div>';
    return h;
  }
  async function guiaCargarSel() {
    const it = GUIA.items.find(x => x.idEvento === GUIA.sel), c = $('guia-p34');
    if (!it) { c.innerHTML = ''; return; }
    c.innerHTML = '<div class="aviso">Cargando calentamiento y temas…</div>';
    const id = it.idEvento;
    const [cal, rep] = await Promise.all([api('calentamientos_evento', { idEvento: id }), api('evento_activo', { idEvento: id })]);
    if (GUIA.sel !== id) return;        // el usuario eligió otra actividad mientras cargaba
    if (rep && rep.ok) vistaEv = { idEvento: id, nombre: it.nombre, r: rep };   // contexto para abrir los recursos de cada canto
    limpiarCalent();
    c.innerHTML = guiaRutinaHtml(cal) + guiaTemasHtml(it, rep);
    if (cal && cal.ok && cal.ambito && cal.ambito.aplica && $('guia-calent')) montarCalent('guia-calent', cal, id, false);
  }

  /* ---------------- v6.5.0: interruptor de la guía + seguimiento de participación ---------------- */
  function pintarToggleGuia() {
    const b = $('btn-guia-toggle'); if (b) b.textContent = GUIA_ACTIVA ? '🧭 Guía de preparación: ENCENDIDA (pulse para apagarla)' : '🧭 Guía de preparación: APAGADA (pulse para encenderla)';
    if (!GUIA_ACTIVA) { document.querySelectorAll('#ini-guia,[data-guia-abrir]').forEach(x => x.classList.add('oculto')); $('vista-guia').classList.add('oculto'); }
  }
  $('btn-guia-toggle').onclick = () => conOcupado(async () => {
    const nuevo = !GUIA_ACTIVA;
    if (!confirm(nuevo ? '¿Encender la Guía de preparación para todos?' : '¿Apagar la Guía de preparación para TODOS?\n\nDesaparecen sus botones; cada persona deja de verla al volver a abrir la app. Puede encenderla de nuevo desde este mismo botón.')) return;
    const r = await api('guia_activar', { on: nuevo });
    if (r && r.ok) { GUIA_ACTIVA = r.guiaActiva; pintarToggleGuia(); log(r.mensaje); try { await cargarInicio(); } catch (e) { } alert(r.mensaje); }
    else alert('No se pudo cambiar: ' + textoError(r && r.error));
  });
  let SEG = null;
  const fmtD = d => String(d).slice(8, 10) + '/' + String(d).slice(5, 7);
  function seguimientoPintar() {
    const r = SEG, c = $('seg-res'); if (!r) { c.innerHTML = ''; return; }
    const sem = r.semanas.map(w => fmtD(w.ini));
    let h = '<h4 style="margin:12px 0 6px;">Resumen por grupo</h4><div class="seg-scroll"><table class="seg-tabla"><tr><th>Grupo</th><th>Personas</th><th>Con acceso</th><th>Sin actividad</th><th>Accesos</th><th>Ensayos por persona y semana</th><th>Práctica (min por persona)</th></tr>' +
      r.grupos.map(g => '<tr><td><b>' + esc(g.worship) + '</b></td><td class="n">' + g.personas + '</td><td class="n">' + g.conAcceso + '</td><td class="n">' + (g.sinActividad ? '<span class="chip no">' + g.sinActividad + '</span>' : '0') + '</td><td class="n">' + g.accesos + '</td><td class="n">' + g.ensayosPorSemana + '</td><td class="n">' + g.practicaMinPorPersona + '</td></tr>').join('') + '</table></div>';
    h += '<h4 style="margin:14px 0 6px;">Respuesta a eventos</h4>';
    h += r.eventos.length ? r.eventos.map(e => '<details class="guia-paso" style="border:0;padding:0;"><summary><b>' + esc(e.nombre) + '</b> · ' + esc(e.fecha) + (e.futuro ? '' : ' (pasado)') + ' · ' +
      Object.keys(e.grupos).sort().map(k => esc(k) + ' ✔' + e.grupos[k].confirmaron + ' ✖' + e.grupos[k].declinaron + ' ?' + e.grupos[k].sinRespuesta).join(' · ') + '</summary>' +
      '<div class="aviso">✔ confirmó · ✖ indicó que no podrá · ? sin respuesta.' + (e.sinRespuesta.length ? '<br><b>Sin respuesta:</b> ' + e.sinRespuesta.map(x => esc(x.nombre) + ' (' + esc(x.worship) + ')').join(', ') : ' Todos respondieron.') + '</div></details>').join('') : '<div class="aviso">No hay eventos publicados en el periodo.</div>';
    h += '<h4 style="margin:14px 0 6px;">Por persona</h4><div class="aviso">Semanas (lunes): ' + sem.join(' · ') + '. «Ens.» = cantos abiertos para ensayar; «Acc.» = visitas a la app.</div>' +
      '<div class="seg-scroll"><table class="seg-tabla"><tr><th>Persona</th><th>Último acceso</th><th>Acc.</th><th>Días</th><th>Ens.</th><th>Práctica min</th><th>Ens. por semana</th><th>Acc. por semana</th><th>Eventos ✔/elegible</th></tr>' +
      r.personas.map(x => '<tr><td><b>' + esc(x.nombre) + '</b><br><span class="meta" style="font-size:12px;color:var(--mu);">' + esc(x.worship) + (x.parte ? ' · ' + esc(x.parte) : '') + '</span></td><td>' + (x.ultimoAcceso ? esc(x.ultimoAcceso.slice(0, 16)) : '<span class="chip no">Sin ingreso</span>') + '</td><td class="n">' + x.accesos + '</td><td class="n">' + x.diasActivos + '</td><td class="n">' + x.ensayos + '</td><td class="n">' + x.practicaMin + '</td><td>' + x.semanas.map(m => m.ensayos).join(' · ') + '</td><td>' + x.semanas.map(m => m.accesos).join(' · ') + '</td><td class="n">' + x.eventos.confirmo + '/' + x.eventos.elegible + (x.eventos.declino ? ' · ✖' + x.eventos.declino : '') + '</td></tr>').join('') + '</table></div>';
    c.innerHTML = h;
    $('seg-nota').innerHTML = esc(r.nota) + (r.recortado ? '<br><b>El periodo se recortó a 90 días.</b>' : '') + (r.registroDesde ? '<br>Primer registro de actividad: ' + esc(r.registroDesde.slice(0, 10)) + '.' : '');
  }
  async function seguimientoConsultar() {
    const r = await api('seguimiento_participacion', { desde: $('seg-desde').value, hasta: $('seg-hasta').value, worship: $('seg-grupo').value });
    if (!r || !r.ok) { alert('No se pudo cargar el seguimiento: ' + textoError(r && r.error)); return; }
    SEG = r; $('seg-desde').value = r.desde; $('seg-hasta').value = r.hasta; seguimientoPintar();
  }
  function rendimientoPintar() {
    const f = resumenMedidas();
    $('rend-tabla').innerHTML = f.length ? '<table><thead><tr><th>Acción</th><th>Veces</th><th>p50 ms</th><th>p95 ms</th><th>Máx ms</th><th>Fallos</th></tr></thead><tbody>' +
      f.map(x => '<tr><td>' + esc(x.accion) + '</td><td>' + x.n + '</td><td>' + x.p50 + '</td><td>' + x.p95 + '</td><td>' + x.max + '</td><td>' + x.fallos + '</td></tr>').join('') + '</tbody></table>' : '<p>Aún no hay mediciones.</p>';
  }
  function rendimientoTexto() {
    const nav = navigator.connection ? (navigator.connection.effectiveType || '') : '';
    return 'Rendimiento Palermo Music ' + VERSION_SERVIDOR_ESPERADA + ' · conexión: ' + (nav || 'n/d') + ' · ' + new Date().toISOString() + '\n' +
      'ultima_perdida_sesion: ' + (function () { const d = ultimaPerdidaSesion(); return d ? d.t + ' · ' + d.error + ' · ' + d.accion + ' · modulo ' + d.modulo : 'ninguna'; })() + '\n' +
      'accion\tveces\tp50ms\tp95ms\tmaxms\tfallos\n' + resumenMedidas().map(x => [x.accion, x.n, x.p50, x.p95, x.max, x.fallos].join('\t')).join('\n');
  }
  $('btn-rendimiento').onclick = () => { mostrarVista('vista-rendimiento'); rendimientoPintar(); };
  $('rend-cerrar').onclick = () => { $('vista-rendimiento').classList.add('oculto'); window.scrollTo(0, 0); };
  $('rend-copiar').onclick = async () => { try { await navigator.clipboard.writeText(rendimientoTexto()); alert('Informe copiado.'); } catch (e) { prompt('Copie el informe:', rendimientoTexto()); } };
  $('btn-seguimiento').onclick = () => conOcupado(async () => { mostrarVista('vista-seguimiento'); await seguimientoConsultar(); });
  $('seg-consultar').onclick = () => conOcupado(seguimientoConsultar);
  $('seg-cerrar').onclick = () => { $('vista-seguimiento').classList.add('oculto'); window.scrollTo(0, 0); };
  $('seg-csv').onclick = () => {
    if (!SEG) return; const c = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const sem = SEG.semanas.map(w => fmtD(w.ini)), enc = ['Persona', 'Correo', 'Grupo', 'Parte', 'Estado', 'Último acceso', 'Accesos', 'Días activos', 'Ensayos (cantos abiertos)', 'Calentamientos', 'Min estudio', 'Min calentamiento', 'Min práctica', 'Eventos elegible', 'Confirmó', 'No podrá', 'Sin respuesta']
      .concat(sem.map(x => 'Acc. sem ' + x), sem.map(x => 'Ens. sem ' + x), sem.map(x => 'Min sem ' + x));
    const filas = [enc.map(c).join(';')];
    SEG.personas.forEach(x => filas.push([x.nombre, x.correo, x.worship, x.parte, x.estado, x.ultimoAcceso, x.accesos, x.diasActivos, x.ensayos, x.calentamientos, x.estudioMin, x.calentMin, x.practicaMin, x.eventos.elegible, x.eventos.confirmo, x.eventos.declino, x.eventos.sinRespuesta]
      .concat(x.semanas.map(m => m.accesos), x.semanas.map(m => m.ensayos), x.semanas.map(m => m.practicaMin)).map(c).join(';')));
    filas.push(''); filas.push(['Respuesta a eventos'].map(c).join(';')); filas.push(['Evento', 'Fecha', 'Grupo', 'Elegibles', 'Confirmaron', 'No podrán', 'Sin respuesta'].map(c).join(';'));
    SEG.eventos.forEach(e => Object.keys(e.grupos).sort().forEach(k => filas.push([e.nombre, e.fecha, k, e.grupos[k].elegibles, e.grupos[k].confirmaron, e.grupos[k].declinaron, e.grupos[k].sinRespuesta].map(c).join(';'))));
    filas.push(''); filas.push([SEG.nota].map(c).join(';'));
    descargarBlob(new Blob(['﻿' + filas.join('\r\n')], { type: 'text/csv;charset=utf-8' }), 'Seguimiento_participacion_' + SEG.desde + '_a_' + SEG.hasta + '.csv'); log('Registro de seguimiento descargado (se abre con Excel).');
  };
  $('ini-guia').onclick = () => { if (iniEvento) conOcupado(() => abrirGuia(iniEvento.idEvento)); };
  $('vista-guia').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.guiaSel) { GUIA.sel = b.dataset.guiaSel; guiaPintarP12(); conOcupado(guiaCargarSel); }
    else if (b.dataset.guiaConf || b.dataset.guiaCanc || b.dataset.guiaDec) conOcupado(async () => {
      const id = b.dataset.guiaConf || b.dataset.guiaCanc || b.dataset.guiaDec;
      const r = await api(b.dataset.guiaConf ? 'participacion_confirmar' : (b.dataset.guiaDec ? 'participacion_declinar' : 'participacion_cancelar'), { idEvento: id });
      if (r && r.ok) log(b.dataset.guiaConf ? 'Participación confirmada.' : (b.dataset.guiaDec ? 'Registrado: no podrás participar.' : 'Confirmación cancelada.')); else alert(textoError(r && (r.motivo || r.error)));
      const sel = GUIA.sel; await abrirGuia(sel); cargarInicio();
    });
  });
  document.addEventListener('click', ev => { const b = ev.target.closest('button[data-guia-abrir]'); if (b) conOcupado(() => abrirGuia(b.dataset.guiaAbrir)); });
  $('btn-stats').onclick = () => conOcupado(() => cargarStats(''));

  /* ---- Tiempo de estudio: segundos con audio sonando en el reproductor de la app ---- */
  const EST_CLAVE = 'pm_estudio_pend';
  const estudio = { seg: 0, desde: 0, ref: '' };
  function estudioCorte() { if (estudio.desde) { estudio.seg += (Date.now() - estudio.desde) / 1000; estudio.desde = Date.now(); } }
  function estudioIniciar(ref) { if (!estudio.desde) estudio.desde = Date.now(); if (ref) estudio.ref = ref; }
  function estudioPausar() { if (estudio.desde) { estudio.seg += (Date.now() - estudio.desde) / 1000; estudio.desde = 0; } }
  function estudioGuardarLocal() {      // lo no enviado queda en el teléfono y se manda en la próxima sesión
    estudioPausar(); const s = Math.floor(estudio.seg); if (s < 5) return;
    let p = {}; try { p = JSON.parse(lsGet(EST_CLAVE) || '{}'); } catch (e) {}
    p.seg = (Number(p.seg) || 0) + s; p.ref = estudio.ref || p.ref || ''; lsSet(EST_CLAVE, JSON.stringify(p)); estudio.seg -= s;
  }
  async function estudioEnviar(forzar) {
    estudioCorte(); const s0 = Math.floor(estudio.seg);
    if (s0 < (forzar ? 5 : 60) || (!SESION && !ID_TOKEN)) return;
    estudio.seg -= s0; let resto = s0;
    while (resto >= 5) {
      const n = Math.min(resto, 1800), r = await api('estudio_registrar', { segundos: n, ref: estudio.ref });
      if (!r || !r.ok) { estudio.seg += resto; return; }
      resto -= n;
    }
  }
  async function estudioEnviarPendiente() {
    let p = null; try { p = JSON.parse(lsGet(EST_CLAVE) || 'null'); } catch (e) {}
    if (!p || !(Number(p.seg) >= 5)) return;
    lsDel(EST_CLAVE); estudio.seg += Number(p.seg); estudio.ref = estudio.ref || p.ref || ''; await estudioEnviar(true);
  }
  function seguirEstudio(el, refFn) {
    el.addEventListener('playing', () => estudioIniciar(refFn()));
    el.addEventListener('pause', () => { estudioPausar(); estudioEnviar(false); });
    el.addEventListener('ended', () => { estudioPausar(); estudioEnviar(false); });
  }
  seguirEstudio($('audio'), () => cancionAbierta);
  setInterval(() => { if (estudio.desde) estudioEnviar(false); }, 60000);
  document.addEventListener('visibilitychange', () => { if (document.hidden) estudioGuardarLocal(); });
  window.addEventListener('pagehide', estudioGuardarLocal);

  /* ---- Mis estadísticas ---- */
  function bloqueCalentStats(r) {
    const c = r.calentamiento; if (!c || !c.aplica) return '';
    const a = c.antesDeEventos, chipE = x => '<span class="chip ' + (x === 'Sí' ? 'ok' : x === 'No' ? 'no' : 'pend') + '">' + esc(x === 'Pendiente' ? 'Pendiente' : x) + '</span>';
    return '<div class="set-titulo">Calentamiento y técnica vocal</div><div class="tiles2">' +
      '<div class="tile"><small>Esta semana</small><b>' + c.semana.dias + ' / ' + c.semana.meta + '</b><i>días con calentamiento</i></div>' +
      '<div class="tile"><small>En el mes</small><b>' + c.mes.dias + '</b><i>día(s) · ' + c.mes.usos + ' ejercicio(s)' + (c.mes.minutos ? ' · ' + fmtMin(c.mes.minutos) + ' de audio' : '') + '</i></div>' +
      '<div class="tile"><small>Antes de eventos</small><b>' + a.hechos + ' / ' + a.total + '</b><i>' + (a.porcentaje == null ? 'sin eventos cumplidos' : a.porcentaje + ' % (el día o ' + a.diasAntes + ' días antes)') + '</i></div></div>' +
      (a.lista.length ? a.lista.map(x => '<div class="fila"><span class="nombre">' + esc(x.nombre) + '<span class="meta">' + esc(fmtFechaHora(x.fecha)) + ' · calentamiento previo</span></span>' + chipE(x.estado) + '</div>').join('') : '');
  }
  function tablaSugerencias(r) {
    if (r.mes !== String(r.hoy).slice(0, 7)) return '<div class="set-titulo">Sugerencias para ti</div><div class="aviso">Las sugerencias se calculan sobre tu semana actual: ve al mes en curso para verlas.</div>';
    if (!r.sugerencias || !r.sugerencias.length) return '<div class="set-titulo">Sugerencias para ti</div><div class="aviso">✔ Estás al día con las metas de la semana. ¡Sigue así!</div>';
    return '<div class="set-titulo">Sugerencias para ti</div><div class="tabla-scroll"><table class="tabla-mini"><tr><th>Tema</th><th>Tu resultado</th><th>Meta</th><th>Sugerencia</th></tr>' +
      r.sugerencias.map(x => '<tr><td>' + esc(x.tema) + '</td><td>' + esc(x.resultado) + '</td><td>' + esc(x.meta) + '</td><td>' + esc(x.sugerencia) + '</td></tr>').join('') + '</table></div>' +
      '<div class="aviso">Solo aparecen los temas en los que estás por debajo de la meta. Las metas son referencias de la app, no una evaluación.</div>';
  }
  let stMes = '', stHoy = '';
  async function cargarStats(mes) {
    const r = await api('mis_estadisticas', mes ? { mes: mes } : {});
    if (!r || !r.ok) { log('No se pudieron cargar las estadísticas: ' + textoError(r && r.error)); return; }
    stMes = r.mes; stHoy = r.hoy.slice(0, 7); $('st-mes').textContent = nombreMes(r.mes); mostrarTablero('persona', { mes: r.mes }, 'tb-persona');
    const e = r.participacion.eventos, n = r.participacion.ensayos;
    const maxE = Math.max.apply(null, r.serie.map(x => x.estudioMin).concat([1]));
    const chip = s => '<span class="chip ' + (s === 'Asistió' ? 'ok' : s === 'Faltó' ? 'no' : s === 'Sin marcar' || s === 'Excusado' ? 'pend' : '') + '">' + esc(s) + '</span>';
    $('st-contenido').innerHTML =
      '<div class="tiles2">' +
      '<div class="tile"><small>Ingresos</small><b>' + r.ingresos.accesos + '</b><i>en ' + r.ingresos.dias + ' día(s) distintos</i></div>' +
      '<div class="tile"><small>Tiempo de estudio</small><b>' + fmtMin(r.estudio.minutos) + '</b><i>' + r.estudio.cancionesDistintas + ' canción(es) · ' + r.estudio.calentamientos + ' calentamiento(s)</i></div>' +
      '<div class="tile"><small>Eventos asistidos</small><b>' + e.asistio + (e.confirmadas ? ' / ' + e.confirmadas : '') + '</b><i>Asistencia: ' + pctTxt(r.participacion.porcentajeEventos) + '</i></div>' +
      '<div class="tile"><small>Ensayos asistidos</small><b>' + n.asistio + (n.convocado ? ' / ' + n.convocado : '') + '</b><i>Asistencia: ' + pctTxt(r.participacion.porcentajeEnsayos) + '</i></div></div>' +
      bloqueCalentStats(r) + tablaSugerencias(r) +
      '<div class="set-titulo">Detalle del mes</div>' +
      (r.detalle.length ? r.detalle.map(d => '<div class="fila"><span class="nombre">' + esc(d.tipo) + ' · ' + esc(d.nombre) + '<span class="meta">' + esc(fmtFechaHora(d.fecha, d.hora)) + '</span></span>' + chip(d.estado) + '</div>').join('')
        : '<div class="aviso">No tienes eventos ni ensayos confirmados este mes.</div>') +
      '<div class="set-titulo">Últimos 6 meses</div><div class="tabla-scroll"><table class="tabla-mini"><tr><th>Mes</th><th class="num">Ingresos</th><th>Estudio</th><th class="num">Eventos asistidos</th></tr>' +
      r.serie.map(x => '<tr><td>' + esc(nombreMes(x.mes)) + '</td><td class="num">' + x.accesos + '</td><td>' + fmtMin(x.estudioMin) + '<div class="barra"><span style="width:' + Math.round(100 * x.estudioMin / maxE) + '%"></span></div></td><td class="num">' + x.participaciones + '</td></tr>').join('') + '</table></div>' +
      '<div class="aviso">' + esc(r.nota) + (r.registroDesde ? ' Tu registro comienza el ' + esc(r.registroDesde.slice(0, 10)) + '.' : '') + '</div>';
    mostrarVista('vista-stats');
  }
  $('st-prev').onclick = () => { if (stMes) conOcupado(() => cargarStats(mesMas(stMes, -1))); };
  $('st-sig').onclick = () => { if (stMes && stMes < stHoy) conOcupado(() => cargarStats(mesMas(stMes, 1))); };

  /* ---- Calentamiento vocal (cantantes) ---- */
  const calBlobs = {}, calEmbeds = {};
  let calTimer = 0;
  function detenerVideoCalent() {          // un video no sigue sonando fuera de su pantalla
    clearTimeout(calTimer);
    const v = $('cal-vid'), f = $('cal-video'); if (!v || !f) return;
    try { v.pause(); } catch (e) {} v.removeAttribute('src'); v.dataset.src = ''; try { v.load(); } catch (e) {}
    f.src = 'about:blank'; f.dataset.emb = '';
    ['cal-vid', 'cal-video', 'cal-cargando', 'cal-vwrap'].forEach(i => $(i) && $(i).classList.add('oculto'));
  }
  function cargandoVideo(on, miniatura) {
    const c = $('cal-cargando'); if (!c) return;
    c.classList.toggle('oculto', !on);
    c.style.backgroundImage = on && miniatura ? 'linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),url("' + miniatura + '")' : '';
  }
  function videoIframe(info, mY) {         // visor incrustado (YouTube o Drive)
    const f = $('cal-video'), v = $('cal-vid');
    try { v.pause(); } catch (e) {} v.classList.add('oculto');
    const src = calEstado.repetir && mY ? info.embed + '&loop=1&playlist=' + mY[1] : info.embed;
    f.classList.remove('oculto');
    if (f.dataset.emb !== src) { cargandoVideo(true, info.miniatura); f.onload = () => { clearTimeout(calTimer); calTimer = setTimeout(() => cargandoVideo(false), mY ? 800 : 3500); }; f.dataset.emb = src; f.src = src; }
    $('cal-msg').textContent = calEstado.repetir && !mY ? 'ℹ Este video se muestra con el visor de Google Drive, que no lo repite solo. Para repetirlo sin parar, pida que lo suban a YouTube («no listado»).' : '';
  }
  function videoNativo(info) {             // reproductor propio: arranca antes que el visor de Drive y SÍ repite
    const v = $('cal-vid'), f = $('cal-video');
    f.src = 'about:blank'; f.dataset.emb = ''; f.classList.add('oculto');
    v.classList.remove('oculto'); v.loop = !!calEstado.repetir; v.poster = info.miniatura || '';
    if (v.dataset.src === info.directo && v.readyState >= 2) { if (v.paused) v.play().catch(() => {}); return; }
    v.dataset.src = info.directo; cargandoVideo(true, info.miniatura);
    const caer = () => { clearTimeout(calTimer); if (v.dataset.src !== info.directo) return; v.removeAttribute('src'); v.dataset.src = ''; try { v.load(); } catch (e) {} v.classList.add('oculto'); videoIframe(info, null); };
    const mostrar = () => { clearTimeout(calTimer); cargandoVideo(false); };       // se quita el aviso solo cuando ya hay imagen
    v.onerror = caer;
    v.onloadedmetadata = () => {
      if (v.videoWidth === 0) { $('cal-msg').textContent = 'Este video tiene un formato que su teléfono no puede dibujar (se oiría pero no se vería). Pida exportarlo en MP4 H.264 de 720p.'; caer(); }
    };
    v.onloadeddata = () => {
      v.play().catch(() => { $('cal-msg').textContent = 'Pulse ▶ en el video para verlo.'; mostrar(); });
      if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(mostrar);
      else { v.addEventListener('playing', () => setTimeout(mostrar, 300), { once: true }); }
      setTimeout(mostrar, 4000);                                                      // tope: nunca dejar el aviso tapando el video
    };
    v.onended = () => {                                                               // repetir continuo aunque el navegador ignore el atributo loop
      if (!calEstado || !calEstado.repetir) return;
      try { v.currentTime = 0; } catch (e) {}
      v.play().catch(() => { const s0 = v.src; v.src = ''; v.src = s0; v.play().catch(() => {}); });
    };
    clearTimeout(calTimer); calTimer = setTimeout(() => { if (v.readyState < 2) caer(); }, 12000);
    v.src = info.directo;
  }
  let calEstado = null;      // { idEvento, r, grupo, id }
  const CONT_CALENT = { 'rep-calent': 'vista-repertorio', 'ens-calent': 'vista-biblioteca', 'lib-calent': 'vista-calent-lib', 'guia-calent': 'vista-guia' };
  function limpiarCalent() { Object.keys(CONT_CALENT).forEach(c => { if ($(c)) $(c).innerHTML = ''; }); if ($('rep-calent-admin')) $('rep-calent-admin').innerHTML = ''; calEstado = null; }
  function montarCalent(cont, r, idEvento, numerar) {
    calEstado = { idEvento: idEvento || '', r: r, grupo: '', id: '', cont: cont, repetir: false };
    const grupos = Array.from(new Set(r.ejercicios.map(x => x.grupo)));
    calEstado.grupo = grupos.indexOf(r.ambito.grupoPropio) >= 0 ? r.ambito.grupoPropio : (grupos[0] || '');
    const tit = '<h5>🎙 ' + (numerar ? '1 · ' : '') + 'Calentamiento y técnica vocal</h5>';
    if (!r.ejercicios.length) {
      $(cont).innerHTML = '<div class="calent">' + tit + '<div class="aviso">Todavía no hay ejercicios cargados' + (permisos.reordenar ? '. Use «Gestionar calentamientos» en Programación.' : '. Quien programa los irá publicando.') + '</div></div>';
      return;
    }
    $(cont).innerHTML = '<div class="calent">' + tit + '<div class="aviso" id="cal-sub"></div><div class="seg" id="cal-seg"></div>' +
      '<div class="calent-player"><div class="info"><b id="cal-titulo">—</b><span id="cal-grupo"></span></div>' +
      '<button class="btn-accent" id="cal-play" type="button">▶ Reproducir</button></div>' +
      '<audio id="cal-audio" controls controlsList="nodownload"></audio>' +
      '<div class="cal-vwrap oculto" id="cal-vwrap"><video id="cal-vid" class="cal-video oculto" controls playsinline preload="auto" controlsList="nodownload"></video>' +
      '<iframe id="cal-video" class="cal-video oculto" title="Video de calentamiento" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe><div class="cal-cargando oculto" id="cal-cargando">Cargando video…</div></div>' +
      '<div class="botones" style="margin-top:8px;"><button class="btn-secondary btn-small" id="cal-otro" type="button">🔀 Otro ejercicio</button>' +
      '<button class="btn-secondary btn-small" id="cal-loop" type="button">🔁 Repetir: NO</button></div>' +
      '<div class="aviso" id="cal-msg"></div><div class="calent-lista" id="cal-lista-ej"></div></div>';
    const a = $('cal-audio');
    seguirEstudio(a, () => 'CAL');
    a.addEventListener('play', () => { try { $('audio').pause(); } catch (e) {} });
    pintarCalent(); const lst = ejerciciosGrupo(); if (lst[0]) elegirCalent(lst[0].idCalentamiento);
  }
  async function cargarCalentEvento(idEvento) {
    limpiarCalent(); $('rep-h-estudio').textContent = 'Estudio de repertorio';
    const r = await api('calentamientos_evento', { idEvento: idEvento });
    if (!r || !r.ok || !r.ambito || !r.ambito.aplica) return;
    $('rep-h-estudio').textContent = '2 · Estudio de repertorio';
    montarCalent('rep-calent', r, idEvento, true);
    if (programa()) pintarCalentAdmin();
  }
  async function cargarCalentBiblioteca(cont) {
    limpiarCalent();
    const r = await api('calentamientos_biblioteca');
    if (r && r.ok && r.ambito && r.ambito.aplica) montarCalent(cont, r, '', false);
    return r;
  }
  function ensSec(w) {
    $('ens-sec-calent').classList.toggle('oculto', w !== 'calent'); $('ens-sec-rep').classList.toggle('oculto', w !== 'rep');
    document.querySelectorAll('#ens-seg button').forEach(b => b.classList.toggle('on', b.dataset.ensSec === w));
  }
  async function cargarEnsayoCalent() {
    const r = await cargarCalentBiblioteca('ens-calent'), aplica = !!(r && r.ok && r.ambito && r.ambito.aplica);
    $('ens-seg').classList.toggle('oculto', !aplica); ensSec(aplica ? 'calent' : 'rep');
  }
  const ejerciciosGrupo = () => (calEstado ? calEstado.r.ejercicios.filter(x => x.grupo === calEstado.grupo) : []);
  function pintarCalent() {
    if (!calEstado || !$('cal-seg')) return;
    const r = calEstado.r, grupos = Array.from(new Set(r.ejercicios.map(x => x.grupo)));
    $('cal-sub').textContent = (r.ambito.grupoPropio ? 'Tu grupo: ' + r.ambito.grupoPropio + '. ' : '') + (r.origen === 'asignado' ? 'Elegido por quien programa el evento.' : r.origen === 'biblioteca' ? 'Todos los ejercicios disponibles para tu grupo.' : 'Selección rotativa automática.');
    $('cal-seg').innerHTML = grupos.length > 1 ? grupos.map(g => '<button type="button" data-cal-grupo="' + esc(g) + '" class="' + (g === calEstado.grupo ? 'on' : '') + '">' + esc(g) + '</button>').join('') : '';
    $('cal-lista-ej').innerHTML = ejerciciosGrupo().map(x => '<button type="button" data-cal-ej="' + esc(x.idCalentamiento) + '" class="' + (x.idCalentamiento === calEstado.id ? 'on' : '') + '">' + (x.tipo === 'Video' ? '🎬 ' : '🎧 ') + esc(x.titulo) + (x.enfoque ? ' · ' + esc(x.enfoque) : '') + '</button>').join('');
  }
  function elegirCalent(id) {
    const ex = calEstado && calEstado.r.ejercicios.find(x => x.idCalentamiento === id); if (!ex) return;
    calEstado.id = id; $('cal-titulo').textContent = ex.titulo; $('cal-grupo').textContent = (ex.tipo === 'Video' ? 'Video · ' : 'Audio · ') + ex.grupo + (ex.enfoque ? ' · ' + ex.enfoque : ''); pintarCalent();
  }
  async function reproducirCalent() {
    if (!calEstado || !calEstado.id) return;
    const id = calEstado.id; let url = calBlobs[id];
    const ex = calEstado.r.ejercicios.find(x => x.idCalentamiento === id);
    $('cal-msg').textContent = '';
    if (ex && ex.tipo === 'Video') {          // video: se reproduce incrustado; la dirección solo se entrega a quien tiene derecho
      try { $('cal-audio').pause(); $('audio').pause(); } catch (e) {}
      let info = calEmbeds[id];
      if (!info) {
        $('cal-msg').textContent = 'Cargando video…';
        const r = await api('calentamiento_audio', Object.assign({ idCalentamiento: id }, ctxEns()));
        if (!r || !r.ok) { $('cal-msg').textContent = '✖ ' + textoError(r && r.error); return; }
        info = calEmbeds[id] = { embed: r.embed, directo: r.directo || '', miniatura: r.miniatura || '' }; $('cal-msg').textContent = '';
      }
      $('cal-audio').classList.add('oculto'); $('cal-vwrap').classList.remove('oculto');
      const mY = /youtube-nocookie\.com\/embed\/([\w-]{11})/.exec(info.embed);
      if (!mY && info.directo) { $('cal-msg').textContent = ''; videoNativo(info); } else videoIframe(info, mY);
      return;
    }
    detenerVideoCalent(); $('cal-audio').classList.remove('oculto');
    if (!url) {
      $('cal-msg').textContent = 'Cargando audio…';
      const r = await api('calentamiento_audio', Object.assign({ idCalentamiento: id }, ctxEns()));
      if (!r || !r.ok) { $('cal-msg').textContent = '✖ ' + textoError(r && r.error); return; }
      url = calBlobs[id] = URL.createObjectURL(new Blob([aBytes(r.base64)], { type: r.tipo || 'audio/mpeg' }));
      $('cal-msg').textContent = '';
    }
    const a = $('cal-audio'); a.loop = !!calEstado.repetir; a.src = url; try { await a.play(); } catch (e) { $('cal-msg').textContent = 'Pulse ▶ en el reproductor para escuchar.'; }
  }
  function otroCalent() {
    const l = ejerciciosGrupo(); if (!l.length) return;
    const i = l.findIndex(x => x.idCalentamiento === calEstado.id); elegirCalent(l[(i + 1) % l.length].idCalentamiento); return reproducirCalent();
  }

  /* ---- Calentamiento: quien programa asigna ejercicios al evento ---- */
  let calTodos = [];
  async function pintarCalentAdmin() {
    const cont = $('rep-calent-admin'); if (!calEstado) return;
    const l = await api('calentamientos_listar'); if (!l || !l.ok) return;
    calTodos = l.ejercicios.filter(x => x.estado === 'Activo');
    const marcados = {}; (calEstado.r.origen === 'asignado' ? (calEstado.r.asignados || []) : calEstado.r.ejercicios.map(x => x.idCalentamiento)).forEach(id => { marcados[id] = true; });
    cont.innerHTML = '<details class="calent"><summary><b>🎙 Calentamiento de este evento (asignar)</b></summary>' +
      '<div class="aviso">Ahora: <b>' + (calEstado.r.origen === 'asignado' ? 'asignación manual' : 'rotación automática') + '</b>. Cada cantante verá solo los ejercicios de su grupo.</div>' +
      (calTodos.length ? l.grupos.map(g => { const ex = calTodos.filter(x => x.grupo === g); return ex.length ? '<div class="set-titulo">' + esc(g) + '</div>' + ex.map(x => '<label class="cal-chk"><input type="checkbox" data-cal-chk="' + esc(x.idCalentamiento) + '"' + (marcados[x.idCalentamiento] ? ' checked' : '') + '> ' + (x.tipo === 'Video' ? '🎬 ' : '🎧 ') + esc(x.titulo) + '</label>').join('') : ''; }).join('')
        : '<div class="aviso">No hay ejercicios activos. Cárguelos en «Calentamientos vocales».</div>') +
      '<div class="botones" style="flex-wrap:wrap;"><button class="btn-secondary btn-small" id="cal-rotar" type="button">🎲 Proponer rotación</button>' +
      '<button class="btn-primary btn-small" id="cal-guardar" type="button">Guardar asignación</button>' +
      '<button class="btn-secondary btn-small" id="cal-auto" type="button">Volver a rotación automática</button></div><div class="aviso" id="cal-admin-msg"></div></details>';
  }
  const idsCalMarcados = () => Array.prototype.map.call(document.querySelectorAll('#rep-calent-admin input[data-cal-chk]:checked'), c => c.dataset.calChk);
  async function guardarAsignacionCalent(ids) {
    const r = await api('calentamiento_asignar', { idEvento: calEstado.idEvento, ids: ids });
    if (r && r.ok) { log(r.mensaje); await cargarCalentEvento(calEstado.idEvento); } else $('cal-admin-msg').textContent = '✖ ' + textoError(r && r.error);
  }

  /* ---- Gestión de calentamientos (carpeta y lista) ---- */
  async function cargarGestionCalent() {
    const l = await api('calentamientos_listar');
    if (!l || !l.ok) { log('No se pudo cargar los calentamientos: ' + textoError(l && l.error)); return; }
    $('cal-admin-btns').classList.toggle('oculto', !permisos.reordenar); $('cal-enlace-bloque').classList.toggle('oculto', !permisos.reordenar);
    $('cal-aviso').innerHTML = l.carpeta && l.carpeta.lista ? 'Carpeta lista' + (l.carpeta.url ? ': <a href="' + esc(l.carpeta.url) + '" target="_blank" rel="noopener" style="color:var(--a);">abrir en Drive</a>' : '') + '.' : 'La carpeta aún no está creada' + (permisos.reordenar ? ': pulse «Crear / abrir carpeta».' : '; pida a un administrador que la cree.') +
      '<br>📚 Gramática musical (común a todos los grupos): ' + (l.gramatica && l.gramatica.lista ? 'carpeta lista' + (l.gramatica.url ? ' — <a href="' + esc(l.gramatica.url) + '" target="_blank" rel="noopener" style="color:var(--a);">abrir en Drive</a>' : '') + '.' : 'no encontrada' + (permisos.reordenar ? ': pulse «Crear / abrir carpeta» para crearla.' : '.'));
    $('cal-lista').innerHTML = l.grupos.map(g => { const ex = l.ejercicios.filter(x => x.grupo === g);
      return '<div class="set-titulo">' + esc(g) + ' (' + ex.filter(x => x.estado === 'Activo').length + ')</div>' + (ex.map(x => '<div class="fila"><span class="nombre">' + (x.tipo === 'Video' ? '🎬 ' : '🎧 ') + esc(x.titulo) + '<span class="meta">' + esc(x.estado) + ' · usado en ' + x.usos + ' evento(s)</span></span>' +
        (x.estado === 'Ausente' ? '' : '<button class="btn-secondary btn-small" data-cal-estado="' + esc(x.idCalentamiento) + '" data-a="' + (x.estado === 'Activo' ? '1' : '0') + '" type="button">' + (x.estado === 'Activo' ? 'Archivar' : 'Reactivar') + '</button>') + '</div>').join('') || '<div class="aviso">Sin ejercicios.</div>'); }).join('');
    mostrarVista('vista-calent');
  }
  $('btn-calent').onclick = () => conOcupado(cargarGestionCalent);
  $('cal-en-add').onclick = () => conOcupado(async () => {
    const r = await api('calentamiento_enlace', { titulo: $('cal-en-titulo').value, grupo: $('cal-en-grupo').value, enlace: $('cal-en-url').value });
    if (r && r.ok) { $('cal-en-titulo').value = ''; $('cal-en-url').value = ''; await cargarGestionCalent(); $('cal-aviso').textContent = '✔ ' + r.mensaje; } else $('cal-aviso').textContent = '✖ ' + textoError(r && r.error);
  });
  $('cal-preparar').onclick = () => conOcupado(async () => { const r = await api('calentamientos_preparar'); const av = $('cal-aviso'); if (r && r.ok) { await cargarGestionCalent(); av.innerHTML = esc(r.mensaje) + '<br>' + av.innerHTML; } else av.textContent = '✖ ' + textoError(r && r.error); });
  $('cal-sincronizar').onclick = () => conOcupado(async () => { const r = await api('calentamientos_sincronizar'); const m = r && r.ok ? '✔ ' + r.mensaje : '✖ ' + textoError(r && r.error); await cargarGestionCalent(); $('cal-aviso').textContent = m; });

  /* ---- Ensayos y asistencia (quien programa) ---- */
  async function cargarSesiones(idEvento) {
    const cont = $('panel-sesiones'); cont.innerHTML = ''; if (!programa()) return;
    const r = await api('sesiones_evento', { idEvento: idEvento }); if (!r || !r.ok) return;
    cont.innerHTML = '<div class="grupo"><label>Ensayos y asistencia</label><div class="aviso">Marque quién asistió. Las personas también pueden registrarse solas dentro de la ventana de cada ensayo. Solo se puede marcar desde el día de la sesión.</div>' +
      r.sesiones.map(s => '<div class="fila"><span class="nombre"><b>' + (s.tipo === 'Evento' ? 'Evento' : 'Ensayo') + '</b> · ' + esc(fmtFechaHora(s.fecha, s.hora + (s.horaFin ? '–' + s.horaFin : ''))) +
        '<span class="meta">' + (s.lugar ? esc(s.lugar) + ' · ' : '') + 'marcados ' + s.marcados + ' de ' + s.esperados + (s.estado !== 'Activa' ? ' · CANCELADO' : '') + (s.nota ? ' · ' + esc(s.nota) : '') + '</span></span><span>' +
        (s.estado === 'Activa' ? (s.puedeMarcar ? '<button class="btn-accent btn-small" data-asis-ev="' + esc(idEvento) + '" data-asis-ses="' + esc(s.idSesion) + '" type="button">Tomar asistencia</button>' : '<span class="chip">Aún no</span>') : '') +
        (s.idSesion !== 'EVENTO' ? ' <button class="btn-secondary btn-small" data-ens-cancel="' + esc(s.idSesion) + '" data-a="' + (s.estado === 'Activa' ? '1' : '0') + '" type="button">' + (s.estado === 'Activa' ? 'Cancelar' : 'Reactivar') + '</button>' : '') + '</span></div>').join('') +
      (esEnsVista() ? '' : '<div class="set-titulo">Ensayo adicional dentro de este evento (opcional; para ensayos independientes use «Programar Ensayos»)</div><div class="botones" style="flex-wrap:wrap;align-items:flex-end;"><div><label for="ens-fecha" style="font-size:12px;">Fecha</label><input type="date" id="ens-fecha"></div>' +
      '<div><label for="ens-hora" style="font-size:12px;">Inicia</label><input type="time" id="ens-hora"></div><div><label for="ens-hora-fin" style="font-size:12px;">Termina</label><input type="time" id="ens-hora-fin"></div><div style="flex:1;min-width:150px;"><label for="ens-lugar" style="font-size:12px;">Lugar</label><input type="text" id="ens-lugar" maxlength="80" placeholder="Opcional"></div>' +
      '<button class="btn-primary btn-small" id="ens-crear" type="button" data-ev="' + esc(idEvento) + '">➕ Agregar ensayo</button></div><div class="aviso">Los convocados podrán registrar su asistencia desde 1 hora antes de que empiece hasta 30 minutos después de que termine. Quien programa puede corregir lo registrado.</div><div class="aviso" id="ens-msg"></div>') + '</div>';
  }
  let asCtx = null;
  async function abrirAsistencia(idEvento, idSesion, origen) {
    const r = await api('asistencia_sesion', { idEvento: idEvento, idSesion: idSesion });
    if (!r || !r.ok) { log('No se pudo abrir la asistencia: ' + textoError(r && r.error)); return; }
    asCtx = { idEvento: idEvento, idSesion: idSesion, origen: origen || 'evento', nombre: r.evento.nombre, sesion: r.datosSesion, puede: r.puedeMarcar,
      personas: r.personas.map(p => Object.assign({ original: p.estado }, p)) };
    $('as-titulo').textContent = (r.datosSesion.tipo === 'Evento' ? 'Asistencia al evento' : 'Asistencia al ensayo');
    $('as-sub').textContent = r.evento.nombre + ' · ' + fmtFechaHora(r.datosSesion.fecha, r.datosSesion.hora + (r.datosSesion.horaFin ? '–' + r.datosSesion.horaFin : '')) + (r.datosSesion.lugar ? ' · ' + r.datosSesion.lugar : '') + (r.puedeMarcar ? '' : ' · aún no se puede marcar');
    ['as-todos', 'as-limpiar', 'as-guardar'].forEach(i => $(i).classList.toggle('dis', !r.puedeMarcar));
    pintarAsistencia(); mostrarVista('vista-asistencia');
  }
  function pintarAsistencia() {
    if (!asCtx) return;
    $('as-lista').innerHTML = asCtx.personas.map((p, i) => '<div class="as-fila"><b>' + esc(p.nombre) + '</b><span class="meta" style="font-size:12px;color:var(--mu);"> ' + esc(p.funcion) + (p.worship === 'W1' || p.worship === 'W2' ? ' · ' + esc(p.condicion) : '') + (p.auto ? ' · lo registró la persona' : '') + (p.condicion === 'Sin confirmar' ? ' · no confirmó' : '') + '</span>' +
      '<div class="seg ' + (asCtx.puede ? '' : 'dis') + '">' + [['Asistió', 'a'], ['Faltó', 'f'], ['Excusado', 'e']].map(x => '<button type="button" data-as-i="' + i + '" data-as-e="' + x[0] + '" class="' + (p.estado === x[0] ? 'on ' + x[1] : '') + '">' + x[0] + '</button>').join('') + '</div></div>').join('') || '<div class="aviso">Nadie estaba convocado: confirme participantes primero.</div>';
    const c = e => asCtx.personas.filter(p => p.estado === e).length;
    $('as-resumen').textContent = 'Asistió ' + c('Asistió') + ' · Faltó ' + c('Faltó') + ' · Excusado ' + c('Excusado') + ' · Sin marcar ' + asCtx.personas.filter(p => !p.estado).length;
  }
  async function guardarAsistencia() {
    if (!asCtx || !asCtx.puede) return;
    const marcas = asCtx.personas.filter(p => p.estado !== (p.original || '')).map(p => ({ correo: p.correo, estado: p.estado }));
    if (!marcas.length) { $('as-resumen').textContent = 'No hay cambios que guardar.'; return; }
    const r = await api('asistencia_marcar', { idEvento: asCtx.idEvento, idSesion: asCtx.idSesion, marcas: marcas });
    if (r && r.ok) { const m = '✔ Asistencia guardada (' + r.guardados + ' cambio(s)).'; await abrirAsistencia(asCtx.idEvento, asCtx.idSesion, asCtx.origen); $('as-resumen').textContent = m + ' ' + $('as-resumen').textContent; }
    else $('as-resumen').textContent = '✖ ' + textoError(r && r.error);
  }
  $('as-todos').onclick = () => { if (asCtx && asCtx.puede) { asCtx.personas.forEach(p => { p.estado = 'Asistió'; }); pintarAsistencia(); } };
  $('as-limpiar').onclick = () => { if (asCtx && asCtx.puede) { asCtx.personas.forEach(p => { p.estado = ''; }); pintarAsistencia(); } };
  $('as-guardar').onclick = () => conOcupado(guardarAsistencia);
  $('as-volver').onclick = () => { if (!asCtx) return; if (asCtx.origen === 'informe') { conOcupado(consultarAsistencia); } else conOcupado(() => verEvento(asCtx.idEvento, asCtx.nombre)); };
  $('as-lista').addEventListener('click', e => {
    const b = e.target.closest('button[data-as-i]'); if (!b || !asCtx || !asCtx.puede) return;
    const p = asCtx.personas[Number(b.dataset.asI)]; p.estado = p.estado === b.dataset.asE ? '' : b.dataset.asE; pintarAsistencia();
  });

  /* ---- Informe de asistencia ---- */
  async function consultarAsistencia() {
    const r = await api('informe_asistencia', { desde: $('ai-desde').value, hasta: $('ai-hasta').value });
    if (!r || !r.ok) { alert('No se pudo generar el informe: ' + textoError(r && r.error)); return; }
    $('ai-desde').value = r.desde; $('ai-hasta').value = r.hasta;
    mostrarTablero('asistencia', { desde: r.desde, hasta: r.hasta }, 'tb-asistencia');
    const cel = g => g.convocado ? g.asistio + ' / ' + g.convocado : '—';
    $('ai-contenido').innerHTML = '<div class="aviso">' + esc(r.nota) + '</div>' +
      '<div class="set-titulo">Sesiones del periodo (' + r.sesiones.length + ')</div><div class="tabla-scroll"><table class="tabla-mini"><tr><th>Fecha</th><th>Sesión</th><th class="num">Convocados</th><th class="num">Asistió</th><th class="num">Faltó</th><th class="num">Excusado</th><th class="num">Sin marcar</th><th></th></tr>' +
      (r.sesiones.map(s => '<tr><td>' + esc(fmtFechaHora(s.fecha, s.hora)) + '</td><td>' + esc(s.tipo) + ' · ' + esc(s.nombre) + '</td><td class="num">' + s.esperados + '</td><td class="num">' + s.asistio + '</td><td class="num">' + s.falto + '</td><td class="num">' + s.excusado + '</td><td class="num">' + s.sinMarcar +
        '</td><td><button class="btn-accent btn-small" data-asis-ev="' + esc(s.idEvento) + '" data-asis-ses="' + esc(s.idSesion) + '" data-origen="informe" type="button">' + (s.sinMarcar ? 'Marcar' : 'Ver') + '</button></td></tr>').join('') || '<tr><td colspan="8">Sin sesiones en el periodo.</td></tr>') + '</table></div>' +
      '<div class="set-titulo">Por persona (' + r.personas.length + ')</div><div class="tabla-scroll"><table class="tabla-mini"><tr><th>Nombre</th><th>Función</th><th class="num">Eventos</th><th class="num">%</th><th class="num">Ensayos</th><th class="num">%</th></tr>' +
      (r.personas.map(p => '<tr><td>' + esc(p.nombre || p.correo) + '</td><td>' + esc(p.funcion) + '</td><td class="num">' + cel(p.eventos) + '</td><td class="num">' + pctTxt(p.porcentajeEventos) + '</td><td class="num">' + cel(p.ensayos) + '</td><td class="num">' + pctTxt(p.porcentajeEnsayos) + '</td></tr>').join('') || '<tr><td colspan="6">Nadie convocado en el periodo.</td></tr>') + '</table></div>';
    mostrarVista('vista-asist-informe');
  }
  $('btn-asistencia').onclick = () => { if (!$('ai-hasta').value) { $('ai-hasta').value = hoyLocal(); const d = new Date(Date.now() - 30 * 86400000); $('ai-desde').value = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); } conOcupado(consultarAsistencia); };
  $('ai-generar').onclick = () => conOcupado(consultarAsistencia);

  /* ---- Clics de los bloques nuevos (se repintan, por eso van delegados) ---- */
  document.addEventListener('click', e => {
    const t = e.target;
    let b;
    if ((b = t.closest('button[data-cal-grupo]'))) { if (calEstado) { calEstado.grupo = b.dataset.calGrupo; const l = ejerciciosGrupo(); calEstado.id = ''; if (l[0]) elegirCalent(l[0].idCalentamiento); else pintarCalent(); } }
    else if ((b = t.closest('button[data-cal-ej]'))) { elegirCalent(b.dataset.calEj); conOcupado(reproducirCalent); }
    else if (t.closest('#cal-play')) conOcupado(reproducirCalent);
    else if (t.closest('#cal-loop')) {
      if (!calEstado) return; calEstado.repetir = !calEstado.repetir;
      $('cal-loop').textContent = '🔁 Repetir: ' + (calEstado.repetir ? 'SÍ' : 'NO'); $('cal-loop').classList.toggle('on', calEstado.repetir);
      if ($('cal-audio')) $('cal-audio').loop = calEstado.repetir;
      const vn = $('cal-vid'); if (vn && !vn.classList.contains('oculto')) vn.loop = calEstado.repetir;                       // video propio: cambia al instante
      else if (!$('cal-video').classList.contains('oculto')) conOcupado(reproducirCalent);
    }
    else if ((b = t.closest('button[data-ens-sec]'))) ensSec(b.dataset.ensSec);
    else if (t.closest('#btn-reportes')) conOcupado(cargarReportes);
    else if ((b = t.closest('button[data-ev-conf]'))) conOcupado(async () => { const r = await api('participacion_confirmar', { idEvento: b.dataset.evConf }); alert(r && r.ok ? '✔ ' + (r.mensaje || 'Tu asistencia quedó confirmada.') : 'No se pudo confirmar: ' + textoError(r && r.error)); });
    else if ((b = t.closest('button[data-ev-marcar]'))) conOcupado(async () => { const r = await api('asistencia_confirmar', { idEvento: b.dataset.evMarcar, idSesion: 'EVENTO' }); alert(r && r.ok ? '✔ ' + (r.mensaje || 'Asistencia registrada.') : 'No se pudo marcar: ' + textoError(r && r.error)); });
    else if (t.closest('#btn-qr')) conOcupado(cargarQR);
    else if (t.closest('#qr-subir')) conOcupado(subirQR);
    else if (t.closest('#qr-quitar')) conOcupado(quitarQR);
    else if (t.closest('#qr-img')) { $('qr-zoom-img').src = $('qr-img').src; $('qr-zoom').classList.remove('oculto'); }
    else if (t.closest('#qr-zoom')) $('qr-zoom').classList.add('oculto');
    else if (t.closest('#btn-calent-lib')) conOcupado(async () => { const r = await cargarCalentBiblioteca('lib-calent'); if (!r || !r.ok) log('No se pudieron cargar los calentamientos: ' + textoError(r && r.error)); mostrarVista('vista-calent-lib'); });
    else if (t.closest('#rp-enviar')) conOcupado(enviarReporte);
    else if ((b = t.closest('button[data-rp-guardar]'))) conOcupado(() => guardarReporteAdmin(b.dataset.rpGuardar));
    else if ((b = t.closest('button[data-ens-ver]'))) conOcupado(() => verEvento(b.dataset.ensVer, b.dataset.nombre));
    else if ((b = t.closest('button[data-ens-conf]'))) conOcupado(async () => {
      const r = await api('participacion_confirmar', { idEvento: b.dataset.ensConf });
      if (r && r.ok) log('Asistencia confirmada.'); else { alert(textoError(r && (r.motivo || r.error))); }
      await cargarInicio(); await refrescarListaEnsayos(); if (vistaEv && !$('vista-repertorio').classList.contains('oculto')) { await cargarEnsayosMios(vistaEv.idEvento); await cargarParticipacion(vistaEv.idEvento); }
    });
    else if ((b = t.closest('button[data-ens-canc]'))) conOcupado(async () => {
      const r = await api('participacion_cancelar', { idEvento: b.dataset.ensCanc });
      if (r && r.ok) log('Confirmación cancelada.'); else alert(textoError(r && r.error));
      await cargarInicio(); await refrescarListaEnsayos(); if (vistaEv && !$('vista-repertorio').classList.contains('oculto')) { await cargarEnsayosMios(vistaEv.idEvento); await cargarParticipacion(vistaEv.idEvento); }
    });
    else if ((b = t.closest('button[data-ens-checkin]'))) conOcupado(async () => {
      const r = await api('asistencia_confirmar', { idEvento: b.dataset.ev, idSesion: b.dataset.ensCheckin });
      if (r && r.ok) log(r.mensaje || 'Asistencia registrada.'); else { alert(textoError(r && r.error)); log('No se registró la asistencia: ' + textoError(r && r.error)); }
      await cargarInicio(); await refrescarListaEnsayos(); if (vistaEv && !$('vista-repertorio').classList.contains('oculto')) await cargarEnsayosMios(vistaEv.idEvento);
    });
    else if (t.closest('#cal-otro')) conOcupado(otroCalent);
    else if (t.closest('#cal-rotar')) conOcupado(async () => { const r = await api('calentamiento_rotacion', { idEvento: calEstado.idEvento }); if (r && r.ok) { document.querySelectorAll('#rep-calent-admin input[data-cal-chk]').forEach(c => { c.checked = r.ids.indexOf(c.dataset.calChk) >= 0; }); $('cal-admin-msg').textContent = 'Propuesta cargada: revise y pulse «Guardar asignación».'; } });
    else if (t.closest('#cal-guardar')) conOcupado(() => guardarAsignacionCalent(idsCalMarcados()));
    else if (t.closest('#cal-auto')) conOcupado(() => guardarAsignacionCalent([]));
    else if ((b = t.closest('button[data-cal-estado]'))) conOcupado(async () => { const r = await api('calentamiento_estado', { idCalentamiento: b.dataset.calEstado, archivar: b.dataset.a === '1' }); if (r && r.ok) await cargarGestionCalent(); else $('cal-aviso').textContent = '✖ ' + textoError(r && r.error); });
    else if ((b = t.closest('button[data-asis-ses]'))) conOcupado(() => abrirAsistencia(b.dataset.asisEv, b.dataset.asisSes, b.dataset.origen));
    else if ((b = t.closest('button[data-ens-cancel]'))) conOcupado(async () => { const r = await api('ensayo_cancelar', { idSesion: b.dataset.ensCancel, cancelar: b.dataset.a === '1' }); if (r && r.ok) await cargarSesiones(vistaEv.idEvento); else log('No se pudo cambiar el ensayo: ' + textoError(r && r.error)); });
    else if ((b = t.closest('#ens-crear'))) conOcupado(async () => {
      const r = await api('ensayo_crear', { idEvento: b.dataset.ev, fecha: $('ens-fecha').value, hora: $('ens-hora').value, horaFin: $('ens-hora-fin').value, lugar: $('ens-lugar').value });
      if (r && r.ok) { log('Ensayo programado.'); await cargarSesiones(b.dataset.ev); } else $('ens-msg').textContent = '✖ ' + textoError(r && r.error);
    });
  });


  /* ---------------- v4.1.0: registro de asistencia a ensayos (por la propia persona) ---------------- */
  /* ---- v4.9.0: el ensayo se maneja con la misma figura que un evento, en verde y con acceso a su material ---- */
  const hhmm = x => { x = String(x || ''); return x.length > 10 ? x.slice(11, 16) : x; };
  const fmtCorto = x => { x = String(x || ''); return x.length >= 16 ? fmtFechaHora(x.slice(0, 10), x.slice(11, 16)) : x; };
  function textoRegistro(e) {
    if (e.ventana === 'abierta') return 'Registro de asistencia ABIERTO hasta las ' + hhmm(e.cierra);
    if (e.ventana === 'antes') return 'Registro de asistencia (marcar que participas): abre a las ' + hhmm(e.abre) + ' y cierra a las ' + hhmm(e.cierra);
    if (e.ventana === 'cerrada') return 'Registro de asistencia cerrado';
    return 'La asistencia la marca quien programa';
  }
  function textoEstadoEnsayo(e) {
    if (e.miEstado) return 'Tu asistencia quedó registrada: ' + e.miEstado;
    if (e.convocado) return 'Asistencia previa confirmada' + (e.respondioEn ? ' el ' + fmtCorto(e.respondioEn) : '');
    if (e.miRespuesta === 'Cancelado') return 'Cancelaste tu asistencia' + (e.respondioEn ? ' el ' + fmtCorto(e.respondioEn) : '');
    return e.puedeConfirmar ? 'Falta tu confirmación de asistencia' : 'No estás convocado a este ensayo';
  }
  function accionesEnsayo(e) {
    const id = esc(e.idEvento), partes = [];
    if (e.miEstado) return '<span class="chip ' + (e.miEstado === 'Asistió' ? 'ok' : e.miEstado === 'Faltó' ? 'no' : 'pend') + '">Asistencia: ' + esc(e.miEstado) + '</span>';
    if (e.convocado) partes.push('<span class="chip ok">✔ Confirmada' + (e.respondioEn ? ' · ' + esc(fmtCorto(e.respondioEn)) : '') + '</span>');
    else if (e.miRespuesta === 'Cancelado') partes.push('<span class="chip no">Cancelaste' + (e.respondioEn ? ' · ' + esc(fmtCorto(e.respondioEn)) : '') + '</span>');
    if (e.ventana === 'abierta' && (e.convocado || e.puedeConfirmar)) partes.push('<button class="btn-accent btn-small" data-ens-checkin="' + esc(e.idSesion) + '" data-ev="' + id + '" type="button">📍 Registrar mi asistencia</button>');
    if (e.ventana !== 'cerrada') {
      if (e.convocado) partes.push('<button class="btn-secondary btn-small" data-ens-canc="' + id + '" type="button">Cancelar mi asistencia</button>');
      else if (e.puedeConfirmar) partes.push('<button class="btn-accent btn-small" data-ens-conf="' + id + '" type="button">✔ Confirmar mi asistencia</button>');
    }
    return partes.join(' ');
  }
  function filaEnsayo(e, hoy, conEvento) {
    if (!e.actividad) return filaEnsayoSesion(e, hoy, conEvento);
    const cuando = fmtFechaHora(e.fecha, e.hora + (e.horaFin ? '–' + e.horaFin : ''));
    const ver = conEvento ? '<button class="btn-secondary btn-small" data-ens-ver="' + esc(e.idEvento) + '" data-nombre="' + esc(e.nombreEvento) + '" type="button">Ver ensayo y material</button>' : '';
    return '<div class="fila fila-ens" style="display:block;"><span class="nombre" style="display:block;">🎼 ' + esc(e.nombreEvento) + ' · ' + esc(cuando) + (e.lugar ? '<span class="meta">' + esc(e.lugar) + '</span>' : '') +
      '<span class="meta">' + esc(textoRegistro(e)) + '</span></span><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' + accionesEnsayo(e) + ver + '</div></div>';
  }
  function pintarHeroEnsayo(e) {
    const h = $('ini-hero-ens'); if (!h) return; h.classList.toggle('oculto', !e); if (!e) return;
    $('ini-en-nombre').textContent = e.nombreEvento;
    $('ini-en-detalle').innerHTML = esc(fmtFechaHora(e.fecha, e.hora + (e.horaFin ? '–' + e.horaFin : '')) + (e.lugar ? ' · ' + e.lugar : '')) + '<br>' + esc(textoEstadoEnsayo(e)) + '<br><span style="font-size:12.5px;">' + esc(textoRegistro(e)) + '</span>';
    $('ini-en-botones').innerHTML = '<button class="btn-secondary" data-ens-ver="' + esc(e.idEvento) + '" data-nombre="' + esc(e.nombreEvento) + '" type="button">📖 Ver ensayo y material</button>' + (GUIA_ACTIVA ? '<button class="btn-primary" data-guia-abrir="' + esc(e.idEvento) + '" type="button">🧭 Guía de preparación</button>' : '') + accionesEnsayo(e);
  }
  async function refrescarListaEnsayos() { if (!$('vista-eventos').classList.contains('oculto') && claseVista === 'Ensayo') await cargarEventos('Ensayo'); }
  function filaEnsayoSesion(e, hoy, conEvento) {
    const cuando = fmtFechaHora(e.fecha, e.hora + (e.horaFin ? '–' + e.horaFin : ''));
    let acc;
    const abre = e.abre ? (e.abre.slice(0, 10) === e.fecha ? e.abre.slice(11) : fmtFechaHora(e.abre.slice(0, 10), e.abre.slice(11))) : '';
    const btnConf = '<button class="btn-accent btn-small" data-ens-conf="' + esc(e.idEvento) + '" type="button">✔ Confirmar mi asistencia</button>';
    const btnCanc = ' <button class="btn-secondary btn-small" data-ens-canc="' + esc(e.idEvento) + '" type="button">Cancelar</button>';
    if (e.miEstado) acc = '<span class="chip ' + (e.miEstado === 'Asistió' ? 'ok' : e.miEstado === 'Faltó' ? 'no' : 'pend') + '">' + esc(e.miEstado) + '</span>';
    else if (!e.convocado && e.actividad && e.puedeConfirmar && e.ventana === 'abierta') acc = '<button class="btn-accent btn-small" data-ens-checkin="' + esc(e.idSesion) + '" data-ev="' + esc(e.idEvento) + '" type="button">📍 Registrar mi asistencia</button>';
    else if (!e.convocado) acc = e.actividad && e.puedeConfirmar ? btnConf : '<span class="meta" style="font-size:12px;color:var(--mu);">' + (e.actividad ? 'No estás convocado a este ensayo' : 'Confirma tu participación en el evento para registrar tu asistencia') + '</span>';
    else if (e.ventana === 'abierta') acc = '<button class="btn-accent btn-small" data-ens-checkin="' + esc(e.idSesion) + '" data-ev="' + esc(e.idEvento) + '" type="button">📍 Registrar mi asistencia</button>';
    else if (e.ventana === 'antes') acc = (e.actividad ? '<span class="chip ok">Confirmada</span> ' : '') + '<span class="chip">Registro abre ' + esc(abre) + '</span>' + (e.actividad ? btnCanc : '');
    else if (e.ventana === 'cerrada') acc = '<span class="chip pend">Registro cerrado</span>';
    else acc = '<span class="chip">Lo marca quien programa</span>';
    const titulo = e.actividad ? '🎼 ' + esc(e.nombreEvento) : (conEvento ? esc(e.nombreEvento) + ' · ' : '') + 'Ensayo';
    return '<div class="fila" style="display:block;"><span class="nombre" style="display:block;">' + titulo + ' · ' + esc(cuando) + (e.lugar || e.nota ? '<span class="meta">' + esc([e.lugar, e.nota].filter(Boolean).join(' · ')) + '</span>' : '') + '</span><div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' + acc + '</div></div>';
  }
  async function cargarEnsayosMios(idEvento) {
    const cont = $('panel-ensayos-mios'); cont.innerHTML = '';
    const r = await api('mis_ensayos', { idEvento: idEvento }); if (!r || !r.ok || !r.ensayos.length) return;
    cont.innerHTML = '<div class="grupo"><label>' + (esEnsVista() ? 'Mi asistencia al ensayo' : 'Ensayos programados') + '</label>' + r.ensayos.map(e => filaEnsayo(e, r.hoy, false)).join('') +
      '<div class="aviso">El <b>registro de asistencia</b> (marcar que participas) se abre a la hora de inicio y dura ' + r.minDespues + ' minutos.</div></div>';
  }
  function pintarEnsayosInicio(r) {
    const c = $('ini-ensayos'); if (!c) return;
    const todos = r && r.ok ? r.ensayos.filter(e => e.ventana !== 'cerrada' || e.fecha >= r.hoy) : [];
    const heroE = todos.filter(e => e.actividad && e.ventana !== 'cerrada')[0] || null; pintarHeroEnsayo(heroE);
    const lista = todos.filter(e => e !== heroE).slice(0, 3);
    c.classList.toggle('oculto', !lista.length);
    c.innerHTML = lista.length ? '<b>' + (heroE ? 'Otros ensayos' : 'Próximos ensayos') + '</b>' + lista.map(e => filaEnsayo(e, r.hoy, true)).join('') : '';
  }

  /* ---------------- v4.3.0: QR de la red Wi-Fi ---------------- */
  let qrUrl = '';
  async function cargarQR() {
    const r = await api('qr_red_obtener');
    $('qr-admin').classList.toggle('oculto', !permisos.usuarios);
    $('qr-msg').textContent = '';
    if (qrUrl) { try { URL.revokeObjectURL(qrUrl); } catch (e) { } qrUrl = ''; }
    if (!r || !r.ok) $('qr-visor').innerHTML = '<div class="aviso">✖ ' + esc(textoError(r && r.error)) + '</div>';
    else if (!r.hay) $('qr-visor').innerHTML = '<div class="aviso">' + (r.error ? 'El QR publicado ya no está disponible en Drive. ' : 'Todavía no hay un QR publicado. ') + (permisos.usuarios ? 'Publica uno abajo.' : 'El administrador lo publicará aquí.') + '</div>';
    else {
      qrUrl = URL.createObjectURL(new Blob([aBytes(r.base64)], { type: r.tipo || 'image/png' }));
      $('qr-visor').innerHTML = (r.red ? '<div style="font-size:18px;font-weight:700;margin:6px 0;">Red: ' + esc(r.red) + '</div>' : '') +
        '<img id="qr-img" src="' + qrUrl + '" alt="QR de la red Wi-Fi" style="display:block;width:min(100%,380px);margin:8px auto;background:#fff;padding:10px;border-radius:12px;cursor:zoom-in;">' +
        (r.nota ? '<div class="aviso">' + esc(r.nota) + '</div>' : '') +
        '<div class="meta" style="font-size:12px;color:var(--mu);text-align:center;">Publicado el ' + esc(String(r.actualizado).slice(0, 10)) + '</div>';
    }
    mostrarVista('vista-qr');
  }
  async function subirQR() {
    const f = $('qr-archivo').files && $('qr-archivo').files[0];
    if (!f) { $('qr-msg').textContent = 'Elige primero la imagen del QR.'; return; }
    $('qr-msg').textContent = 'Preparando imagen…';
    let p; try { p = await prepararImagen(f); } catch (e) { $('qr-msg').textContent = '✖ ' + e.message; return; }
    $('qr-msg').textContent = 'Publicando…';
    const r = await api('qr_red_subir', { base64: await blobBase64(p.blob), red: $('qr-red').value.trim(), nota: $('qr-nota').value.trim() });
    if (r && r.ok) { $('qr-archivo').value = ''; $('qr-red').value = ''; $('qr-nota').value = ''; await cargarQR(); $('qr-msg').textContent = '✅ ' + r.mensaje; }
    else $('qr-msg').textContent = '✖ ' + textoError(r && r.error);
  }
  async function quitarQR() {
    if (!confirm('¿Retirar el QR actual? Los integrantes dejarán de verlo.')) return;
    const r = await api('qr_red_quitar');
    if (r && r.ok) { await cargarQR(); $('qr-msg').textContent = '✅ ' + r.mensaje; } else $('qr-msg').textContent = '✖ ' + textoError(r && r.error);
  }

  /* ---------------- v4.1.0: reportes, ideas y solicitudes ---------------- */
  const ESTADOS_REP = ['Nuevo', 'Recibido', 'En revisión', 'Resuelto', 'Descartado'];
  async function actualizarInsigniaOpinion() {          // señal visible mientras haya reportes sin atender (solo administradores y programadores)
    const ins = $('ins-opinion'), tab = document.querySelector('#tabbar .tab[data-tab="mas"]');
    let n = 0;
    if (permisos.reportes) { const r = await api('reportes_pendientes'); n = r && r.ok ? r.pendientes : 0; }
    ins.textContent = n; ins.classList.toggle('oculto', !n); ins.setAttribute('aria-label', n + ' reportes sin atender');
    let pt = tab.querySelector('.punto'); if (n && !pt) { pt = document.createElement('i'); pt.className = 'punto'; tab.appendChild(pt); } if (!n && pt) pt.remove();
  }
  async function cargarReportes() {
    const m = await api('reportes_mios');
    $('rp-mios').innerHTML = m && m.ok ? (m.reportes.length ? m.reportes.map(x => '<div class="fila" style="display:block;"><b>' + esc(x.tipo === 'Falla o error' ? 'Fallo' : x.tipo) + ' · ' + esc(x.asunto) + '</b> <span class="chip">' + esc(x.estado) + '</span>' +
      '<div class="meta" style="font-size:12px;color:var(--mu);">' + esc(String(x.fecha).slice(0, 10)) + ' · ' + esc(x.seccion) + '</div>' + (x.respuesta ? '<div class="aviso">Respuesta: ' + esc(x.respuesta) + '</div>' : '') + '</div>').join('') : '<div class="aviso">Aún no has enviado reportes.</div>') : '<div class="aviso">No se pudieron cargar tus reportes.</div>';
    $('rp-admin').classList.toggle('oculto', !permisos.reportes);
    if (permisos.reportes) await cargarReportesAdmin();
    mostrarVista('vista-reportes');
  }
  async function cargarReportesAdmin() {
    const r = await api('reportes_listar', { estado: $('rp-filtro').value });
    if (!r || !r.ok) { $('rp-lista').innerHTML = '<div class="aviso">' + esc(textoError(r && r.error)) + '</div>'; return; }
    mostrarTablero('opinion', {}, 'tb-opinion');
    $('rp-lista').innerHTML = '<div class="aviso">Total ' + r.total + ' · ' + ESTADOS_REP.map(e => e + ': ' + (r.cuenta[e] || 0)).join(' · ') + '</div>' +
      (r.reportes.map(x => '<div class="grupo"><b>' + esc(x.tipo) + ' · ' + esc(x.asunto) + '</b>' +
        '<div class="meta" style="font-size:12px;color:var(--mu);">' + esc(x.nombre) + ' · ' + esc(x.correo) + ' · ' + esc(String(x.fecha).slice(0, 16)) + ' · ' + esc(x.seccion) + (x.contexto ? ' · ' + esc(x.contexto) : '') + '</div>' +
        '<div style="white-space:pre-wrap;margin:6px 0;">' + esc(x.detalle) + '</div>' + (x.historial ? '<details><summary>Historial de atención</summary><div class="meta" style="white-space:pre-wrap;font-size:12px;color:var(--mu);">' + esc(x.historial) + '</div></details>' : '') +
        '<select data-rp-est="' + esc(x.idReporte) + '">' + ESTADOS_REP.map(e => '<option' + (e === x.estado ? ' selected' : '') + '>' + e + '</option>').join('') + '</select>' +
        '<input type="text" data-rp-resp="' + esc(x.idReporte) + '" maxlength="600" placeholder="Respuesta para la persona (opcional)" value="' + esc(x.respuesta) + '">' +
        '<button class="btn-secondary btn-small" data-rp-guardar="' + esc(x.idReporte) + '" type="button">Guardar</button></div>').join('') || '<div class="aviso">No hay reportes.</div>');
  }
  async function guardarReporteAdmin(id) {
    const est = document.querySelector('select[data-rp-est="' + id + '"]'), resp = document.querySelector('input[data-rp-resp="' + id + '"]');
    const r = await api('reporte_gestionar', { idReporte: id, estado: est.value, respuesta: resp.value });
    if (r && r.ok) { await cargarReportesAdmin(); actualizarInsigniaOpinion(); $('rp-msg').textContent = '✔ Reporte actualizado.'; } else $('rp-msg').textContent = '✖ ' + textoError(r && r.error);
  }
  async function enviarReporte() {
    const r = await api('reporte_enviar', { tipo: $('rp-tipo').value, seccion: $('rp-seccion').value, asunto: $('rp-asunto').value, detalle: $('rp-detalle').value,
      contexto: (navigator.userAgent || '').slice(0, 120) + ' · ' + VERSION_SERVIDOR_ESPERADA + ' · ' + window.innerWidth + 'x' + window.innerHeight });
    if (r && r.ok) { $('rp-asunto').value = ''; $('rp-detalle').value = ''; await cargarReportes(); $('rp-msg').textContent = '✔ ' + r.mensaje; }
    else $('rp-msg').textContent = '✖ ' + textoError(r && r.error);
  }
  $('rp-filtro').onchange = () => conOcupado(cargarReportesAdmin);

  /* ---- Compartir el informe (imagen o PDF) ---- */
  async function compartirInforme(tipo) {
    if (!archivoInforme) return;
    const file = tipo === 'pdf' ? new File([bytesInforme], archivoInforme.pdfNombre, { type: 'application/pdf' }) : archivoInforme.png;
    const datos = { files: [file], title: 'Programa ' + (archivoInforme.nombre || '') };
    if (navigator.canShare && navigator.canShare(datos) && navigator.share) {
      try { await navigator.share(datos); $('inf-aviso').textContent = ''; } catch (e) { if (e && e.name !== 'AbortError') $('inf-aviso').textContent = 'No se pudo abrir el menú de compartir. Use «Guardar» y adjunte el archivo.'; }
    } else $('inf-aviso').textContent = 'Este navegador no permite compartir archivos directamente. Use «Guardar PDF» o «Guardar imagen» y adjúntelo en WhatsApp o en un correo.';
  }
  $('btn-inf-comp-pdf').onclick = () => compartirInforme('pdf'); $('btn-inf-comp-png').onclick = () => compartirInforme('png');

  /* ---------------- v3.16.0: teclado (Tab) ---------------- */
  // 1) Si un repintado hace perder el foco a quien navega con teclado, se devuelve al mismo control.
  let ultimaTecla = 0, claveFocoPrev = null;
  const cssAttr = k => 'data-' + k.replace(/[A-Z]/g, m => '-' + m.toLowerCase());
  function claveFoco(el) {
    if (!el || el === document.body || !el.tagName) return null;
    if (el.id) return '#' + el.id;
    let sel = el.tagName.toLowerCase();
    Object.keys(el.dataset || {}).forEach(k => { sel += '[' + cssAttr(k) + '="' + String(el.dataset[k]).replace(/"/g, '\\"') + '"]'; });
    const cont = el.parentElement && el.parentElement.closest('[id]');
    return (cont ? '#' + cont.id + ' ' : '') + sel;
  }
  document.addEventListener('keydown', () => { ultimaTecla = Date.now(); }, true);
  document.addEventListener('focusin', e => { claveFocoPrev = claveFoco(e.target); }, true);
  let obsPendiente = false;
  new MutationObserver(() => {
    if (obsPendiente) return; obsPendiente = true;
    requestAnimationFrame(() => {
      obsPendiente = false;
      const a = document.activeElement;
      if ((a && a !== document.body) || !claveFocoPrev || Date.now() - ultimaTecla > 4000) return;
      let el = null; try { el = document.querySelector(claveFocoPrev); } catch (e) {}
      if (el && !el.disabled && el.getBoundingClientRect().width > 0) el.focus({ preventScroll: false });
    });
  }).observe(document.body, { childList: true, subtree: true });
  // 2) Los diálogos (aviso de asistencia, informe, vista del programa, popup) retienen el foco: Tab y Shift+Tab giran dentro de ellos.
  function dialogoActivo() {
    return ['vista-pendiente', 'vista-informe', 'popup-inicio'].map($).filter(e => e && !e.classList.contains('oculto') && getComputedStyle(e).display !== 'none').pop() || null;
  }
  document.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const d = dialogoActivo(); if (!d) return;
    const f = Array.from(d.querySelectorAll('button,input,select,textarea,a[href],[tabindex]')).filter(x => !x.disabled && x.tabIndex >= 0 && x.getBoundingClientRect().width > 0);
    if (!f.length) return;
    const i = f.indexOf(document.activeElement);
    if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && (i < 0 || i === f.length - 1)) { e.preventDefault(); f[0].focus(); }
  });
  new MutationObserver(() => { const d = dialogoActivo(); if (d && !d.contains(document.activeElement)) { const b = d.querySelector('button:not([disabled]),input,select,textarea'); if (b) b.focus(); } })
    .observe(document.body, { attributes: true, subtree: true, attributeFilter: ['class'] });

  /* ---------------- v3.16.0: frecuencia de cantos y eliminación de eventos cumplidos ---------------- */
  const hoyLocal = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  let fq = null;
  const fechaCorta = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(f || ''); return m ? m[3] + '/' + m[2] + '/' + m[1].slice(2) : (f || ''); };
  function pintarFrecuencia() {
    if (!fq) return;
    const filtro = $('fq-filtro').value, q = clv($('fq-buscar').value);
    const filas = fq.cantos.filter(c => (filtro === 'usados' ? c.veces > 0 : filtro === 'sinusar' ? c.veces === 0 : true) && (!q || clv(c.titulo + ' ' + c.idCancion).indexOf(q) >= 0));
    const claseVeces = n => n === 0 ? 'fq-0' : n === 1 ? 'fq-1' : n === 2 ? 'fq-2' : 'fq-3';
    let h = '<table class="fq"><thead><tr><th class="fq-c1">Canto</th><th>Veces</th><th>Última vez</th>' +
      fq.eventos.map(e => '<th class="fq-ev' + (e.proximo ? ' fq-prox' : '') + '" title="' + esc(e.nombre + ' · ' + e.fecha + (e.origen === 'Historial' ? ' (evento ya eliminado)' : '')) + '"><span>' + esc(fechaCorta(e.fecha)) + '</span></th>').join('') + '</tr></thead><tbody>';
    filas.forEach(c => {
      h += '<tr><th class="fq-c1" scope="row">' + esc(c.titulo) + '</th><td class="' + claseVeces(c.veces) + '">' + c.veces + '</td><td>' + (c.ultima ? esc(fechaCorta(c.ultima)) : '—') + '</td>' +
        c.marcas.map((m, i) => '<td class="fq-m' + (m ? ' fq-si' + (fq.eventos[i].proximo ? ' fq-prox' : '') : '') + '">' + (m ? '●' : '') + '</td>').join('') + '</tr>';
    });
    $('fq-tabla').innerHTML = h + '</tbody></table>' + (filas.length ? '' : '<p class="aviso">Ningún canto coincide con el filtro.</p>');
  }
  async function abrirFrecuencia() {
    cerrarPanel(); log('Calculando la frecuencia de cantos…');
    const r = await api('informe_frecuencia', {});
    if (!r || !r.ok) { log('No se pudo generar el informe: ' + textoError(r && r.error)); return; }
    fq = r; const s = r.resumen;
    $('fq-resumen').innerHTML = 'Eventos considerados: <b>' + s.eventos + '</b> (' + s.eliminados + ' ya eliminados, conservados en el historial) · Cantos usados: <b>' + s.cantosUsados + '</b> · Sin programar nunca: <b>' + s.sinUsar + '</b>' +
      (s.masRepetidos.length ? '<br>Más repetidos: ' + s.masRepetidos.map(esc).join(', ') : '');
    pintarFrecuencia(); mostrarVista('vista-frecuencia'); mostrarTablero('frecuencia', {}, 'tb-frecuencia');
  }
  /* ---- Lista de asistencia en cuadrícula (v6.1.6): solo administrador y programador; una agrupación a la vez ---- */
  const LA = { mod: '', sesiones: [], personas: [], orig: {}, cur: {}, origX: {}, curX: {}, hayMas: false };
  const laKey = (j, cr) => j + '|' + cr;
  // v6.3.1: a qué grupo corresponde la fecha (Todos = W1 + W2); en agrupaciones (coros) no aplica
  const LA_ALC = { 'Todos': 'W1 + W2', 'Worship 1': 'W1', 'Worship 2': 'W2', 'Worship 3': 'W3' };
  const laAlcanceHtml = s => (LA.mod === 'Worship' && LA_ALC[s.alc]) ? '<div class="alc' + (s.alc === 'Todos' ? ' amb' : '') + '" title="Esta fecha corresponde a: ' + esc(s.alc === 'Todos' ? 'Worship 1 y Worship 2' : s.alc) + '">' + LA_ALC[s.alc] + '</div>' : '';
  const laCambios = () => Object.keys(LA.cur).filter(k => LA.cur[k] !== LA.orig[k]).concat(Object.keys(LA.curX).filter(k => LA.curX[k] !== LA.origX[k] && LA.cur[k] === LA.orig[k]));
  function laPintarBarra() {
    const n = laCambios().length; $('la-guardar').disabled = !n;
    $('la-cambios').textContent = n ? n + ' cambio' + (n > 1 ? 's' : '') + ' sin guardar' : '';
  }
  function laPintar() {
    const q = estNorm($('la-buscar').value).trim(), S = LA.sesiones;
    const P = LA.personas.filter(p => !q || estNorm(p.nombre + ' ' + p.correo).indexOf(q) >= 0);
    if (!S.length) { $('la-tabla').innerHTML = '<div class="aviso">No hay ensayos ni eventos realizados en este periodo para ' + esc(nombreMod(LA.mod)) + '.</div>'; laPintarBarra(); return; }
    let h = '<table class="la"><thead><tr><th class="nom">Persona</th>' + S.map((s, j) => '<th><div class="d">' + esc(fmtFechaHora(s.fecha).slice(0, 5)) + '</div>' + laAlcanceHtml(s) + (s.esp ? '<div class="sub"><span title="Se esperaba que asistiera">Esp.</span> <span title="Asistió (asistencia real)">Asist.</span></div>' : '') + '<div class="n" title="' + esc(s.nombre) + '">' + esc(s.nombre) + '</div><button type="button" class="col" data-la-col="' + j + '" title="Marcar a todos" aria-label="Marcar a todos">☑</button></th>').join('') + '</tr></thead><tbody>';
    P.forEach(p => {
      h += '<tr><td class="nom"><b title="' + esc(p.correo) + '">' + esc(p.nombre) + '</b><small>' + esc(p.funcion || '') + '</small></td>';
      S.forEach((s, j) => {
        const c = p.c[j], k = laKey(j, p.correo);
        if (!c) { h += '<td class="c nulo" title="No estaba convocado(a)">–</td>'; return; }
        if (c.x !== undefined) {        // evento: casilla «se esperaba» + casilla de asistencia
          h += '<td class="c dos' + (c.a ? ' auto' : '') + ((LA.cur[k] !== LA.orig[k] || LA.curX[k] !== LA.origX[k]) ? ' cambio' : '') + '"><label class="lx" title="Se esperaba que asistiera"><input type="checkbox" data-lx="' + j + '" data-cr="' + esc(p.correo) + '"' + (LA.curX[k] ? ' checked' : '') + ' aria-label="Se esperaba: ' + esc(p.nombre) + '"></label><label class="la2" title="' + (c.a ? 'Lo marcó la propia persona' : (c.p ? 'Marcado por ' + esc(c.p) : 'Asistió')) + '"><input type="checkbox" data-la="' + j + '" data-cr="' + esc(p.correo) + '"' + (LA.cur[k] ? ' checked' : '') + ' aria-label="Asistió: ' + esc(p.nombre) + ', ' + esc(fmtFechaHora(s.fecha)) + '"></label></td>';
          return;
        }
        h += '<td class="c' + (c.a ? ' auto' : '') + (LA.cur[k] !== LA.orig[k] ? ' cambio' : '') + '"><label title="' + (c.a ? 'Lo marcó la propia persona' : (c.p ? 'Marcado por ' + esc(c.p) : '')) + '"><input type="checkbox" data-la="' + j + '" data-cr="' + esc(p.correo) + '"' + (LA.cur[k] ? ' checked' : '') + ' aria-label="' + esc(p.nombre) + ', ' + esc(fmtFechaHora(s.fecha)) + '"></label></td>';
      });
      h += '</tr>';
    });
    h += '</tbody><tfoot><tr><td class="nom">Asistieron</td>' + S.map((s, j) => { let a = 0, n = 0; LA.personas.forEach(p => { const c = p.c[j]; if (!c) return; const k = laKey(j, p.correo); if (c.x !== undefined) { if (LA.curX[k]) { n++; if (LA.cur[k]) a++; } } else { n++; if (LA.cur[k]) a++; } }); return '<td title="' + (s.esp ? 'Asistieron / esperados' : '') + '">' + a + '/' + n + '</td>'; }).join('') + '</tr></tfoot></table>';
    $('la-tabla').innerHTML = h + (LA.hayMas ? '<div class="aviso">Se muestran los 12 ensayos más recientes del periodo. Reduzca el periodo para ver otros.</div>' : '');
    laPintarBarra();
  }
  async function laCargar(m) {
    LA.mod = m;
    const mods = window.__mods && window.__mods.length ? window.__mods : [MODULO];
    $('la-grupos').innerHTML = mods.length > 1 ? '<div class="la-seg">' + mods.map(x => '<button type="button" class="' + (x === m ? 'on' : 'btn-secondary') + '" data-la-grupo="' + esc(x) + '">' + esc(nombreMod(x)) + '</button>').join('') + '</div>' : '<div class="uno-grupo1"><b>' + esc(nombreMod(m)) + '</b></div>';
    $('la-tabla').innerHTML = '<i>Cargando ensayos…</i>';
    const r = await api('asistencia_grilla', { modulo: m, dias: Number($('la-dias').value) || 45 });
    if (LA.mod !== m) return;
    if (!r || !r.ok) { LA.sesiones = []; LA.personas = []; LA.orig = {}; LA.cur = {}; LA.origX = {}; LA.curX = {}; $('la-tabla').innerHTML = '<div class="aviso">' + esc(textoError(r && r.error)) + '</div>'; laPintarBarra(); return; }
    LA.sesiones = r.sesiones; LA.personas = r.personas; LA.hayMas = !!r.hayMas; LA.orig = {}; LA.cur = {}; LA.origX = {}; LA.curX = {};
    r.personas.forEach(p => p.c.forEach((c, j) => { if (c) { const v = c.e === 'Asistió', k = laKey(j, p.correo); LA.orig[k] = v; LA.cur[k] = v; if (c.x !== undefined) { LA.origX[k] = !!c.x; LA.curX[k] = !!c.x; } } }));
    laPintar();
  }
  async function abrirListaAsistencia() {
    mostrarVista('vista-lista-asist');
    const mods = window.__mods && window.__mods.length ? window.__mods : [MODULO];
    await laCargar(mods.indexOf(LA.mod) >= 0 ? LA.mod : (mods.indexOf(MODULO) >= 0 ? MODULO : mods[0]));
  }
  async function laGuardar() {
    const marcas = laCambios().map(k => { const j = Number(k.split('|')[0]), cr = k.slice(k.indexOf('|') + 1), s = LA.sesiones[j]; const m = { idEvento: s.idEvento, idSesion: s.idSesion, correo: cr, estado: LA.cur[k] ? 'Asistió' : '' }; if (s.esp && k in LA.curX) m.esperado = LA.curX[k] ? 'Sí' : 'No'; return m; });
    if (!marcas.length) return;
    const r = await api('asistencia_grilla_guardar', { modulo: LA.mod, marcas: marcas });
    if (r && r.ok) log('Asistencia guardada: ' + r.guardados + ' cambio(s).');
    else if (r && r.error === 'GUARDADO_PARCIAL') alert('Se guardaron ' + r.guardados + ' cambio(s), pero ' + r.fallos.length + ' ensayo(s) no se pudieron guardar (' + r.fallos.map(f => textoError(f.error)).join('; ') + '). Se recarga la lista para que vea lo que quedó.');
    else alert('No se pudo guardar: ' + textoError(r && r.error));
    await laCargar(LA.mod);
  }
  const laOcupado = async fn => { await conOcupado(fn); laPintarBarra(); };      // conOcupado restaura los botones al terminar: se recalcula «Guardar» según los cambios reales
  $('btn-lista-asist').onclick = () => laOcupado(abrirListaAsistencia);
  $('la-guardar').onclick = () => laOcupado(laGuardar);
  $('la-buscar').addEventListener('input', laPintar);
  $('la-dias').onchange = () => { if (laCambios().length && !confirm('Hay cambios sin guardar. ¿Descartarlos?')) { return; } laOcupado(() => laCargar(LA.mod)); };
  $('vista-lista-asist').addEventListener('change', e => {
    const x = e.target.closest('input[data-lx]'), i = x || e.target.closest('input[data-la]'); if (!i) return;
    const k = laKey(x ? i.dataset.lx : i.dataset.la, i.dataset.cr);
    if (x) { LA.curX[k] = i.checked; if (i.checked === false && LA.cur[k]) { LA.cur[k] = false; } }
    else { LA.cur[k] = i.checked; if (i.checked && k in LA.curX && !LA.curX[k]) LA.curX[k] = true; }   // marcar asistencia implica que se esperaba; desmarcar «se esperaba» quita la asistencia
    if (k in LA.curX) { laPintar(); return; }
    i.closest('td').classList.toggle('cambio', LA.cur[k] !== LA.orig[k]); laPintarBarra();
  });
  $('vista-lista-asist').addEventListener('click', e => {
    const g = e.target.closest('[data-la-grupo]');
    if (g) { if (laCambios().length && !confirm('Hay cambios sin guardar. ¿Descartarlos?')) return; laOcupado(() => laCargar(g.dataset.laGrupo)); return; }
    const c = e.target.closest('[data-la-col]'); if (!c) return;
    const j = Number(c.dataset.laCol), cel = LA.personas.filter(p => p.c[j] && (p.c[j].x === undefined || LA.curX[laKey(j, p.correo)])), todos = cel.every(p => LA.cur[laKey(j, p.correo)]);
    cel.forEach(p => { LA.cur[laKey(j, p.correo)] = !todos; }); laPintar();
  });

  /* ---- Elenco del evento/ensayo (v6.1.7): checklist de integrantes (con su función y posición) + invitados escritos a mano.
   *      Es la fuente del programa, del informe y de la lista de asistencia. ---- */
  const EL = { idEvento: '', nombre: '', sel: {}, inv: [], orig: '', miembros: [], posiciones: [], confirmados: [], seq: 0, fn: 'Todos' };
  const EL_FUNCIONES = ['Cantante', 'Instrumentista', 'Otro'];
  const elOpts = v => EL_FUNCIONES.map(x => '<option' + (x === v ? ' selected' : '') + '>' + x + '</option>').join('');
  const elNuevoInv = o => Object.assign({ k: ++EL.seq, idFila: '', nombre: '', funcion: 'Cantante', posicion: '', observacion: '', otras: '' }, o || {});
  const elSnap = () => JSON.stringify({ s: Object.keys(EL.sel).sort().map(c => [c, EL.sel[c].idFila, EL.sel[c].funcion, EL.sel[c].posicion.trim(), EL.sel[c].observacion.trim(), (EL.sel[c].otras || '').trim()]),
    i: EL.inv.filter(g => g.nombre.trim()).map(g => [g.idFila, g.nombre.trim(), g.funcion, g.posicion.trim(), g.observacion.trim(), (g.otras || '').trim()]) });
  function elBarra() {
    const sucio = elSnap() !== EL.orig; $('el-guardar').disabled = !sucio; $('el-cambios').textContent = sucio ? 'Cambios sin guardar' : '';
    const filas = Object.keys(EL.sel).map(c => EL.sel[c]).concat(EL.inv.filter(g => g.nombre.trim())), c = fn => filas.filter(f => f.funcion === fn).length;
    $('el-resumen').innerHTML = 'En el elenco: <b>' + filas.length + '</b> · Cantantes <b>' + c('Cantante') + '</b> · Instrumentistas <b>' + c('Instrumentista') + '</b> · Otros <b>' + c('Otro') + '</b> · Invitados <b>' + EL.inv.filter(g => g.nombre.trim()).length + '</b>';
  }
  const elVisibles = () => { const q = estNorm($('el-buscar').value).trim(); return EL.miembros.filter(m => (EL.fn === 'Todos' || m.funcion === EL.fn) && (!q || estNorm(m.nombre + ' ' + m.posicion + ' ' + m.funcion).indexOf(q) >= 0)); };
  function elPintarLista() {
    const l = elVisibles(), arriba = $('el-lista').scrollTop;
    $('el-lista').innerHTML = l.length ? l.map(m => {
      const s = EL.sel[m.correo];
      return '<div class="el-m' + (s ? ' on' : '') + '"><label class="el-chk"><input type="checkbox" data-mc="' + esc(m.correo) + '"' + (s ? ' checked' : '') + '><span class="n">' + esc(m.nombre) + '</span><small>' + esc(m.funcion + (m.posicion ? ' · ' + m.posicion : '')) + '</small></label>' +
        (s ? '<div class="el-ed"><select data-mf="funcion" data-mc="' + esc(m.correo) + '" aria-label="Función en este evento">' + elOpts(s.funcion) + '</select><input data-mf="posicion" data-mc="' + esc(m.correo) + '" list="el-dl-pos" value="' + esc(s.posicion) + '" placeholder="Posición" aria-label="Posición en este evento" maxlength="60" autocomplete="off"><input data-mf="observacion" data-mc="' + esc(m.correo) + '" value="' + esc(s.observacion) + '" placeholder="Observación" aria-label="Observación" maxlength="120"><input data-mf="otras" data-mc="' + esc(m.correo) + '" list="el-dl-pos" value="' + esc(s.otras || '') + '" placeholder="También (otras funciones, separadas por ;)" aria-label="Otras funciones de esta persona" maxlength="100" autocomplete="off"></div>' : '') + '</div>';
    }).join('') : '<i class="el-vacio">Ningún integrante coincide.</i>';
    $('el-lista').scrollTop = arriba; elBarra();
  }
  function elPintarInv() {
    $('el-inv').innerHTML = EL.inv.map(g => '<div class="el-g" data-k="' + g.k + '"><input data-gf="nombre" value="' + esc(g.nombre) + '" placeholder="Nombre del invitado" aria-label="Nombre del invitado" maxlength="80" autocomplete="off"><select data-gf="funcion" aria-label="Función">' + elOpts(g.funcion) + '</select><input data-gf="posicion" list="el-dl-pos" value="' + esc(g.posicion) + '" placeholder="Posición (voz o instrumento)" aria-label="Posición" maxlength="60" autocomplete="off"><input data-gf="observacion" value="' + esc(g.observacion) + '" placeholder="Observación" aria-label="Observación" maxlength="120"><input data-gf="otras" value="' + esc(g.otras || '') + '" placeholder="También (otras funciones)" aria-label="Otras funciones" maxlength="100"><button type="button" data-g-del="' + g.k + '" aria-label="Quitar invitado" title="Quitar invitado">🗑</button></div>').join('') || '<i class="el-vacio">Sin invitados.</i>';
    elBarra();
  }
  async function abrirElenco(idEvento, nombre) {
    const r = await api('elenco_leer', { idEvento: idEvento });
    if (!r || !r.ok) { alert('No se pudo abrir el elenco: ' + textoError(r && r.error)); return; }
    EL.idEvento = idEvento; EL.nombre = r.evento.nombre || nombre || ''; EL.miembros = r.miembros; EL.posiciones = r.posiciones; EL.confirmados = r.confirmados; EL.sel = {}; EL.inv = []; EL.fn = 'Todos';
    const porCorreo = {}; EL.miembros.forEach(m => { porCorreo[m.correo] = m; });
    r.filas.forEach(f => { if (f.correo && porCorreo[f.correo]) EL.sel[f.correo] = { idFila: f.idFila, funcion: f.funcion, posicion: f.posicion, observacion: f.observacion, otras: f.otras || '' }; else EL.inv.push(elNuevoInv(f)); });
    EL.orig = elSnap();
    $('el-titulo').textContent = '📋 Elenco · ' + EL.nombre; $('el-sub').textContent = (r.evento.clase === 'Ensayo' ? 'Ensayo' : 'Evento') + ' del ' + fmtFechaHora(r.evento.fecha) + (r.filas.length ? '' : ' · aún sin listado: el programa usa lo confirmado');
    $('el-dl-pos').innerHTML = EL.posiciones.map(p => '<option value="' + esc(p) + '">').join('');
    $('el-buscar').value = ''; document.querySelectorAll('[data-elfn]').forEach(b => b.classList.toggle('on', b.dataset.elfn === 'Todos'));
    elPintarLista(); elPintarInv(); mostrarVista('vista-elenco');
  }
  async function elGuardar() {
    const invs = EL.inv.filter(g => g.nombre.trim()), nombresMiembros = {}; EL.miembros.forEach(m => { nombresMiembros[estNorm(m.nombre).trim()] = true; });
    const dupM = invs.filter(g => nombresMiembros[estNorm(g.nombre).trim()]); if (dupM.length) { alert('«' + dupM[0].nombre.trim() + '» ya está en la lista de integrantes: márquelo allí en vez de escribirlo como invitado.'); return; }
    const vistos = {}, dupI = invs.filter(g => { const k = estNorm(g.nombre).trim(); if (vistos[k]) return true; vistos[k] = true; return false; }); if (dupI.length) { alert('El invitado «' + dupI[0].nombre.trim() + '» está repetido.'); return; }
    const filas = EL.miembros.filter(m => EL.sel[m.correo]).map(m => { const s = EL.sel[m.correo]; return { idFila: s.idFila, nombre: m.nombre, correo: m.correo, funcion: s.funcion, posicion: s.posicion.trim(), observacion: s.observacion.trim(), otras: (s.otras || '').trim() }; })
      .concat(invs.map(g => ({ idFila: g.idFila, nombre: g.nombre.trim(), correo: '', funcion: g.funcion, posicion: g.posicion.trim(), observacion: g.observacion.trim(), otras: (g.otras || '').trim() })));
    const r = await api('elenco_guardar', { idEvento: EL.idEvento, filas: filas });
    if (!r || !r.ok) { alert('No se pudo guardar el elenco: ' + textoError(r && r.error)); return; }
    log('Elenco guardado: ' + r.guardados + ' persona(s)' + (r.usaListado ? '. El programa usa este listado.' : '. Listado vacío: el programa vuelve a usar lo confirmado.'));
    await abrirElenco(EL.idEvento, EL.nombre);
  }
  const elOcupado = async fn => { await conOcupado(fn); elBarra(); };
  const elMarcar = (m, on) => { if (!on) { delete EL.sel[m.correo]; return; } if (!EL.sel[m.correo]) EL.sel[m.correo] = { idFila: '', funcion: m.funcion, posicion: m.posicion || '', observacion: '', otras: '' }; };
  $('el-guardar').onclick = () => elOcupado(elGuardar);
  $('el-volver').onclick = () => { if (elSnap() !== EL.orig && !confirm('Hay cambios sin guardar en el elenco. ¿Salir sin guardar?')) return; conOcupado(() => verEvento(EL.idEvento, EL.nombre)); };
  $('el-traer').onclick = () => { let n = 0; EL.confirmados.forEach(c => { const m = EL.miembros.filter(x => x.correo === c.correo)[0]; if (m && !EL.sel[m.correo]) { EL.sel[m.correo] = { idFila: '', funcion: c.funcion, posicion: c.posicion || m.posicion || '', observacion: '', otras: '' }; n++; } }); elPintarLista(); log(n ? n + ' integrante(s) marcados desde lo confirmado.' : 'No hay confirmados nuevos para marcar.'); };
  $('el-vis-si').onclick = () => { elVisibles().forEach(m => elMarcar(m, true)); elPintarLista(); };
  $('el-vis-no').onclick = () => { elVisibles().forEach(m => elMarcar(m, false)); elPintarLista(); };
  $('el-buscar').addEventListener('input', elPintarLista);
  $('el-seg').addEventListener('click', e => { const b = e.target.closest('[data-elfn]'); if (!b) return; EL.fn = b.dataset.elfn; document.querySelectorAll('[data-elfn]').forEach(x => x.classList.toggle('on', x === b)); elPintarLista(); });
  $('el-lista').addEventListener('change', e => {
    const i = e.target; if (!i.dataset.mc) return; const m = EL.miembros.filter(x => x.correo === i.dataset.mc)[0]; if (!m) return;
    if (i.type === 'checkbox') { elMarcar(m, i.checked); elPintarLista(); }
    else if (i.dataset.mf && EL.sel[m.correo]) { EL.sel[m.correo][i.dataset.mf] = i.value; elBarra(); }
  });
  $('el-lista').addEventListener('input', e => { const i = e.target; if (i.dataset.mf && EL.sel[i.dataset.mc]) { EL.sel[i.dataset.mc][i.dataset.mf] = i.value; elBarra(); } });
  $('el-inv-add').onclick = () => { EL.inv.push(elNuevoInv()); elPintarInv(); const u = $('el-inv').querySelector('.el-g:last-child [data-gf="nombre"]'); if (u) u.focus(); };
  const elInv = e => { const i = e.target.closest('[data-gf]'); if (!i) return null; const g = EL.inv.filter(x => String(x.k) === i.closest('.el-g').dataset.k)[0]; if (g) { g[i.dataset.gf] = i.value; elBarra(); } return g; };
  $('el-inv').addEventListener('input', elInv); $('el-inv').addEventListener('change', elInv);
  $('el-inv').addEventListener('click', e => { const b = e.target.closest('[data-g-del]'); if (!b) return; EL.inv = EL.inv.filter(x => String(x.k) !== b.dataset.gDel); elPintarInv(); });
  $('panel-participacion').addEventListener('click', e => { if (e.target.closest('[data-elenco-abrir]') && part) conOcupado(() => abrirElenco(part.evento.idEvento, part.evento.nombre)); });

  $('btn-frecuencia').onclick = () => conOcupado(abrirFrecuencia);
  $('fq-filtro').onchange = pintarFrecuencia; $('fq-buscar').oninput = pintarFrecuencia;
  $('fq-csv').onclick = () => {
    if (!fq) return; const c = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const filas = [['Canto', 'ID', 'Veces', 'Primera vez', 'Última vez'].concat(fq.eventos.map(e => e.fecha + ' · ' + e.nombre)).map(c).join(';')];
    fq.cantos.forEach(k => filas.push([k.titulo, k.idCancion, k.veces, k.primera, k.ultima].concat(k.marcas.map(m => m ? 'X' : '')).map(c).join(';')));
    const blob = new Blob(['﻿' + filas.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    descargarBlob(blob, 'Frecuencia_de_cantos_' + hoyLocal() + '.csv'); log('Informe de frecuencia descargado (se abre con Excel).');
  };
  async function eliminarEventoUI(id, nombre, fecha) {
    if (!confirm('¿Eliminar definitivamente «' + nombre + '» (' + fecha + ')?\n\n• Se borran el evento, sus sets y su lista de cantos.\n• Los cantos programados QUEDAN en el historial y seguirán contando en el informe de frecuencia.\n• La asistencia registrada se conserva.\n\nEsta acción no se puede deshacer.')) return;
    const r = await api('evento_eliminar', { idEvento: id });
    if (r && r.ok) { log(r.mensaje); if (!$('vista-gestor-act').classList.contains('oculto')) await pintarGestorAct(); else await cargarEventos(); } else log('No se pudo eliminar: ' + textoError(r && r.error));
  }


  /* ---------------- Reordenar un evento guardado (admin y programador) ---------------- */
  let vistaEv = null;   // { idEvento, nombre, r, orden:[{set, ids:[...]}], modo }
  function pintarReorden() {
    const v = vistaEv; let html = '';
    v.orden.forEach((s, si) => {
      if (v.orden.length > 1) html += '<div class="set-titulo">' + esc(s.nombre) + '</div>';
      s.items.forEach((c, ci) => {
        html += '<div class="fila"><span class="nombre"><span class="pos-lista">' + (ci + 1) + '.</span>' + esc(c.titulo) +
          '<input type="text" class="nota-in" list="sugerencias-nota" maxlength="80" placeholder="Comentario" data-rnota="' + si + ':' + ci + '" value="' + esc(c.nota || '') + '" aria-label="Comentario del canto"></span>' +
          '<span class="mov"><button class="btn-secondary" data-rsubir="' + si + ':' + ci + '"' + (ci === 0 ? ' disabled' : '') + ' aria-label="Subir">▲</button>' +
          '<button class="btn-secondary" data-rbajar="' + si + ':' + ci + '"' + (ci === s.items.length - 1 ? ' disabled' : '') + ' aria-label="Bajar">▼</button></span></div>';
      });
    });
    $('lista-repertorio').innerHTML = html;
    $('acciones-evento').innerHTML = '<div class="botones"><button class="btn-primary btn-small" id="btn-guardar-orden">💾 Guardar orden</button>' +
      '<button class="btn-secondary btn-small" id="btn-cancelar-orden">Cancelar</button></div>';
  }
  function iniciarReorden() {
    const v = vistaEv;
    if (v.r.ocultas > 0 && !confirm(v.r.ocultas + ' canción(es) del evento no tienen recursos y no se muestran: se QUITARÁN al guardar. ¿Continuar?')) return;
    v.orden = (v.r.sets || []).filter(s => s.canciones.length).map(s => ({ idSet: s.idSet, nombre: s.nombreSet || ('Set ' + s.numeroSet), mensaje: s.mensajeSet || '', items: s.canciones.map(c => ({ idCancion: c.idCancion, titulo: c.titulo, nota: c.nota || '' })) }));
    pintarReorden();
  }
  async function guardarOrden() {
    const v = vistaEv, ev = v.r.evento;
    const sets = v.orden.map((s, i) => ({ idSet: s.idSet, numeroSet: i + 1, nombreSet: s.nombre, mensajeSet: s.mensaje, canciones: s.items.map(c => c.idCancion),
      notas: Object.fromEntries(s.items.filter(c => (c.nota || '').trim()).map(c => [c.idCancion, c.nota.trim()])) }));
    const r = await api('actualizar_evento', { idEvento: v.idEvento, estado: ev.estado || 'Programado', nombreEvento: ev.nombre, fechaEvento: ev.fecha, mensajeGeneral: ev.mensaje || '', sets: sets });
    if (r && r.ok) { log(r.mensaje || 'Orden guardado.'); alert('Orden guardado.'); await verEvento(v.idEvento, v.nombre); }
    else { log('No se guardó el orden: ' + textoError(r && r.error)); alert('No se pudo guardar: ' + textoError(r && r.error)); }
  }

  /* ---------------- Registro de usuarios (solo admin) ---------------- */
  function pintarRegistro(r, pend) {
    $('estado-registro').innerHTML = r.abierto
      ? '🔓 <b>ABIERTA</b> ' + (r.hastaCerrar ? 'hasta que usted la cierre' : 'hasta ' + esc(new Date(r.hasta).toLocaleString('es-CO')))
        + (r.abiertoPor ? ' (abierta por ' + esc(r.abiertoPor) + ')' : '')
      : '🔒 <b>CERRADA</b>: nadie nuevo puede registrarse.';
    $('enlace-registro').textContent = location.origin + location.pathname;
    $('contador-pendientes').textContent = '(' + pend.length + ')';
    $('lista-pendientes').innerHTML = pend.length
      ? pend.map(p => '<div class="fila"><span class="nombre">' + esc(p.nombre || p.correo) + '<span class="meta">' + esc(p.correo) + (p.fecha ? ' · ' + esc(p.fecha) : '') + '</span></span>' +
          '<span class="mov"><button class="btn-accent" data-activar="' + esc(p.correo) + '" title="Activar" aria-label="Activar">✓</button>' +
          '<button class="btn-danger" data-rechazar="' + esc(p.correo) + '" title="Rechazar" aria-label="Rechazar">✕</button></span></div>').join('')
      : '<p class="aviso">No hay solicitudes pendientes.</p>';
    $('btn-activar-todos').disabled = !pend.length; $('btn-activar-todos').dataset.prev = pend.length ? '' : '1';
  }
  async function cargarRegistro() {
    const r = await api('registro_estado'), l = await api('listar_pendientes');
    if (!r || !r.ok || !l || !l.ok) { log('No se pudo cargar el registro de usuarios: ' + textoError((r && r.error) || (l && l.error))); return; }
    pintarRegistro(r, l.pendientes || []);
    mostrarVista('vista-usuarios');
  }
  $('btn-actualizar-pendientes').onclick = () => conOcupado(cargarRegistro);
  $('btn-abrir-registro').onclick = () => conOcupado(async () => {
    const r = await api('registro_abrir', { horas: Number($('sel-horas').value) });
    log(r && r.ok ? r.mensaje : 'No se pudo abrir el registro: ' + textoError(r && r.error)); await cargarRegistro();
  });
  $('btn-cerrar-registro').onclick = () => conOcupado(async () => {
    const r = await api('registro_cerrar');
    log(r && r.ok ? r.mensaje : 'No se pudo cerrar el registro: ' + textoError(r && r.error)); await cargarRegistro();
  });
  $('btn-copiar-enlace').onclick = async () => {
    const url = location.origin + location.pathname;
    try { await navigator.clipboard.writeText(url); log('Enlace copiado.'); } catch (e) { prompt('Copie el enlace:', url); }
  };
  async function resolverUsuarios(accion, correos, todos) {
    const r = await api(accion, todos ? { todos: true } : { correos: correos });
    log(r && r.ok ? r.mensaje : 'No se pudo completar: ' + textoError(r && r.error)); await cargarRegistro();
  }
  $('btn-activar-todos').onclick = () => conOcupado(async () => {
    if (!confirm('¿Activar TODAS las solicitudes pendientes? Quedarán como usuarios sin cargo (solo ver y ensayar).')) return;
    await resolverUsuarios('activar_usuarios', [], true);
  });

  /* ---------------- Gestión de usuarios (administrador y programador) ---------------- */
  let guDatos = null, guDescarga = [];
  const guCargos = u => [u.adminGeneral && 'Admin. general', u.admin && 'Administrador', u.programador && 'Programador', u.editor && 'Editor'].filter(Boolean);
  function guInsignia(u) {
    const col = u.estado === 'Activo' ? '#276749' : u.estado === 'Pendiente' ? '#B7791F' : '#9B2C2C';
    return '<span class="gu-ins" style="background:' + col + '">' + esc(u.estado) + '</span>' +
      (guCargos(u).length ? guCargos(u).map(c => '<span class="gu-ins gu-cargo">' + esc(c) + '</span>').join('') : '<span class="gu-ins gu-cargo">Miembro</span>');
  }
  function guEditor(u, d) {
    const opt = (lista, v) => (lista.indexOf(v) < 0 && v ? [v].concat(lista) : lista).map(x => '<option' + (x === v ? ' selected' : '') + '>' + esc(x) + '</option>').join('');
    const clasif = esGrupo()
      ? '<label>Categoría vocal / función en este grupo</label><select data-gu="parte">' + opt(d.listas.partes, u.parte) + '</select>'
      : d.clasificacionDisponible
      ? '<label>Pertenencia (Worship / área)</label><select data-gu="worship">' + opt(d.listas.worship, u.worship) + '</select>' +
        '<label>Función musical</label><select data-gu="parte">' + opt(d.listas.partes, u.parte) + '</select>'
      : '<div class="aviso">La hoja Usuarios no tiene las columnas «Worship» y «Parte Usuario».</div>';
    if (!u.editable) return '<div class="aviso">' + (u.correo === d.yo.correo ? 'No puede modificar su propia cuenta.' : 'Solo un administrador puede modificar a un administrador.') + '</div>';
    const cargos = d.modoRol === 'unico'
      ? '<label>Nivel</label><select data-gu="nivel">' + ['Miembro', 'Editor', 'Programador', 'Administrador'].map(n =>
          '<option' + (n === u.nivel ? ' selected' : '') + (n === 'Administrador' && !d.yo.esAdmin ? ' disabled' : '') + '>' + n + '</option>').join('') + '</select>'
      : '<label>Cargos</label><div class="gu-cargos">' +
        [['admin', 'Administrador'], ['programador', 'Programador'], ['editor', 'Editor']].map(([k, n]) =>
          '<label class="gu-chk"><input type="checkbox" data-gu="' + k + '"' + (u[k] ? ' checked' : '') + (k === 'admin' && !d.yo.esAdmin ? ' disabled' : '') + '> ' + n + '</label>').join('') + '</div>';
    return '<label>Estado</label><select data-gu="estado">' + (d.estados.indexOf(u.estado) < 0 ? [u.estado].concat(d.estados) : d.estados).map(e => '<option' + (e === u.estado ? ' selected' : '') + '>' + esc(e) + '</option>').join('') + '</select>' +
      clasif + cargos + '<button class="btn-accent" data-gu-guardar="' + esc(u.correo) + '">💾 Guardar cambios</button>' +
      ((d.puedeAsignar || d.puedeConmutar) ? (d.grupos || []).filter(g => g.encendido || d.puedeConmutar).map(g => { const tiene = (u.modulos || []).indexOf(g.id) >= 0;
        return '<button class="btn-secondary btn-small" data-gu-acceso="' + esc(u.correo) + '" data-grupo="' + esc(g.id) + '" data-on="' + (tiene ? '0' : '1') + '" type="button" style="margin-top:6px;">' + (tiene ? 'Quitar acceso a ' : 'Dar acceso a ') + esc((g.icono || '') + ' ' + (g.nombre || g.id)) + '</button>'; }).join('') : '') +
      (permisos.usuarios ? '<button class="btn-secondary btn-small" data-gu-desc="' + esc(u.correo) + '" data-on="' + (guDescarga.indexOf(String(u.correo).toLowerCase()) >= 0 ? '0' : '1') + '" type="button" style="margin-top:6px;">' + (guDescarga.indexOf(String(u.correo).toLowerCase()) >= 0 ? '⛔ Retirar permiso de descarga' : '⬇ Permitir descargar partituras y audios (con marca)') + '</button>' : '') +
      '<button class="btn-secondary btn-small" data-gu-quitar="' + esc(u.correo) + '" style="margin-top:6px;">Quitar de ' + esc(MODULO || 'este módulo') + '</button>' +
      (permisos.usuarios ? '<button class="btn-secondary btn-small" data-gu-correo="' + esc(u.correo) + '" type="button" style="margin-top:6px;" title="La persona pasa a usar otra cuenta de Google; se conservan su cuenta, permisos e historial.">✉ Cambiar correo</button>' : '') +
      (permisos.usuarios ? '<button class="btn-small" data-gu-eliminar="' + esc(u.correo) + '" type="button" style="margin-top:6px;border:1px solid #c0392b;color:#ff8a7a;background:transparent;" title="Borra la cuenta y sus autorizaciones. El historial se conserva.">🗑 Eliminar usuario</button>' : '');
  }
  async function cambiarCorreoUI(correo) {
    const u = (guDatos.usuarios || []).find(x => x.correo === correo); if (!u) return;
    const nuevo = prompt('Cambiar el correo de ' + (u.nombre || correo) + '\nCorreo actual: ' + correo + '\n\nEscriba el NUEVO correo (debe ser una cuenta de Google con la que la persona iniciará sesión):', ''); if (nuevo === null) return;
    const n = String(nuevo).trim().toLowerCase(); if (!n) return;
    if (!confirm('¿Cambiar el correo?\n\n' + correo + '  →  ' + n + '\n\nSe conservan la cuenta, los permisos y el historial. El correo anterior dejará de tener acceso y la persona debe iniciar sesión con el nuevo.')) return;
    const r = await api('usuarios_cambiar_correo', { correo: correo, nuevoCorreo: n, confirmar: n });
    if (r && r.ok) { log(r.mensaje || 'Correo cambiado.'); alert(r.mensaje || 'Correo cambiado.'); await cargarGestion(); }
    else { const m = ERRORES[r && r.error] || textoError(r && r.error); log('No se cambió el correo: ' + m); alert('No se cambió el correo: ' + m); }
  }
  async function eliminarUsuarioUI(correo) {
    const u = (guDatos.usuarios || []).find(x => x.correo === correo); if (!u) return;
    if (!confirm('¿ELIMINAR a ' + (u.nombre || u.correo) + ' (' + u.correo + ')?\n\nSe borra su cuenta y sus permisos de descarga/estudio. Su historial (asistencias, participación) se conserva.\nNo se puede deshacer; para solo suspenderla use el estado «Inactivo».')) return;
    const c = prompt('Para confirmar, escriba el correo de la persona:\n' + u.correo, ''); if (c === null) return;
    const r = await api('usuarios_eliminar', { correo: correo, confirmar: String(c).trim() });
    if (r && r.ok) { log(r.mensaje || 'Usuario eliminado.'); await cargarGestion(); }
    else { const m = ERRORES[r && r.error] || textoError(r && r.error); log('No se eliminó: ' + m); alert('No se eliminó: ' + m); }
  }
  function guAccesos(u, d) {
    const gr = d.grupos || []; if (!gr.length) return '';
    const mods = u.modulos || ['Worship'], puede = !!(d.puedeAsignar || d.puedeConmutar), w = mods.indexOf('Worship') >= 0;
    return '<span class="gu-acc" role="group" aria-label="Accesos a agrupaciones"><button type="button" disabled class="' + (w ? 'si' : '') + '" title="Worship">Worship ' + (w ? '✔' : '—') + '</button>' + gr.map(g => {
      const t = mods.indexOf(g.id) >= 0, nom = g.pref || g.id, ok = puede && (g.encendido || d.puedeConmutar);
      return '<button type="button" class="' + (t ? 'si' : '') + '" data-gu-acceso="' + esc(u.correo) + '" data-grupo="' + esc(g.id) + '" data-on="' + (t ? '0' : '1') + '" data-rapido="1"' + (ok ? '' : ' disabled') + ' aria-pressed="' + (t ? 'true' : 'false') + '" title="' + (t ? 'Quitar acceso a ' : 'Dar acceso a ') + esc(g.nombre || g.id) + (g.encendido ? '' : ' (apagado)') + '">' + esc(nom) + ' ' + (t ? '✔' : '＋') + '</button>'; }).join('') + '</span>';
  }
  function pintarGestion() {
    const d = guDatos; if (!d) return;
    const q = ($('gu-buscar').value || '').trim().toLowerCase(), f = $('gu-filtro').value;
    const abiertos = new Set([...document.querySelectorAll('#gu-lista details[open]')].map(x => x.dataset.correo));
    const n = e => d.usuarios.filter(u => u.estado === e).length;
    $('gu-resumen').innerHTML = 'Usuarios: <b>' + d.usuarios.length + '</b> · Activos <b>' + n('Activo') + '</b> · Pendientes <b>' + n('Pendiente') + '</b> · Inactivos <b>' + n('Inactivo') + '</b>';
    const puedeAs = !!(d.puedeAsignar || d.puedeConmutar);
    $('gu-modulos').classList.toggle('oculto', !(puedeAs && d.grupos && d.grupos.length));
    $('gu-nuevo').classList.toggle('oculto', esGrupo() || !(d.grupos || []).some(g => g.encendido));     // v4.8.0: las agrupaciones no tienen alta aparte; el acceso se da persona por persona o en bloque desde esta lista     // con el Coro apagado, Worship se ve exactamente como antes
    $('gu-modulos').innerHTML = puedeAs && d.grupos ? '<b>Agrupaciones (Coros)</b>' + d.grupos.map(g =>
      '<div class="fila"><span class="nombre">' + esc((g.icono || '') + ' ' + (g.nombre || g.id)) + '<span class="meta">' + (g.encendido ? '🟢 Encendido: lo ven solo las personas habilitadas' : '🔴 Apagado: nadie lo ve') + (g.pref ? ' · prefijo de carpetas: ' + esc(g.pref) + ' - ' : '') + (g.carpetaConfigurada ? '' : ' · ⚠ falta la carpeta de Drive (propiedad CARPETA_CATALOGO_…)') + '</span></span>' +
      (d.puedeConmutar ? '<button class="' + (g.encendido ? 'btn-danger' : 'btn-accent') + ' btn-small" data-mod-sw="' + esc(g.id) + '" data-on="' + (g.encendido ? '0' : '1') + '" type="button">' + (g.encendido ? 'Apagar' : 'Encender') + '</button>' : '') +
        (puedeAs && (g.encendido || d.puedeConmutar) ? '<button class="btn-secondary btn-small" data-mod-masivo="' + esc(g.id) + '" type="button">Dar acceso a todos los activos</button>' : '') + '</div>').join('') +
      '<div class="aviso">Con una agrupación apagada, la aplicación funciona como siempre. El acceso se da solo desde esta lista: con los botones de cada persona (ADU ＋ / ✔) o con «Dar acceso a todos los activos». Una persona puede estar en Worship y en varias agrupaciones. Encender y apagar es exclusivo del administrador general.</div>' : '';
    const lista = d.usuarios.filter(u =>
      (!q || (u.nombre + ' ' + u.correo).toLowerCase().includes(q)) &&
      (!f || (f === '__cargo' ? guCargos(u).length > 0 : u.estado === f)));
    $('gu-n-parte').innerHTML = '<option value="">(sin definir)</option>' + (d.listas.partes || []).map(x => '<option>' + esc(x) + '</option>').join('');
    $('gu-lista').innerHTML = lista.length ? lista.map(u =>
      '<details class="gu-fila" data-correo="' + esc(u.correo) + '"' + (abiertos.has(u.correo) ? ' open' : '') + '><summary><span class="gu-quien">' +
      esc(u.nombre || u.correo) + '<span class="meta">' + esc(u.correo) + ' · ' + (esGrupo() ? '' : esc(u.worship || 'sin Worship') + ' · ') + esc(u.parte || 'sin función') + '</span>' + guAccesos(u, d) + '</span><span class="gu-ins-wrap">' + guInsignia(u) + '</span></summary>' +
      '<div class="gu-edit">' + guEditor(u, d) + '</div></details>').join('')
      : '<p class="aviso">Ningún usuario coincide con el filtro.</p>';
  }
  async function cargarGestion() {
    const r = await api('usuarios_listar');
    if (!r || !r.ok) {
      const e = r && r.error;
      const m = e === 'ESTRUCTURA_HOJA' ? 'No se reconocieron las columnas de la hoja Usuarios. Encabezados leídos: ' + (r.encabezados || []).join(' | ')
        : (ERRORES[e] || (e ? 'El servidor respondió «' + e + '». Si el módulo no está instalado en el servidor, publique UsuariosAdmin.gs.' : 'Sin respuesta del servidor.'));
      log('No se pudo cargar la gestión de usuarios: ' + m); alert('No se pudo cargar la gestión de usuarios:\n' + m); return;
    }
    if (permisos.usuarios) { const dl = await api('descarga_lista'); guDescarga = dl && dl.ok ? dl.autorizados : []; }
    guDatos = r; pintarGestion(); mostrarVista('vista-gestion');
  }
  async function guardarUsuario(correo, cont) {
    const u = guDatos.usuarios.find(x => x.correo === correo); if (!u) return;
    const cambios = {}, g = k => cont.querySelector('[data-gu="' + k + '"]');
    const est = g('estado').value; if (est !== u.estado) cambios.estado = est;
    const gw = g('worship'), gp = g('parte');
    if (gw && gw.value !== (u.worship || '')) cambios.worship = gw.value;
    if (gp && gp.value !== (u.parte || '')) cambios.parte = gp.value;
    if (guDatos.modoRol === 'unico') { const nv = g('nivel').value; if (nv !== u.nivel) cambios.nivel = nv; }
    else ['admin', 'programador', 'editor'].forEach(k => { const c = g(k); if (c && !c.disabled && c.checked !== !!u[k]) cambios[k] = c.checked; });
    if (!Object.keys(cambios).length) { log('No hay cambios que guardar.'); return; }
    const txt = Object.entries(cambios).map(([k, v]) => k + ': ' + (typeof v === 'boolean' ? (v ? 'Sí' : 'No') : v)).join(', ');
    if (!confirm('¿Guardar estos cambios para ' + (u.nombre || u.correo) + '?\n' + txt)) return;
    const r = await api('usuarios_modificar', { correo: correo, cambios: cambios });
    if (r && r.ok) { log(r.mensaje || 'Usuario actualizado.'); await cargarGestion(); }
    else { const m = ERRORES[r && r.error] || String((r && r.error) || 'Sin respuesta del servidor.'); log('No se guardó: ' + m); alert('No se guardó: ' + m); }
  }
  $('btn-usuarios').onclick = () => conOcupado(async () => { cerrarPanel(); log('Consultando usuarios…'); await cargarGestion(); });      // v6.1.4: un solo menú de Usuarios (pestañas Integrantes / Registro)
  document.addEventListener('click', e => { const b = e.target.closest('button[data-usr-tab]'); if (!b) return; conOcupado(b.dataset.usrTab === 'registro' ? cargarRegistro : cargarGestion); });
  $('btn-gu-actualizar').onclick = () => conOcupado(cargarGestion);
  $('gu-buscar').addEventListener('input', pintarGestion);
  $('gu-filtro').addEventListener('change', pintarGestion);
  $('gu-modulos').addEventListener('click', ev => {
    const ms = ev.target.closest('[data-mod-masivo]');
    if (ms) { conOcupado(async () => {
      if (!confirm('¿Dar acceso a ' + ms.dataset.modMasivo + ' a TODAS las personas con estado Activo?\nNo se quita a nadie. Después puede quitar el acceso a quien no corresponda en su fila.')) return;
      const r = await api('modulo_acceso_masivo', { grupo: ms.dataset.modMasivo });
      log(r && r.ok ? r.mensaje : 'No se pudo: ' + (ERRORES[r && r.error] || textoError(r && r.error))); if (r && r.ok) alert(r.mensaje); await cargarGestion(); }); return; }
    const sw = ev.target.closest('[data-mod-sw]');
    if (sw) { conOcupado(async () => {
      const on = sw.dataset.on === '1';
      if (!confirm(on ? '¿Encender ' + sw.dataset.modSw + '? Solo lo verán las personas habilitadas.' : '¿Apagar ' + sw.dataset.modSw + '? Nadie lo verá; sus datos se conservan.')) return;
      const r = await api(on ? 'modulo_encender' : 'modulo_apagar', { grupo: sw.dataset.modSw });
      log(r && r.ok ? r.mensaje : 'No se pudo: ' + (ERRORES[r && r.error] || textoError(r && r.error))); await cargarGestion(); }); return; }
  });
  $('gu-lista').addEventListener('click', ev => {
    const ac = ev.target.closest('[data-gu-acceso]');
    if (ac) { ev.preventDefault(); conOcupado(async () => {
      const on = ac.dataset.on === '1', rapido = !!ac.dataset.rapido;
      if (!on && rapido && !confirm('¿Quitar el acceso a ' + ac.dataset.grupo + ' a ' + ac.dataset.guAcceso + '?\nSu cuenta y sus otros accesos no se tocan.')) return;
      const parte = on && !rapido ? (prompt('Categoría o función en ' + ac.dataset.grupo + ' (opcional; ej. Soprano, Tenor, Pianista):', '') || '') : '';
      const r = await api('modulo_acceso', { grupo: ac.dataset.grupo, correo: ac.dataset.guAcceso, pertenece: on, parte: parte });
      log(r && r.ok ? (r.mensaje || 'Listo.') : 'No se pudo: ' + (ERRORES[r && r.error] || String((r && r.mensaje) || (r && r.error) || ''))); await cargarGestion(); }); return; }
    const dsc = ev.target.closest('[data-gu-desc]');
    if (dsc) { conOcupado(async () => { const r = await api('descarga_autorizar', { correo: dsc.dataset.guDesc, autorizado: dsc.dataset.on === '1' }); log(r && r.ok ? (r.autorizado ? 'Descarga autorizada.' : 'Permiso de descarga retirado.') : 'No se pudo: ' + textoError(r && r.error)); await cargarGestion(); }); return; }
    const cc = ev.target.closest('[data-gu-correo]');
    if (cc) { conOcupado(() => cambiarCorreoUI(cc.dataset.guCorreo)); return; }
    const el = ev.target.closest('[data-gu-eliminar]');
    if (el) { conOcupado(() => eliminarUsuarioUI(el.dataset.guEliminar)); return; }
    const q = ev.target.closest('[data-gu-quitar]');
    if (q) { conOcupado(() => cambiarMembresia(q.dataset.guQuitar, false)); return; }
    const b = ev.target.closest('[data-gu-guardar]'); if (!b) return;
    conOcupado(() => guardarUsuario(b.dataset.guGuardar, b.closest('.gu-edit')));
  });
  async function cambiarMembresia(correo, pertenece, extra) {
    if (!pertenece && !confirm('¿Quitar a ' + correo + ' del módulo ' + MODULO + '?\nSu cuenta y su otro módulo no se tocan.')) return;
    const r = await api('usuarios_modulo', Object.assign({ correo: correo, pertenece: pertenece }, extra || {}));
    if (r && r.ok) { log(r.mensaje || 'Listo.'); if ($('gu-n-correo')) $('gu-n-correo').value = ''; await cargarGestion(); }
    else { const m = ERRORES[r && r.error] || String((r && r.mensaje) || (r && r.error) || 'Sin respuesta del servidor.'); log('No se pudo: ' + m); alert('No se pudo: ' + m); }
  }
  $('btn-gu-agregar').onclick = () => conOcupado(() => cambiarMembresia(($('gu-n-correo').value || '').trim().toLowerCase(), true, { nombre: $('gu-n-nombre').value.trim(), parte: $('gu-n-parte').value }));

  /* ---------------- Publicidad: subir imágenes (arrastrar en PC; galería o archivos en celular y tableta) ---------------- */
  const PUB = { maxLado: 1600, tipos: ['image/png', 'image/jpeg', 'image/webp', 'image/gif'], directoHasta: 1.5 * 1024 * 1024, tope: 2.4 * 1024 * 1024, maxCola: 10 };
  let pubCola = [];   // { id, nombre, blob, tamano, url, estado: 'lista'|'subiendo'|'ok'|'error', msg }
  let pubSeq = 0;
  const kb = n => n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';

  function leerImagen(file) {
    return new Promise((res, rej) => {
      const url = URL.createObjectURL(file), im = new Image();
      im.onload = () => { URL.revokeObjectURL(url); res(im); };
      im.onerror = () => { URL.revokeObjectURL(url); rej(new Error('No se pudo leer la imagen. Si es una foto HEIC/HEIF, elíjala desde «Fotos» o conviértala a JPG.')); };
      im.src = url;
    });
  }
  function aBlob(canvas, calidad) { return new Promise(res => canvas.toBlob(res, 'image/jpeg', calidad)); }
  // Devuelve { blob, nombre }: la imagen original si ya es liviana; si no, una copia reducida en JPG.
  async function prepararImagen(file) {
    if (!/^image\//i.test(file.type || '')) throw new Error('No es una imagen.');
    const im = await leerImagen(file);   // comprueba que de verdad se pueda leer como imagen (un .png falso se rechaza aquí)
    if (PUB.tipos.indexOf(file.type) >= 0 && file.size <= PUB.directoHasta) return { blob: file, nombre: file.name };
    let lado = PUB.maxLado, calidad = 0.85, blob = null;
    for (let i = 0; i < 6; i++) {
      const k = Math.min(1, lado / Math.max(im.naturalWidth, im.naturalHeight));
      const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height);
      blob = await aBlob(c, calidad);
      if (blob && blob.size <= PUB.tope) break;
      calidad = Math.max(0.55, calidad - 0.1); lado = Math.round(lado * 0.8);
    }
    if (!blob || blob.size > PUB.tope) throw new Error('La imagen sigue siendo demasiado pesada (' + (blob ? kb(blob.size) : '?') + ').');
    return { blob: blob, nombre: file.name.replace(/\.[A-Za-z0-9]{1,5}$/, '') + '.jpg' };
  }
  function pintarCola() {
    $('pub-cola').innerHTML = pubCola.map(it => {
      const est = it.estado === 'ok' ? '<span class="pub-est pub-ok">✅ Subida</span>' : it.estado === 'subiendo' ? '<span class="pub-est">⏳ Subiendo…</span>'
        : it.estado === 'error' ? '<span class="pub-est pub-err">❌ ' + esc(it.msg || 'Error') + '</span>' : '<button class="btn-secondary btn-small" data-pub-quitar="' + it.id + '" aria-label="Quitar">✕</button>';
      return '<div class="pub-item"><img src="' + esc(it.url) + '" alt=""><div class="pub-info">' + esc(it.nombre) + '<span class="meta">' + kb(it.tamano) +
        (it.msg && it.estado === 'lista' ? ' · ' + esc(it.msg) : '') + '</span></div>' + est + '</div>';
    }).join('');
    const hay = pubCola.some(i => i.estado === 'lista' || i.estado === 'error');
    $('btn-pub-subir').disabled = !hay; $('btn-pub-subir').dataset.prev = hay ? '' : '1';
    $('btn-pub-limpiar').disabled = !pubCola.length; $('btn-pub-limpiar').dataset.prev = pubCola.length ? '' : '1';
  }
  function pubLiberar(it) { try { URL.revokeObjectURL(it.url); } catch (e) { } }
  async function pubAgregar(archivos) {
    const lista = Array.from(archivos || []);
    if (!lista.length) return;
    $('pub-titulo-zona').textContent = 'Preparando imágenes…';
    for (const f of lista) {
      if (pubCola.length >= PUB.maxCola) { log('Máximo ' + PUB.maxCola + ' imágenes por vez.'); break; }
      try {
        const p = await prepararImagen(f);
        const msg = p.blob.size < f.size ? 'reducida de ' + kb(f.size) : '';
        pubCola.push({ id: ++pubSeq, nombre: p.nombre, blob: p.blob, tamano: p.blob.size, url: URL.createObjectURL(p.blob), estado: 'lista', msg: msg });
      } catch (e) { log('No se agregó «' + f.name + '»: ' + e.message); alert('No se agregó «' + f.name + '»:\n' + e.message); }
    }
    $('pub-titulo-zona').textContent = 'Arrastre las imágenes aquí';
    pintarCola();
  }
  function blobBase64(blob) {
    return new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(',')[1] || ''); fr.onerror = () => rej(new Error('No se pudo leer el archivo.')); fr.readAsDataURL(blob); });
  }
  async function pubSubir() {
    let ok = 0, mal = 0;
    for (const it of pubCola.filter(i => i.estado === 'lista' || i.estado === 'error')) {
      it.estado = 'subiendo'; it.msg = ''; pintarCola();
      try {
        const r = await api('publicidad_subir', { nombre: it.nombre, tipo: it.blob.type, base64: await blobBase64(it.blob) });
        if (r && r.ok) { it.estado = 'ok'; ok++; log(r.mensaje || 'Imagen subida.'); }
        else { it.estado = 'error'; it.msg = ERRORES[r && r.error] || String((r && r.error) || 'Sin respuesta del servidor'); mal++; }
      } catch (e) { it.estado = 'error'; it.msg = e.message; mal++; }
      pintarCola();
    }
    log('Publicidad: ' + ok + ' imagen(es) subida(s)' + (mal ? ', ' + mal + ' con error.' : '.'));
    await cargarListaPublicidad();
  }
  function pintarListaPublicidad(r) {
    $('pub-total').textContent = '(' + (r.total || 0) + ')';
    $('pub-lista').innerHTML = (r.imagenes || []).length ? r.imagenes.map(i =>
      '<div class="fila"><span class="nombre">' + esc(i.nombre) + '<span class="meta">' + esc(new Date(i.fecha).toLocaleString('es-CO')) + ' · ' + kb(i.tamano) + '</span></span>' +
      (i.enPopup ? '<span class="pub-popup">En el mensaje de bienvenida</span>' : '') +
      '<button class="btn-danger btn-small" type="button" data-pub-desc="' + esc(i.id) + '" data-nombre="' + esc(i.nombre) + '">Descartar</button></div>').join('')
      : '<p class="aviso">La carpeta no tiene imágenes todavía.</p>';
    if ((r.descartadas || []).length) $('pub-lista').insertAdjacentHTML('beforeend', '<div class="set-titulo">Descartadas (no se muestran)</div>' + r.descartadas.map(i =>
      '<div class="fila"><span class="nombre">' + esc(i.nombre) + '<span class="meta">' + esc(new Date(i.fecha).toLocaleString('es-CO')) + ' · ' + kb(i.tamano) + '</span></span><button class="btn-secondary btn-small" type="button" data-pub-rest="' + esc(i.id) + '">Restaurar</button></div>').join(''));
  }
  async function cargarListaPublicidad() {
    const r = await api('publicidad_listar');
    if (r && r.ok) { pintarListaPublicidad(r); return true; }
    const m = ERRORES[r && r.error] || (r && r.error ? 'El servidor respondió «' + r.error + '». Si dice ACCION_DESCONOCIDA, publique la nueva versión de Código.gs.' : 'Sin respuesta del servidor.');
    $('pub-lista').innerHTML = '<p class="aviso">No se pudo leer la carpeta: ' + esc(m) + '</p>'; log('Publicidad: ' + m); return false;
  }
  $('btn-publicidad').onclick = () => conOcupado(async () => { cerrarPanel(); mostrarVista('vista-publicidad'); pintarCola(); await cargarListaPublicidad(); });
  $('pub-archivo').addEventListener('change', async ev => { const f = ev.target.files; await pubAgregar(f); ev.target.value = ''; });
  const zonaPub = $('pub-zona');
  ['dragenter', 'dragover'].forEach(n => zonaPub.addEventListener(n, ev => { ev.preventDefault(); zonaPub.classList.add('arrastrando'); }));
  ['dragleave', 'drop'].forEach(n => zonaPub.addEventListener(n, ev => { ev.preventDefault(); zonaPub.classList.remove('arrastrando'); }));
  zonaPub.addEventListener('drop', ev => { pubAgregar(ev.dataTransfer && ev.dataTransfer.files); });
  // si se suelta una imagen fuera del recuadro, el navegador no debe abrirla y sacar al usuario de la página
  ['dragover', 'drop'].forEach(n => window.addEventListener(n, ev => { if (!$('vista-publicidad').classList.contains('oculto') && !zonaPub.contains(ev.target)) ev.preventDefault(); }));
  $('btn-pub-subir').onclick = () => conOcupado(pubSubir);
  $('btn-pub-limpiar').onclick = () => { pubCola.forEach(pubLiberar); pubCola = []; pintarCola(); };
  $('btn-pub-actualizar').onclick = () => conOcupado(cargarListaPublicidad);
  $('pub-lista').addEventListener('click', ev => {      // v6.2.0: descartar (reversible) una imagen de publicidad que ya no debe verse
    const d = ev.target.closest('[data-pub-desc]'), r2 = ev.target.closest('[data-pub-rest]'); if (!d && !r2) return;
    if (d && !confirm('¿Descartar la imagen «' + d.dataset.nombre + '»?\n\nDeja de mostrarse en el mensaje de bienvenida. No se borra: queda en «Descartadas» y puede restaurarla.')) return;
    conOcupado(async () => {
      const r = await api(d ? 'publicidad_descartar' : 'publicidad_restaurar', { id: d ? d.dataset.pubDesc : r2.dataset.pubRest });
      if (r && r.ok) log(r.mensaje); else { alert('No se pudo: ' + textoError(r && r.error)); log('Publicidad: ' + textoError(r && r.error)); }
      await cargarListaPublicidad();
    });
  });
  $('pub-cola').addEventListener('click', ev => {
    const b = ev.target.closest('[data-pub-quitar]'); if (!b) return;
    const k = pubCola.findIndex(i => String(i.id) === b.dataset.pubQuitar); if (k >= 0) { pubLiberar(pubCola[k]); pubCola.splice(k, 1); pintarCola(); }
  });

  /* ---------------- Sincronización (admin) ---------------- */
  function mostrarResultadoSync(r) {
    log(r.mensaje);
    const extra = (r.ejemplosAvisos || r.informe || []).slice(0, 8).join('\n• ');
    alert(r.mensaje + (extra ? '\n\nPrimeros avisos:\n• ' + extra : ''));
  }
  async function sincronizar(simular) {
    log(simular ? 'Calculando vista previa (no se escribe nada)…' : 'Sincronizando con Drive… puede tardar 1 a 3 minutos. No cierre la página.');
    const r = await api('sincronizar_drive', { simular: !!simular });
    if (r && r.ok) mostrarResultadoSync(r);
    else { const m = (r && (r.mensaje || textoError(r.error))) || 'Sin respuesta del servidor.'; log('Error al sincronizar: ' + m); alert('Error al sincronizar:\n' + m); }
  }
  async function actualizarContenido(dest) {
    const el = $(dest); el.classList.remove('oculto'); el.textContent = 'Actualizando desde Drive los grupos que usted administra… puede tardar varios minutos. No cierre la página.';
    const r = await api('actualizar_contenido');
    if (!r || !r.ok) { el.textContent = '✖ ' + textoError(r && r.error); return; }
    el.innerHTML = '<b>' + esc(r.mensaje) + '</b>' + r.resultados.map(x => '<div style="margin-top:6px;"><b>' + esc(x.nombre) + '</b> · ' + esc(x.estado) + '<br>Canciones: ' + esc(x.catalogo) + (x.calentamientos ? '<br>Calentamientos: ' + esc(x.calentamientos) : '') + '</div>').join('');
  }
  $('btn-actualizar').onclick = () => conOcupado(() => actualizarContenido('actualizar-res'));
  $('btn-sync').onclick = () => conOcupado(() => sincronizar(false));
  $('btn-sync-previa').onclick = () => conOcupado(() => sincronizar(true));
  $('btn-sync-diag').onclick = () => conOcupado(async () => {
    const mods = ES_ADMIN_GENERAL ? estMods() : [MODULO], partes = [];      // el administrador general revisa todas las agrupaciones de una vez
    for (const m of mods) {
      const r = await api('catalogo_diagnostico', { modulo: m });
      if (!r || !r.ok) { partes.push('«' + nombreMod(m) + '»: no se pudo hacer el diagnóstico (' + ((r && (r.mensaje || textoError(r.error))) || 'sin respuesta') + ')'); continue; }
      partes.push((r.correcto ? 'Catálogo de ' + (r.modulo || '') + ': TODO EN ORDEN' : 'Catálogo de ' + (r.modulo || '') + ': HAY PROBLEMAS') + '\n' + r.checks.map(c => (c.ok ? '✔ ' : '✖ ') + c.texto).join('\n'));
    }
    const txt = partes.join('\n\n');
    log(txt.replace(/\n+/g, ' · ')); alert(txt);
  });

  /* ---------------- Panel de ensayo ---------------- */
  /* Lista desplegable propia (el selector nativo del celular no permite cambiar la letra de sus opciones) */
  // Deja el texto de un elemento en UNA sola línea con el mayor tamaño posible (entre max y min px); solo funciona si el elemento es visible
  function ajustarUnaLinea(el, max, min) {
    if (!el || !el.clientWidth) return;
    let sz = max; el.style.fontSize = sz + 'px';
    while (el.scrollWidth > el.clientWidth && sz > min) { sz -= 0.5; el.style.fontSize = sz + 'px'; }
  }
  const listas = {};
  function vincularLista(id) {
    const sel = $(id), wrap = document.createElement('div'); wrap.className = 'lista-sel';
    const caja = document.createElement('button'); caja.type = 'button'; caja.className = 'caja';
    const panel = document.createElement('div'); panel.className = 'panel oculto';
    wrap.appendChild(caja); wrap.appendChild(panel); sel.after(wrap); sel.classList.add('oculto');
    const refrescar = () => {
      const op = sel.options[sel.selectedIndex];
      caja.textContent = (op && op.value) ? op.text : '— Seleccione —'; ajustarUnaLinea(caja, 14, 9);
      panel.innerHTML = '';
      Array.from(sel.options).filter(o => o.value).forEach(o => {
        const it = document.createElement('div'); it.className = 'item' + (o.value === sel.value ? ' sel' : ''); it.textContent = o.text; it.title = o.text;
        it.tabIndex = -1; it.setAttribute('role', 'option'); it.setAttribute('aria-selected', o.value === sel.value ? 'true' : 'false');
        it.onclick = () => { sel.value = o.value; panel.classList.add('oculto'); refrescar(); sel.dispatchEvent(new Event('change')); caja.focus(); };
        panel.appendChild(it);
      });
    };
    const ajustar = () => { ajustarUnaLinea(caja, 14, 9); panel.querySelectorAll('.item').forEach(it => ajustarUnaLinea(it, 14, 8)); };
    const abrir = () => { Object.values(listas).forEach(l => l.cerrar()); if (panel.children.length) { panel.classList.remove('oculto'); ajustar(); const s = panel.querySelector('.item.sel') || panel.querySelector('.item'); if (s) s.focus(); } };
    caja.setAttribute('aria-haspopup', 'listbox'); panel.setAttribute('role', 'listbox');
    caja.onclick = () => { if (!panel.classList.contains('oculto')) { panel.classList.add('oculto'); return; } abrir(); };
    caja.addEventListener('keydown', e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (panel.classList.contains('oculto')) abrir(); } });
    panel.addEventListener('keydown', e => {
      const its = Array.from(panel.querySelectorAll('.item')), i = its.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') { e.preventDefault(); (its[i + 1] || its[0]).focus(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); (its[i - 1] || its[its.length - 1]).focus(); }
      else if (e.key === 'Home') { e.preventDefault(); its[0].focus(); } else if (e.key === 'End') { e.preventDefault(); its[its.length - 1].focus(); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) its[i].click(); }
      else if (e.key === 'Escape') { e.preventDefault(); panel.classList.add('oculto'); caja.focus(); }
      else if (e.key === 'Tab') { panel.classList.add('oculto'); }
    });
    listas[id] = { refrescar: refrescar, cerrar: () => panel.classList.add('oculto'), ajustar: ajustar };
    refrescar();
  }
  document.addEventListener('click', e => { if (!e.target.closest('.lista-sel')) Object.values(listas).forEach(l => l.cerrar()); });
  function refrescarListas() { Object.values(listas).forEach(l => l.refrescar()); }
  window.addEventListener('resize', () => Object.values(listas).forEach(l => l.ajustar()));
  vincularLista('sel-audio'); vincularLista('sel-pdf');

  function cerrarAudio() {
    seqDetener();
    const a = $('audio'); a.pause(); a.removeAttribute('src'); a.load();
    if (urlAudio) { URL.revokeObjectURL(urlAudio); urlAudio = null; }
    $('zona-audio').classList.add('oculto');
    $('sel-audio').value = ''; refrescarListas();
    estadoGuardar({ audio: '', t: 0 });
  }
  function cerrarPdf() {
    idRender++;
    if (pdfActual) { try { pdfActual.destroy(); } catch (e) {} pdfActual = null; }
    $('visor-pdf').innerHTML = ''; $('visor-pdf').classList.add('oculto');
    $('sel-pdf').value = ''; refrescarListas();
    estadoGuardar({ pdf: '' });
  }
  function cerrarPanel() { cerrarAudio(); seqLimpiar(); cerrarPdf(); $('panel-ensayo').classList.add('oculto'); estadoGuardar({ cancion: null, audio: '', pdf: '', t: 0 }); }
  $('btn-cerrar-panel').onclick = cerrarPanel;
  $('btn-cerrar-audio').onclick = cerrarAudio;
  $('btn-cerrar-pdf').onclick = cerrarPdf;

  async function abrirEnsayo(idCancion, titulo) {
    cerrarAudio(); cerrarPdf();
    log('Buscando recursos de «' + titulo + '»…');
    const r = await api('recursos_cancion', Object.assign({ idCancion: idCancion }, ctxEns()));
    if (!r || !r.ok) { log('No se pudieron obtener los recursos: ' + textoError(r && r.error)); return; }
    recursos = r.recursos || []; cancionAbierta = idCancion;
    $('titulo-ensayo').textContent = titulo;
    const opciones = tipo => '<option value="">— Seleccione —</option>' + recursos.filter(x => x.tipo === tipo)
      .map(x => '<option value="' + esc(x.idArchivo) + '">' + esc(x.nombre || x.nombreArchivo || x.parte) + '</option>').join('');
    $('sel-audio').innerHTML = opciones('MP3');
    $('sel-pdf').innerHTML = opciones('PDF'); refrescarListas();
    const hayA = recursos.some(x => x.tipo === 'MP3'), hayP = recursos.some(x => x.tipo === 'PDF');
    $('bloque-audio').classList.toggle('oculto', !hayA);
    $('bloque-pdf').classList.toggle('oculto', !hayP);
    $('sin-recursos').classList.toggle('oculto', hayA || hayP);
    seqCambiarCancion(idCancion);
    estadoGuardar({ cancion: { id: idCancion, titulo: titulo }, audio: '', pdf: '', t: 0 });
    $('panel-ensayo').classList.remove('oculto'); Object.values(listas).forEach(l => l.ajustar());
    $('panel-ensayo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    log('Recursos listos: ' + recursos.filter(x => x.tipo === 'MP3').length + ' audio(s), ' +
        recursos.filter(x => x.tipo === 'PDF').length + ' documento(s).');
  }

  function aBytes(b64) {
    const bin = atob(b64), arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  /* ---------------- v4.6.0: descarga autorizada con marca de agua ---------------- */
  let ultimoPdf = null, ultimoAudio = null;
  const soloLatin = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\x20-\x7E]/g, '').trim();
  function textoMarca(email, nombre) { return 'PALERMO MUSIC - ' + soloLatin(nombre || '') + ' - ' + soloLatin(email || '') + ' - ' + new Date().toISOString().slice(0, 10); }
  let _pdfLibPromesa = null;
  function cargarPdfLib() {
    if (window.PDFLib) return Promise.resolve(window.PDFLib);
    if (_pdfLibPromesa) return _pdfLibPromesa;
    _pdfLibPromesa = new Promise((ok, mal) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js';
      s.onload = () => ok(window.PDFLib); s.onerror = () => { _pdfLibPromesa = null; mal(new Error('No se pudo cargar el generador de PDF. Revise la conexión.')); }; document.head.appendChild(s); });
    return _pdfLibPromesa;
  }
  // PDF: texto diagonal repetido en cada página + datos de quien descarga en el pie y en las propiedades del documento
  // v5.3.1: la marca del PDF descargado es el MISMO logo que se ve en pantalla (misma silueta, color, opacidad, ángulo y trama).
  // Solo si el logo no se puede cargar se usa el texto «PALERMO MUSIC», igual que el visor. Los datos de quien descarga van en el pie y en las propiedades.
  function pngDeCanvas(cv) { const b = atob(cv.toDataURL('image/png').split(',')[1]), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  async function estamparPdf(PDFLib, bytes, texto, sil) {
    const doc = await PDFLib.PDFDocument.load(bytes, { ignoreEncryption: true }), fuente = await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
    doc.setSubject(texto); doc.setKeywords(['PalermoMusic']);
    const img = sil ? await doc.embedPng(pngDeCanvas(sil)) : null;
    const ang = -MARCA.angulo * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang);   // el visor gira -28° (antihorario en pantalla); en PDF (eje Y hacia arriba) es +28°
    doc.getPages().forEach(pg => {
      const W = pg.getWidth(), H = pg.getHeight(), w0 = Math.max(60, W * MARCA.ancho), tamT = W * 0.05, anT = fuente.widthOfTextAtSize('PALERMO MUSIC', tamT);
      const w = sil ? w0 : anT, h = sil ? w * sil.height / sil.width : tamT / 0.8;
      const px = w * 1.2, py = h * 2.7, R = Math.hypot(W, H) / 2 + w;
      let fila = 0;
      for (let y = -R; y <= R; y += py, fila++) {
        for (let cx = -R + (fila % 2 ? px / 2 : 0); cx <= R; cx += px) {
          const vx = cx, vy = -y;                                                   // posición respecto al centro, eje Y hacia arriba
          const mx = W / 2 + vx * ca - vy * sa, my = H / 2 + vx * sa + vy * ca;       // centro de la repetición ya girado
          const ox = -w / 2, oy = -h / 2;                                           // esquina inferior izquierda respecto a ese centro
          if (img) pg.drawImage(img, { x: mx + ox * ca - oy * sa, y: my + ox * sa + oy * ca, width: w, height: h, rotate: PDFLib.degrees(MARCA_PDF_GRADOS), opacity: MARCA.opacidad });
          else { const t = 'PALERMO MUSIC', tam = h * 0.8, tw = fuente.widthOfTextAtSize(t, tam);
            pg.drawText(t, { x: mx - (tw / 2) * ca + (tam * 0.35) * sa, y: my - (tw / 2) * sa - (tam * 0.35) * ca, size: tam, font: fuente, color: PDFLib.rgb(MARCA.color[0] / 255, MARCA.color[1] / 255, MARCA.color[2] / 255), opacity: MARCA.opacidad, rotate: PDFLib.degrees(MARCA_PDF_GRADOS) }); }
        }
      }
      pg.drawText(texto, { x: 18, y: 10, size: 8, font: fuente, color: PDFLib.rgb(0.3, 0.3, 0.35), opacity: 0.8 });
    });
    return await doc.save();
  }
  // Audio: etiqueta ID3v2 (comentario) con los datos de quien descarga. Es trazabilidad en metadatos, no una marca audible.
  function etiquetarMp3(bytes, texto) {
    const enc = s => { const a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 0x7F; return a; };
    const cuerpo = enc(texto), comm = new Uint8Array(1 + 3 + 1 + cuerpo.length); comm[0] = 0; comm.set(enc('eng'), 1); comm.set(cuerpo, 5);
    let ver = 3, marcos = new Uint8Array(0), inicioAudio = 0;
    if (bytes.length > 10 && bytes[0] === 0x49 && bytes[1] === 0x44 && bytes[2] === 0x33) {
      const tam = (bytes[6] << 21) | (bytes[7] << 14) | (bytes[8] << 7) | bytes[9]; inicioAudio = 10 + tam;
      if ((bytes[3] === 3 || bytes[3] === 4) && !(bytes[5] & 0xC0)) {            // se conservan los marcos originales (sin extensión ni desincronización)
        ver = bytes[3]; let i = 10; const fin = 10 + tam;
        while (i + 10 <= fin && bytes[i] !== 0) { const t4 = ver === 4 ? ((bytes[i + 4] << 21) | (bytes[i + 5] << 14) | (bytes[i + 6] << 7) | bytes[i + 7]) : ((bytes[i + 4] * 16777216) + (bytes[i + 5] << 16) + (bytes[i + 6] << 8) + bytes[i + 7]); if (i + 10 + t4 > fin) break; i += 10 + t4; }
        marcos = bytes.subarray(10, i);
      }
    }
    const t = comm.length, cab = new Uint8Array(10);
    cab.set(enc('COMM'), 0);
    if (ver === 4) { cab[4] = (t >> 21) & 0x7F; cab[5] = (t >> 14) & 0x7F; cab[6] = (t >> 7) & 0x7F; cab[7] = t & 0x7F; } else { cab[4] = (t >>> 24) & 255; cab[5] = (t >> 16) & 255; cab[6] = (t >> 8) & 255; cab[7] = t & 255; }
    const total = marcos.length + 10 + t, tag = new Uint8Array(10 + total);
    tag.set(enc('ID3'), 0); tag[3] = ver; tag[4] = 0; tag[5] = 0; tag[6] = (total >> 21) & 0x7F; tag[7] = (total >> 14) & 0x7F; tag[8] = (total >> 7) & 0x7F; tag[9] = total & 0x7F;
    tag.set(marcos, 10); tag.set(cab, 10 + marcos.length); tag.set(comm, 20 + marcos.length);
    const sal = new Uint8Array(tag.length + bytes.length - inicioAudio); sal.set(tag, 0); sal.set(bytes.subarray(inicioAudio), tag.length); return sal;
  }
  function refrescarBotonesDescarga() { document.querySelectorAll('[data-desc]').forEach(b => b.classList.toggle('oculto', !PUEDE_DESCARGAR)); }
  let marcaUsada = '';
  async function descargarConMarca(tipo) {
    const f = tipo === 'pdf' ? ultimoPdf : ultimoAudio;
    if (!f) { alert('Primero abre el ' + (tipo === 'pdf' ? 'documento' : 'audio') + '.'); return; }
    const ok = await api('descarga_registrar', { tipo: tipo, idCancion: f.idCancion });
    if (!ok || !ok.ok) { alert('No se pudo autorizar la descarga: ' + textoError(ok && ok.error)); return; }
    const quien = ((document.querySelector('#estado-sesion b') || {}).textContent || ''), correo = (window.__correoActual || ''), texto = textoMarca(correo, quien);
    const base = soloLatin(f.nombre).replace(/[^A-Za-z0-9._ -]+/g, '_').slice(0, 60) || 'archivo';
    try {
      if (tipo === 'pdf') { const sil = await prepararMarca(); marcaUsada = sil ? 'logo' : 'texto'; descargarBlob(new Blob([await estamparPdf(await cargarPdfLib(), f.bytes, texto, sil)], { type: 'application/pdf' }), base.replace(/\.pdf$/i, '') + ' (Palermo).pdf'); }
      else descargarBlob(new Blob([etiquetarMp3(f.bytes, texto)], { type: 'audio/mpeg' }), base.replace(/\.mp3$/i, '') + ' (Palermo).mp3');
      log('Descarga lista con marca de agua' + (tipo === 'pdf' ? (marcaUsada === 'logo' ? ' (logo de Palermo).' : ' (el logo no se pudo cargar: se usó el texto PALERMO MUSIC).') : ' (datos en las propiedades del audio).'));
    } catch (e) { alert('No se pudo preparar la descarga: ' + e.message); }
  }
  document.addEventListener('click', e => { const b = e.target.closest('#btn-desc-pdf,#btn-desc-audio'); if (b) conOcupado(() => descargarConMarca(b.id === 'btn-desc-pdf' ? 'pdf' : 'audio')); });

  async function cargarAudioSel(opc) {
    opc = opc || {};
    const id = $('sel-audio').value;
    if (!id) { log('Seleccione un audio.'); return; }
    seqDetener();
    log('Cargando audio…');
    const r = await api('mp3', Object.assign({ idCancion: cancionAbierta, idArchivo: id }, ctxEns()));
    if (!r || !r.ok) { log('No se pudo cargar el audio: ' + textoError(r && r.error)); return; }
    const a = $('audio'), loop = a.loop;
    a.pause();
    if (urlAudio) URL.revokeObjectURL(urlAudio);
    urlAudio = URL.createObjectURL(new Blob([aBytes(r.base64)], { type: r.tipo || 'audio/mpeg' }));
    a.src = urlAudio; a.loop = loop; ultimoAudio = { bytes: aBytes(r.base64), idCancion: cancionAbierta, id: id, nombre: ($('sel-audio').selectedOptions[0] || {}).textContent || id };
    $('zona-audio').classList.remove('oculto');
    estadoGuardar({ audio: id, t: opc.t || 0 });
    if (opc.t) a.addEventListener('loadedmetadata', () => { try { a.currentTime = Math.min(opc.t, Math.max(0, (a.duration || opc.t) - 1)); } catch (e) {} }, { once: true });
    if (opc.auto === false) log('Audio restaurado: pulse ▶ para continuar.');
    else a.play().catch(() => log('Pulse ▶ para reproducir.'));
    log('Audio listo (' + (r.bytes / 1048576).toFixed(1) + ' MB).');
  }
  $('btn-abrir-audio').onclick = () => conOcupado(() => cargarAudioSel());
  // recuerda el minuto del audio individual (no de la secuencia) para retomarlo al volver
  let _tUlt = 0;
  $('audio').addEventListener('timeupdate', () => {
    const a = $('audio'), t = Math.floor(a.currentTime || 0);
    if (!seq.activo && est.audio && Math.abs(t - _tUlt) >= 5) { _tUlt = t; estadoGuardar({ t: t }); }
  });

  /* ---------------- Secuencia de ensayo (varios MP3 seguidos) ---------------- */
  const SEQ_MAX = 30;
  const seq = { items: [], idx: -1, activo: false, repetir: false, cache: new Map(), cargando: new Map(), run: 0, gen: 0 };
  const seqNombre = id => { const r = recursos.find(x => x.idArchivo === id); return r ? (r.nombre || r.parte) : '(audio no disponible)'; };
  const seqClave = () => 'seq_' + cancionAbierta;
  function seqGuardar() { try { localStorage.setItem(seqClave(), JSON.stringify(seq.items)); } catch (e) {} }
  function seqCambiarCancion(idCancion) {
    seqLimpiar(); seq.items = [];
    try {
      const g = JSON.parse(localStorage.getItem('seq_' + idCancion) || '[]');
      if (Array.isArray(g)) seq.items = g.filter(id => recursos.some(x => x.idArchivo === id && x.tipo === 'MP3')).slice(0, SEQ_MAX);
    } catch (e) {}
    seq.idx = -1; seq.activo = false; pintarSeq();
  }
  function seqLimpiar() {            // libera los audios descargados (al cambiar de canción o cerrar el panel)
    seq.gen++; seqDetener();
    seq.cache.forEach(u => URL.revokeObjectURL(u)); seq.cache.clear(); seq.cargando.clear();
  }
  function seqDetener(msg) {
    seq.run++; const estaba = seq.activo; seq.activo = false; seq.idx = -1;
    if (estaba) { const a = $('audio'); a.pause(); a.removeAttribute('src'); a.load(); $('zona-audio').classList.add('oculto'); }
    $('btn-loop').classList.remove('oculto');
    if (msg !== undefined) $('seq-estado').textContent = msg; else if (estaba) $('seq-estado').textContent = '';
    if ($('seq-lista')) pintarSeq();
  }
  function pintarSeq() {
    $('seq-lista').innerHTML = seq.items.length
      ? seq.items.map((id, i) => '<div class="fila' + (i === seq.idx ? ' usada' : '') + '"><span class="nombre"><span class="pos-lista">' + (i + 1) + '.</span>' +
          esc(seqNombre(id)) + (i === seq.idx ? ' ▶' : '') + '</span><span class="mov">' +
          '<button class="btn-secondary" data-ssubir="' + i + '"' + (i === 0 ? ' disabled' : '') + ' aria-label="Subir">▲</button>' +
          '<button class="btn-secondary" data-sbajar="' + i + '"' + (i === seq.items.length - 1 ? ' disabled' : '') + ' aria-label="Bajar">▼</button>' +
          '<button class="btn-danger" data-squitar="' + i + '" aria-label="Quitar">✕</button></span></div>').join('')
      : '<p class="aviso">La secuencia está vacía.</p>';
    $('btn-seq-play').disabled = !seq.items.length; $('btn-seq-vaciar').disabled = !seq.items.length;
  }
  async function seqUrl(id) {
    if (seq.cache.has(id)) return seq.cache.get(id);
    if (seq.cargando.has(id)) return seq.cargando.get(id);
    const gen = seq.gen, cancion = cancionAbierta;
    const p = (async () => {
      const r = await api('mp3', Object.assign({ idCancion: cancion, idArchivo: id }, ctxEns()));
      if (!r || !r.ok) throw new Error(textoError(r && r.error));
      const u = URL.createObjectURL(new Blob([aBytes(r.base64)], { type: r.tipo || 'audio/mpeg' }));
      if (gen !== seq.gen) { URL.revokeObjectURL(u); throw new Error('cancelado'); }
      seq.cache.set(id, u); return u;
    })();
    seq.cargando.set(id, p);
    try { return await p; } finally { seq.cargando.delete(id); }
  }
  const seqSiguiente = i => (i + 1 < seq.items.length ? i + 1 : (seq.repetir ? 0 : -1));
  async function seqReproducir(i) {
    const token = ++seq.run; seq.activo = true; seq.idx = i; pintarSeq();
    $('seq-estado').textContent = 'Cargando ' + (i + 1) + '/' + seq.items.length + ' · ' + seqNombre(seq.items[i]) + '…';
    let url;
    try { url = await seqUrl(seq.items[i]); }
    catch (e) { if (token === seq.run) { seqDetener('No se pudo cargar «' + seqNombre(seq.items[i]) + '»: ' + e.message); log('Secuencia detenida: ' + e.message); } return; }
    if (token !== seq.run) return;
    const a = $('audio'); a.loop = false; a.src = url;
    if (urlAudio) { URL.revokeObjectURL(urlAudio); urlAudio = null; }
    $('zona-audio').classList.remove('oculto'); $('btn-loop').classList.add('oculto');
    $('seq-estado').textContent = 'Reproduciendo ' + (i + 1) + '/' + seq.items.length + ' · ' + seqNombre(seq.items[i]);
    a.play().catch(() => log('Pulse ▶ en el reproductor para continuar.'));
    const nx = seqSiguiente(i); if (nx >= 0) seqUrl(seq.items[nx]).catch(() => {});   // precarga la siguiente
  }
  $('audio').addEventListener('ended', () => {
    if (!seq.activo) return;
    const nx = seqSiguiente(seq.idx);
    if (nx < 0) seqDetener('Secuencia terminada.'); else seqReproducir(nx);
  });
  $('btn-seq-agregar').onclick = () => {
    const id = $('sel-audio').value;
    if (!id) { $('seq-estado').textContent = 'Primero elija una parte en la lista de audios.'; return; }
    if (seq.items.length >= SEQ_MAX) { $('seq-estado').textContent = 'La secuencia admite hasta ' + SEQ_MAX + ' partes.'; return; }
    seq.items.push(id); seqGuardar(); $('seq-estado').textContent = ''; pintarSeq();
  };
  $('btn-seq-play').onclick = () => { if (seq.items.length) { seqDetener(); seqReproducir(0); } };
  $('btn-seq-stop').onclick = () => seqDetener('Detenida.');
  $('btn-seq-loop').onclick = () => { seq.repetir = !seq.repetir; $('btn-seq-loop').textContent = '🔁 Repetir toda la secuencia: ' + (seq.repetir ? 'SÍ' : 'NO'); };
  $('btn-seq-vaciar').onclick = () => { seqDetener(); seq.items = []; seqGuardar(); pintarSeq(); };

  $('btn-loop').onclick = () => {
    const a = $('audio'); a.loop = !a.loop;
    $('btn-loop').textContent = '🔁 Repetir: ' + (a.loop ? 'SÍ' : 'NO');
  };

  /* ---------------- Marca de agua sobre cada página del documento ---------------- */
  // Se dibuja SOLO en la imagen que se muestra; el PDF original no se modifica.
  const MARCA = { opacidad: 0.19, ancho: 0.36, angulo: -28, color: [18, 48, 82] };
  const MARCA_PDF_GRADOS = 28;   // el mismo giro de la pantalla (-28° con el eje Y hacia abajo) expresado para PDF
  let marcaLista;   // undefined = sin preparar; null = no hay logo (se usa texto)
  function cargarImagen(url) {
    return new Promise(res => { const im = new Image(); im.onload = () => res(im.naturalWidth ? im : null); im.onerror = () => res(null); im.src = url; });
  }
  // Convierte CUALQUIER logo (blanco sobre negro, o con fondo transparente) en una silueta de un solo color
  // recortada a su contenido. Así se ve igual aunque el logo original sea blanco.
  function siluetaDeLogo(im) {
    const W = im.naturalWidth, H = im.naturalHeight, c = document.createElement('canvas');
    c.width = W; c.height = H;
    const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, W, H), p = d.data;
    const esquina = [p[0], p[1], p[2], p[3]];
    const conAlfa = esquina[3] < 40;                          // fondo transparente: la máscara es el alfa
    const fondoOscuro = (esquina[0] + esquina[1] + esquina[2]) / 3 < 128;
    let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let i = 0, k = 0; i < p.length; i += 4, k++) {
      const lum = Math.max(p[i], p[i + 1], p[i + 2]) / 255;
      let m = conAlfa ? p[i + 3] / 255 : (fondoOscuro ? lum : 1 - Math.min(p[i], p[i + 1], p[i + 2]) / 255);
      m = Math.max(0, Math.min(1, (m - 0.12) / 0.5));         // endurece el borde y descarta ruido de compresión
      p[i] = MARCA.color[0]; p[i + 1] = MARCA.color[1]; p[i + 2] = MARCA.color[2]; p[i + 3] = Math.round(m * 255);
      if (m > 0.3) { const px = k % W, py = (k / W) | 0; if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py; }
    }
    if (x1 < 0) return null;
    x.putImageData(d, 0, 0);
    const o = document.createElement('canvas'); o.width = x1 - x0 + 1; o.height = y1 - y0 + 1;
    o.getContext('2d').drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
    return o;
  }
  async function prepararMarca() {
    if (marcaLista !== undefined) return marcaLista;
    try {
      const cab = $('logo');
      const fuentes = [];
      if (cab && cab.complete && cab.naturalWidth > 0) fuentes.push(cab.currentSrc || cab.src);
      LOGOS.forEach(n => fuentes.push(n));
      for (const f of fuentes) {
        const im = await cargarImagen(f);
        if (im) { const s = siluetaDeLogo(im); if (s) return (marcaLista = s); }
      }
    } catch (e) { /* queda el texto */ }
    return (marcaLista = null);
  }
  function aplicarMarca(canvas, sil) {
    const x = canvas.getContext('2d'), W = canvas.width, H = canvas.height;
    const w = Math.max(120, W * MARCA.ancho);
    const h = sil ? w * sil.height / sil.width : w * 0.2;
    const px = w * 1.2, py = h * 2.7;                         // separación entre repeticiones
    x.save();
    x.globalCompositeOperation = 'source-over';               // se ve igual sobre blanco o gris
    x.globalAlpha = MARCA.opacidad;
    x.translate(W / 2, H / 2); x.rotate(MARCA.angulo * Math.PI / 180);
    const R = Math.hypot(W, H) / 2 + w;
    x.fillStyle = 'rgb(' + MARCA.color.join(',') + ')'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '700 ' + Math.round(h * 0.8) + 'px Arial, sans-serif';
    let fila = 0;
    for (let y = -R; y <= R; y += py, fila++) {
      for (let cx = -R + (fila % 2 ? px / 2 : 0); cx <= R; cx += px) {
        if (sil) x.drawImage(sil, cx - w / 2, y - h / 2, w, h); else x.fillText('PALERMO MUSIC', cx, y);
      }
    }
    x.restore();
  }

  $('btn-abrir-pdf').onclick = () => conOcupado(() => cargarPdfSel());
  async function cargarPdfSel() {
    const id = $('sel-pdf').value;
    if (!id) { log('Seleccione un documento.'); return; }
    cerrarPdf();
    log('Cargando documento…');
    const r = await api('pdf', Object.assign({ idCancion: cancionAbierta, idArchivo: id }, ctxEns()));
    if (!r || !r.ok) { log('No se pudo cargar el documento: ' + textoError(r && r.error)); return; }
    $('sel-pdf').value = id; refrescarListas();
    const mio = ++idRender;
    const cont = $('visor-pdf'); cont.innerHTML = ''; cont.classList.remove('oculto');
    try {
      const sil = await prepararMarca();
      const pdf = await (await cargarPdfJs()).getDocument({ data: aBytes(r.base64), isEvalSupported: false }).promise;
      if (mio !== idRender) { pdf.destroy(); return; }
      pdfActual = pdf; ultimoPdf = { bytes: aBytes(r.base64), idCancion: cancionAbierta, id: id, nombre: ($('sel-pdf').selectedOptions[0] || {}).textContent || id }; estadoGuardar({ pdf: id });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (let n = 1; n <= pdf.numPages; n++) {
        if (mio !== idRender) return;
        const page = await pdf.getPage(n);
        const base = page.getViewport({ scale: 1 });
        const vp = page.getViewport({ scale: (cont.clientWidth / base.width) * dpr });
        const canvas = document.createElement('canvas');
        canvas.width = vp.width; canvas.height = vp.height;
        cont.appendChild(canvas);
        await page.render({ canvasContext: canvas.getContext('2d'), viewport: vp }).promise;
        aplicarMarca(canvas, sil);
      }
      log('Documento abierto (' + pdf.numPages + ' página(s)) con marca de agua (' + (sil ? 'logo' : 'texto') + ').');
    } catch (e) { log('No se pudo mostrar el documento: ' + e.message); cerrarPdf(); }
  }

  // Protección ligera: sin menú contextual ni arrastre sobre el visor y el audio
  ['visor-pdf', 'zona-audio'].forEach(id => {
    $(id).addEventListener('contextmenu', e => e.preventDefault());
    $(id).addEventListener('dragstart', e => e.preventDefault());
  });

  /* ---------------- Delegación de clics en listas ---------------- */
  function moverCancion(i, j, d) {
    const l = setsEv[i].canciones, k = j + d;
    if (k < 0 || k >= l.length) return;
    const t = l[j]; l[j] = l[k]; l[k] = t;
    pintarConstructor({ attr: d < 0 ? 'data-subir' : 'data-bajar', val: i + ':' + k });
  }
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset && t.dataset.setnombre !== undefined) {
      setsEv[Number(t.dataset.setnombre)].nombre = t.value;
      const op = $('sel-set-activo').options[Number(t.dataset.setnombre)]; if (op) op.textContent = t.value || ('Set ' + (Number(t.dataset.setnombre) + 1));
    }
  });
  document.addEventListener('click', e => {
    const card = e.target.closest('.set-card');
    if (card && !card.classList.contains('activo') && e.target.tagName !== 'BUTTON') {
      setActivo = Number(card.dataset.set);
      if (e.target.tagName === 'INPUT') {   // repintar todo le quitaría el foco al campo
        document.querySelectorAll('.set-card').forEach(c => c.classList.toggle('activo', Number(c.dataset.set) === setActivo));
        pintarSelectSet(); pintarSelector();
      } else pintarConstructor();
    }
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (b.id === 'btn-informe') { conOcupado(generarInforme); return; }
    if (d.eliminar) { conOcupado(() => eliminarEventoUI(d.eliminar, d.nombre, d.fecha)); return; }
    if (b.id === 'btn-reordenar') { iniciarReorden(); return; }
    if (b.id === 'btn-cancelar-orden') { verEvento(vistaEv.idEvento, vistaEv.nombre); return; }
    if (b.id === 'btn-guardar-orden') { conOcupado(guardarOrden); return; }
    if (d.part) { conOcupado(() => accionParticipacion(d.part)); return; }
    if (b.id === 'btn-rem-asignar') { conOcupado(asignarReemplazoUI); return; }
    if (d.remRetirar) { conOcupado(() => retirarReemplazoUI(d.remRetirar)); return; }
    if (d.persQuitar) { conOcupado(() => editarParticipanteUI(d.persQuitar, '', '', null, true)); return; }
    if (d.pres) {
      if (d.pres === 'vacios') conOcupado(() => sortearUI(true));
      else if (d.pres === 'todos') conOcupado(() => sortearUI(false));
      else if (d.pres === 'editar') conOcupado(editarPresentadoresUI);
      else if (d.pres === 'guardar') conOcupado(guardarPresentadoresUI);
      else if (d.pres === 'cancelar') conOcupado(() => verEvento(vistaEv.idEvento, vistaEv.nombre));
      return;
    }
    if (d.frQuitar !== undefined) { funcReq.splice(Number(d.frQuitar), 1); pintarFuncReq(); return; }
    if (d.volverGestion) { conOcupado(cargarGestion); return; }
    if (d.ensayo) conOcupado(() => abrirEnsayo(d.ensayo, d.titulo));
    else if (d.evento) conOcupado(() => verEvento(d.evento, d.nombre));
    else if (d.archivar) conOcupado(() => archivarEvento(d.archivar));
    else if (d.editar) conOcupado(() => editarEvento(d.editar));
    else if (d.rsubir || d.rbajar) {
      const [si, ci] = (d.rsubir || d.rbajar).split(':').map(Number), it = vistaEv.orden[si].items, nj = d.rsubir ? ci - 1 : ci + 1;
      if (nj >= 0 && nj < it.length) { [it[ci], it[nj]] = [it[nj], it[ci]]; pintarReorden(); }
    }
    else if (d.ssubir !== undefined || d.sbajar !== undefined || d.squitar !== undefined) {
      const i = Number(d.ssubir !== undefined ? d.ssubir : d.sbajar !== undefined ? d.sbajar : d.squitar);
      const activo = seq.idx >= 0 && seq.activo ? seq.items[seq.idx] : null;
      if (d.squitar !== undefined) { seq.items.splice(i, 1); if (seq.activo) { if (i === seq.idx) seqDetener('Detenida.'); else if (i < seq.idx) seq.idx--; } }
      else { const j = d.ssubir !== undefined ? i - 1 : i + 1;
        if (j >= 0 && j < seq.items.length) { [seq.items[i], seq.items[j]] = [seq.items[j], seq.items[i]]; if (seq.activo) { if (seq.idx === i) seq.idx = j; else if (seq.idx === j) seq.idx = i; } } }
      seqGuardar(); pintarSeq();
    }
    else if (d.activar) conOcupado(() => resolverUsuarios('activar_usuarios', [d.activar], false));
    else if (d.rechazar) conOcupado(() => resolverUsuarios('rechazar_usuarios', [d.rechazar], false));
    else if (ocupado) return;
    else if (d.agregar) {
      const s = setsEv[setActivo];
      if (enSetActivo(d.agregar)) return;
      if (s.canciones.length >= MAX_CANC_UI) { alert('Un set admite hasta ' + MAX_CANC_UI + ' cantos.'); return; }
      s.canciones.push(d.agregar); pintarConstructor();
    }
    else if (d.subir) { const p = d.subir.split(':').map(Number); moverCancion(p[0], p[1], -1); }
    else if (d.bajar) { const p = d.bajar.split(':').map(Number); moverCancion(p[0], p[1], 1); }
    else if (d.quitar) { const p = d.quitar.split(':').map(Number); { const st = setsEv[p[0]], idq = st.canciones[p[1]]; st.canciones.splice(p[1], 1); if (st.notas) delete st.notas[idq]; } pintarConstructor(); }
    else if (d.ordenarSet !== undefined) {
      const i = Number(d.ordenarSet); setsEv[i].canciones = ordenarIds(setsEv[i].canciones, $('sel-orden').value); pintarConstructor();
    }
    else if (d.quitarSet !== undefined) {
      const i = Number(d.quitarSet);
      if (setsEv[i].canciones.length && !confirm('¿Quitar «' + setsEv[i].nombre + '» con sus ' + setsEv[i].canciones.length + ' cantos?')) return;
      setsEv.splice(i, 1); if (setActivo >= setsEv.length) setActivo = setsEv.length - 1; pintarConstructor();
    }
  });

  /* ================= LECTURA DE PARTITURAS (v5.4.0) =================
     Entrada por programación: Eventos y Ensayos -> sets -> temas en orden de ejecución, con partitura elegible por tema.
     Las anotaciones se guardan SOLO en este dispositivo (IndexedDB), por persona, por set/lista, por tema y por partitura. */
  let EST_MODS = [];
  const EST = { auto: true, recAll: {}, repsOk: false, rotulo: '', mod: '', ctx: '', seq: [], idx: 0, rep: null, reps: [], cat: {}, catLista: [], rec: {}, sets: {}, pdf: null, ver: '', cancion: '', doc: '', page: 1, zoom: 1, tool: 'mano', anot: { pages: {} }, undo: [], redo: [], idb: null, tmr: null, mio: 0, tok: 0, geo: {}, rBusy: false, rAgain: false, ajustarPend: false, pft: null, tarea: null, bytes: null, sel: null };
  function estDb() {
    return EST.idb || (EST.idb = new Promise((ok, mal) => {
      const q = indexedDB.open('pm_estudio', 1);
      q.onupgradeneeded = () => { q.result.createObjectStore('anot'); q.result.createObjectStore('pos'); };
      q.onsuccess = () => ok(q.result); q.onerror = () => mal(q.error);
    }));
  }
  async function estGet(s, k) { const d = await estDb(); return new Promise((ok, mal) => { const r = d.transaction(s).objectStore(s).get(k); r.onsuccess = () => ok(r.result); r.onerror = () => mal(r.error); }); }
  async function estPut(s, k, v) { const d = await estDb(); return new Promise((ok, mal) => { const t = d.transaction(s, 'readwrite'); t.objectStore(s).put(v, k); t.oncomplete = () => ok(); t.onerror = () => mal(t.error); t.onabort = () => mal(t.error); }); }
  const estU = () => (window.__correoActual || '') + '|' + (MODULO || 'Worship');
  const estClave = () => (window.__correoActual || '') + '|' + (EST.mod || MODULO || 'Worship') + '|' + (EST.ctx || '') + '|' + EST.cancion + '|' + EST.doc;   // persona + set/lista + tema + partitura
  function estEstado(t) { const e = $('est-estado'); if (e) e.textContent = t; }

  async function abrirEstudio() {
    mostrarVista('vista-estudio');
    $('est-admin').classList.toggle('oculto', !permisos.usuarios);
    if (permisos.usuarios) estAdminCargar();
    if (!EST.pdf) estMostrarLector(false);
    await estTab(EST.tab || 'prog');
  }
  async function estTab(t) {
    EST.tab = t;
    $('est-p-prog').classList.toggle('oculto', t !== 'prog'); $('est-p-cat').classList.toggle('oculto', t !== 'cat'); $('est-p-uno').classList.toggle('oculto', t !== 'uno');
    document.querySelectorAll('[data-est^="tab-"]').forEach(b => b.classList.toggle('on', b.dataset.est === 'tab-' + t));
    if (t !== 'uno') estUnoDetener();
    if (t === 'prog') await estCargarProg(); else if (t === 'uno') await estCargarUno(); else await estCargarCat();
  }
  async function estAdminCargar() {
    const r = await api('me_permiso_listar');
    if (r && r.ok) { $('est-global').checked = !!r.global; $('est-instr').checked = !!r.instrumentistas; $('est-autorizados').textContent = 'Autorizados individualmente: ' + (r.autorizados.join(', ') || 'ninguno'); }
  }
  // v6.0.0: el lector es un servicio de TODA la plataforma: cada consulta lleva la agrupación (m) a la que pertenece la canción; el servidor valida
  // en cada petición que la persona esté autorizada en esa agrupación (no hay copias de partituras: siempre se lee la fuente única en Drive).
  async function estPdfsDe(idCancion, ev, m) {
    m = m || MODULO; const k = m + '|' + idCancion;
    if (!EST.rec[k]) {
      const r = await api('recursos_cancion', Object.assign({ idCancion: idCancion, modulo: m }, ev ? { ctxEvento: ev } : {})), t = r && r.ok ? (r.recursos || []) : [];
      EST.recAll[k] = t; EST.rec[k] = t.filter(x => x.tipo === 'PDF');
    }
    return EST.rec[k];
  }
  // v6.1.7: SIN preselección. Cada lista muestra las partituras disponibles y queda vacía hasta que la persona elige. Solo se trae el LISTADO
  // (nombres), nunca los PDF: los PDF se cargan al pulsar «Leer». Cola de 3 consultas a la vez para no saturar ni congelar la pantalla.
  const estCola = { n: 0, q: [] };
  function estEncolar(fn) { return new Promise(ok => { estCola.q.push(() => fn().then(ok, ok)); estCola.pump(); }); }
  estCola.pump = () => { while (estCola.n < 3 && estCola.q.length) { const f = estCola.q.shift(); estCola.n++; f().then(() => { estCola.n--; estCola.pump(); }); } };
  function estLlenarLista(sel, idCancion, ev, m, guardado, listo) {
    if (!sel || sel.dataset.cargando) return;
    sel.dataset.cargando = '1';
    return estEncolar(async () => {
      let p = []; try { p = await estPdfsDe(idCancion, ev, m); } catch (e) { p = []; }
      if (!document.body.contains(sel)) return;
      delete sel.dataset.cargando;
      if (!p.length) { sel.innerHTML = '<option value="">Sin partitura disponible</option>'; sel.disabled = true; }
      else { sel.innerHTML = '<option value="">— Elija partitura —</option>' + p.map(d => '<option value="' + esc(d.idArchivo) + '">' + esc(d.nombre || d.nombreArchivo || d.parte) + '</option>').join(''); sel.disabled = false; if (guardado && p.some(d => d.idArchivo === guardado)) sel.value = guardado; }
      if (listo) listo();
    });
  }
  function estEtiquetasLeer(det, id, m) {
    (EST.sets[m + '|' + id] || []).forEach(s => {
      const n = estItemsDe(id, s.idSet, m).length;
      const bt = Array.prototype.slice.call(det.querySelectorAll('[data-est="set-leer"]')).filter(x => x.dataset.set === s.idSet)[0];
      if (bt) bt.textContent = n ? '📖 Leer este set (' + n + ')' : '📖 Leer este set';
    });
    const b2 = det.querySelector('[data-est="ev-leer"]'), tot = estItemsDe(id, undefined, m).length;
    if (b2) b2.textContent = tot ? '📖 Leer todo el evento (' + tot + ')' : '📖 Leer todo el evento';
  }
  const estTit = (m, id) => EST.cat[(m || MODULO) + '|' + id] || id;
  const estMods = () => (EST_MODS && EST_MODS.length ? EST_MODS : [MODULO]);
  // Catálogo de TODAS las agrupaciones autorizadas (un solo repertorio personal vale para todas)
  async function estCatalogoGlobal() {
    const mods = estMods(), cat = []; let reps = null, ok = false, err = '';
    const resp = await Promise.all(mods.map(m => api('me_mis_repertorios', { modulo: m })));          // v6.2.0: en paralelo (antes, una agrupación tras otra)
    for (let k = 0; k < mods.length; k++) {
      const m = mods[k], r = resp[k];
      if (!r || !r.ok) { if (!err) err = r && r.error; continue; }
      ok = true; if (!reps) reps = r.repertorios || [];
      (r.catalogo || []).forEach(c => { EST.cat[m + '|' + c.idCancion] = c.titulo; cat.push({ idCancion: c.idCancion, titulo: c.titulo, modulo: m }); });
    }
    if (!ok) { log('Partituras: ' + textoError(err)); return null; }
    return { reps: reps || [], cat: cat, multi: mods.length > 1 };
  }
  const estOpcPdf = p => '<option value="">— sin partitura —</option>' + p.map(d => '<option value="' + esc(d.idArchivo) + '">' + esc(d.nombre || d.nombreArchivo || d.parte) + '</option>').join('');

  /* ---- Un canto (v6.1.5): un solo canto del catálogo, de una agrupación habilitada para la persona; TODOS sus PDF y MP3 ---- */
  EST.uno = { mod: '', cat: {}, sel: null, url: '' };
  // El nombre que se muestra es el que sigue al prefijo (ABC-001 - …); «Otro» nunca es nombre ni etiqueta.
  const estNombreRec = r => {
    const n = String(r.nombre || '').trim(); if (n && !/^otro$/i.test(n)) return n;
    const f = String(r.nombreArchivo || '').replace(/\.(pdf|mp3)$/i, '').replace(/^[A-Za-z]{2,4}\s*-\s*\d{3,4}(?!\d)[\s\-–—_.:]*/, '').trim();
    return f || String(r.nombreArchivo || 'Sin nombre');
  };
  const estParteRec = r => { const p = String(r.parte || '').trim(); return /^otro$/i.test(p) ? '' : p; };
  function estUnoDetener() {
    const a = $('uno-audio'); if (!a) return;
    try { a.pause(); } catch (e) { } a.removeAttribute('src'); try { a.load(); } catch (e) { }
    if (EST.uno.url) { URL.revokeObjectURL(EST.uno.url); EST.uno.url = ''; }
    $('uno-repro').classList.add('oculto');
  }
  async function estCargarUno() {
    const mods = estMods(), U = EST.uno;
    if (mods.indexOf(U.mod) < 0) U.mod = mods.indexOf(MODULO) >= 0 ? MODULO : mods[0];
    const g = $('uno-grupos');
    g.className = mods.length > 1 ? 'est-seg' : '';
    g.innerHTML = mods.length > 1
      ? mods.map(m => '<button type="button" class="eb' + (m === U.mod ? ' on' : '') + '" data-est="uno-grupo" data-mod="' + esc(m) + '">' + esc(nombreMod(m)) + '</button>').join('')
      : '<span class="uno-grupo1">' + esc(nombreMod(mods[0])) + '</span>';
    U.sel = null; $('uno-det').classList.add('oculto'); $('uno-buscar').value = ''; estUnoDetener();
    const m = U.mod;
    if (!U.cat[m]) {
      $('uno-lista').innerHTML = '<i class="uno-vacio">Cargando catálogo…</i>';
      const r = await api('me_mis_repertorios', { modulo: m });
      if (!r || !r.ok) { $('uno-lista').innerHTML = '<div class="aviso">No se pudo leer el catálogo de ' + esc(nombreMod(m)) + ': ' + esc(textoError(r && r.error)) + '</div>'; return; }
      U.cat[m] = (r.catalogo || []).map(c => ({ idCancion: c.idCancion, titulo: c.titulo })); U.cat[m].forEach(c => { EST.cat[m + '|' + c.idCancion] = c.titulo; });
    }
    if (U.mod === m) estUnoFiltrar();
  }
  function estUnoFiltrar() {
    const U = EST.uno, l = U.cat[U.mod] || [], q = estNorm($('uno-buscar').value).trim();
    const f = l.filter(c => !q || estNorm(c.titulo + ' ' + c.idCancion).indexOf(q) >= 0);
    $('uno-lista').innerHTML = f.length
      ? f.map(c => '<button type="button" class="uno-fila' + (U.sel === c.idCancion ? ' on' : '') + '" data-est="uno-sel" data-cid="' + esc(c.idCancion) + '">' + esc(c.titulo) + '</button>').join('')
      : '<i class="uno-vacio">' + (l.length ? 'Ninguna canción coincide con la búsqueda.' : 'Este grupo no tiene canciones activas.') + '</i>';
  }
  async function estUnoVer(id) {
    const U = EST.uno, m = U.mod; U.sel = id; estUnoFiltrar(); estUnoDetener();
    $('uno-det').classList.remove('oculto'); $('uno-det').querySelector('.uno-tit').textContent = EST.cat[m + '|' + id] || id;
    $('uno-recs').innerHTML = '<i class="uno-vacio">Cargando recursos…</i>';
    const r = await api('recursos_cancion', { idCancion: id, modulo: m });
    if (U.sel !== id || U.mod !== m) return;                      // eligió otro canto mientras cargaba
    if (!r || !r.ok) { $('uno-recs').innerHTML = '<div class="aviso">No se pudieron leer los recursos: ' + esc(textoError(r && r.error)) + '</div>'; return; }
    const t = r.recursos || [], pdf = t.filter(x => x.tipo === 'PDF'), mp3 = t.filter(x => x.tipo === 'MP3');
    EST.recAll[m + '|' + id] = t; EST.rec[m + '|' + id] = pdf;
    const fila = (x, ico, acc, rot) => '<div class="uno-rec"><span class="ic">' + ico + '</span><span class="nom" title="' + esc(x.nombreArchivo || '') + '">' + esc(estNombreRec(x)) + '</span>'
      + (estParteRec(x) ? '<span class="par">' + esc(estParteRec(x)) + '</span>' : '') + '<button type="button" class="eb" data-est="' + acc + '" data-aid="' + esc(x.idArchivo) + '">' + rot + '</button>'
      + (PUEDE_DESCARGAR ? '<button type="button" class="eb" data-est="uno-desc" data-tipo="' + (x.tipo === 'MP3' ? 'mp3' : 'pdf') + '" data-aid="' + esc(x.idArchivo) + '" title="Descargar con marca de agua" aria-label="Descargar ' + esc(estNombreRec(x)) + '">⬇</button>' : '') + '</div>';
    $('uno-recs').innerHTML = '<h3>Partituras y letras (' + pdf.length + ')</h3>' + (pdf.length ? pdf.map(x => fila(x, '📄', 'uno-leer', 'Leer')).join('') : '<i class="uno-vacio">Sin PDF disponibles para usted.</i>')
      + '<h3>Audios (' + mp3.length + ')</h3>' + (mp3.length ? mp3.map(x => fila(x, '🎧', 'uno-audio', '▶ Escuchar')).join('') : '<i class="uno-vacio">Sin audios disponibles para usted.</i>');
  }
  async function estUnoAudio(aid) {
    const U = EST.uno, id = U.sel; if (!id) return;
    const rec = (EST.recAll[U.mod + '|' + id] || []).filter(x => x.idArchivo === aid)[0];
    log('Cargando audio…');
    const r = await api('mp3', { idCancion: id, idArchivo: aid, modulo: U.mod });
    if (U.sel !== id) return;
    if (!r || !r.ok) { log('No se pudo cargar el audio: ' + textoError(r && r.error)); return; }
    estUnoDetener();
    U.url = URL.createObjectURL(new Blob([aBytes(r.base64)], { type: r.tipo || 'audio/mpeg' }));
    const a = $('uno-audio'); a.src = U.url; $('uno-repro').classList.remove('oculto');
    $('uno-ahora').textContent = '🎧 ' + (rec ? estNombreRec(rec) : 'Audio');
    a.play().catch(() => log('Pulse ▶ para reproducir.'));
  }

  /* ---- Eventos y ensayos ---- */
  async function estCargarProg() {
    const box = $('est-prog-lista'); box.innerHTML = '<i>Cargando programación…</i>'; let h = '';
    const mods = estMods(), multi = mods.length > 1, RES = {};
    await Promise.all(mods.reduce((a, m) => a.concat(['Evento', 'Ensayo'].map(async c => { RES[m + '|' + c] = await api('listar_eventos', { clase: c, modulo: m }); })), []));   // v6.2.0: 2×agrupaciones consultas EN PARALELO (antes en fila)
    for (const m of mods) {
      if (multi) h += '<h2 class="est-grupo" style="margin:14px 0 4px;font-size:17px">' + esc(nombreMod(m)) + '</h2>';
      for (const clase of ['Evento', 'Ensayo']) {
        const r = RES[m + '|' + clase];
        if (!r || !r.ok) { h += '<div class="aviso">No se pudo leer la programación de ' + clase.toLowerCase() + 's' + (multi ? ' de ' + esc(nombreMod(m)) : '') + ': ' + esc(textoError(r && r.error)) + '</div>'; continue; }
        const l = (r.eventos || []).slice().sort((a, b) => String(a.fecha).localeCompare(String(b.fecha)));
        h += '<h3>' + (clase === 'Evento' ? '📅 Eventos' : '🎧 Ensayos') + '</h3>' + (l.map((e, i) => '<div class="est-ev ' + (clase === 'Evento' ? 'ev' : 'en') + '"><b>' + clase + ' ' + (i + 1) + ' · ' + esc(e.nombre) + (multi ? ' · ' + esc(nombreMod(m)) : '') + '</b> <span style="font-size:12px">' + esc(e.fecha) + '</span> <button class="eb" data-est="ev-abrir" data-id="' + esc(e.idEvento) + '" data-mod="' + esc(m) + '" type="button">Temas y partituras</button><div class="est-det oculto" id="evd-' + esc(m) + '-' + esc(e.idEvento) + '"></div></div>').join('') || '<i style="font-size:13px">Sin programación vigente.</i>');
      }
    }
    box.innerHTML = h;
  }
  const estSelEl = (ctx, id) => Array.prototype.slice.call(document.querySelectorAll('#est-prog-lista select[data-est-sel]')).filter(x => x.dataset.estSel === ctx + '|' + id)[0];
  async function estAbrirEvento(id, m) {
    m = m || MODULO;
    const det = $('evd-' + m + '-' + id); if (!det) return;
    if (det.dataset.listo === '1') { det.classList.toggle('oculto'); return; }
    det.classList.remove('oculto'); det.innerHTML = '<i>Cargando temas…</i>';
    const r = await api('evento_activo', { idEvento: id, modulo: m });
    if (!r || !r.ok) { det.innerHTML = '<span class="aviso">' + esc(textoError(r && r.error)) + '</span>'; return; }
    const sets = EST.sets[m + '|' + id] = r.sets || []; det.dataset.listo = '1'; let h = '';
    sets.forEach(s => {
      h += '<div style="margin-top:8px"><b>Set ' + esc(s.numeroSet) + '</b> <button class="eb" data-est="set-leer" data-id="' + esc(id) + '" data-mod="' + esc(m) + '" data-set="' + esc(s.idSet) + '" type="button">📖 Leer este set</button></div>';
      (s.canciones || []).forEach((c, i) => { h += '<div class="est-fila">' + (i + 1) + '. <b>' + esc(c.titulo) + '</b> <select data-est-sel="' + esc(s.idSet) + '|' + esc(c.idCancion) + '"><option value="">Cargando opciones…</option></select></div>'; });
    });
    det.innerHTML = (h ? '<div><button class="eb" data-est="ev-leer" data-id="' + esc(id) + '" data-mod="' + esc(m) + '" type="button">📖 Leer todo el evento</button></div>' + h : '<i>Aún no tiene temas.</i>');
    const refrescar = () => estEtiquetasLeer(det, id, m);
    sets.forEach(s => (s.canciones || []).forEach(c => { estLlenarLista(estSelEl(s.idSet, c.idCancion), c.idCancion, id, m, '', refrescar); }));
  }
  function estItemsDe(id, setId, m) {
    m = m || MODULO; const out = [];
    (EST.sets[m + '|' + id] || []).forEach(s => { if (setId && s.idSet !== setId) return; (s.canciones || []).forEach(c => { const el = estSelEl(s.idSet, c.idCancion); if (el && el.value) out.push({ idCancion: c.idCancion, doc: el.value, titulo: c.titulo, ctx: s.idSet, ev: id, mod: m }); }); });
    return out;
  }
  async function estLeer(items, rotulo) {
    if (!items.length) { log('Elija al menos una partitura para leer.'); return; }
    EST.seq = items; EST.idx = 0; EST.rotulo = rotulo || ''; estMostrarLector(true); lecRepOpciones(); lecLista(); estCargarReps();
    lecMenu(false);                                               // se abre solo la hoja; el menú se abre con el botón flotante
    await estAbrirIdx(0, 1);
  }
  const estRotulo = b => ((b.closest('.est-ev') || document).querySelector('b') || {}).textContent || '';
  async function estCargarReps() {
    if (EST.repsOk) return;
    const g = await estCatalogoGlobal();
    if (g) { EST.reps = g.reps; EST.repsOk = true; }
    lecRepOpciones();
  }
  function lecRepOpciones() {
    $('lec-rep').innerHTML = '<option value="">▸ ' + esc(EST.rotulo || 'Set actual') + '</option>' + EST.reps.map(r => '<option value="' + esc(r.idRepertorio) + '">' + esc(r.nombre) + '</option>').join('');
    $('lec-rep').value = '';
  }
  function lecLista() {
    $('lec-lista').innerHTML = EST.seq.map((it, i) => '<button type="button" class="lec-song' + (i === EST.idx ? ' on' : '') + '" data-est="tema" data-i="' + i + '" title="' + esc(it.titulo) + '"><span class="n">' + (i + 1) + '</span><span class="t">' + esc(it.titulo) + '</span></button>'
      + (i === EST.idx ? '<div class="lec-doc oculto" id="lec-doc-box">Documento<select id="lec-doc"></select></div>' : '')).join('');
    lecDocs();
  }
  async function lecDocs() {
    const it = EST.seq[EST.idx]; if (!it || !$('lec-doc')) return;
    const p = await estPdfsDe(it.idCancion, it.ev, it.mod), el = $('lec-doc'); if (!el) return;
    el.innerHTML = p.map(d => '<option value="' + esc(d.idArchivo) + '">' + esc(d.nombre || d.nombreArchivo || d.parte) + '</option>').join(''); el.value = it.doc;
    $('lec-doc-box').classList.toggle('oculto', p.length < 2);      // con una sola partitura no hay nada que elegir: no se muestra el selector
  }
  async function estAbrirIdx(i, pagina) {
    if (i < 0 || i >= EST.seq.length) return;
    EST.idx = i; lecLista(); estActualizarNav(); const it = EST.seq[i];
    await estAbrir(it.idCancion, it.doc, pagina === undefined ? 1 : pagina, it.mod || MODULO, it.ctx);       // al cambiar de tema se empieza en la primera página (-1 = la última)
  }
  function estActualizarNav() {
    const it = EST.seq[EST.idx]; if (!it) return;
    const enc = $('est-encadenar').checked, np = EST.pdf ? EST.pdf.numPages : 1, ult = EST.idx >= EST.seq.length - 1;
    $('est-titulo').textContent = (EST.idx + 1) + '/' + EST.seq.length + ' · ' + it.titulo;
    $('lec-chip').textContent = 'Tema ' + (EST.idx + 1) + '/' + EST.seq.length + ' · Pág. ' + EST.page + '/' + (EST.pdf ? np : '–');
    document.querySelectorAll('[data-est="cprev"]').forEach(b => { b.disabled = EST.idx <= 0; });
    document.querySelectorAll('[data-est="cnext"]').forEach(b => { b.disabled = ult; });
    document.querySelectorAll('[data-est="prev"]').forEach(b => { b.disabled = !(EST.page > 1 || (enc && EST.idx > 0)); });
    document.querySelectorAll('[data-est="next"]').forEach(b => { b.disabled = !(EST.page < np || (enc && !ult)); });
    $('est-flota-t').textContent = '· ' + (EST.idx + 1) + '/' + EST.seq.length + (EST.pdf ? ' · pág. ' + EST.page : '');
  }
  // Salto de tema sin bloquear la pantalla: si se toca varias veces seguidas, gana el último destino.
  let estTemaBusy = false, estTemaPend = null;
  async function estIrTema(i, pagina) {
    if (i < 0 || i >= EST.seq.length) return;
    if (estTemaBusy) { estTemaPend = [i, pagina]; return; }
    estTemaBusy = true;
    try { await estAbrirIdx(i, pagina); } finally { estTemaBusy = false; if (estTemaPend) { const p = estTemaPend; estTemaPend = null; estIrTema(p[0], p[1]); } }
  }
  // Pasar página: al final de una partitura salta al tema siguiente (y hacia atrás, a la última página del tema anterior) si «encadenar» está activo.
  async function estPaso(d) {
    if (!EST.pdf) return;
    const n = EST.page + d;
    if (n >= 1 && n <= EST.pdf.numPages) { estIrPagina(n); return; }
    if (!$('est-encadenar').checked) { estEstado(d > 0 ? 'Última página' : 'Primera página'); return; }
    const j = EST.idx + d;
    if (j < 0 || j >= EST.seq.length) { estEstado(d > 0 ? 'Fin del set' : 'Inicio del set'); return; }
    await estIrTema(j, d > 0 ? 1 : -1);
  }
  function estMostrarLector(si) {
    document.body.classList.toggle('leyendo', !!si); $('est-lector').classList.toggle('oculto', !si); $('est-flota').classList.add('oculto');
    if (si) lecLayout();
  }

  /* ---- Mi set del catálogo (máximo 10 temas, una partitura por tema) ---- */
  async function estCargarCat() {
    const g = await estCatalogoGlobal(); if (!g) return;
    EST.reps = g.reps; EST.catLista = g.cat; EST.catMulti = g.multi; if ($('est-buscar')) $('est-buscar').value = '';
    estFiltrarCat();
    estPintarReps(EST.rep ? EST.rep.idRepertorio : '');
  }
  const estNorm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function estFiltrarCat() {          // buscador del catálogo: por título, sin acentos ni mayúsculas
    const q = estNorm(($('est-buscar') || {}).value).trim(), previo = $('est-cat').value;
    const l = (EST.catLista || []).filter(c => !q || estNorm(c.titulo).indexOf(q) >= 0);
    $('est-cat').innerHTML = l.map(c => '<option value="' + esc(c.modulo + '|' + c.idCancion) + '">' + esc(c.titulo) + (EST.catMulti ? ' · ' + esc(nombreMod(c.modulo)) : '') + '</option>').join('') || '<option value="">Sin resultados</option>';
    if (previo && l.some(c => c.modulo + '|' + c.idCancion === previo)) $('est-cat').value = previo;
  }
  function estPintarReps(sel) {
    $('est-rep').innerHTML = '<option value="">— Nuevo set —</option>' + EST.reps.map(r => '<option value="' + esc(r.idRepertorio) + '">' + esc(r.nombre) + '</option>').join('');
    $('est-rep').value = sel || ''; estElegirRep();
  }
  function estElegirRep() {
    const id = $('est-rep').value, r = EST.reps.filter(x => x.idRepertorio === id)[0];
    EST.rep = r ? JSON.parse(JSON.stringify(r)) : { idRepertorio: '', nombre: '', items: [] };
    $('est-nombre').value = EST.rep.nombre; estPintarItems();
  }
  function estPintarItems() {
    const r = EST.rep, box = $('est-items');
    box.innerHTML = r.items.map((it, i) => '<div class="est-item"><b>' + (i + 1) + '. ' + esc(estTit(it.modulo, it.idCancion)) + (EST.catMulti ? ' · ' + esc(nombreMod(it.modulo || MODULO)) : '') + '</b> <select data-est-it="' + i + '"><option value="">Cargando…</option></select> <button class="eb" data-est="up" data-i="' + i + '" type="button">▲</button><button class="eb" data-est="dn" data-i="' + i + '" type="button">▼</button><button class="eb" data-est="quitar-c" data-i="' + i + '" type="button">Quitar</button></div>').join('') || '<i style="font-size:13px">Añada hasta 10 temas del catálogo.</i>';
    $('est-cuenta').textContent = r.items.length + ' / 10 temas';
    const porMod = {}; r.items.forEach(it => { const m = it.modulo || MODULO; (porMod[m] = porMod[m] || []).push(it.idCancion); });
    r.items.forEach((it, i) => { estLlenarLista(box.querySelector('[data-est-it="' + i + '"]'), it.idCancion, undefined, it.modulo || MODULO, (it.docs || [])[0] || ''); });
  }

  /* ---------- Visor ---------- */
  function estVersion(r) { const b = r.base64 || ''; let h = 2166136261; for (let i = 0; i < b.length; i += 997) { h ^= b.charCodeAt(i); h = (h * 16777619) >>> 0; } return (r.bytes || 0) + '-' + h; }
  /* ---- v6.10.0: lector sin esperas. Memoria solamente (no se guarda nada en el dispositivo); se vacía al cerrar sesión. ---- */
  const PDFC = new Map(), PDFC_TTL = 600000, PDFC_MAX = 4, PRECARGA_TEMAS = 2;
  const pdfClave = (m, c, a) => m + '|' + c + '|' + a;
  function estPdfObtener(idC, idA, m, ev, precarga) {
    const k = pdfClave(m, idC, idA); let e = PDFC.get(k);
    if (e && Date.now() - e.t > PDFC_TTL) { PDFC.delete(k); e = null; }
    if (e) return e;
    e = { prefetch: !!precarga, reportado: false, t: Date.now() };
    e.p = Promise.resolve(api('pdf', Object.assign({ idCancion: idC, idArchivo: idA, modulo: m }, ctxEns(), ev ? { ctxEvento: ev } : {}, { modulo: m }, precarga ? { precarga: true } : {})))
      .then(r => { if (!r || !r.ok) PDFC.delete(k); return r; }, err => { PDFC.delete(k); throw err; });
    PDFC.set(k, e);
    while (PDFC.size > PDFC_MAX) { const f = PDFC.keys().next().value; if (f === k) break; PDFC.delete(f); }
    return e;
  }
  let ptBusy = false;
  async function estPrecargarTemas() {       // descarga en segundo plano los próximos temas del set, para que saltar de tema sea instantáneo
    if (!PRECARGA_OK || ptBusy || !EST.seq.length || (navigator.connection && navigator.connection.saveData)) return;
    ptBusy = true;
    try {
      await new Promise(r => setTimeout(r, 900));
      for (let d = 1; d <= PRECARGA_TEMAS; d++) {
        const it = EST.seq[EST.idx + d]; if (!it || !it.idCancion) break;
        try { await estPdfObtener(it.idCancion, it.doc, it.mod || MODULO, it.ev, true).p; } catch (x) { }
      }
    } finally { ptBusy = false; }
  }
  function estLimpiarCaches(todo) { PC.clear(); pcBytes = 0; EST.geo = {}; if (todo) PDFC.clear(); }
  async function estAbrir(idCancion, idArchivo, pagina, modulo, ctx) {
    const m = modulo || MODULO, t0 = performance.now();
    // Al cambiar de canción, nunca conservar el reloj, segmentos ni análisis del tema anterior.
    if (typeof sonCambioPartitura === 'function') sonCambioPartitura();
    await estFlush();
    const ev = EST.seq[EST.idx] && EST.seq[EST.idx].ev, hit = PDFC.has(pdfClave(m, idCancion, idArchivo));
    const ent = estPdfObtener(idCancion, idArchivo, m, ev, false);
    let r; try { r = await ent.p; } catch (e) { r = null; }
    if (!r || !r.ok) { log('No se pudo cargar la partitura: ' + textoError(r && r.error)); return; }
    if (ent.prefetch && !ent.reportado) { ent.reportado = true; Promise.resolve(api('actividad_apertura', { idCancion: idCancion, modulo: m })).catch(() => { }); }   // solo cuenta cuando el usuario realmente abre el tema
    let pdf;
    try { pdf = await (await cargarPdfJs()).getDocument({ data: aBytes(r.base64), isEvalSupported: false }).promise; }
    catch (e) { log('No se pudo mostrar la partitura: ' + e.message); return; }
    if (EST.pdf) { try { EST.pdf.destroy(); } catch (e) { } }
    medir(hit ? 'lector:tema_en_memoria' : 'lector:tema_desde_red', performance.now() - t0, true);
    EST.tok++; estLimpiarCaches(false);
    EST.bytes = aBytes(r.base64); EST.sel = null; EST.pdf = pdf; EST.cancion = idCancion; EST.doc = idArchivo; EST.mod = m; EST.ctx = ctx || ''; EST.ver = estVersion(r); EST.zoom = 1; EST.auto = true; EST.undo = []; EST.redo = [];
    let g = null; try { g = await estGet('anot', estClave()); } catch (e) { log('Almacenamiento local no disponible: ' + e.message); }
    EST.anot = { pages: (g && g.pages) || {} };
    $('est-aviso').textContent = g && g.ver && g.ver !== EST.ver ? '⚠ Esta partitura cambió desde que la anotó: sus anotaciones podrían no coincidir.' : '';
    if (!pagina) { try { const p = await estGet('pos', 'pg|' + estClave()); pagina = p && p.page; } catch (e) { } }
    EST.page = pagina === -1 ? pdf.numPages : Math.min(Math.max(1, pagina || 1), pdf.numPages);
    $('est-area').classList.remove('oculto');
    await estRender();
  }
  /* Páginas ya dibujadas en memoria (LRU por tamaño): volver a una página o avanzar a una vecina es copiar un lienzo, no volver a dibujar. */
  const PC = new Map(), PC_MAX = 90e6; let pcBytes = 0;
  const pcClave = (pg, ancho, dpr) => EST.tok + '|' + pg + '|' + Math.round(ancho) + '|' + dpr;
  function pcPoner(k, ent) {
    if (PC.has(k)) { pcBytes -= PC.get(k).bytes; PC.delete(k); }
    PC.set(k, ent); pcBytes += ent.bytes;
    while (pcBytes > PC_MAX && PC.size > 1) { const f = PC.keys().next().value; if (f === k) break; pcBytes -= PC.get(f).bytes; PC.delete(f); }
  }
  function pcTomar(k) { const e = PC.get(k); if (e) { PC.delete(k); PC.set(k, e); } return e; }
  async function estGeo(pdf, pg) { let g = EST.geo[pg]; if (!g) { const page = await pdf.getPage(pg), b = page.getViewport({ scale: 1 }); g = EST.geo[pg] = { w: b.width, h: b.height }; } return g; }
  function estMedidas(g, area) {
    const zoom = EST.auto ? (Math.min(1, (area.clientHeight - 14) / ((area.clientWidth - 14) * g.h / g.w)) || 1) : EST.zoom;       // por defecto se ve la hoja COMPLETA
    return { zoom: zoom, ancho: Math.max(200, area.clientWidth - 12) * zoom, dpr: Math.min(window.devicePixelRatio || 1, 2) };
  }
  async function estRenderFuera(pdf, pg, tok, g, m) {       // dibuja en un lienzo aparte: la pantalla sigue mostrando la página anterior hasta que esta esté lista
    const page = await pdf.getPage(pg), vp = page.getViewport({ scale: (m.ancho / g.w) * m.dpr });
    const cv = document.createElement('canvas'); cv.width = Math.ceil(vp.width); cv.height = Math.ceil(vp.height);
    await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
    if (tok !== EST.tok) return null;
    try { aplicarMarca(cv, await prepararMarca()); } catch (e) { }
    return { cv: cv, w: cv.width, h: cv.height, cssW: m.ancho, cssH: vp.height / m.dpr, bytes: cv.width * cv.height * 4 };
  }
  function estPintarEnt(ent, area) {       // cambio de página síncrono: no hay instante en blanco
    const cv = $('est-pdf'), ink = $('est-ink');
    cv.width = ink.width = ent.w; cv.height = ink.height = ent.h;
    cv.style.width = ink.style.width = ent.cssW + 'px'; cv.style.height = ink.style.height = ent.cssH + 'px';
    cv.getContext('2d').drawImage(ent.cv, 0, 0);
    estPintar(); $('est-pag').value = EST.page; $('est-total').textContent = '/' + EST.pdf.numPages;
    $('est-lector').classList.toggle('zoomed', area.scrollWidth > area.clientWidth + 2 || area.scrollHeight > area.clientHeight + 2);
    estActualizarNav(); estPosGuardar(); estPrecargar(); if (typeof sonPaginaCambio === 'function') sonPaginaCambio();
  }
  async function estRenderUno() {
    const pdf = EST.pdf, tok = EST.tok, pg = EST.page, area = $('est-area'); if (!pdf || !area.clientWidth) return;
    const t0 = performance.now();
    const g = await estGeo(pdf, pg); if (tok !== EST.tok || pg !== EST.page) return;
    if (EST.ajustarPend) { EST.auto = true; EST.ajustarPend = false; }
    const m = estMedidas(g, area); if (EST.auto) EST.zoom = m.zoom;
    area.style.touchAction = EST.zoom > 1.05 ? 'pan-x pan-y pinch-zoom' : 'pan-y pinch-zoom';
    const k = pcClave(pg, m.ancho, m.dpr); let ent = pcTomar(k); const enCache = !!ent;
    if (!ent) { try { ent = await estRenderFuera(pdf, pg, tok, g, m); } catch (e) { return; } if (!ent) return; pcPoner(k, ent); }
    if (tok !== EST.tok || pg !== EST.page) return;        // el usuario ya pidió otra página: el bucle de estRender la pinta (esta queda guardada)
    estPintarEnt(ent, area);
    medir(enCache ? 'lector:pagina_en_memoria' : 'lector:pagina_dibujada', performance.now() - t0, true);
  }
  // Un solo dibujo a la vez; los toques durante un dibujo solo cambian el destino (gana el último) y no cancelan trabajo en curso.
  async function estRender(ajustar) {
    if (!EST.pdf) return;
    if (ajustar) EST.ajustarPend = true;
    if (EST.rBusy) { EST.rAgain = true; return; }
    EST.rBusy = true;
    try { do { EST.rAgain = false; await estRenderUno(); } while (EST.rAgain); }
    finally { EST.rBusy = false; }
  }
  let pfBusy = false;
  function estPrecargar() { clearTimeout(EST.pft); EST.pft = setTimeout(estPrecargarYa, 150); estPrecargarTemas(); }
  async function estPrecargarYa() {       // con el lector en reposo, deja listas las páginas vecinas (+1, −1, +2)
    if (pfBusy || EST.rBusy || !EST.pdf) return; pfBusy = true;
    const pdf = EST.pdf, tok = EST.tok, area = $('est-area'), p0 = EST.page;
    try {
      for (const d of [1, -1, 2]) {
        const n = p0 + d; if (n < 1 || n > pdf.numPages) continue;
        const g = await estGeo(pdf, n), m = estMedidas(g, area), k = pcClave(n, m.ancho, m.dpr);
        if (PC.has(k)) continue; if (EST.rBusy || tok !== EST.tok || EST.page !== p0) break;
        const ent = await estRenderFuera(pdf, n, tok, g, m); if (ent && tok === EST.tok) pcPoner(k, ent);
      }
    } catch (e) { } finally { pfBusy = false; if (EST.pdf && EST.page !== p0) estPrecargar(); }
  }
  function estIrPagina(n) {
    if (!EST.pdf) return; n = Math.min(Math.max(1, n | 0), EST.pdf.numPages); if (n === EST.page) return;
    EST.page = n; $('est-pag').value = n; estActualizarNav(); estRender();       // el número cambia al instante, aunque el dibujo tarde
  }
  async function estPosGuardar() {
    try { await estPut('pos', 'pg|' + estClave(), { page: EST.page }); await estPut('pos', 'ult|' + estU(), { idRep: EST.rep && EST.rep.idRepertorio, cancion: EST.cancion, doc: EST.doc, mod: EST.mod, page: EST.page }); } catch (e) { }
  }

  /* ---------- Anotaciones (vectoriales, coordenadas normalizadas 0..1 respecto a la página) ---------- */
  const estTrazos = (p) => (EST.anot.pages[p || EST.page] = EST.anot.pages[p || EST.page] || []);
  /* ---- geometría (px sobre el lienzo; las anotaciones se guardan normalizadas 0..1) ---- */
  function estCaja(s, W, H) {
    const xs = s.pts.map(q => q[0] * W), ys = s.pts.map(q => q[1] * H);
    if (s.t === 't') { const tam = s.s * W, ls = String(s.x).split('\n'), an = Math.max.apply(null, ls.map(l => l.length)) * tam * 0.58; return { x0: xs[0], y0: ys[0], x1: xs[0] + an, y1: ys[0] + ls.length * tam * 1.2 }; }
    return { x0: Math.min.apply(null, xs), y0: Math.min.apply(null, ys), x1: Math.max.apply(null, xs), y1: Math.max.apply(null, ys) };
  }
  function estDist(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy, t = l2 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0; return Math.hypot(px - ax - t * dx, py - ay - t * dy); }
  function estToca(s, p, W, H, lim) {
    const px = p[0] * W, py = p[1] * H, P = s.pts.map(q => [q[0] * W, q[1] * H]);
    if (s.t === 't') { const b = estCaja(s, W, H); return px >= b.x0 - lim && px <= b.x1 + lim && py >= b.y0 - lim && py <= b.y1 + lim; }
    if (s.t === 'r' && P.length > 1) { const b = estCaja(s, W, H); return estDist(px, py, b.x0, b.y0, b.x1, b.y0) < lim || estDist(px, py, b.x1, b.y0, b.x1, b.y1) < lim || estDist(px, py, b.x1, b.y1, b.x0, b.y1) < lim || estDist(px, py, b.x0, b.y1, b.x0, b.y0) < lim; }
    if (s.t === 'e' && P.length > 1) { const b = estCaja(s, W, H), rx = (b.x1 - b.x0) / 2 || 1, ry = (b.y1 - b.y0) / 2 || 1, r = Math.hypot((px - (b.x0 + rx)) / rx, (py - (b.y0 + ry)) / ry); return Math.abs(r - 1) * Math.min(rx, ry) < lim; }
    const Q = (s.t === 'l' || s.t === 'a') ? [P[0], P[P.length - 1]] : P;
    if (Q.length === 1) return Math.hypot(px - Q[0][0], py - Q[0][1]) < lim;
    for (let i = 1; i < Q.length; i++) if (estDist(px, py, Q[i - 1][0], Q[i - 1][1], Q[i][0], Q[i][1]) < lim) return true;
    return false;
  }
  function estDibujar(x, s, W, H) {
    if (!s.pts.length) return;
    const P = s.pts.map(q => [q[0] * W, q[1] * H]);
    x.save(); x.globalAlpha = s.o; x.strokeStyle = s.c; x.fillStyle = s.c; x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = s.w * W;
    if (s.t === 'h') x.globalCompositeOperation = 'multiply';
    if (s.t === 't') { const tam = s.s * W; x.font = '600 ' + tam + 'px Arial, sans-serif'; x.textBaseline = 'top'; String(s.x).split('\n').forEach((l, i) => x.fillText(l, P[0][0], P[0][1] + i * tam * 1.2)); }
    else if (s.t === 'r' && P.length > 1) x.strokeRect(Math.min(P[0][0], P[1][0]), Math.min(P[0][1], P[1][1]), Math.abs(P[1][0] - P[0][0]), Math.abs(P[1][1] - P[0][1]));
    else if (s.t === 'e' && P.length > 1) { x.beginPath(); x.ellipse((P[0][0] + P[1][0]) / 2, (P[0][1] + P[1][1]) / 2, Math.abs(P[1][0] - P[0][0]) / 2, Math.abs(P[1][1] - P[0][1]) / 2, 0, 0, 2 * Math.PI); x.stroke(); }
    else {
      const Q = (s.t === 'l' || s.t === 'a') ? [P[0], P[P.length - 1]] : P;
      x.beginPath(); Q.forEach((p, i) => { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); if (Q.length === 1) x.lineTo(Q[0][0] + 0.1, Q[0][1]); x.stroke();
      if (s.t === 'a' && Q.length > 1) { const a = Math.atan2(Q[1][1] - Q[0][1], Q[1][0] - Q[0][0]), L = Math.max(12, x.lineWidth * 5); x.beginPath(); x.moveTo(Q[1][0], Q[1][1]); x.lineTo(Q[1][0] - L * Math.cos(a - 0.4), Q[1][1] - L * Math.sin(a - 0.4)); x.moveTo(Q[1][0], Q[1][1]); x.lineTo(Q[1][0] - L * Math.cos(a + 0.4), Q[1][1] - L * Math.sin(a + 0.4)); x.stroke(); }
    }
    x.restore();
  }
  function estPintar(extra) {
    const c = $('est-ink'), x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height);
    const ts = estTrazos(); ts.forEach(s => estDibujar(x, s, c.width, c.height)); if (extra) estDibujar(x, extra, c.width, c.height);
    if (EST.sel && ts.indexOf(EST.sel) >= 0) { const b = estCaja(EST.sel, c.width, c.height); x.save(); x.setLineDash([6, 4]); x.strokeStyle = '#4d7cfe'; x.lineWidth = 2; x.strokeRect(b.x0 - 6, b.y0 - 6, b.x1 - b.x0 + 12, b.y1 - b.y0 + 12); x.restore(); }
  }
  function estMarcar() { estEstado('● cambios pendientes'); clearTimeout(EST.tmr); EST.tmr = setTimeout(estFlush, 600); }
  async function estFlush() {
    clearTimeout(EST.tmr);
    if (!EST.pdf || !EST.doc) return;
    try { await estPut('anot', estClave(), { ver: EST.ver, pages: EST.anot.pages, t: Date.now() }); estEstado('✓ guardado en este dispositivo'); }
    catch (e) { estEstado('⚠ no se pudo guardar'); log('Error al guardar anotaciones: ' + e.message); }
  }
  function estPunto(e) { const r = $('est-ink').getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
  let estActual = null;
  const estForma = t => t === 'l' || t === 'a' || t === 'r' || t === 'e';
  (function () {
    const ink = $('est-ink');
    ink.addEventListener('pointerdown', e => {
      if (EST.tool === 'mano' || !EST.pdf) return;
      e.preventDefault();
      const gr = Number($('est-grosor').value) / 1000, op = Number($('est-op').value) / 100, p = estPunto(e), c = $('est-ink');
      if (EST.tool === 't') {
        const txt = (prompt('Texto de la anotación:') || '').slice(0, 300).trim(); if (!txt) return;
        const s = { t: 't', c: $('est-color').value, s: 0.012 + Number($('est-grosor').value) * 0.003, o: op, x: txt, pts: [p] };
        estTrazos().push(s); EST.undo.push({ p: EST.page, k: 'add', s: s }); EST.redo = []; estMarcar(); estPintar(); return;
      }
      ink.setPointerCapture(e.pointerId);
      if (EST.tool === 'b') { estActual = { borra: true }; estBorrar(e); return; }
      if (EST.tool === 's') {
        const ts = estTrazos(); EST.sel = null;
        for (let i = ts.length - 1; i >= 0; i--) if (estToca(ts[i], p, c.width, c.height, 14)) { EST.sel = ts[i]; break; }
        estActual = EST.sel ? { mueve: true, s: EST.sel, ult: p, dx: 0, dy: 0 } : null; estPintar(); return;
      }
      estActual = { t: EST.tool, c: $('est-color').value, w: EST.tool === 'h' ? gr * 5 : gr, o: EST.tool === 'h' ? Math.min(op, 0.4) : op, pts: estForma(EST.tool) ? [p, p] : [p] };
      estPintar(estActual);
    });
    ink.addEventListener('pointermove', e => {
      if (!estActual) return; e.preventDefault(); const p = estPunto(e);
      if (estActual.borra) { estBorrar(e); return; }
      if (estActual.mueve) { const dx = p[0] - estActual.ult[0], dy = p[1] - estActual.ult[1]; estActual.s.pts.forEach(q => { q[0] += dx; q[1] += dy; }); estActual.dx += dx; estActual.dy += dy; estActual.ult = p; estPintar(); return; }
      if (estForma(estActual.t)) estActual.pts[1] = p;
      else { const ev = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; (ev.length ? ev : [e]).forEach(q => estActual.pts.push(estPunto(q))); }
      estPintar(estActual);
    });
    const fin = e => {
      if (!estActual) return; const a = estActual; estActual = null;
      if (a.borra) return;
      if (a.mueve) { if (a.dx || a.dy) { EST.undo.push({ p: EST.page, k: 'mov', s: a.s, dx: a.dx, dy: a.dy }); EST.redo = []; estMarcar(); } estPintar(); return; }
      const c = $('est-ink');
      if (estForma(a.t) && Math.hypot((a.pts[1][0] - a.pts[0][0]) * c.width, (a.pts[1][1] - a.pts[0][1]) * c.height) < 4) { estPintar(); return; }   // toque sin arrastre: no crea forma
      estTrazos().push(a); EST.undo.push({ p: EST.page, k: 'add', s: a }); EST.redo = []; estMarcar(); estPintar();
    };
    ink.addEventListener('pointerup', fin); ink.addEventListener('pointercancel', fin);
  })();
  function estBorrar(e) {
    const c = $('est-ink'), p = estPunto(e), ts = estTrazos();
    for (let i = ts.length - 1; i >= 0; i--) {
      if (estToca(ts[i], p, c.width, c.height, 14)) { const s = ts.splice(i, 1)[0]; EST.undo.push({ p: EST.page, k: 'del', s: s, i: i }); EST.redo = []; estMarcar(); estPintar(); return; }
    }
  }
  function estEliminarSel() {
    const ts = estTrazos(), i = ts.indexOf(EST.sel); if (i < 0) return;
    ts.splice(i, 1); EST.undo.push({ p: EST.page, k: 'del', s: EST.sel, i: i }); EST.redo = []; EST.sel = null; estMarcar(); estPintar();
  }
  /* deshacer/rehacer: valen entre páginas (cada acción recuerda su página y el visor se mueve a ella) */
  function estAplicar(a, rehacer) {
    const ts = estTrazos(a.p);
    if (a.k === 'add') { if (rehacer) ts.push(a.s); else { const i = ts.indexOf(a.s); if (i >= 0) ts.splice(i, 1); } }
    else if (a.k === 'del') { if (rehacer) { const i = ts.indexOf(a.s); if (i >= 0) ts.splice(i, 1); } else ts.splice(Math.min(a.i, ts.length), 0, a.s); }
    else if (a.k === 'clr') { ts.length = 0; if (!rehacer) a.s.forEach(s => ts.push(s)); }
    else if (a.k === 'mov') { const g = rehacer ? 1 : -1; a.s.pts.forEach(q => { q[0] += g * a.dx; q[1] += g * a.dy; }); }
    else if (a.k === 'cld') { EST.anot.pages = rehacer ? {} : JSON.parse(a.s); }
  }
  function estTrasAccion(a) { EST.sel = null; estMarcar(); if (a.p && a.p !== EST.page) estIrPagina(a.p); else estPintar(); }
  function estDeshacer() { const a = EST.undo.pop(); if (!a) return; estAplicar(a, false); EST.redo.push(a); estTrasAccion(a); }
  function estRehacer() { const a = EST.redo.pop(); if (!a) return; estAplicar(a, true); EST.undo.push(a); estTrasAccion(a); }
  /* ---- exportación (respeta el permiso de descarga y la marca de agua) y respaldo ---- */
  const estRgb = (PL, hex) => PL.rgb(parseInt(hex.slice(1, 3), 16) / 255, parseInt(hex.slice(3, 5), 16) / 255, parseInt(hex.slice(5, 7), 16) / 255);
  function estDibujarPdf(PL, pg, fuente, s, W, H) {
    const col = estRgb(PL, s.c), P = s.pts.map(q => [q[0] * W, H - q[1] * H]), th = Math.max(0.5, (s.w || 0.003) * W), op = s.o;
    const linea = (a, b) => pg.drawLine({ start: { x: a[0], y: a[1] }, end: { x: b[0], y: b[1] }, thickness: th, color: col, opacity: op, lineCap: PL.LineCapStyle.Round });
    if (s.t === 't') { const tam = s.s * W; String(s.x).split('\n').forEach((l, i) => pg.drawText(soloLatin(l), { x: P[0][0], y: P[0][1] - tam * 0.9 - i * tam * 1.2, size: tam, font: fuente, color: col, opacity: op })); }
    else if (s.t === 'r' && P.length > 1) pg.drawRectangle({ x: Math.min(P[0][0], P[1][0]), y: Math.min(P[0][1], P[1][1]), width: Math.abs(P[1][0] - P[0][0]), height: Math.abs(P[1][1] - P[0][1]), borderColor: col, borderWidth: th, borderOpacity: op });
    else if (s.t === 'e' && P.length > 1) pg.drawEllipse({ x: (P[0][0] + P[1][0]) / 2, y: (P[0][1] + P[1][1]) / 2, xScale: Math.abs(P[1][0] - P[0][0]) / 2, yScale: Math.abs(P[1][1] - P[0][1]) / 2, borderColor: col, borderWidth: th, borderOpacity: op });
    else {
      const Q = (s.t === 'l' || s.t === 'a') ? [P[0], P[P.length - 1]] : P;
      if (Q.length === 1) linea(Q[0], [Q[0][0] + 0.1, Q[0][1]]); else for (let i = 1; i < Q.length; i++) linea(Q[i - 1], Q[i]);
      if (s.t === 'a' && Q.length > 1) { const a = Math.atan2(Q[1][1] - Q[0][1], Q[1][0] - Q[0][0]), L = Math.max(8, th * 5); linea(Q[1], [Q[1][0] - L * Math.cos(a - 0.4), Q[1][1] - L * Math.sin(a - 0.4)]); linea(Q[1], [Q[1][0] - L * Math.cos(a + 0.4), Q[1][1] - L * Math.sin(a + 0.4)]); }
    }
  }
  // v6.3.1: descarga directa (con marca de agua) de una partitura/letra/audio, solo para personas autorizadas; la descarga queda registrada en Actividad
  async function estEntregar(tipo, bytes, idCancion, mod, titulo) {
    const ok = await api('descarga_registrar', { tipo: tipo, idCancion: idCancion, modulo: mod });
    if (!ok || !ok.ok) { log('No se pudo autorizar la descarga: ' + textoError(ok && ok.error)); return; }
    const quien = ((document.querySelector('#estado-sesion b') || {}).textContent || ''), texto = textoMarca(window.__correoActual || '', quien);
    const base = soloLatin(titulo || 'archivo').replace(/[^A-Za-z0-9._ -]+/g, '_').slice(0, 60) || 'archivo';
    try {
      if (tipo === 'pdf') { const PL = await cargarPdfLib(), sil = await prepararMarca(); descargarBlob(new Blob([await estamparPdf(PL, bytes, texto, sil)], { type: 'application/pdf' }), base.replace(/\.pdf$/i, '') + ' (Palermo).pdf'); }
      else descargarBlob(new Blob([etiquetarMp3(bytes, texto)], { type: 'audio/mpeg' }), base.replace(/\.mp3$/i, '') + ' (Palermo).mp3');
      log('Descarga lista con marca de agua. Queda registrada a su nombre.');
    } catch (e) { log('No se pudo preparar la descarga: ' + e.message); }
  }
  async function estDescargarOriginal() {
    if (!PUEDE_DESCARGAR) { log('Su cuenta no tiene permiso de descarga.'); return; }
    if (!EST.pdf || !EST.bytes) { log('Abra una partitura primero.'); return; }
    await estEntregar('pdf', EST.bytes, EST.cancion, EST.mod, EST.cat[EST.mod + '|' + EST.cancion] || 'partitura');
  }
  async function estUnoDescargar(aid, tipo) {
    const U = EST.uno, id = U.sel, m = U.mod; if (!id || !aid) return;
    if (!PUEDE_DESCARGAR) { log('Su cuenta no tiene permiso de descarga.'); return; }
    const rec = (EST.recAll[m + '|' + id] || []).filter(x => x.idArchivo === aid)[0];
    log('Preparando la descarga…');
    const r = await api(tipo === 'mp3' ? 'mp3' : 'pdf', { idCancion: id, idArchivo: aid, modulo: m });
    if (!r || !r.ok) { log('No se pudo leer el archivo: ' + textoError(r && r.error)); return; }
    await estEntregar(tipo === 'mp3' ? 'audio' : 'pdf', aBytes(r.base64), id, m, (EST.cat[m + '|' + id] || id) + (rec ? ' - ' + estNombreRec(rec) : ''));
  }
  async function estExportarPdf() {
    if (!EST.pdf || !EST.bytes) { log('Abra una partitura primero.'); return; }
    if (!PUEDE_DESCARGAR) { log('Su cuenta no tiene permiso de descarga: no se puede exportar el PDF anotado.'); return; }
    const ok = await api('descarga_registrar', { tipo: 'pdf', idCancion: EST.cancion, modulo: EST.mod });
    if (!ok || !ok.ok) { log('No se pudo autorizar la descarga: ' + textoError(ok && ok.error)); return; }
    await estFlush();
    try {
      const quien = ((document.querySelector('#estado-sesion b') || {}).textContent || ''), texto = textoMarca(window.__correoActual || '', quien);
      const PL = await cargarPdfLib(), sil = await prepararMarca();
      const doc = await PL.PDFDocument.load(await estamparPdf(PL, EST.bytes, texto, sil), { ignoreEncryption: true }), fuente = await doc.embedFont(PL.StandardFonts.HelveticaBold), pgs = doc.getPages();
      Object.keys(EST.anot.pages).forEach(n => { const pg = pgs[Number(n) - 1]; if (pg) EST.anot.pages[n].forEach(s => estDibujarPdf(PL, pg, fuente, s, pg.getWidth(), pg.getHeight())); });
      const base = soloLatin(EST.cat[EST.mod + '|' + EST.cancion] || 'partitura').replace(/[^A-Za-z0-9._ -]+/g, '_').slice(0, 50) || 'partitura';
      descargarBlob(new Blob([await doc.save()], { type: 'application/pdf' }), base + ' (anotada).pdf');
      log('PDF anotado listo, con marca de agua. El original no se modificó.');
    } catch (e) { log('No se pudo exportar: ' + e.message); }
  }
  function estRespaldo() {
    if (!EST.pdf) return;
    descargarBlob(new Blob([JSON.stringify({ formato: 'palermo-anotaciones', v: 1, cancion: EST.cancion, modulo: EST.mod, doc: EST.doc, ver: EST.ver, pages: EST.anot.pages })], { type: 'application/json' }), 'anotaciones ' + (soloLatin(EST.cat[EST.mod + '|' + EST.cancion] || EST.cancion).replace(/[^A-Za-z0-9._ -]+/g, '_').slice(0, 40)) + '.json');
  }
  const estNum = (v, a, b, d) => (typeof v === 'number' && isFinite(v)) ? Math.min(b, Math.max(a, v)) : d;
  function estValidarPaginas(pg) {          // el archivo importado no es de confianza: solo se aceptan formas y valores conocidos
    const out = {};
    Object.keys(pg || {}).slice(0, 500).forEach(n => {
      if (!/^\d{1,4}$/.test(n) || !Array.isArray(pg[n])) return;
      out[n] = pg[n].slice(0, 3000).filter(s => s && 'phlaret'.indexOf(s.t) >= 0 && s.t.length === 1 && Array.isArray(s.pts) && s.pts.length && s.pts.length <= 8000 && /^#[0-9a-fA-F]{6}$/.test(s.c || ''))
        .map(s => { const r = { t: s.t, c: s.c, o: estNum(s.o, 0.05, 1, 1), pts: s.pts.map(q => [estNum(q && q[0], -0.5, 1.5, 0), estNum(q && q[1], -0.5, 1.5, 0)]) };
          if (s.t === 't') { r.s = estNum(s.s, 0.005, 0.12, 0.02); r.x = String(s.x || '').slice(0, 300); } else r.w = estNum(s.w, 0.0005, 0.08, 0.003); return r; });
    });
    return out;
  }
  function estHerramienta(t) {
    EST.tool = t; $('est-lector').classList.toggle('anota', t !== 'mano'); const fg = $('lec-fig'); if (fg) { fg.classList.toggle('on', t === 'r' || t === 'e'); fg.querySelector('b').textContent = t === 'e' ? 'Elipse' : 'Figura'; fg.querySelector('i').textContent = t === 'e' ? '◯' : '▭'; } if (t !== 's') { EST.sel = null; if (EST.pdf) estPintar(); } $('est-ink').style.touchAction = t === 'mano' ? 'auto' : 'none'; $('est-ink').style.pointerEvents = t === 'mano' ? 'none' : 'auto';
    document.querySelectorAll('[data-est-tool]').forEach(b => b.classList.toggle('on', b.dataset.estTool === t));
  }

  /* ---------- Eventos de la pantalla ---------- */
  $('est-rep').onchange = estElegirRep; $('est-buscar').addEventListener('input', estFiltrarCat); $('uno-buscar').addEventListener('input', estUnoFiltrar);
  $('est-global').onchange = () => conOcupado(async () => { const r = await api('me_global_set', { on: $('est-global').checked }); if (!r || !r.ok) log('No se pudo cambiar: ' + textoError(r && r.error)); estAdminCargar(); });
  $('est-instr').onchange = () => conOcupado(async () => { const r = await api('me_global_set', { on: $('est-instr').checked, alcance: 'instrumentistas' }); if (!r || !r.ok) log('No se pudo cambiar: ' + textoError(r && r.error)); estAdminCargar(); });
  $('est-pag').onchange = () => estIrPagina(parseInt($('est-pag').value, 10) || EST.page);
  const estChange = e => {
    const d = e.target.dataset || {};
    if (d.estSel !== undefined) { const det = e.target.closest('.est-det'); if (det) { const q = det.id.replace(/^evd-/, ''), k = q.indexOf('-'); estEtiquetasLeer(det, q.slice(k + 1), q.slice(0, k)); } const p = d.estSel.split('|'); estPut('pos', 'sel|' + estU() + '|' + p[0] + '|' + p[1], e.target.value).catch(() => { }); }       // se recuerda la partitura elegida para cada tema de cada set
    else if (d.estIt !== undefined) { const it = EST.rep.items[Number(d.estIt)]; if (it) it.docs = e.target.value ? [e.target.value] : []; }
    else if (e.target.id === 'lec-doc') { const it = EST.seq[EST.idx]; if (it) { it.doc = e.target.value; estPut('pos', 'sel|' + estU() + '|' + it.ctx + '|' + it.idCancion, it.doc).catch(() => { }); estIrTema(EST.idx, 1); } }
  };
  $('vista-estudio').addEventListener('change', estChange); $('est-lector').addEventListener('change', estChange);
  const estClick = e => {
    const sw = e.target.closest('[data-c]'); if (sw) { $('est-color').value = sw.dataset.c; try { localStorage.setItem('pm_lec_color', sw.dataset.c); } catch (er) { } return; }
    const bt = e.target.closest('[data-est-tool]'); if (bt) { estHerramienta(bt.dataset.estTool); return; }
    const b = e.target.closest('[data-est]'); if (!b) return;
    const a = b.dataset.est, i = Number(b.dataset.i), its = EST.rep ? EST.rep.items : [];
    if (a === 'tab-prog') conOcupado(() => estTab('prog'));
    else if (a === 'tab-cat') conOcupado(() => estTab('cat'));
    else if (a === 'tab-uno') conOcupado(() => estTab('uno'));
    else if (a === 'uno-grupo') conOcupado(async () => { EST.uno.mod = b.dataset.mod; await estCargarUno(); });
    else if (a === 'uno-sel') conOcupado(() => estUnoVer(b.dataset.cid));
    else if (a === 'uno-leer') conOcupado(async () => { const U = EST.uno; if (!U.sel) return; await estLeer([{ idCancion: U.sel, doc: b.dataset.aid, titulo: estTit(U.mod, U.sel), mod: U.mod, ctx: 'BIB' }], 'Un canto'); });
    else if (a === 'uno-audio') conOcupado(() => estUnoAudio(b.dataset.aid));
    else if (a === 'ev-abrir') conOcupado(() => estAbrirEvento(b.dataset.id, b.dataset.mod));
    else if (a === 'ev-leer') conOcupado(() => estLeer(estItemsDe(b.dataset.id, undefined, b.dataset.mod), estRotulo(b)));
    else if (a === 'set-leer') conOcupado(() => estLeer(estItemsDe(b.dataset.id, b.dataset.set, b.dataset.mod), estRotulo(b)));
    else if (a === 'leer-cat') conOcupado(() => estLeer(its.filter(x => x.docs[0]).map(x => ({ idCancion: x.idCancion, doc: x.docs[0], titulo: estTit(x.modulo, x.idCancion), mod: x.modulo || MODULO, ctx: 'P-' + (EST.rep.idRepertorio || 'borrador') })), 'Mi set: ' + (EST.rep.nombre || 'sin guardar')));
    else if (a === 'cerrar-lector') { estFlush(); estMostrarLector(false); }
    else if (a === 'cprev') estIrTema(EST.idx - 1, 1);
    else if (a === 'cnext') estIrTema(EST.idx + 1, 1);
    else if (a === 'tema') { estIrTema(i, 1); lecMenu(false); }
    else if (a === 'prim') estIrPagina(1);
    else if (a === 'ult') estIrPagina(EST.pdf ? EST.pdf.numPages : 1);
    else if (a === 'figura') estHerramienta(EST.tool === 'r' ? 'e' : 'r');
    else if (a === 'lec-liberar') lecLiberar();
    else if (a === 'son-abrir') sonAbrir();
    else if (a === 'lec-cerrar') lecCerrar();
    else if (a === 'lec-lista') { lecLiberar(); conOcupado(abrirEstudio); }
    else if (a === 'fab') lecMenu();
    else if (a === 'prev') estPaso(-1);
    else if (a === 'next') estPaso(1);
    else if (a === 'zp') { EST.auto = false; EST.zoom = Math.min(4, EST.zoom * 1.25); estRender(); }
    else if (a === 'zm') { EST.auto = false; EST.zoom = Math.max(0.3, EST.zoom / 1.25); estRender(); }
    else if (a === 'ajuste') estRender(true);
    else if (a === 'full') { const v = $('est-lector'); if (document.fullscreenElement) document.exitFullscreen(); else if (v.requestFullscreen) v.requestFullscreen().then(() => setTimeout(estRender, 250)); }
    else if (a === 'undo') estDeshacer();
    else if (a === 'redo') estRehacer();
    else if (a === 'limpiar') { const ts = estTrazos(); if (ts.length && confirm('¿Borrar las anotaciones de esta página?')) { EST.undo.push({ p: EST.page, k: 'clr', s: ts.slice() }); EST.redo = []; ts.length = 0; estMarcar(); estPintar(); } }
    else if (a === 'limpiar-doc') { if (EST.pdf && confirm('¿Borrar TODAS las anotaciones de esta partitura?')) { EST.undo.push({ p: EST.page, k: 'cld', s: JSON.stringify(EST.anot.pages) }); EST.redo = []; EST.anot.pages = {}; EST.sel = null; estMarcar(); estPintar(); } }
    else if (a === 'eliminar-sel') estEliminarSel();
    else if (a === 'export-pdf') conOcupado(estExportarPdf);
    else if (a === 'export-orig') conOcupado(estDescargarOriginal);
    else if (a === 'uno-desc') conOcupado(() => estUnoDescargar(b.dataset.aid, b.dataset.tipo));
    else if (a === 'resp-exp') estRespaldo();
    else if (a === 'resp-imp') { if (EST.pdf) $('est-resp-file').click(); else log('Abra una partitura primero.'); }
    else if (a === 'nuevo') { $('est-rep').value = ''; estElegirRep(); }
    else if (a === 'anadir') { const v = $('est-cat').value; if (!v) return; const pp = v.indexOf('|') > 0 ? v.split('|') : [MODULO, v], mm = pp[0], id = pp[1]; if (its.length >= 10) { log('Un set admite como máximo 10 temas.'); return; } if (its.some(x => x.idCancion === id && (x.modulo || MODULO) === mm)) { log('Ese tema ya está en el set.'); return; } its.push({ idCancion: id, modulo: mm, docs: [] }); estPintarItems(); }
    else if (a === 'otras') conOcupado(async () => {          // trae el resto de las partes de ESE tema, solo si la persona lo pide
      const p = await estPdfsDe(b.dataset.cid, b.dataset.ev, b.dataset.mod), el = estSelEl(b.dataset.set, b.dataset.cid); if (!el) return;
      const cur = el.value; el.innerHTML = estOpcPdf(p); el.value = p.some(d => d.idArchivo === cur) ? cur : ((p[0] && p[0].idArchivo) || ''); b.remove();
    });
    else if (a === 'abrir-cat') conOcupado(async () => {         // estudio individual: cualquier partitura disponible, sin necesidad de programación ni de set
      const v = $('est-cat').value; if (!v || v.indexOf('|') < 1) { log('Elija una canción del catálogo.'); return; }
      const pp = v.split('|'), mm = pp[0], id = pp[1], p = await estPdfsDe(id, undefined, mm);
      if (!p.length) { log('Esa canción no tiene partitura disponible para usted.'); return; }
      await estLeer([{ idCancion: id, doc: p[0].idArchivo, titulo: estTit(mm, id), mod: mm, ctx: 'BIB' }], 'Estudio individual');
    });
    else if (a === 'up' && i > 0) { its.splice(i - 1, 0, its.splice(i, 1)[0]); estPintarItems(); }
    else if (a === 'dn' && i < its.length - 1) { its.splice(i + 1, 0, its.splice(i, 1)[0]); estPintarItems(); }
    else if (a === 'quitar-c') { its.splice(i, 1); estPintarItems(); }
    else if (a === 'guardar') conOcupado(async () => {
      const nombre = $('est-nombre').value.trim(); if (!nombre) { log('Escriba un nombre para el set.'); return; }
      const r = await api('me_guardar_repertorio', { idRepertorio: EST.rep.idRepertorio, nombre: nombre, items: EST.rep.items });
      if (!r || !r.ok) { log('No se pudo guardar el set: ' + textoError(r && r.error)); return; }
      const l = await api('me_mis_repertorios'); if (l && l.ok) EST.reps = l.repertorios; estPintarReps(r.idRepertorio); log('Set guardado.');
    });
    else if (a === 'borrar') conOcupado(async () => {
      if (!EST.rep.idRepertorio || !confirm('¿Eliminar este set personal? (No afecta al catálogo ni a los eventos.)')) return;
      const r = await api('me_eliminar_repertorio', { idRepertorio: EST.rep.idRepertorio });
      if (!r || !r.ok) { log('No se pudo eliminar: ' + textoError(r && r.error)); return; }
      EST.reps = EST.reps.filter(x => x.idRepertorio !== EST.rep.idRepertorio); estPintarReps('');
    });
    else if (a === 'dar' || a === 'quitar') conOcupado(async () => {
      const c = $('est-correo').value.trim(); if (!c) return;
      const r = await api('me_permiso_set', { correo: c, autorizado: a === 'dar' }); if (!r || !r.ok) log('No se pudo cambiar el permiso: ' + textoError(r && r.error));
      estAdminCargar();
    });
  };
  $('vista-estudio').addEventListener('click', estClick); $('est-lector').addEventListener('click', estClick);
  $('btn-estudiar').onclick = () => conOcupado(async () => {          // desde el panel de canción de Ensayo
    const doc = $('sel-pdf').value; if (!doc || !cancionAbierta) { log('Seleccione un documento.'); return; }
    await abrirEstudio(); estMostrarLector(true); EST.seq = [{ idCancion: cancionAbierta, doc: doc, titulo: estTit(MODULO, cancionAbierta), mod: MODULO, ctx: 'BIB' }]; EST.idx = 0;
    lecLista(); await estAbrirIdx(0, 1);
  });
  document.addEventListener('keydown', e => {
    if ($('est-lector').classList.contains('oculto') || /INPUT|SELECT|TEXTAREA/.test((e.target || {}).tagName || '')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { if (e.shiftKey) estIrTema(EST.idx + 1, 1); else lecToque(1); e.preventDefault(); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { if (e.shiftKey) estIrTema(EST.idx - 1, 1); else lecToque(-1); e.preventDefault(); }   // Mayús + flecha = cambiar de tema; los pedales Bluetooth envían estas teclas
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) estFlush(); });
  window.addEventListener('resize', () => { if (EST.pdf && !$('est-lector').classList.contains('oculto')) estRender(); });
  /* ================= MARCO DEL LECTOR (v5.8.0): hoja completa; un solo botón flotante abre/cierra el menú ================= */
  const LAY = { ab: false };
  const lecRedibujar = () => setTimeout(() => { if (EST.pdf && !$('est-lector').classList.contains('oculto')) estRender(); }, 60);
  function lecLayout() { lecRedibujar(); }
  // El menú flota sobre la hoja (no la achica). El mismo botón lo abre y lo cierra; la herramienta elegida se conserva al cerrarlo.
  function lecMenu(si) {
    if (si === undefined) si = !LAY.ab; LAY.ab = si;
    $('est-lector').classList.toggle('abre-izq', si);
    const f = $('lec-fab'); f.textContent = si ? '✕' : '⋯'; f.title = si ? 'Cerrar el menú' : 'Abrir el menú'; f.setAttribute('aria-expanded', String(si));
  }
  function lecFijar() { $('est-lector').classList.remove('oculto'); $('est-flota').classList.add('oculto'); document.body.classList.add('leyendo'); lecLayout(); }
  function lecLiberar() { $('est-lector').classList.add('oculto'); document.body.classList.remove('leyendo'); if (EST.pdf) $('est-flota').classList.remove('oculto'); }
  function lecCerrar() {
    sonCerrar(); estFlush(); if (EST.pdf) { try { EST.pdf.destroy(); } catch (e) { } } EST.pdf = null; EST.seq = []; EST.doc = ''; EST.tok++; estLimpiarCaches(false); $('lec-undo').classList.add('oculto');
    lecMenu(false); estHerramienta('mano'); estMostrarLector(false);
  }
  $('est-flota').onclick = lecFijar;
  /* ---- opciones personales (se recuerdan en este dispositivo) ---- */
  const LEC_CFG = (function () { try { return Object.assign({ enc: true, zonas: true }, JSON.parse(localStorage.getItem('pm_lec_cfg') || '{}')); } catch (e) { return { enc: true, zonas: true }; } })();
  function lecCfgGuardar() { try { localStorage.setItem('pm_lec_cfg', JSON.stringify(LEC_CFG)); } catch (e) { } }
  $('est-encadenar').checked = LEC_CFG.enc; $('lec-zonas').checked = LEC_CFG.zonas; $('lec-cen').classList.toggle('sin-zonas', !LEC_CFG.zonas);
  $('est-encadenar').onchange = () => { LEC_CFG.enc = $('est-encadenar').checked; lecCfgGuardar(); estActualizarNav(); };
  $('lec-zonas').onchange = () => { LEC_CFG.zonas = $('lec-zonas').checked; $('lec-cen').classList.toggle('sin-zonas', !LEC_CFG.zonas); lecCfgGuardar(); };
  try { const c = localStorage.getItem('pm_lec_color'); if (c && /^#[0-9a-f]{6}$/i.test(c)) $('est-color').value = c; } catch (e) { }
  $('est-color').addEventListener('input', () => { try { localStorage.setItem('pm_lec_color', $('est-color').value); } catch (e) { } });
  /* ---- aviso translúcido (deja ver la partitura mientras se desvanece) y toques ---- */
  function lecAviso(t) { const el = $('lec-aviso'); el.classList.remove('v'); el.textContent = t; void el.offsetWidth; el.classList.add('v'); }
  /* ===== v7.0.0 · ESTUDIO SONORO (alfa) — solo si el servidor lo habilita (por defecto: administrador general) ===== */
  const SON = { orden: 'impreso', segnoN: 0, repTras: false, estr: null, ltc: {}, completa: false, cont: 'parar', auto: true, min: false, segs: [], on: false, tok: -1, pag: {}, estado: {}, res: null, lt: null, ctx: null, instr: 'piano', voz: 'todas', resto: 'suave', bpm: 0, nodos: [], raf: 0, t0: 0, tocando: false, iniciando: false, inicioToken: 0, sel: null, estadoMsg: '', msub: false, conteo: 2, parte: 'todo', pedal: true, solFa: false, elegidas: new Set(), metro: false, metroRe: false, mnodos: [], mic: null, canto: { obj: null, n: 0, ok: 0 } };
  if (window.__SON_TEST) window.__SONTEST = { get: () => ({ sonNota: sonNota, sonSalida: sonSalida, sonFrec: sonFrec, sonYin: sonYin, sonClic: sonClic, sonPulso: sonPulso, sonMetro: sonMetro, sonMetCfg: sonMetCfg, sonNivelTick: sonNivelTick, sonConteo: sonConteo, sonSatb: sonSatb, SON: SON }) };
  const SON_CLAVES_MAYOR = { '-7': 'Do♭', '-6': 'Sol♭', '-5': 'Re♭', '-4': 'La♭', '-3': 'Mi♭', '-2': 'Si♭', '-1': 'Fa', '0': 'Do', '1': 'Sol', '2': 'Re', '3': 'La', '4': 'Mi', '5': 'Si', '6': 'Fa♯', '7': 'Do♯' };
  const SON_CLAVES_MENOR = { '-7': 'La♭', '-6': 'Mi♭', '-5': 'Si♭', '-4': 'Fa', '-3': 'Do', '-2': 'Sol', '-1': 'Re', '0': 'La', '1': 'Mi', '2': 'Si', '3': 'Fa♯', '4': 'Do♯', '5': 'Sol♯', '6': 'Re♯', '7': 'La♯' };
  const sonFrec = m => 440 * Math.pow(2, (m - 69) / 12);
  /* Salida común: ganancia de entrada → compresor suave → limitador → ganancia final. Evita la saturación al sumar acordes. */
  function sonSalida(ctx) {
    if (ctx.__sonSal) return ctx.__sonSal;
    const ent = ctx.createGain(); ent.gain.value = 0.7;
    const c1 = ctx.createDynamicsCompressor(); c1.threshold.value = -22; c1.knee.value = 16; c1.ratio.value = 4; c1.attack.value = 0.006; c1.release.value = 0.25;
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -4; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.1;
    const sal = ctx.createGain(); sal.gain.value = 0.85; ent.connect(c1); c1.connect(lim); lim.connect(sal); sal.connect(ctx.destination); ctx.__sonSal = ent; return ent;
  }
  function sonAudio() { if (!SON.ctx) { const AC = window.AudioContext || window.webkitAudioContext; SON.ctx = new AC(); } if (SON.ctx.state === 'suspended') SON.ctx.resume(); return SON.ctx; }
  /* Instrumentos sintetizados en el propio navegador (sin descargar archivos). Piano: parciales con decaimiento; Voz «aah»: sierra + 3 formantes + vibrato. */
  function sonNota(ctx, dest, midi, t, dur, instr, vol, nodos) {
    const f = sonFrec(midi), g = ctx.createGain(); g.connect(dest); const fin = t + Math.max(0.12, dur);
    if (instr === 'voz') {
      const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
      const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 5.3; lg.gain.value = f * 0.007; lfo.connect(lg); lg.connect(o.frequency);
      const mezcla = ctx.createGain(); mezcla.gain.value = 1;
      [[800, 9, 1], [1150, 10, 0.5], [2900, 12, 0.25]].forEach(fo => { const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = fo[0]; b.Q.value = fo[1]; const gg = ctx.createGain(); gg.gain.value = fo[2]; o.connect(b); b.connect(gg); gg.connect(mezcla); });
      mezcla.connect(g);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * 0.3, t + 0.07); g.gain.setValueAtTime(vol * 0.3, Math.max(t + 0.08, fin - 0.08)); g.gain.linearRampToValueAtTime(0.0001, fin + 0.1);
      o.start(t); lfo.start(t); o.stop(fin + 0.15); lfo.stop(fin + 0.15); if (nodos) nodos.push(o, lfo);
    } else if (instr === 'organo' || instr === 'trompeta' || instr === 'violin' || instr === 'chelo') {
      const dur2 = Math.max(0.12, dur), fin2 = t + dur2, tail = instr === 'organo' ? 0.09 : 0.12, atk = { organo: 0.02, trompeta: 0.045, violin: 0.07, chelo: 0.1 }[instr], niv = { organo: 0.17, trompeta: 0.2, violin: 0.2, chelo: 0.24 }[instr] * vol;
      const salida = ctx.createGain(); salida.connect(g);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(niv, t + atk); g.gain.setValueAtTime(niv, Math.max(t + atk + 0.01, fin2 - tail)); g.gain.linearRampToValueAtTime(0.0001, fin2 + tail);
      const iniciar = (o, hasta) => { o.start(t); o.stop(hasta); if (nodos) nodos.push(o); };
      if (instr === 'organo') {   // órgano: barras de registro (8', 4', 2 2/3', 2', 1 3/5', 1') + vibrato leve de «Leslie»
        const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 6.2; lg.gain.value = f * 0.0025; lfo.connect(lg); iniciar(lfo, fin2 + tail + 0.1);
        [[1, 1], [2, 0.8], [3, 0.45], [4, 0.5], [5, 0.2], [8, 0.12]].forEach(c => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * c[0]; lg.connect(o.frequency); const gg = ctx.createGain(); gg.gain.value = c[1] / 3; o.connect(gg); gg.connect(salida); iniciar(o, fin2 + tail + 0.1); });
      } else {
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; const flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; o.connect(flt); flt.connect(salida);
        const lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.connect(lg); lg.connect(o.frequency); iniciar(lfo, fin2 + tail + 0.1);
        if (instr === 'trompeta') {   // metal: el filtro «abre» tras el ataque (brillo del soplido) y vibrato muy leve al final de notas largas
          flt.Q.value = 1.2; flt.frequency.setValueAtTime(f * 1.6, t); flt.frequency.linearRampToValueAtTime(Math.min(7000, f * 7), t + 0.07); flt.frequency.linearRampToValueAtTime(Math.min(5000, f * 5), t + 0.2);
          lfo.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.004, t + Math.max(0.4, dur2 * 0.7));
        } else if (instr === 'violin') {   // arco: ataque suave, vibrato que entra a los ~0,2 s, resonancia de caja
          flt.frequency.value = Math.min(6500, 1400 + f * 3.2); flt.Q.value = 0.8; lfo.frequency.value = 5.6; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.009, t + 0.25);
          const cuerpo = ctx.createBiquadFilter(); cuerpo.type = 'peaking'; cuerpo.frequency.value = 3000; cuerpo.gain.value = 4; flt.disconnect(); flt.connect(cuerpo); cuerpo.connect(salida);
        } else {   // violonchelo: más oscuro y con cuerpo en graves
          flt.frequency.value = Math.min(3200, 700 + f * 4); flt.Q.value = 0.9; lfo.frequency.value = 5; lg.gain.setValueAtTime(0, t); lg.gain.linearRampToValueAtTime(f * 0.007, t + 0.3);
          const cuerpo = ctx.createBiquadFilter(); cuerpo.type = 'peaking'; cuerpo.frequency.value = 220; cuerpo.gain.value = 5; flt.disconnect(); flt.connect(cuerpo); cuerpo.connect(salida);
        }
        iniciar(o, fin2 + tail + 0.1);
      }
    } else {
      const comp = [[1, 1], [2, 0.5], [3, 0.28], [4, 0.14], [5, 0.07]], flt = ctx.createBiquadFilter(); flt.type = 'lowpass'; flt.frequency.value = Math.min(9000, 1800 + f * 4); flt.connect(g);
      const tau = Math.max(0.35, 2.2 - midi / 60), end = t + Math.max(dur, 0.3) + 0.45, ped = SON.pedal !== false;
      // Pedal de resonancia: la cuerda no se apaga al decaer; la nota se sostiene durante TODO su valor escrito (o la suma de las ligadas) y se suelta al final
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol * 0.2, t + 0.012); g.gain.setTargetAtTime(vol * (ped ? 0.075 : 0.0001), t + 0.02, tau * (ped ? 0.5 : 0.45));
      if (ped || dur < tau * 2) { g.gain.cancelScheduledValues(t + dur); g.gain.setTargetAtTime(0.0001, t + dur, ped ? 0.16 : 0.09); }
      comp.forEach((c, i) => { const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f * c[0] * (1 + i * 0.0004); const gg = ctx.createGain(); gg.gain.value = c[1]; o.connect(gg); gg.connect(flt); o.start(t); o.stop(end + 0.5); if (nodos) nodos.push(o); });
    }
  }

  /* ---------- metrónomo (sincronizado con ♩= y el compás; se enciende/apaga en vivo) ---------- */
  /* Metrónomo con reglas musicales. El compás de la partitura decide la unidad de pulso, el agrupamiento y los acentos:
       simples (2/4, 3/4, 4/4, 2/2, 3/2…): un pulso por tiempo (denominador); acento FUERTE en el 1.er tiempo; en 4/x un acento MEDIO en el 3.er tiempo.
       compuestos (6/8, 9/8, 12/8…): un pulso por grupo de tres corcheas (negra con puntillo); fuerte en el 1.º, medio en el 3.er pulso de 12/8.
       irregulares (5/8, 7/8, 5/4, 7/4, 8/8…): pulso = unidad del denominador, agrupada 3+2, 2+2+3, 3+3+2…; fuerte al inicio del compás y medio al inicio de cada grupo.
     Niveles: 3 = fuerte (inicio de compás) · 2 = medio (inicio de grupo) · 1 = pulso débil · 0 = subdivisión (opcional, suave).
     Todos los clics salen de la rejilla de COMPASES de la partitura (no del instante en que se pulsó «Reproducir»): el 1.er clic de cada compás cae exactamente en su barra
     de inicio y el último pulso termina en la barra siguiente; tras una repetición o salto la rejilla vuelve a empezar en el compás de destino. */
  const SON_GRUPOS = { 5: [3, 2], 7: [2, 2, 3], 8: [3, 3, 2], 10: [3, 3, 2, 2], 11: [3, 3, 3, 2], 13: [3, 3, 3, 2, 2] };
  function sonMetCfg(lt) {
    const c = (lt && lt.comp) || [4, 4], n = c[0], d = c[1], sub = SON.msub ? 1 : 0;
    const compuesto = (d === 8 || d === 16) && n > 3 && n % 3 === 0;
    let pQ, nB, niv, tipo;
    if (compuesto) { pQ = 3 * 4 / d; nB = n / 3; tipo = 'compuesto'; niv = Array.from({ length: nB }, (_, k) => k === 0 ? 3 : (nB === 4 && k === 2 ? 2 : 1)); }
    else if ((d >= 8 && (n === 5 || n === 7 || n === 8 || n >= 10)) || (d <= 4 && (n === 5 || n === 7 || n >= 8))) {
      const g = SON_GRUPOS[n] || (function () { const a = []; let r = n; while (r > 0) { const t = r % 3 === 0 || r > 4 ? 3 : 2; a.push(Math.min(t, r)); r -= a[a.length - 1]; } return a; })();
      pQ = 4 / d; nB = n; tipo = 'irregular'; niv = []; g.forEach((k, gi) => { for (let x = 0; x < k; x++) niv.push(x ? 1 : (gi ? 2 : 3)); });
    } else { pQ = 4 / d; nB = n; tipo = 'simple'; niv = Array.from({ length: nB }, (_, k) => k === 0 ? 3 : (nB === 4 && k === 2 ? 2 : 1)); if (d === 8 && n === 3) pQ = 4 / 8; }
    const sd = sub ? (compuesto ? 3 : 2) : 1;
    return { c: c, tipo: tipo, pQ: pQ, nB: nB, niv: niv, sd: sd, barQ: nB * pQ, tickQ: pQ / sd, ticksBar: nB * sd };
  }
  function sonPulso(lt) { const m = sonMetCfg(lt); return { q: m.pQ, n: m.nB, tipo: m.tipo, niv: m.niv }; }
  function sonNivelTick(m, k) { const idx = k % m.ticksBar; return idx % m.sd ? 0 : m.niv[idx / m.sd]; }
  const SON_CLIC = [[880, 0.07], [1046, 0.2], [1319, 0.3], [1760, 0.42]];
  function sonClic(ctx, t, nivel) {
    const lv = nivel === true ? 3 : nivel === false ? 1 : (nivel | 0), q = SON_CLIC[Math.max(0, Math.min(3, lv))];
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = q[0];
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(q[1], t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + (lv === 3 ? 0.09 : 0.06));
    o.connect(g); g.connect(SON.master || ctx.destination); o.start(t); o.stop(t + 0.1); SON.mnodos.push(o); if (SON.mnodos.length > 80) SON.mnodos = SON.mnodos.slice(-40);
  }
  function sonMetro(ctx, lim) {
    if (!SON.metro) return;
    SON.segs.forEach(s => { const m = sonMetCfg(s.lt), b = m.tickQ * s.lt.segQ;
      if (s.mi === undefined || SON.metroRe) s.mi = Math.max(0, Math.ceil((Math.max(ctx.currentTime, s.ini || 0) - s.t0 - 0.02) / b - 1e-9));   // un tramo no marca pulsos anteriores a su propio inicio (saltos, repeticiones)
      while (s.t0 + s.mi * b < lim && s.mi * b < s.fin - 0.01) { sonClic(ctx, Math.max(ctx.currentTime, s.t0 + s.mi * b), sonNivelTick(m, s.mi)); s.mi++; } });
    SON.metroRe = false;
  }
  /* Marcación anticipada (conteo previo): N compases completos de metrónomo ANTES de la primera nota, con el mismo acento del compás; devuelve el instante (reloj de audio) en que empieza la música; 0 si no hay conteo. */
  function sonConteo(ctx, lt) {
    const nC = SON.conteo | 0; if (!nC || !lt) return 0; const m = sonMetCfg(lt), u = m.tickQ * lt.segQ, T = ctx.currentTime + 0.15, n = nC * m.ticksBar;
    if (SON.metro) for (let k = 0; k < n; k++) sonClic(ctx, T + k * u, sonNivelTick(m, k) || 0); return T + n * u;   // con el metrónomo en silencio el tiempo de preparación se respeta igual
       // instante ABSOLUTO en que debe sonar la primera nota (= fin del conteo)
  }
  function sonMetroTxt() { const e = $('son-mtxt'); if (!e) return; const lt = SON.lt; if (!lt) { e.textContent = ''; return; } const m = sonMetCfg(lt); e.textContent = m.c[0] + '/' + m.c[1] + ' · ' + m.tipo + ' · ' + m.nB + ' pulso' + (m.nB > 1 ? 's' : '') + ' (' + m.niv.map(v => v === 3 ? '▲' : v === 2 ? '△' : '·').join('') + ')'; }
  function sonMetroSet(on) { SON.metro = on; SON.metroRe = true; sonMetroTxt(); if (!on) { SON.mnodos.forEach(o => { try { o.stop(); } catch (e) { } }); SON.mnodos = []; } }
  /* ---------- «cantar con la nota»: micrófono + detector de altura (YIN) ---------- */
  function sonYin(b, sr) {
    const N = b.length, H = N >> 1; let rms = 0; for (let i = 0; i < N; i++) rms += b[i] * b[i]; if (Math.sqrt(rms / N) < 0.01) return 0;
    const d = new Float32Array(H); for (let t = 1; t < H; t++) { let q = 0; for (let i = 0; i < H; i++) { const x = b[i] - b[i + t]; q += x * x; } d[t] = q; }
    let run = 0; d[0] = 1; for (let t = 1; t < H; t++) { run += d[t]; d[t] = run ? d[t] * t / run : 1; }
    const lo = Math.max(2, Math.floor(sr / 1100)), hi = Math.min(H - 2, Math.floor(sr / 65)); let tau = -1;
    for (let t = lo; t < hi; t++) { if (d[t] < 0.15) { while (t + 1 < hi && d[t + 1] < d[t]) t++; tau = t; break; } }
    if (tau < 0) return 0; const a = d[tau - 1], c = d[tau + 1], m = d[tau], den = a + c - 2 * m, sh = den ? (a - c) / (2 * den) : 0; return sr / (tau + sh);
  }
  function sonCantoMostrar(txt, cls) { const e = $('son-canto'); if (e) { e.textContent = txt; e.className = 'son-cant ' + (cls || ''); }
    let f = $('son-flot'); if (!SON.mic) { if (f) f.remove(); return; }
    if (!f) { f = document.createElement('div'); f.id = 'son-flot'; f.style.cssText = 'position:fixed;right:8px;top:8px;z-index:60;max-width:46vw;padding:5px 9px;border-radius:10px;font:600 12px/1.3 sans-serif;color:#fff;background:rgba(30,41,59,.55);pointer-events:none;backdrop-filter:blur(2px)'; document.body.appendChild(f); }
    f.style.background = cls === 'bien' ? 'rgba(22,101,52,.62)' : cls === 'mal' ? 'rgba(153,27,27,.55)' : 'rgba(30,41,59,.55)'; f.textContent = txt.split(' · ').slice(0, 3).join(' · '); }
  async function sonCantoOn() {
    try {
      const ctx = sonAudio(); const st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
      const an = ctx.createAnalyser(); an.fftSize = 2048; const src = ctx.createMediaStreamSource(st); src.connect(an);
      SON.mic = { st: st, src: src, an: an, buf: new Float32Array(2048), timer: setInterval(sonCantoPaso, 50) }; SON.canto = { obj: null, n: 0, ok: 0 };
      sonCantoMostrar('Micrófono activo — use audífonos para que el micrófono no capte el piano. Pulse ▶ y cante la voz elegida.', '');
    } catch (e) { const c = $('son-cantar'); if (c) c.checked = false; sonCantoMostrar('No se pudo abrir el micrófono (' + (e && e.name || 'error') + '). Revise el permiso del navegador.', 'mal'); }
  }
  function sonCantoOff() { const m = SON.mic; if (m) { clearInterval(m.timer); try { m.src.disconnect(); } catch (e) { } try { m.st.getTracks().forEach(t => t.stop()); } catch (e) { } } SON.mic = null; sonCantoMostrar('', ''); }
  function sonCantoPaso() {
    const m = SON.mic, ctx = SON.ctx; if (!m || !ctx) return; m.an.getFloatTimeDomainData(m.buf); const f = sonYin(m.buf, ctx.sampleRate), tNow = ctx.currentTime - m.buf.length / ctx.sampleRate / 2;
    let obj = null, cur = null; if (SON.tocando) { const now = ctx.currentTime - (ctx.outputLatency || ctx.baseLatency || 0); SON.segs.forEach(s => { if (now >= s.ini) cur = s; });
      if (cur) { const t = now - cur.t0, act = cur.ns.filter(n => sonPeso(n) === 1 && t >= n.seg && t < n.seg + n.durSeg); if (act.length) obj = act.reduce((a, b) => b.midi > a.midi ? b : a); } }
    const C = SON.canto; if (!obj) { sonCantoMostrar(SON.tocando ? '— sin nota que seguir en este instante' : 'Pulse ▶ para empezar; cante la voz elegida', ''); return; }
    if (C.obj !== obj) { C.obj = obj; C.exp = cur.t0 + obj.seg; C.t = null; C.dt = null; }
    if (!f) { sonCantoMostrar('Objetivo ' + obj.nombre + ' · no se oye voz', 'mal'); return; }
    let c = 1200 * Math.log2(f / sonFrec(obj.midi)); c = ((c + 600) % 1200 + 1200) % 1200 - 600;     // se pliega a la octava: cantar una octava abajo también cuenta
    if (C.t === null && Math.abs(c) <= 100) { C.t = tNow; C.dt = (tNow - C.exp) * 1000; }
    C.n++; const ok = Math.abs(c) <= 30; if (ok) C.ok++;
    const afin = ok ? '✔ igualando la nota' : c > 0 ? '▲ más alto' : '▼ más bajo', tm = C.dt === null ? 'tiempo: aún no entra' : Math.abs(C.dt) <= 150 ? 'tiempo: ✔ sincronizado (' + Math.round(C.dt) + ' ms)' : C.dt > 0 ? 'tiempo: atrasado ' + Math.round(C.dt) + ' ms' : 'tiempo: adelantado ' + Math.round(-C.dt) + ' ms';
    sonCantoMostrar(afin + ' (' + (c > 0 ? '+' : '') + Math.round(c) + '¢) · objetivo ' + obj.nombre + ' · usted ' + Math.round(f) + ' Hz · ' + tm + ' · afinado ' + Math.round(100 * C.ok / C.n) + '%', ok && (C.dt === null || Math.abs(C.dt) <= 150) ? 'bien' : 'mal');
  }
  function sonDetener() { SON.inicioToken = (SON.inicioToken || 0) + 1; SON.iniciando = false; SON._lastPaint = 0; SON.tocando = false; SON.segs = []; SON.preparando = false; SON.sinSig = false; SON.completa = false; clearInterval(SON.timer); cancelAnimationFrame(SON.raf); SON.nodos.forEach(o => { try { o.stop(); } catch (e) { } }); SON.nodos = []; SON.mnodos.forEach(o => { try { o.stop(); } catch (e) { } }); SON.mnodos = []; if (SON.master) { try { SON.master.disconnect(); } catch (e) { } SON.master = null; } sonRepintar(); const b = $('son-play'); if (b) b.textContent = '▶ Reproducir'; }
  // Reinicio transaccional del reproductor al abrir otra partitura. Mantiene el panel visible,
  // pero invalida por completo la partitura, los segmentos y las páginas analizadas anteriormente.
  function sonCambioPartitura() {
    sonDetener();
    SON.iniciando = false;
    SON.pre = null; SON.preparando = false; SON.sinSig = false;
    SON.pag = {}; SON.estado = {}; SON.ltc = {}; SON.estr = null;
    SON.res = null; SON.lt = null; SON.pagN = 0; SON.tokN = -1; SON.tok = -1;
    SON.sel = null; SON.segs = []; SON.completa = false;
    const ruta = $('son-ruta'); if (ruta) ruta.textContent = '';
    const info = $('son-info'); if (info) info.textContent = 'Partitura cambiada: lista para analizar';
    sonRepintar();
  }
  /* ---------- análisis de la página con el motor ---------- */
  async function sonAnalizar(n) {
    if (!window.SonoroMotor || !EST.pdf) return null;
    if (SON.tok !== EST.tok) { SON.tok = EST.tok; SON.pag = {}; SON.estado = {}; SON.estr = null; SON.ltc = {}; const rr = $('son-ruta'); if (rr) rr.textContent = ''; }
    for (let i = 1; i <= n; i++) {
      if (SON.pag[i]) continue;
      const page = await EST.pdf.getPage(i), t0 = performance.now();
      const r = await window.SonoroMotor.analizarPagina(await cargarPdfJs(), page, SON.estado); SON.estado = r.estado; SON.pag[i] = r; if (r.pent.some(q => q.tipo === 'v')) SON.hayVoz = true;
      medir('sonoro:leer_pagina', performance.now() - t0, true);
    }
    return SON.pag[n];
  }
  /* Voces SATB globales (sol + fa unidos): por cada instante, se apilan TODAS las notas de la pareja de pentagramas.
     Soprano = la más alta · Bajo = la más baja · Alto = la 2.ª desde arriba · Tenor = la más alta de la clave de fa (si es distinta del bajo; si no, la 3.ª desde arriba).
     Con más de 4 notas apiladas, las sobrantes quedan sin voz fija: se eligen con el puntero (opción «Notas elegidas»). */
  function sonSatb(lt) {
    if (lt.__satb) return; const g = {};
    lt.notas.forEach(n => { n.satb = null; if (n.rol === 'I') { n.satb = 'i'; return; } if (n.rol === 'U' || n.rol === 'H') { n.satb = n.rol; return; } const k = n.sist + '|' + Math.round(n.tq * 48); (g[k] = g[k] || []).push(n); });
    let extras = 0;
    Object.keys(g).forEach(k => {
      const a = g[k].slice().sort((x, y) => y.midi - x.midi); if (!a.length) return;
      const S = a[0], B = a.length > 1 ? a[a.length - 1] : null; S.satb = 'S'; if (B) B.satb = 'B';
      let A = null, T = null; const med = a.slice(1, a.length - 1);
      if (a.length >= 3) A = a[1];
      const fa = a.filter(n => !n.claveSol && n !== B);
      if (a.length >= 4) T = fa.length ? fa[0] : (a.length >= 4 ? a[2] : null);
      if (T && T === A) T = med.find(n => n !== A) || null;
      if (A) A.satb = 'A'; if (T) T.satb = 'T';
      a.forEach(n => { if (!n.satb) { n.satb = 'x'; extras++; } });
    });
    lt.__satb = true; lt.extras = extras;
  }
  const SON_SATB_NOM = { S: 'Soprano (la más alta de cada acorde)', A: 'Alto (2.ª desde arriba)', T: 'Tenor (la más alta de la clave de fa)', B: 'Bajo (la más baja)', RH: 'Mano derecha · acordes (clave de sol)', LH: 'Mano izquierda · acordes (clave de fa)', sel: 'Notas elegidas con el puntero' };
  function sonVocesDe(res) {                     // etiquetas de las voces: por pentagrama y rango dentro del acorde
    const out = {}; const conNotas = res.pent.filter(s => s.notas && s.notas.length);
    const solFa = conNotas.some(x => x.clave === 'sol') && conNotas.some(x => x.clave === 'fa') && !conNotas.some(x => x.etiqueta);   // piano / coro sin rótulos: cada sistema se apila (sol + fa)
    if (!solFa) conNotas.forEach((s, k) => { const maxR = Math.max.apply(null, SON.lt.notas.filter(n => n.pent === s.id).map(n => n.rango).concat([0]));
      for (let r = 0; r <= Math.min(maxR, 3); r++) { let nom = s.etiqueta || ('Pentagrama ' + (k + 1)); if (solFa) nom = (k === 0 ? ['Soprano', 'Contralto'] : ['Tenor', 'Bajo'])[r] || (nom + ' ' + (r + 1)); else if (maxR > 0) nom += ' · voz ' + (r + 1); out[s.id + '#' + r] = nom; } });
    if (solFa && SON.lt) { sonSatb(SON.lt); SON.solFa = true; const o2 = {}; ['S', 'A', 'T', 'B', 'RH', 'LH'].forEach(k => { o2[k] = SON_SATB_NOM[k]; }); if (SON.lt.extras) o2.sel = SON_SATB_NOM.sel; return o2; }
    SON.solFa = false; return out;
  }
  function sonClaveTexto(res) {
    const s = res.pent.find(p => p.arm); if (!s) return ''; const n = s.arm.sig * s.arm.n, may = SON_CLAVES_MAYOR[n], men = SON_CLAVES_MENOR[n];
    return (n === 0 ? 'sin alteraciones' : Math.abs(n) + (n < 0 ? ' bemol' : ' sostenido') + (Math.abs(n) > 1 ? 'es' : '')) + ' · ' + may + ' mayor / ' + men + ' menor';
  }
  async function sonPrepararPagina() {
    const res = await sonAnalizar(EST.page); if (!res) return null;
    SON.res = res; SON.pagN = EST.page; SON.tokN = EST.tok; const est = Object.assign({}, res.estado); if (SON.bpm) { est.bpm = SON.bpm; } SON.lt = window.SonoroMotor.lineaTiempo(res, est);
    const bpmI = $('son-bpm'); if (bpmI && !SON.bpm) bpmI.value = Math.round(SON.lt.bpm / (res.estado.comp && res.estado.comp[1] === 8 ? 1 : 1));
    const sv = $('son-voz'); if (sv) { const v = sonVocesDe(res), act = SON.voz; sv.innerHTML = '<option value="todas">Todas las voces</option>' + Object.keys(v).map(k => '<option value="' + esc(k) + '">' + esc(v[k]) + '</option>').join(''); sv.value = v[act] !== undefined || act === 'todas' ? act : 'todas'; SON.voz = sv.value; }
    sonEstado();
    return res;
  }
  /* Qué partes reconoció el motor en cada sistema de la página (voces / piano / unísono / solo hombres): es la «radiografía» que un músico haría antes de tocar. */
  function sonRadiografia(r) {
    const por = {}; r.pent.forEach(q => { (por[q.sist] = por[q.sist] || []).push(q); }); const nom = { SATB: 'coro a 4 voces', U: 'voces al unísono', H: 'voces masculinas', I: 'instrumento (piano)', '?': 'sin letra (instrumental)' };
    return Object.keys(por).map(k => { const L = por[k], gr = []; L.forEach(q => { const u = gr[gr.length - 1]; if (u && u.rol === q.rol && (q.rol === 'I' || q.rol === 'SATB') && u.n < 2) u.n++; else gr.push({ rol: q.rol, n: 1 }); });
      return 'sist. ' + (+k + 1) + ': ' + gr.map(g => (nom[g.rol] || '?') + ' (' + g.n + ' pent.)').join(' + '); }).join(' · ');
  }
  function sonEstado(extra) {
    const el = $('son-info'); if (!el) return; const r = SON.res, i = SON.lt ? SON.lt.informe : null;
    el.title = r ? 'Partes reconocidas — ' + sonRadiografia(r) : ''; el.textContent = (extra ? extra + '  ·  ' : '') + (r ? 'Partes: ' + sonRadiografia(r) + '  ·  Armadura: ' + sonClaveTexto(r) + '  ·  Compás ' + (r.estado.comp || [4, 4]).join('/') + '  ·  ' + r.notas.length + ' notas' + (i ? ' · ritmo verificado en ' + i.validos + '/' + i.compases + ' compases' : '') : 'Leyendo la página…');
  }
  /* ---------- sobreimpresión (círculos sobre las notas) ---------- */
  function sonCapa() { let c = $('son-capa'); if (!c) { c = document.createElement('canvas'); c.id = 'son-capa'; c.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none'; $('est-wrap').appendChild(c); } const ink = $('est-ink'); if (c.width !== ink.width || c.height !== ink.height) { c.width = ink.width; c.height = ink.height; } c.style.width = ink.style.width; c.style.height = ink.style.height; return c; }
  function sonRepintar(activas) {
    sonMetroTxt();
    if (!SON.on) { const c = $('son-capa'); if (c) c.getContext('2d').clearRect(0, 0, c.width, c.height); return; }
    const c = sonCapa(), g = c.getContext('2d'); g.clearRect(0, 0, c.width, c.height); const r = SON.res; if (!r) return;
    const k = c.width / r.w, y0 = c.height;
    const dib = (n, col, rad) => { g.beginPath(); g.arc(n.x * k + 3 * k, y0 - n.y * k, rad * k, 0, 7); g.strokeStyle = col; g.lineWidth = Math.max(1.5, 1.2 * k); g.stroke(); };
    if (activas) activas.forEach(n => { g.fillStyle = 'rgba(255,140,0,.35)'; g.beginPath(); g.arc(n.x * k + 3 * k, y0 - n.y * k, 6 * k, 0, 7); g.fill(); });
    if (SON.estr && SON.estr.off[SON.pagN] !== undefined && r.estr) {
      const off = SON.estr.off[SON.pagN]; g.font = Math.max(9, 7.5 * k) + 'px sans-serif'; g.textBaseline = 'top';
      r.estr.slots.forEach((sl, j) => { const X = sl.x0 * k + 2 * k, Y = y0 - (sl.y - 4.9 * sl.sp) * k; g.fillStyle = 'rgba(30,64,175,.75)'; g.fillText('c' + (off + j + 1), X, Y);
        let dx = g.measureText('c' + (off + j + 1) + ' ').width; const et = []; if (sl.rs) et.push('|:'); if (sl.re) et.push(':|'); if (sl.volta) et.push(sl.volta.join(',') + '.'); sl.marcas.forEach(m => { const l = sonEtiquetaMarca(m); if (l) et.push(l); });
        et.forEach(l => { g.fillStyle = 'rgba(190,24,93,.85)'; g.fillText(l, X + dx, Y); dx += g.measureText(l + ' ').width; }); });
    }
    if (SON.sel) SON.sel.forEach(n => { g.fillStyle = 'rgba(0,100,255,.35)'; g.beginPath(); g.arc(n.x * k + 3 * k, y0 - n.y * k, 6.5 * k, 0, 7); g.fill(); });
  }
  /* ---------- tocar una nota con el puntero / lápiz / dedo ---------- */
  function sonToque(e) {
    if (!SON.on || !SON.res || e.target.closest('#son-panel')) return;
    const w = $('est-wrap').getBoundingClientRect(); const r = SON.res; if (!w.width) return;
    const x = (e.clientX - w.left) / w.width * r.w, y = (1 - (e.clientY - w.top) / w.height) * r.h;
    let mejor = null, md = 1e9; r.notas.forEach(n => { const d = Math.hypot(n.x + 3 - x, n.y - y); if (d < md) { md = d; mejor = n; } });
    const sp = mejor ? r.pent[mejor.st].sp : 5; if (!mejor || md > sp * 1.6) { SON.sel = null; sonRepintar(); return; }
    e.preventDefault(); e.stopPropagation();
    if (SON.voz === 'sel') { if (SON.elegidas.has(mejor)) SON.elegidas.delete(mejor); else SON.elegidas.add(mejor); const c0 = sonAudio(); sonNota(c0, sonSalida(c0), mejor.midi, c0.currentTime + 0.01, 0.9, SON.instr, 0.7, null); SON.sel = Array.from(SON.elegidas); sonRepintar(); sonEstado(SON.elegidas.size + ' nota(s) elegida(s) para la voz «Notas elegidas»: ' + mejor.nombre + (SON.elegidas.has(mejor) ? ' añadida' : ' quitada')); return; }
    const grupo = r.notas.filter(n => n.st === mejor.st && Math.abs(n.x - mejor.x) < 8).sort((a, b) => a.midi - b.midi);
    const ctx = sonAudio(); grupo.forEach(n => sonNota(ctx, sonSalida(ctx), n.midi, ctx.currentTime + 0.01, 0.9, SON.instr, 0.9 / Math.sqrt(grupo.length), null));
    SON.sel = grupo; sonRepintar();
    const L = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'][((mejor.d % 7) + 7) % 7], arm = r.pent[mejor.st].arm;
    let why = mejor.alt === -1 ? 'bemol escrito junto a la nota' : mejor.alt === 1 ? 'sostenido escrito junto a la nota' : mejor.alt === 0 ? 'becuadro escrito: anula la armadura' : mejor.alt === 2 ? 'doble sostenido escrito' : (arm.alt[((mejor.d % 7) + 7) % 7] ? 'altera la armadura (' + (arm.sig < 0 ? '♭' : '♯') + ' en ' + L + ')' : (mejor.altFinal ? 'alteración vigente en el compás' : 'natural, la armadura no la altera'));
    const msg = grupo.length > 1 ? 'Acorde: ' + grupo.map(n => n.nombre).join(' + ') + '  ·  ' + mejor.nombre + ': ' + why : mejor.nombre + ' (' + Math.round(sonFrec(mejor.midi)) + ' Hz) — ' + why;
    sonEstado(msg); if (SON.min) lecAviso(grupo.length > 1 ? 'Acorde: ' + grupo.map(n => n.nombre).join(' + ') : mejor.nombre);
  }
  /* ---------- reproducir ---------- */
  const SON_RE_INST = /piano|teclad|keyboard|synth|sinte|organ|órgano|arpa|harp|guitar|guitarra|bajo el|bass guitar|viol|cello|chelo|flaut|oboe|clarin|trompet|trombon|saxo|bater|drum|perc|acomp|orquesta|cuerdas|strings/i, SON_RE_VOZ = /sop|alto|contralto|tenor|\bbajo\b|bass|coro|voz|voces|voice|vocal|coral|solista|choir|\b[satb]\.?\s*$/i;
  function sonTipoParte(et) { et = (et || '').trim(); if (!et) return '?'; if (SON_RE_INST.test(et)) return 'i'; if (SON_RE_VOZ.test(et)) return 'v'; return '?'; }   // '?' = pentagrama sin rótulo reconocible: suena en ambos modos (no se descarta nada en silencio)
  function sonPesoParte(n) { const p = SON.parte; if (!p || p === 'todo') return 1; let t = sonTipoParte(n.etiqueta) !== '?' ? sonTipoParte(n.etiqueta) : (n.tipo || '?'); if (t === '?' && SON.hayVoz) t = 'i'; /* si el documento tiene coro, un sistema sin letra es instrumental */
    if (p === 'muj' || p === 'hom') return t === 'v' ? (n.rol === 'U' ? 1 : n.rol === 'H' ? (p === 'hom' ? 1 : 0) : ((p === 'muj') === !!n.claveSol ? 1 : 0)) : t === '?' ? 1 : 0; return t === '?' || (p === 'voces' ? t === 'v' : t === 'i') ? 1 : 0; }
  function sonPeso(n) { if (n.ligada) return 0; if (!sonPesoParte(n)) return 0; if (SON.voz === 'todas') return n.dup ? 0 : 1; if (SON.solFa) { const v = SON.voz, ok = v === 'RH' ? n.claveSol : v === 'LH' ? !n.claveSol : v === 'sel' ? SON.elegidas.has(n.nota) : (n.satb === v || n.satb === 'U' || (n.satb === 'H' && (v === 'T' || v === 'B'))); return ok ? 1 : (SON.resto === 'mudo' ? 0 : 0.22); } const k = n.pent + '#' + Math.min(n.rango, 3); return k === SON.voz ? 1 : (SON.resto === 'mudo' ? 0 : 0.22); }
  function sonSimul(lt) { if (lt.__simul) return; const m = {}; lt.notas.forEach(n => { const k = Math.round(n.seg * 40); m[k] = (m[k] || 0) + 1; }); const vis = {}; lt.notas.forEach(n => { n.dup = false; const k = n.sist + '|' + Math.round(n.seg * 40) + '|' + n.midi; (vis[k] = vis[k] || []).push(n); });
    Object.values(vis).forEach(a => { if (a.length > 1) { a.sort((x, y) => y.durSeg - x.durSeg); a.slice(1).forEach(n => { n.dup = true; }); } });   // unísonos (cuerdas/voces que repiten la misma nota): suenan una sola vez
    const m2 = {}; lt.notas.forEach(n => { if (!n.dup) { const k = Math.round(n.seg * 40); m2[k] = (m2[k] || 0) + 1; } }); lt.notas.forEach(n => { n.simul = m2[Math.round(n.seg * 40)] || 1; }); lt.__simul = true; }
  const sonVol = n => 0.8 / Math.sqrt(Math.max(1, n.simul || 1));
  function sonProgramar(ctx, dest, lt, t0, nodos, filtro) {
    sonSimul(lt); lt.notas.forEach(n => { const v = filtro ? sonPeso(n) : 1; if (v > 0) sonNota(ctx, dest, n.midi, t0 + n.seg, Math.max(0.15, n.durSeg * (SON.pedal !== false ? 1.02 : (n.leg ? 1.04 : 0.96))), SON.instr, v * sonVol(n), nodos); });
  }
  function sonSegmento(res, lt, t0, pag) { sonSimul(lt); if (SON.solFa) sonSatb(lt); /* S/A/T/B en TODAS las páginas, no solo la visible */ const ns = lt.notas.filter(n => sonPeso(n) > 0).sort((a, b) => a.seg - b.seg); return { res: res, lt: lt, t0: t0, ini: t0, ns: ns, i: 0, pag: pag, fin: Math.max(Math.max.apply(null, ns.map(n => n.seg + n.durSeg).concat([0])), (lt.totalQ || 0) * lt.segQ - 0.001) }; }
  /* Calidad de lectura de una página: % de compases cuyo ritmo suma lo que dice el compás. Es la medida honesta de «qué tan fiable es lo que va a sonar». */
  function sonCalidad(lt) { const i = lt && lt.informe; if (!i || !i.compases) return { pct: 100, txt: '' }; const pct = Math.round(100 * i.validos / i.compases); return { pct: pct, txt: i.validos + '/' + i.compases + ' compases verificados (' + pct + ' %)' }; }
  function sonAvisoPagina(pag, lt) { const q = sonCalidad(lt); const m = 'Pág. ' + pag + ' lista: ' + q.txt + (q.pct < 85 ? ' — lectura DUDOSA: el ritmo de algunos compases puede sonar distinto a lo impreso' : ''); SON.calidadMsg = m; if (SON.tocando) sonEstado(m); return q; }
  function sonPrever(pag) {            // mientras suena la página actual, lee y valida la siguiente (no espera a los últimos segundos)
    if (SON.pre && SON.pre.pag === pag) return SON.pre.p;
    const tok = EST.tok, p = sonSiguiente(pag, 0).then(x => { if (tok === EST.tok) sonAvisoPagina(pag, x.lt); return x; }); SON.pre = { pag: pag, p: p, tok: tok }; return p;
  }
  async function sonSiguiente(pag, t0) { const r = await sonAnalizar(pag); const est = Object.assign({}, r.estado); if (SON.bpm) est.bpm = SON.bpm; return sonSegmento(r, window.SonoroMotor.lineaTiempo(r, est), t0, pag); }
  /* Ligadura de prolongación que sale del último sistema de una página: la nota de igual altura con que empieza la página siguiente NO se vuelve a atacar;
     la nota de la página anterior se alarga con su duración. Solo se toca lo que aún no se programó (índice >= A.i). */
  function sonUnirSegs(A, B) {
    if (!A || !B || B.pag !== A.pag + 1 || !A.lt || !B.lt) return 0;
    const sA = Math.max.apply(null, A.lt.notas.map(n => n.sist)), sB = Math.min.apply(null, B.lt.notas.map(n => n.sist)); let n = 0;
    for (let k = A.i || 0; k < A.ns.length; k++) { const a = A.ns[k]; if (!a.nota || !a.nota.tieSale || a.nota.tieA || a.sist !== sA || a._unida) continue;
      const bi = B.ns.findIndex(b => b.sist === sB && b.midi === a.midi && b.compas === 0 && !b._unida); if (bi < 0) continue;
      const b = B.ns[bi]; A.ns[k] = Object.assign({}, a, { durSeg: a.durSeg + b.durSeg }); A.ns[k]._unida = true; B.ns.splice(bi, 1); n++; }
    return n;
  }
  function sonQuedaMas() { const l = SON.segs[SON.segs.length - 1]; return !SON.completa && SON.cont === 'seguir' && !SON.sinSig && l && l.pag < EST.pdf.numPages; }
  function sonRodar() {                      // planifica por bloques de acordes, sin alterar la lectura ni la línea de tiempo
    if (!SON.tocando) return;
    const ctx = SON.ctx, lim = ctx.currentTime + 1.6, t0m = performance.now();
    SON.segs.forEach(s => {
      while (s.i < s.ns.length && s.t0 + s.ns[s.i].seg < lim) {
        const primero = s.ns[s.i++], acorde = [primero];
        // lineaTiempo ya sincroniza las columnas entre pentagramas; aquí no se
        // desplazan notas, solo se programan juntas las que comparten su ataque.
        while (s.i < s.ns.length && Math.abs(s.ns[s.i].seg - primero.seg) <= 0.001) acorde.push(s.ns[s.i++]);
        const cuando = Math.max(ctx.currentTime, s.t0 + primero.seg);
        acorde.forEach(n => {
          const peso = sonPeso(n); if (peso <= 0) return;
          sonNota(ctx, SON.master, n.midi, cuando,
            Math.max(0.15, n.durSeg * (SON.pedal !== false ? 1.02 : (n.leg ? 1.04 : 0.96))),
            SON.instr, peso * sonVol(n), SON.nodos);
        });
      }
    });
    sonMetro(ctx, lim);
    if (SON.nodos.length > 300) SON.nodos = SON.nodos.slice(-150);
    medir('sonoro:programar', performance.now() - t0m, true);
    const l = SON.segs[SON.segs.length - 1];
    if (sonQuedaMas() && !SON.preparando) {
      const pp = sonPrever(l.pag + 1); if (pp && !SON.pre.cap) { SON.pre.cap = true; pp.catch(() => { SON.sinSig = true; }); }
      if (l.t0 + l.fin - ctx.currentTime < 5 && SON.pre && SON.pre.pag === l.pag + 1) { SON.preparando = true; const pr = SON.pre; pr.p.then(x => { if (SON.tocando && pr.tok === EST.tok) { const t = l.t0 + l.fin; x.t0 = t; x.ini = t; sonUnirSegs(l, x); SON.segs.push(x); } SON.preparando = false; SON.pre = null; }).catch(() => { SON.preparando = false; SON.sinSig = true; }); }
    }
  }
  function sonPaso() {
    if (!SON.tocando) return; const ctx = SON.ctx, now = ctx.currentTime - (ctx.outputLatency || ctx.baseLatency || 0);
    let cur = null; SON.segs.forEach(s => { if (now >= s.ini) cur = s; });
    if (cur && cur.pag !== SON.pagN) { SON.res = cur.res; SON.lt = cur.lt; SON.pagN = cur.pag; SON.tokN = EST.tok; SON.sel = null; estIrPagina(cur.pag); sonEstado(); }
    if (cur) { while (SON.segs.length > 2 && SON.segs[0] !== cur && SON.segs[1].ini <= now - 1) SON.segs.shift(); }
    const t = cur ? now - cur.t0 : -1;
    let act = [];
    if (cur) {
      // Índice incremental: evita recorrer todas las notas a cada frame.
      if (cur._lastT === undefined || t < cur._lastT) { cur._playheadIndex = 0; cur._activeNotes = []; }
      cur._lastT = t;
      const active = cur._activeNotes || (cur._activeNotes = []);
      let ix = cur._playheadIndex || 0;
      while (ix < cur.ns.length && cur.ns[ix].seg <= t) active.push(cur.ns[ix++]);
      cur._playheadIndex = ix;
      for (let j = active.length - 1; j >= 0; j--) if (t >= active[j].seg + active[j].durSeg) active.splice(j, 1);
      act = active.map(n => n.nota);
    }
    // Repintar como máximo a ~30 fps; el reloj de audio sigue en AudioContext.
    const stamp = performance.now();
    if (!SON._lastPaint || stamp - SON._lastPaint >= 32) { SON._lastPaint = stamp; sonRepintar(act); }
    const l = SON.segs[SON.segs.length - 1];
    if (!SON.preparando && !sonQuedaMas() && now > l.t0 + l.fin + 0.4) { sonDetener(); return; }
    SON.raf = requestAnimationFrame(sonPaso);
  }

  /* ---------- Fase A: estructura de la pieza (repeticiones, casillas, saltos, secciones) ---------- */
  const SON_MARCA_TXT = { dc: 'D.C.', ds: 'D.S.', fine: 'Fine', tocoda: 'To Coda', coda: 'Coda', segno: '𝄋', codaSigno: '𝄌' };
  function sonEtiquetaMarca(m) { return m.tipo === 'seccion' || m.tipo === 'ensayo' ? m.texto : (SON_MARCA_TXT[m.tipo] || '') + (m.al ? ' al ' + (m.al === 'fine' ? 'Fine' : 'Coda') : ''); }
  function sonRutaPintar() {
    const el = $('son-ruta'), E = SON.estr; if (!el) return; if (!E) { el.textContent = ''; return; }
    const S = E.S, n = S.length, o = E.orden, runs = [];
    o.forEach((v, k) => { if (k && v === o[k - 1] + 1) runs[runs.length - 1][1] = v; else runs.push([v, v]); });
    const nomRun = r => { const nm = []; for (let i = r[0]; i <= r[1]; i++) S[i].marcas.forEach(m => { if ((m.tipo === 'seccion' || m.tipo === 'ensayo') && nm.indexOf(m.texto) < 0) nm.push(m.texto); }); return nm.slice(0, 2).join('/'); };
    const rtxt = runs.map(r => (nomRun(r) ? nomRun(r) + ' ' : '') + 'c' + (r[0] + 1) + (r[1] > r[0] ? '–' + (r[1] + 1) : '')).join(' → ');
    const igual = o.length === n && o.every((v, i) => v === i);
    const marcas = []; S.forEach((x, i) => { const t = []; if (x.rs) t.push('|:'); if (x.re) t.push(':|'); if (x.volta) t.push('casilla ' + x.volta.join(',')); x.marcas.forEach(m => { const l = sonEtiquetaMarca(m); if (l) t.push(l); }); if (t.length) marcas.push('c' + (i + 1) + ' ' + t.join(' ')); });
    el.innerHTML = '<div><b>Recorrido</b> (' + o.length + ' compases tocados de ' + n + ' impresos' + (igual ? ', sin repeticiones ni saltos' : '') + '): ' + esc(rtxt) + '</div>' +
      (marcas.length ? '<div><b>Marcas leídas:</b> ' + esc(marcas.join(' · ')) + '</div>' : '<div><b>Marcas leídas:</b> ninguna (se toca en el orden impreso)</div>') +
      (E.avisos.length ? '<div style="color:#b45309"><b>Avisos:</b> ' + esc(E.avisos.join(' · ')) + '</div>' : '') +
      '<div style="opacity:.75">Lectura automática: confírmala antes de ensayar. Los números «c» cuentan los compases impresos de toda la pieza.</div>';
  }
  function sonReexpandir() {
    const E = SON.estr; if (!E) return; const cp = E.S.map(x => Object.assign({}, x, { marcas: x.marcas.slice() }));
    if (SON.segnoN >= 1 && cp[SON.segnoN - 1]) cp[SON.segnoN - 1].marcas.push({ tipo: 'segno' });
    const r = window.SonoroMotor.expandir(cp, { repetirTrasSalto: !!SON.repTras }); E.orden = r.orden; E.avisos = r.avisos; sonRutaPintar();
  }
  async function sonEstructura() {
    if (!EST.pdf || !window.SonoroMotor) return null; const N = EST.pdf.numPages;
    if (SON.estr && SON.tok === EST.tok) return SON.estr;
    for (let i = 1; i <= N; i++) { sonEstado('Leyendo la página ' + i + ' de ' + N + '…'); await sonAnalizar(i); }
    const S = [], ref = [], off = {}; for (let i = 1; i <= N; i++) { off[i] = S.length; const slots = SON.pag[i] && SON.pag[i].estr && Array.isArray(SON.pag[i].estr.slots) ? SON.pag[i].estr.slots : []; slots.forEach((x, j) => { S.push(x); ref.push({ pag: i, j: j, sist: x.sist, m: x.m }); }); }
    SON.estr = { S: S, ref: ref, off: off, orden: [], avisos: [] }; sonReexpandir(); sonEstado(); sonRepintar(); return SON.estr;
  }
  function sonLtDe(pag) { SON.ltc = SON.ltc || {}; const k = pag + '|' + (SON.bpm || 0); if (!SON.ltc[k]) { const r = SON.pag[pag], est = Object.assign({}, r.estado); if (SON.bpm) est.bpm = SON.bpm; SON.ltc[k] = window.SonoroMotor.lineaTiempo(r, est); } return SON.ltc[k]; }
  // Construye una reproducción completa en orden impreso cuando la detección de barras
  // o de marcas estructurales no produce una ruta utilizable. No descarta las notas leídas.
  function sonSegmentosImpresos(T) {
    const segs = [], paginas = Object.keys(SON.pag).map(Number).sort((a,b)=>a-b);
    for (const pg of paginas) {
      const res = SON.pag[pg]; if (!res) continue;
      const lt = sonLtDe(pg); if (!lt) continue;
      const ultimoEvento = lt.notas.reduce((m,n)=>Math.max(m,n.tq + Math.max(0,n.dur)),0);
      const totalQ = Math.max(Number(lt.totalQ)||0, ultimoEvento);
      const dur = totalQ * lt.segQ;
      if (!(dur > 0)) continue;
      sonSimul(lt);
      const ns = lt.notas.filter(n => sonPeso(n)>0).sort((a,b)=>a.seg-b.seg);
      segs.push({res:res,lt:lt,t0:T,ini:T,ns:ns,i:0,pag:pg,fin:dur});
      T += dur;
    }
    return {segs:segs, fin:T};
  }
  async function sonReproducirCompleta(token) {
    let E = null, errorEstructura = '';
    try { E = await sonEstructura(); } catch (e) { errorEstructura = e && e.message ? e.message : String(e); }
    if (token !== SON.inicioToken) return;
    // Asegura que el fallback dispone del análisis de todas las páginas, incluso si
    // falló la detección de marcas o de barras en alguna de ellas.
    if (EST.pdf) for (let pg = 1; pg <= EST.pdf.numPages; pg++) { if (!SON.pag[pg]) { try { await sonAnalizar(pg); } catch (e) { errorEstructura = errorEstructura || (e && e.message ? e.message : String(e)); } if (token !== SON.inicioToken) return; } }
    const ctx = sonAudio(); if (ctx.state === 'suspended') await ctx.resume();
    if (token !== SON.inicioToken) return;
    let T = ctx.currentTime + 0.25, segs = [], rutaValida = !!(E && E.orden && E.orden.length);
    if (rutaValida) {
      const o = E.orden;
      const l0 = sonLtDe(E.ref[o[0]].pag), d0 = sonConteo(ctx, l0); if (d0) T = d0;
      for (let k = 0; k < o.length;) {
        let k2 = k; while (k2 + 1 < o.length && o[k2 + 1] === o[k2] + 1 && E.ref[o[k2 + 1]].pag === E.ref[o[k]].pag) k2++;
        const ra = E.ref[o[k]], rb = E.ref[o[k2]], lt = sonLtDe(ra.pag), res = SON.pag[ra.pag];
        const keyA = ra.sist + '|' + ra.m, keyB = rb.sist + '|' + rb.m;
        const qa = lt.slotT && lt.slotT[keyA], qb = lt.slotT && lt.slotT[keyB];
        const s0 = Number.isFinite(qa) ? qa * lt.segQ : NaN;
        const s1 = Number.isFinite(qb) ? qb * lt.segQ + ((lt.slotL && lt.slotL[keyB]) || lt.largoQ) * lt.segQ : NaN;
        if (!res || !Number.isFinite(s0) || !Number.isFinite(s1) || s1 <= s0) { rutaValida = false; break; }
        sonSimul(lt);
        const ns = lt.notas.filter(n => n.seg >= s0 - 1e-6 && n.seg < s1 - 1e-6 && sonPeso(n)>0).sort((a,b)=>a.seg-b.seg);
        { const nuevo = {res:res,lt:lt,t0:T-s0,ini:T,ns:ns,i:0,pag:ra.pag,fin:s1}; if (segs.length) sonUnirSegs(segs[segs.length-1], nuevo); segs.push(nuevo); }
        T += s1-s0; k = k2+1;
      }
      if (!segs.some(s => s.ns.length)) rutaValida = false;
    }
    if (!rutaValida) {
      // Si no se detectaron barras/compases de forma fiable, reproduce las páginas
      // en orden físico con sus líneas temporales; no deja el botón bloqueado.
      const base = ctx.currentTime + 0.25;
      const l0 = SON.pag[1] ? sonLtDe(1) : null, d0 = l0 ? sonConteo(ctx,l0) : 0;
      const fallback = sonSegmentosImpresos(d0 || base);
      segs = fallback.segs;
      if (!segs.length) throw new Error('Se leyeron las páginas, pero no se encontraron notas con tiempo reproducible. Revisa el PDF o la lectura musical.');
      sonEstado('Aviso: no se pudo reconstruir toda la estructura de compases'+(errorEstructura?' ('+errorEstructura+')':'')+'; se reproducirá en orden de páginas.');
    }
    if (token !== SON.inicioToken) return;
    SON.master = ctx.createGain(); SON.master.gain.value = 0.9; SON.master.connect(sonSalida(ctx)); SON.nodos = [];
    SON.tocando = true; SON.iniciando = false; SON.completa = true; SON.preparando = false; SON.segs = segs;
    const dud = []; Array.from(new Set(segs.map(x=>x.pag))).forEach(pg=>{const q=sonCalidad(sonLtDe(pg));if(q.pct<85)dud.push('pág. '+pg+' '+q.pct+' %');});
    const b=$('son-play'); if(b){b.disabled=false;b.textContent='⏹ Detener';}
    sonEstado((rutaValida && E.avisos.length ? 'Avisos: '+E.avisos.join(' · ')+' · ' : '')+(dud.length?'Lectura DUDOSA (ritmo verificado): '+dud.join(', '):'Lectura rítmica preparada')+' · reproducción completa');
    if(SON.auto)sonMin(true);
    SON.timer=setInterval(sonRodar,200);sonRodar();SON.raf=requestAnimationFrame(sonPaso);
  }
  async function sonReproducir() {
    if (SON.iniciando) { sonDetener(); return; }
    if (SON.tocando) { sonDetener(); return; }
    const token = ++SON.inicioToken; SON.iniciando = true;
    const b=$('son-play'); if(b){b.disabled=false;b.textContent='⏳ Preparando…';}
    sonEstado('Preparando reproducción…');
    try {
      if (SON.orden === 'correcto') { await sonReproducirCompleta(token); return; }
      const res = await sonPrepararPagina(); if (token !== SON.inicioToken) return;
      if (!res || !SON.lt) throw new Error('No se pudo analizar la página actual.');
      const lt=SON.lt, ctx=sonAudio(); if(ctx.state==='suspended') await ctx.resume();
      if (token !== SON.inicioToken) return;
      if (!lt.notas.length) throw new Error('No encontré notas en esta página.');
      SON.master=ctx.createGain();SON.master.gain.value=0.9;SON.master.connect(sonSalida(ctx));SON.nodos=[];
      SON.tocando=true;SON.iniciando=false;SON.preparando=false;SON.sinSig=false;SON.pre=null;
      const retraso=sonConteo(ctx,lt);SON.segs=[sonSegmento(res,lt,retraso||ctx.currentTime+0.2,EST.page)];
      if(b){b.disabled=false;b.textContent='⏹ Detener';}
      if(SON.auto)sonMin(true);SON.timer=setInterval(sonRodar,200);sonRodar();SON.raf=requestAnimationFrame(sonPaso);
    } catch(e) {
      if(token===SON.inicioToken){SON.iniciando=false;SON.tocando=false;if(b){b.disabled=false;b.textContent='▶ Reproducir';}sonEstado('No se pudo iniciar: '+(e&&e.message?e.message:String(e)));}
    }
  }
  function sonMin(v) { SON.min = !!v; const p = $('son-panel'); if (p) p.classList.toggle('min', SON.min); const b = $('son-min'); if (b) { b.textContent = SON.min ? '▴' : '▾'; b.title = SON.min ? 'Mostrar controles' : 'Ocultar controles (ver la partitura completa)'; } }
  /* ---------- exportar WAV (audio) y MusicXML (borrador) ---------- */
  function sonWav(buf) {
    const nc = buf.numberOfChannels, n = buf.length, sr = buf.sampleRate, ab = new ArrayBuffer(44 + n * nc * 2), v = new DataView(ab); const ws = (o, s) => { for (let i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); };
    ws(0, 'RIFF'); v.setUint32(4, 36 + n * nc * 2, true); ws(8, 'WAVE'); ws(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, nc, true); v.setUint32(24, sr, true); v.setUint32(28, sr * nc * 2, true); v.setUint16(32, nc * 2, true); v.setUint16(34, 16, true); ws(36, 'data'); v.setUint32(40, n * nc * 2, true);
    const ch = []; for (let c = 0; c < nc; c++) ch.push(buf.getChannelData(c)); let o = 44; for (let i = 0; i < n; i++) for (let c = 0; c < nc; c++) { const s = clamp01(ch[c][i]); v.setInt16(o, s < 0 ? s * 32768 : s * 32767, true); o += 2; }
    return new Blob([ab], { type: 'audio/wav' });
  }
  const clamp01 = x => Math.max(-1, Math.min(1, x));
  function sonBajar(blob, nombre) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); }
  function sonNombreArchivo() { return ($('est-titulo').textContent || 'partitura').replace(/[^\wÁÉÍÓÚáéíóúñÑ -]+/g, '').trim().slice(0, 60) || 'partitura'; }
  async function sonExportarWav() {
    const res = await sonPrepararPagina(); if (!res || !SON.lt || !SON.lt.notas.length) { sonEstado('No hay notas para exportar'); return; }
    sonEstado('Generando audio…'); const lt = SON.lt, dur = Math.max.apply(null, lt.notas.map(n => n.seg + n.durSeg)) + 2, sr = 44100;
    const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext, oc = new OAC(2, Math.ceil(dur * sr), sr), m = oc.createGain(); m.gain.value = 0.9; m.connect(sonSalida(oc));
    sonProgramar(oc, m, lt, 0.05, null, true); const buf = await oc.startRendering();
    sonBajar(sonWav(buf), sonNombreArchivo() + ' - pág ' + EST.page + (SON.voz === 'todas' ? '' : ' - ' + $('son-voz').selectedOptions[0].textContent) + '.wav'); sonEstado('Audio WAV generado');
  }
  function sonXml(paginas) {
    const M = window.SonoroMotor, esc2 = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'), partes = {};
    paginas.forEach(pg => { const est = Object.assign({}, pg.estado), lt = M.lineaTiempo(pg, est);
      pg.pent.forEach((st, i) => { if (!st.notas || !st.notas.length) return; let sub = 0; for (let j = i; j > 0 && pg.pent[j - 1].ys[4] - pg.pent[j].ys[0] <= 10 * pg.pent[j - 1].sp; j--) sub++;
        const k = 'P' + (sub + 1), P = partes[k] = partes[k] || { st: st, comp: lt.comp, med: [], nombre: st.etiqueta || ('Pentagrama ' + (sub + 1)) };
        const nm = Math.max.apply(null, lt.notas.filter(n => n.pent === st.id).map(n => n.compas).concat([-1])) + 1;
        for (let m = 0; m < nm; m++) P.med.push({ notas: lt.notas.filter(n => n.pent === st.id && n.compas === m), arm: st.arm, comp: lt.comp, st: st }); }); });
    let x = '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 3.1 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n<score-partwise version="3.1"><work><work-title>' + esc2(sonNombreArchivo()) + '</work-title></work><identification><encoding><software>Palermo Music · Estudio Sonoro (borrador generado desde PDF)</software></encoding></identification><part-list>';
    const ks = Object.keys(partes); ks.forEach(k => { x += '<score-part id="' + k + '"><part-name>' + esc2(partes[k].nombre) + '</part-name></score-part>'; }); x += '</part-list>';
    const DIV = 4, LET = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
    ks.forEach(k => { const P = partes[k]; x += '<part id="' + k + '">';
      P.med.forEach((m, mi) => { x += '<measure number="' + (mi + 1) + '">';
        if (mi === 0) { const c = P.st.clave; x += '<attributes><divisions>' + DIV + '</divisions><key><fifths>' + (P.st.arm.sig * P.st.arm.n) + '</fifths></key><time><beats>' + m.comp[0] + '</beats><beat-type>' + m.comp[1] + '</beat-type></time><clef><sign>' + (c === 'fa' ? 'F' : c === 'sol' ? 'G' : 'C') + '</sign><line>' + (c === 'fa' ? 4 : c === 'sol' ? 2 : c === 'doAlto' ? 3 : 4) + '</line>' + (P.st.octava8 ? '<clef-octave-change>-1</clef-octave-change>' : '') + '</clef></attributes>'; }
        const carr = { u: m.notas.filter(n => n.carril !== 'd'), d: m.notas.filter(n => n.carril === 'd') }; let primera = true;
        ['u', 'd'].forEach((c, ci) => { const ns = carr[c].slice().sort((a, b) => a.t - b.t || b.midi - a.midi); if (!ns.length) return;
          if (!primera) { x += '<backup><duration>' + Math.round(m.comp[0] * 4 / m.comp[1] * DIV) + '</duration></backup>'; } primera = false;
          let cur = 0; const gr = []; ns.forEach(n => { const g = gr[gr.length - 1]; if (g && Math.abs(g.t - n.t) < 0.02) g.n.push(n); else gr.push({ t: n.t, dur: n.dur, n: [n] }); });
          gr.forEach(g => { const ini = Math.round(g.t * DIV); if (ini > cur) { x += '<note><rest/><duration>' + (ini - cur) + '</duration><voice>' + (ci + 1) + '</voice></note>'; cur = ini; }
            g.n.forEach((n, j) => { const d = n.nota.d, alt = n.nota.altFinal; x += '<note>' + (j ? '<chord/>' : '') + '<pitch><step>' + LET[((d % 7) + 7) % 7] + '</step>' + (alt ? '<alter>' + alt + '</alter>' : '') + '<octave>' + Math.floor(d / 7) + '</octave></pitch><duration>' + Math.max(1, Math.round(g.dur * DIV)) + '</duration><voice>' + (ci + 1) + '</voice></note>'; });
            cur += Math.max(1, Math.round(g.dur * DIV)); }); });
        x += '</measure>'; }); x += '</part>'; });
    return x + '</score-partwise>\n';
  }
  async function sonExportarXml() {
    if (!EST.pdf) return; sonEstado('Leyendo todo el documento…'); const n = EST.pdf.numPages; await sonAnalizar(n);
    const pags = []; for (let i = 1; i <= n; i++) pags.push(SON.pag[i]);
    sonBajar(new Blob([sonXml(pags)], { type: 'application/vnd.recordare.musicxml+xml' }), sonNombreArchivo() + ' (borrador).musicxml'); sonEstado('MusicXML generado (borrador: sin ligaduras, tresillos ni letra)');
  }
  /* ---------- panel ---------- */
  function sonPanel() {
    let p = $('son-panel'); if (p) return p; p = document.createElement('div'); p.id = 'son-panel';
    p.innerHTML = '<div class="son-f"><span class="son-t"><b>🎹<span class="son-tx"> Estudio Sonoro</span></b> <span class="son-tag">alfa</span></span><button type="button" id="son-play">▶ Reproducir</button><button type="button" id="son-min" title="Ocultar controles (ver la partitura completa)">▾</button><button type="button" id="son-x" title="Cerrar el estudio">✕</button></div>' +
      '<div class="son-f"><label>♩= <input id="son-bpm" type="number" min="30" max="220" step="1"></label>' +
      '<label>Sonido <select id="son-instr"><option value="piano">Piano</option><option value="organo">Órgano</option><option value="trompeta">Trompeta</option><option value="violin">Violín</option><option value="chelo">Violonchelo</option><option value="voz">Voz «aah»</option></select></label>' +
      '<label>Voz <select id="son-voz"><option value="todas">Todas las voces</option></select></label>' +
      '<label title="Si la partitura mezcla voces e instrumentos (p. ej. coro + piano) se reconocen por el rótulo del pentagrama">Partes <select id="son-parte"><option value="todo">todo (voces e instrumentos)</option><option value="voces">solo voces (coro)</option><option value="muj">solo mujeres (clave de sol del coro)</option><option value="hom">solo hombres (clave de fa del coro)</option><option value="inst">solo instrumentos</option></select></label>' +
      '<label>Resto <select id="son-resto"><option value="suave">suave</option><option value="mudo">en silencio</option></select></label>' +
      '<label>Al terminar la página <select id="son-cont"><option value="parar">se detiene</option><option value="seguir">sigue con la siguiente</option></select></label>' +
      '<label title="Cada nota suena todo su valor escrito (o la suma de las ligadas), como con el pedal de resonancia del piano"><input type="checkbox" id="son-pedal" checked> Pedal: sostener cada nota todo su valor</label><label><input type="checkbox" id="son-auto" checked> Ocultar controles al reproducir</label></div>' +
      '<div class="son-f"><label><input type="checkbox" id="son-metro"> 🥁 Metrónomo</label><label title="Marcación anticipada: compases completos de clic antes de la primera nota (2 por defecto; se respetan aunque el metrónomo esté en silencio)">conteo <select id="son-conteo"><option value="0">sin</option><option value="1">1 compás</option><option value="2" selected>2 compases</option></select></label><label title="Subdivisión suave: corcheas en compases simples, tres por pulso en compuestos"><input type="checkbox" id="son-msub"> subdividir</label><span id="son-mtxt" class="son-tx" style="font-size:11px;opacity:.8"></span><label><input type="checkbox" id="son-cantar"> 🎤 Cantar con la nota (micrófono)</label><span id="son-canto" class="son-cant" aria-live="polite"></span></div>' +
      '<div class="son-f"><button type="button" id="son-estr" title="Lee repeticiones, casillas, D.C./D.S., Coda y secciones de toda la pieza">🧭 Estructura</button><label>Orden <select id="son-orden"><option value="impreso">como está impreso</option><option value="correcto">como se debe tocar (pieza completa)</option></select></label><label>Segno en compás <input id="son-segno" type="number" min="1" placeholder="auto" style="width:64px"></label><label><input type="checkbox" id="son-reptras"> repetir tras D.S./D.C.</label></div><div id="son-ruta"></div><div class="son-f"><button type="button" id="son-wav">⬇ Audio WAV</button><button type="button" id="son-xml">⬇ MusicXML</button><span id="son-info"></span></div>';
    $('est-lector').appendChild(p);
    $('son-metro').onchange = e => sonMetroSet(e.target.checked); $('son-conteo').onchange = e => { SON.conteo = +e.target.value; }; $('son-msub').onchange = e => { SON.msub = e.target.checked; SON.metroRe = true; sonMetroTxt(); }; $('son-cantar').onchange = e => { if (e.target.checked) sonCantoOn(); else sonCantoOff(); };
    $('son-x').onclick = () => sonCerrar(); $('son-min').onclick = () => sonMin(!SON.min); $('son-estr').onclick = async () => { await sonEstructura(); }; $('son-orden').onchange = e => { SON.orden = e.target.value; if (SON.orden === 'correcto') sonEstructura(); }; $('son-segno').onchange = e => { SON.segnoN = parseInt(e.target.value, 10) || 0; sonReexpandir(); sonRepintar(); }; $('son-reptras').onchange = e => { SON.repTras = e.target.checked; sonReexpandir(); }; $('son-cont').onchange = e => { SON.cont = e.target.value; }; $('son-auto').onchange = e => { SON.auto = e.target.checked; }; $('son-pedal').onchange = e => { SON.pedal = e.target.checked; }; $('son-play').onclick = sonReproducir; $('son-wav').onclick = sonExportarWav; $('son-xml').onclick = sonExportarXml;
    $('son-instr').onchange = e => { SON.instr = e.target.value; }; $('son-voz').onchange = e => { SON.voz = e.target.value; }; $('son-resto').onchange = e => { SON.resto = e.target.value; }; $('son-parte').onchange = e => { SON.parte = e.target.value; };
    $('son-bpm').onchange = async e => { SON.bpm = Math.max(30, Math.min(220, +e.target.value || 0)); if (SON.tocando) sonDetener(); await sonPrepararPagina(); };
    return p;
  }
  async function sonAbrir() {
    if (!SONORO_OK || !EST.pdf) { lecAviso('Abra primero una partitura'); return; }
    SON.on = true; sonPanel().classList.remove('oculto'); $('est-lector').classList.add('son'); estHerramienta('mano'); lecMenu(false);
    sonEstado('Leyendo la página…'); const r = await sonPrepararPagina();
    if (r && !r.notas.length) sonEstado('No encontré notas legibles en esta página (¿es un escaneo?). Este módulo solo lee PDF vectoriales.');
    sonRepintar();
  }
  function sonCerrar() { sonDetener(); sonCantoOff(); const cc = $('son-cantar'); if (cc) cc.checked = false; sonMin(false); SON.on = false; SON.sel = null; const p = $('son-panel'); if (p) p.classList.add('oculto'); $('est-lector').classList.remove('son'); sonRepintar(); }
  async function sonPaginaCambio() { if (!SON.on) return; if (SON.res && SON.pagN === EST.page && SON.tokN === EST.tok) { sonRepintar(); return; } if (SON.tocando) sonDetener(); SON.sel = null; SON.res = null; sonRepintar(); await sonPrepararPagina(); sonRepintar(); }
  $('est-wrap').addEventListener('pointerdown', sonToque, true);
  const TQ = { n: 0, d: 0, t: null, orig: null };
  let undoT = 0;
  function lecDeshacer(o) {       // tras un salto de tema por triple toque: 3 s para volver donde estaba
    const b = $('lec-undo'); b.classList.remove('oculto'); clearTimeout(undoT);
    b.onclick = async () => { b.classList.add('oculto'); clearTimeout(undoT); await estIrTema(o.idx, o.page); if (EST.seq[o.idx]) lecAviso('↩ ' + (o.idx + 1) + '/' + EST.seq.length + ' · ' + EST.seq[o.idx].titulo); };
    undoT = setTimeout(() => b.classList.add('oculto'), 3000);
  }
  // 1 toque = página; 3 toques seguidos del mismo lado = partitura (la página se mueve al primer toque, sin esperar).
  async function lecToque(d) {
    if (TQ.d !== d) TQ.n = 0;
    TQ.d = d; TQ.n++; clearTimeout(TQ.t);
    if (TQ.n === 1) TQ.orig = { idx: EST.idx, page: EST.page };
    if (TQ.n >= 3) {
      TQ.n = 0; const o = TQ.orig, j = o.idx + d;
      if (j < 0 || j >= EST.seq.length) { lecAviso(d > 0 ? 'Última partitura del set' : 'Primera partitura del set'); if (EST.idx !== o.idx) await estIrTema(o.idx, o.page); else estIrPagina(o.page); return; }
      await estIrTema(j, 1); lecAviso((d > 0 ? '⏭ ' : '⏮ ') + (j + 1) + '/' + EST.seq.length + ' · ' + EST.seq[j].titulo); lecDeshacer(o); return;
    }
    TQ.t = setTimeout(() => { TQ.n = 0; }, 420);
    const i0 = EST.idx, p0 = EST.page; await estPaso(d);
    if (EST.idx !== i0) lecAviso((EST.idx + 1) + '/' + EST.seq.length + ' · ' + EST.seq[EST.idx].titulo);
    else if (EST.page === p0) lecAviso(d > 0 ? 'Fin del set' : 'Inicio del set');
    else lecAviso('Página ' + EST.page + ' / ' + EST.pdf.numPages);
  }
  let lecSwipeT = 0;
  (function () {
    const c = $('lec-cen'), L = $('est-lector'); let x0 = 0, y0 = 0, t0 = 0, ok = false;
    c.addEventListener('pointerdown', e => { ok = e.pointerType !== 'mouse' && !L.classList.contains('anota') && !L.classList.contains('zoomed'); x0 = e.clientX; y0 = e.clientY; t0 = Date.now(); });
    c.addEventListener('pointerup', e => { if (!ok) return; ok = false; const dx = e.clientX - x0, dy = e.clientY - y0; if (Math.abs(dx) > 60 && Math.abs(dx) > 1.6 * Math.abs(dy) && Date.now() - t0 < 800) { lecSwipeT = Date.now(); lecToque(dx < 0 ? 1 : -1); } });
    c.addEventListener('click', e => {
      if (Date.now() - lecSwipeT < 450) return;
      const z = e.target.closest('[data-lec-z]'); if (!z) return; const d = Number(z.dataset.lecZ);
      if (d === 0) { if (LAY.ab) lecMenu(false); } else lecToque(d);          // el centro solo cierra el menú si está abierto
    });
  })();
  $('est-resp-file').onchange = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f || !EST.pdf) return;
    try {
      if (f.size > 8e6) throw new Error('El archivo es demasiado grande.');
      const d = JSON.parse(await f.text()); if (!d || d.formato !== 'palermo-anotaciones' || typeof d.pages !== 'object') throw new Error('No es un respaldo de anotaciones de Palermo Music.');
      if (!confirm('Se reemplazarán las anotaciones actuales de este documento por las del respaldo. ¿Continuar?')) return;
      EST.anot.pages = estValidarPaginas(d.pages); EST.undo = []; EST.redo = []; EST.sel = null; estMarcar(); estPintar(); log('Respaldo restaurado.');
    } catch (err) { log('No se pudo restaurar: ' + err.message); }
  };
  document.addEventListener('keydown', e => { if ((e.key === 'Delete' || e.key === 'Backspace') && EST.tool === 's' && EST.sel && !$('est-lector').classList.contains('oculto') && !/INPUT|SELECT|TEXTAREA/.test((e.target || {}).tagName || '')) { e.preventDefault(); estEliminarSel(); } });
  estHerramienta('mano');

  // Arranque: si hay una sesión guardada y vigente, entra sin volver a pedir Google
  if (SESION) { $('estado-sesion').textContent = 'Restaurando su sesión…'; mostrarGoogle(false); quienRobusto(); }
</script>

<script id="son-motor">
/* Palermo Music · Estudio Sonoro · MOTOR DE LECTURA (v0.1)
   Lee las notas directamente de un PDF VECTORIAL de partitura (p. ej. exportado desde Sibelius) con pdf.js:
   líneas del pentagrama, claves, armadura, cabezas de nota, alteraciones, plicas, barras, puntillos y silencios.
   NO funciona con partituras escaneadas (imágenes). Sin dependencias; corre igual en el navegador y en Node. */
(function (root) {
  'use strict';
  const LETRAS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'], SEMI = [0, 2, 4, 5, 7, 9, 11];
  const NOMBRES_ES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const ORDEN_B = [6, 2, 5, 1, 4, 0, 3], ORDEN_S = [3, 0, 4, 1, 5, 2, 6];       // Si Mi La Re Sol Do Fa  /  Fa Do Sol Re La Mi Si
  // Mapa de glifos (disposición tipo Opus que usa Sibelius: Inkpen2, Reprise, Opus…). Ajustable por tabla.
  const G = {
    clef: { '&': 'sol', '?': 'fa', 'B': 'do' },
    cabeza: { 'œ': 'negra', '˙': 'blanca', 'w': 'redonda' },
    alter: { 'b': -1, '#': 1, 'n': 0, 'x': 2 },
    bandera: { 'j': 1, 'J': 1 },
    silencio: { 'Œ': 1, 'Ó': 2, '‰': 0.5, '∑': 4 },       // duración en negras (hipótesis; el control de compases la valida)
    punto: '™',
    plica8: '8'
  };
  const BASE_DIAT = { sol: 30, fa: 18, doAlto: 24, doTenor: 22 };      // índice diatónico (C=0 por octava*7) de la línea inferior
  const esFuenteMusical = n => /Std$/i.test(n) && !/(Script|Chords|Text|Title|Stamp|Rehearsal)/i.test(n) || /(opus|bravura|maestro|petrucci|helsinki|inkpen|reprise)/i.test(n) && !/(Script|Chords|Text|Title|Stamp|Rehearsal)/i.test(n);
  const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
  const midiDe = (d, alt) => 12 * (Math.floor(d / 7) + 1) + SEMI[((d % 7) + 7) % 7] + alt;
  const nombreNota = (d, alt) => NOMBRES_ES[((d % 7) + 7) % 7] + (alt === 1 ? '♯' : alt === -1 ? '♭' : alt === 2 ? '𝄪' : alt === -2 ? '𝄫' : '') + (Math.floor(d / 7));

  async function geometria(lib, page) {
    const O = lib.OPS, ol = await page.getOperatorList();
    let ctm = [1, 0, 0, 1, 0, 0]; const st = [];
    const mul = (a, b) => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3], a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5]];
    const ap = (m, x, y) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
    const H = [], V = [], B = [], C = []; let lw = 1;
    for (let i = 0; i < ol.fnArray.length; i++) {
      const f = ol.fnArray[i], a = ol.argsArray[i];
      if (f === O.save) st.push(ctm.slice()); else if (f === O.restore) ctm = st.pop() || ctm;
      else if (f === O.transform) ctm = mul(ctm, a); else if (f === O.setLineWidth) lw = a[0];
      else if (f === O.constructPath) {
        const pint = ol.fnArray[i + 1], relleno = pint === O.fill || pint === O.eoFill || pint === O.fillStroke || pint === O.eoFillStroke;
        const ops = a[0], c = a[1]; let k = 0, cur = null, tieneCurva = false; const pts = [];
        for (const op of ops) {
          if (op === O.moveTo) { cur = ap(ctm, c[k], c[k + 1]); k += 2; pts.push(cur); }
          else if (op === O.lineTo) { const q = ap(ctm, c[k], c[k + 1]); k += 2; if (!cur) { cur = q; pts.push(q); continue; }
            if (!relleno) { const s = { x1: cur[0], y1: cur[1], x2: q[0], y2: q[1], lw: lw * Math.hypot(ctm[0], ctm[1]) };
              if (Math.abs(s.y1 - s.y2) < 0.05) H.push(s); else if (Math.abs(s.x1 - s.x2) < 0.05) V.push(s); }
            cur = q; pts.push(q); }
          else if (op === O.curveTo || op === O.curveTo2 || op === O.curveTo3) { const n6 = op === O.curveTo ? 6 : 4; for (let q = 0; q < n6; q += 2) { const P = ap(ctm, c[k + q], c[k + q + 1]); pts.push(P); cur = P; } k += n6; tieneCurva = true; }
          else if (op === O.rectangle) { const A = ap(ctm, c[k], c[k + 1]), D = ap(ctm, c[k] + c[k + 2], c[k + 1] + c[k + 3]); k += 4;
            if (relleno) B.push({ x0: Math.min(A[0], D[0]), x1: Math.max(A[0], D[0]), y0: Math.min(A[1], D[1]), y1: Math.max(A[1], D[1]) }); }
        }
        if (relleno && tieneCurva && pts.length >= 6) { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); C.push({ x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), n: pts.length }); }
        if (relleno && !tieneCurva && pts.length >= 4 && pts.length <= 6 && Math.max(...pts.map(p => p[1])) - Math.min(...pts.map(p => p[1])) < 120 && Math.max(...pts.map(p => p[0])) - Math.min(...pts.map(p => p[0])) < 400) { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]); B.push({ x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys), poli: true }); }
      }
      // Ceder el hilo principal periódicamente en PDFs vectoriales densos.
      if (i > 0 && i % 1800 === 0) await new Promise(resolve => setTimeout(resolve, 0));
    }
    const tc = await page.getTextContent(), glifos = [], textos = [];
    for (const it of tc.items) {
      if (!it.str || !it.str.trim()) continue;
      let nm = ''; try { nm = page.commonObjs.get(it.fontName).name || ''; } catch (e) { }
      const tam = Math.hypot(it.transform[0], it.transform[1]);
      if (/^\d{1,2}$/.test(it.str.trim())) textos.push({ s: it.str.trim(), x: it.transform[4], y: it.transform[5], w: it.width, tam });
      if (esFuenteMusical(nm)) { const ch = it.str.trim()[0], k = it.str.indexOf(ch); glifos.push({ c: ch, x: it.transform[4] + k * (it.width / it.str.length), y: it.transform[5], w: it.width / it.str.length, tam, esp: /Special/i.test(nm) }); }
      else textos.push({ s: it.str, x: it.transform[4], y: it.transform[5], w: it.width, tam });
      if (glifos.length > 0 && glifos.length % 700 === 0) await new Promise(resolve => setTimeout(resolve, 0));
    }
    return { H, V, B, C, glifos, textos, w: page.view[2] - page.view[0], h: page.view[3] - page.view[1] };
  }

  function hallarPentagramas(H) {
    const largas = H.filter(s => Math.abs(s.x2 - s.x1) > 40).map(s => ({ x0: Math.min(s.x1, s.x2), x1: Math.max(s.x1, s.x2), y: s.y1 }));
    const grupos = {}; largas.forEach(l => { const k = Math.round(l.x0) + '_' + Math.round(l.x1); (grupos[k] = grupos[k] || []).push(l); });
    const out = [];
    Object.values(grupos).forEach(g => {
      g.sort((a, b) => b.y - a.y); const ys = [];
      g.forEach(l => { if (!ys.length || Math.abs(ys[ys.length - 1] - l.y) > 0.5) ys.push(l.y); });
      for (let i = 0; i + 4 < ys.length;) {
        const d = [ys[i] - ys[i + 1], ys[i + 1] - ys[i + 2], ys[i + 2] - ys[i + 3], ys[i + 3] - ys[i + 4]], m = d.reduce((a, b) => a + b, 0) / 4;
        if (m > 2 && m < 12 && d.every(x => Math.abs(x - m) < m * 0.08)) { out.push({ x0: g[0].x0, x1: g[0].x1, ys: ys.slice(i, i + 5), sp: m }); i += 5; } else i++;
      }
    });
    out.sort((a, b) => b.ys[0] - a.ys[0] || a.x0 - b.x0); return out;
  }

  async function analizarPagina(lib, page, estado) {
    estado = estado || {};
    const geo = await geometria(lib, page), pent = hallarPentagramas(geo.H), res = { w: geo.w, h: geo.h, pent: [], notas: [], avisos: [], estado: {} };
    const tamCab = (() => { const t = geo.glifos.filter(g => G.cabeza[g.c]).map(g => g.tam).sort((a, b) => a - b); return t.length ? t[Math.floor(t.length / 2)] : 0; })();
        { const sp0 = pent.length ? pent[0].sp : 5, l = geo.V.filter(s => { const L = Math.abs(s.y2 - s.y1); return L > 2.8 * sp0 && L < 3.8 * sp0; }).map(s => s.lw).sort((a, b) => a - b); geo.lwPlica = l.length ? l[Math.floor(l.length / 2)] : 0; }
    const esBarraDe = p => { const sp = p.sp, top = p.ys[0], bot = p.ys[4], enLinea = y => pent.some(q => q.ys.some(l => Math.abs(l - y) < 0.12 * sp));
      return s => { const y0 = Math.min(s.y1, s.y2), y1 = Math.max(s.y1, s.y2); return s.x1 > p.x0 - 1 && s.x1 <= p.x1 + 1 && y0 <= bot + 0.4 * sp && y1 >= top - 0.4 * sp && (enLinea(y0) && enLinea(y1) || s.lw >= geo.lwPlica * 1.25); }; };
    const BARRAS = pent.map(p => { const eb = esBarraDe(p), bar = geo.V.filter(s => eb(s) && s.x1 > p.x0 + 1).map(s => s.x1).sort((a, b) => a - b), x = [], x2 = []; bar.forEach(v => { if (!x.length || v - x[x.length - 1] > 1.5 * p.sp) { x.push(v); x2.push(v); } else x2[x2.length - 1] = v; }); return { x: x, x2: x2 }; });
    { let sid = 0;       // Sistema = pentagramas que suenan a la vez (p. ej. clave de sol + clave de fa de un piano). Se unen si los cruza la línea de sistema (trazo o rectángulo), la llave, si están pegados o si comparten ancho y barras de compás; si no, son líneas sucesivas (se tocan una tras otra).
      pent.forEach((p, i) => { if (i > 0) { const a = pent[i - 1], gap = (a.ys[4] - p.ys[0]) / p.sp, sp = p.sp;
        const conecta = geo.V.some(v => { const y0 = Math.min(v.y1, v.y2), y1 = Math.max(v.y1, v.y2); return v.x1 > p.x0 - 14 && v.x1 < p.x0 + 8 && y0 <= p.ys[4] + 0.6 * sp && y1 >= a.ys[0] - 0.6 * sp; })
          || geo.B.some(b => !b.poli && (b.x1 - b.x0) < 0.9 * sp && b.x0 > p.x0 - 14 && b.x0 < p.x0 + 8 && b.y0 <= p.ys[4] + 0.6 * sp && b.y1 >= a.ys[0] - 0.6 * sp)
          || (geo.C || []).some(c => c.x1 <= p.x0 + 2 && c.x0 >= p.x0 - 16 * sp && c.y0 <= p.ys[4] + 1.2 * sp && c.y1 >= a.ys[0] - 1.2 * sp && (c.y1 - c.y0) > 0.7 * (a.ys[0] - p.ys[4]))
          || geo.glifos.some(g => g.c === '{' && g.x > p.x0 - 18 * sp && g.x < p.x0 + 2 && g.y >= p.ys[4] - 3 * sp && g.y <= a.ys[0] + 3 * sp);
        const alineadas = gap <= 10.3 && Math.abs(a.x0 - p.x0) < 2 && Math.abs(a.x1 - p.x1) < 2 && (() => { const A = BARRAS[i - 1].x.filter(x => x < a.x1 - 2 * a.sp), Bq = BARRAS[i].x.filter(x => x < p.x1 - 2 * sp); if (A.length < 2 || Bq.length < 2) return false; return A.filter(x => Bq.some(y => Math.abs(x - y) < 1.5 * sp)).length >= Math.max(2, 0.8 * Math.min(A.length, Bq.length)); })();
        // llave «{» = un solo instrumento de teclado (piano): la dibuja una curva a la izquierda o el glifo «{». El corchete «[» o la línea simple agrupan voces/instrumentos distintos.
        if (!geo.llaves) { const cs = (geo.C || []).filter(c => c.n >= 6).sort((u, v) => u.y0 - v.y0), out = [];      // una llave se dibuja como dos medias curvas que se tocan: se unen
          cs.forEach(c => { const u = out[out.length - 1]; if (u && c.y0 <= u.y1 + 2 && Math.abs(c.x0 - u.x0) < 3 && Math.abs(c.x1 - u.x1) < 3) { u.y1 = Math.max(u.y1, c.y1); } else out.push({ x0: c.x0, x1: c.x1, y0: c.y0, y1: c.y1 }); }); geo.llaves = out; }
        p.llave = geo.llaves.some(c => c.x1 <= p.x0 + 8 && c.x0 >= p.x0 - 16 * sp && c.y0 <= p.ys[4] + 1.5 * sp && c.y1 >= a.ys[0] - 1.5 * sp && (c.y1 - c.y0) > 0.7 * (a.ys[0] - p.ys[4])) || geo.glifos.some(g => g.c === '{' && g.x > p.x0 - 18 * sp && g.x < p.x0 + 2 && g.y >= p.ys[4] - 3 * sp && g.y <= a.ys[0] + 3 * sp);
        if (!(conecta || gap <= 6.5 || alineadas)) sid++; } p.sist = sid; }); }
    const stDe = g => { let mejor = -1, md = 1e9; pent.forEach((p, i) => { if (g.x < p.x0 - 2 || g.x > p.x1 + 2) return; const top = p.ys[0], bot = p.ys[4], d = g.y > top ? g.y - top : g.y < bot ? bot - g.y : 0; if (d < md) { md = d; mejor = i; } }); return md <= 6 * (pent[mejor] ? pent[mejor].sp : 5) ? mejor : -1; };
    geo.glifos.forEach(g => { g.st = stDe(g); }); geo.textos.forEach(t => { t.st = stDe(t); });
    pent.forEach((p, ip) => {
      const sp = p.sp, top = p.ys[0], bot = p.ys[4], mid = p.ys[2], st = { id: ip, x0: p.x0, x1: p.x1, ys: p.ys, sp: sp, sist: p.sist, llave: !!p.llave };
      const dentro = (x, y, mg) => x >= p.x0 - 2 && x <= p.x1 + 2 && y <= top + (mg || 6) * sp && y >= bot - (mg || 6) * sp;
      const gl = geo.glifos.filter(g => g.st === ip);
      // clave
      const cl = gl.filter(g => G.clef[g.c] && g.x < p.x0 + 14 * sp && g.y > bot - 1.5 * sp && g.y < top + 1.5 * sp && !g.esp).sort((a, b) => a.x - b.x)[0];
      let clave = cl ? G.clef[cl.c] : (estado['clave' + ip] || null);
      if (clave === 'do') { const dy = (cl.y - bot) / sp; clave = dy > 1.5 ? 'doAlto' : 'doTenor'; }          // línea central → alto; 4.ª línea → tenor
      let base = clave === 'sol' ? BASE_DIAT.sol : clave === 'fa' ? BASE_DIAT.fa : clave === 'doAlto' ? BASE_DIAT.doAlto : clave === 'doTenor' ? BASE_DIAT.doTenor : null;
      if (cl) { const ocho = geo.textos.concat(gl.map(g => ({ s: g.c, x: g.x, y: g.y, tam: g.tam }))).some(t => t.s === '8' && Math.abs(t.x - cl.x) < 3 * sp && t.y < bot + 0.3 * sp && t.y > bot - 3.2 * sp && t.tam < (tamCab || 20) * 0.9); if (ocho && clave === 'sol') base -= 7; st.octava8 = ocho; }
      if (base === null) { res.avisos.push('pentagrama ' + ip + ': clave no reconocida'); return; }
      st.clave = clave;
      const cabezas = gl.filter(g => G.cabeza[g.c] && g.tam > (tamCab || 0) * 0.75 && g.x > p.x0 + 3 * sp);
      const primeraX = cabezas.length ? Math.min.apply(null, cabezas.map(h => h.x)) : p.x1;
      // armadura: alteraciones entre la clave y la primera nota/compás, sin cabeza a la derecha
      const xc = cl ? cl.x : p.x0;
      const ar = gl.filter(g => (g.c === 'b' || g.c === '#') && g.x > xc && g.x < Math.min(primeraX - 1.2 * sp, xc + 16 * sp)).sort((a, b) => a.x - b.x);
      let arm = null;
      if (ar.length) { const sig = ar[0].c === 'b' ? -1 : 1, orden = sig < 0 ? ORDEN_B : ORDEN_S; arm = { n: ar.length, sig: sig, alt: {} }; for (let i = 0; i < ar.length; i++) arm.alt[orden[i]] = sig; }
      if (!arm) arm = estado['arm' + ip] || { n: 0, sig: 0, alt: {} };
      st.arm = arm; estado['clave' + ip] = clave; estado['arm' + ip] = arm;
      // compás (cifra): dígitos dentro de la altura del pentagrama antes de la primera nota
      const dig = geo.textos.filter(t => t.st === ip && /^\d{1,2}$/.test(t.s) && t.x > xc && t.x < Math.min(primeraX, xc + 30 * sp) && t.y > bot - 1.8 * sp && t.y < top + 0.6 * sp).sort((a, b) => a.x - b.x);
      for (let i = 0; i < dig.length && !(estado.compSt === ip + '|' + dig[i].x); i++) {          // pareja apilada: la de arriba es el numerador
        const par = dig.filter(t => Math.abs(t.x - dig[i].x) < 1.5 * sp);
        if (par.length === 2) { par.sort((a, b) => b.y - a.y); estado.comp = [+par[0].s, +par[1].s]; break; }
      }
      st.comp = estado.comp || [4, 4];
      // barras de compás (verticales que cubren todo el pentagrama)
      if (geo.lwPlica === undefined) { const l = geo.V.filter(s => { const L = Math.abs(s.y2 - s.y1); return L > 2.8 * sp && L < 3.8 * sp; }).map(s => s.lw).sort((a, b) => a - b); geo.lwPlica = l.length ? l[Math.floor(l.length / 2)] : 0; }
      const enLinea = y => pent.some(q => q.ys.some(l => Math.abs(l - y) < 0.12 * sp));
      const esBarra = s => { const y0 = Math.min(s.y1, s.y2), y1 = Math.max(s.y1, s.y2); return s.x1 > p.x0 - 1 && s.x1 <= p.x1 + 1 && y0 <= bot + 0.4 * sp && y1 >= top - 0.4 * sp && (enLinea(y0) && enLinea(y1) || s.lw >= geo.lwPlica * 1.25) && !(cabezas.some(h => s.x1 >= h.x - 0.8 && s.x1 <= h.x + h.w + 0.8 && (Math.abs(h.y - y0) < 0.6 * sp || Math.abs(h.y - y1) < 0.6 * sp))); };   // una plica de acorde largo (de cabeza a punta) NO es barra de compás
      const bar = geo.V.filter(s => esBarra(s) && s.x1 > p.x0 + 1).map(s => s.x1).sort((a, b) => a - b);
      const barras = [], barras2 = []; bar.forEach(x => { if (!barras.length || x - barras[barras.length - 1] > 1.5 * sp) { barras.push(x); barras2.push(x); } else barras2[barras2.length - 1] = x; });
      st.barras = barras; st.barras2 = barras2;
      // alteraciones asociadas a cabezas
      const alts = gl.filter(g => G.alter[g.c] !== undefined && !ar.includes(g));
      const veh = geo.V.filter(s => Math.abs(Math.abs(s.y2 - s.y1) - 0) > 1.8 * sp && Math.abs(s.y2 - s.y1) < 9.5 * sp && !esBarra(s));
      const puntos = gl.filter(g => g.c === G.punto || (g.c === '.' && g.tam >= 12));   // según la fuente musical, el puntillo es «™» o un «.» de tamaño musical
      const bandera = gl.filter(g => G.bandera[g.c]);
      const sils = gl.filter(g => G.silencio[g.c] !== undefined);
      // cada puntillo pertenece a la cabeza (o silencio) más cercana a su izquierda
      const dotDe = new Map();
      puntos.forEach(q => {
        let mejor = null, md = 1e9;
        cabezas.concat(sils).forEach(h => { const dx = q.x - (h.x + (h.w || 6) * 0.9), dy = Math.abs(q.y - h.y); if (dx > -1 && dx < 3.4 * sp && dy < 1.1 * sp && dx + dy * 0.5 < md) { md = dx + dy * 0.5; mejor = h; } });
        if (mejor) dotDe.set(mejor, (dotDe.get(mejor) || 0) + 1);
      });
      const notasP = [];
      // Una plica puede sostener varias cabezas (acorde). Su dirección y su extremo de barras/corchetes se deciden UNA vez por plica,
      // mirando todas sus cabezas: antes cada cabeza lo decidía por su cuenta y las del mismo acorde recibían duraciones distintas.
      const plicaDe = new Map(), cabDe = new Map();
      cabezas.forEach(h => {
        const cand = veh.filter(s => s.x1 >= h.x - 0.8 && s.x1 <= h.x + h.w + 0.8 && (Math.abs(s.y1 - h.y) < sp * 0.9 || Math.abs(s.y2 - h.y) < sp * 0.9 || (Math.min(s.y1, s.y2) < h.y && Math.max(s.y1, s.y2) > h.y)));
        if (cand.length) { cabDe.set(h, cand[0]); if (!plicaDe.has(cand[0])) plicaDe.set(cand[0], []); plicaDe.get(cand[0]).push(h); }
      });
      // el puntillo se imprime junto a una sola cabeza del acorde pero alarga TODO el acorde (misma plica)
      plicaDe.forEach(hs => { const m = Math.max.apply(null, hs.map(q => dotDe.get(q) || 0)); if (m) hs.forEach(q => dotDe.set(q, m)); });
      const dirPlica = new Map();
      plicaDe.forEach((hs, s) => { const y0 = Math.min(s.y1, s.y2), y1 = Math.max(s.y1, s.y2), hMax = Math.max.apply(null, hs.map(q => q.y)), hMin = Math.min.apply(null, hs.map(q => q.y));
        dirPlica.set(s, (y1 - hMax) > (hMin - y0) ? 1 : -1); });       // plica hacia arriba si sobresale más por encima de sus cabezas que por debajo
      cabezas.forEach(h => {
        const pos = Math.round((h.y - bot) / (sp / 2)), d = base + pos;
        // plica
        let plica = null, dir = 0;
        if (cabDe.has(h)) { const s = cabDe.get(h), y0 = Math.min(s.y1, s.y2), y1 = Math.max(s.y1, s.y2); dir = dirPlica.get(s); plica = { x: s.x1, yFin: dir > 0 ? y1 : y0, id: Math.round(s.x1 * 4) + '_' + Math.round(y0) }; }
        // barras y banderas
        let nBarras = 0, nBand = 0;
        if (plica) {
          nBarras = geo.B.filter(b => b.poli && (b.x1 - b.x0) > 0.8 * sp && plica.x >= b.x0 - 0.8 && plica.x <= b.x1 + 0.8 && b.y0 < plica.yFin + 1.1 * sp && b.y1 > plica.yFin - 1.1 * sp).length;
          nBand = bandera.filter(f => Math.abs(f.x - plica.x) < 1.6 * sp && Math.abs(f.y - plica.yFin) < 1.6 * sp).length;
        }
        let dur = G.cabeza[h.c] === 'redonda' ? 4 : G.cabeza[h.c] === 'blanca' ? 2 : 1;
        if (dur === 1) { const n = Math.max(nBarras, nBand); if (n >= 1) dur = 1 / Math.pow(2, n); }
        let dots = Math.min(2, dotDe.get(h) || 0), fac = dots === 1 ? 1.5 : dots === 2 ? 1.75 : 1;
        // alteración explícita: la más cercana a la izquierda en la misma posición ±
        const ac = alts.filter(a => a.x < h.x && h.x - a.x < 2.8 * sp && Math.abs(a.y - h.y) < 0.3 * sp && a.x > primeraX - 2.8 * sp).sort((a, b) => b.x - a.x)[0];
        notasP.push({ x: h.x, y: h.y, w: h.w, d: d, pos: pos, alt: ac ? G.alter[ac.c] : null, durBase: dur * fac, dots: dots, plica: plica, dir: dir, cab: G.cabeza[h.c], st: ip });
      });
      // compás de cada nota, alteraciones vigentes dentro del compás, sonido final
      const compasDe = x => { let i = 0; while (i < barras.length && x > barras[i]) i++; return i; };
      const mem = {};
      notasP.sort((a, b) => a.x - b.x).forEach(n => {
        n.compas = compasDe(n.x);
        const clv = n.compas + '|' + n.d;
        if (n.alt !== null) mem[clv] = n.alt;
        const alt = mem[clv] !== undefined ? mem[clv] : (arm.alt[((n.d % 7) + 7) % 7] || 0);
        n.altFinal = alt; n.midi = midiDe(n.d, alt); n.nombre = nombreNota(n.d, alt);
      });
      st.sils = sils.map(s => { const pr = dotDe.get(s) || 0; return { x: s.x, y: s.y, dur: G.silencio[s.c] * (pr >= 2 ? 1.75 : pr === 1 ? 1.5 : 1), compas: compasDe(s.x), c: s.c }; });
      st.notas = notasP;
      // etiqueta del pentagrama (texto a la izquierda)
      const et = geo.textos.filter(t => t.x + t.w < p.x0 + 2 && t.x > p.x0 - 90 && Math.abs(t.y - mid) < 3 * sp && /[A-Za-zÁÉÍÓÚáéíóú]{2,}/.test(t.s)).map(t => t.s.trim()).join(' ');
      st.etiqueta = et;
      // letra: sílabas de texto cantable justo debajo del pentagrama (no acordes: «E m7», «F#», «B♭M7»). Es la señal más fiable de que el pentagrama es una VOZ.
      st.letra = geo.textos.filter(t => t.y < bot - 0.3 * sp && t.y > bot - 8 * sp && t.x >= p.x0 - 2 && t.x <= p.x1 + 2 && !pent.some(q => t.y < q.ys[0] + 0.5 * sp && t.y > q.ys[4] - 0.5 * sp) && /[a-záéíóúñü]{2,}|^[a-záéíóúñü]{1,}[’'\-.,;!?]*$/.test(String(t.s).trim()) && !/^[A-G][#b♯♭]?(m|M|maj|min|sus|dim|aug|add|\d|\s|\/|[A-G#b♯♭+])*$/.test(String(t.s).trim()) && !/Copyright|Words|Music|rights|^\s*(cresc|decresc|dim|rit|molto|poco|a tempo|rall|accel|legato|stacc|pizz|arco|sempre|simile|tutti|tacet|solo|mp|mf|pp|ff|f|p|sfz|opt|claps|stop|half|tenors|sopranos|altos|basses|d\.?[cs]\.?|fine|coda|\*)\b/i.test(t.s)).length;
      res.pent.push(st); notasP.forEach(n => res.notas.push(n));
    });
    // La armadura es la misma en todos los pentagramas de un sistema. Si un pentagrama la lee distinta del resto (p. ej. una alteración de la 1.ª nota tomada como armadura),
    // se impone la mayoritaria y se recalculan sus alturas, para que coro y piano no suenen en tonalidades distintas.
    { const porS = {}; res.pent.forEach(q => { if (q.arm) (porS[q.sist] = porS[q.sist] || []).push(q); });
      Object.keys(porS).forEach(k => { const L = porS[k]; if (L.length < 3) return; const cuenta = {}; L.forEach(q => { const v = q.arm.sig * q.arm.n; cuenta[v] = (cuenta[v] || 0) + 1; });
        const mejorV = Object.keys(cuenta).sort((x, y) => cuenta[y] - cuenta[x])[0]; if (cuenta[mejorV] < Math.ceil(L.length / 2) + (L.length % 2 === 0 ? 1 : 0) - 0 && cuenta[mejorV] <= L.length / 2) return;
        const ref = L.find(q => String(q.arm.sig * q.arm.n) === mejorV);
        L.forEach(q => { if (String(q.arm.sig * q.arm.n) === mejorV) return; q.arm = ref.arm; const mem = {};
          q.notas.slice().sort((a, b) => a.x - b.x).forEach(n => { const clv = n.compas + '|' + n.d; if (n.alt !== null) mem[clv] = n.alt; const alt = mem[clv] !== undefined ? mem[clv] : (ref.arm.alt[((n.d % 7) + 7) % 7] || 0); n.altFinal = alt; n.midi = midiDe(n.d, alt); n.nombre = nombreNota(n.d, alt); }); }); }); }
    // Tipo de parte por sistema: los pentagramas se agrupan en pares sol+fa (llave). Un par con letra es VOCAL (coro); sin letra es INSTRUMENTAL (piano, cuerdas…).
    { const porSist = {}; res.pent.forEach(q => { (porSist[q.sist] = porSist[q.sist] || []).push(q); });
      Object.keys(porSist).forEach(k => { const L = porSist[k]; let i = 0;
        while (i < L.length) { const par = (L[i].clave === 'sol' && L[i + 1] && L[i + 1].clave === 'fa') ? [L[i], L[i + 1]] : [L[i]];
          const vocal = par.some(q => q.letra >= 3);
          // rol: pareja vocal sol+fa = coro a 4 voces (SATB) · pentagrama vocal suelto en sol = melodía al unísono (la cantan todas las voces) · suelto en fa = voces masculinas · sin letra = instrumento
          const conLlave = par.length === 2 && !!par[1].llave; par.forEach(q => { q.conLlave = conLlave; q.tipo = vocal ? 'v' : 'i'; q.par = par.length; q.rol = !vocal ? 'I' : par.length === 2 ? 'SATB' : (q.clave === 'fa' ? 'H' : 'U'); }); i += par.length; }
        if (!L.some(q => q.tipo === 'v')) L.forEach(q => { if (!q.conLlave) { q.tipo = '?'; q.rol = '?'; } });   // con llave «{» y sin letra es piano aunque no haya coro en la página   // ningún par con letra: no se puede afirmar nada (p. ej. solo piano)
      }); }
    res.estr = estructuraPagina(geo, res); res.ligaduras = ligaduras(geo, res); tempoDe(geo.textos, estado); res.estado = estado; if (estado.__dbg) res.dbgV = geo.V.map(v => ({ x: +v.x1.toFixed(1), y0: +v.y1.toFixed(1), y1: +v.y2.toFixed(1), lw: +v.lw.toFixed(2) })); return res;
  }

  // ---- Línea de tiempo: compases, carriles (plica arriba/abajo), duración acumulada y control «el compás suma lo que dice la cifra» ----
  function tempoDe(textos, estado) {
    const sim = { w: 4, h: 2, q: 1, e: 0.5, s: 0.25 };
    const cerca = (a, b) => Math.abs(a.y - b.y) < 4;
    for (const t of textos) {
      const bruto = String(t.s || '').trim();
      // Admite tanto «= 112» como «= ca. 112» dentro de un mismo bloque PDF.
      let m = /(?:^|\s)=\s*(?:c\.?a\.?\s*)?(\d{2,3})\b/i.exec(bruto);
      let tokenIgual = t;
      // Algunos PDF separan el signo igual, «ca.» y el número en objetos distintos.
      if (!m && /^=\s*$/.test(bruto)) {
        const der = textos.filter(u => u !== t && cerca(u, t) && u.x >= t.x && u.x - t.x < 90)
          .sort((a, b) => a.x - b.x);
        const unido = der.map(u => String(u.s || '').trim()).join(' ');
        m = /^(?:c\.?a\.?\s*)?(\d{2,3})\b/i.exec(unido);
      }
      if (!m && /^\d{2,3}$/.test(bruto)) {
        const eq = textos.filter(u => /^=\s*$/.test(String(u.s || '').trim()) && cerca(u, t) && u.x < t.x && t.x - u.x < 90)
          .sort((a, b) => b.x - a.x)[0];
        if (eq) {
          const entre = textos.filter(u => u !== eq && u !== t && cerca(u, t) && u.x > eq.x && u.x < t.x)
            .sort((a, b) => a.x - b.x).map(u => String(u.s || '').trim()).join(' ');
          if (!entre || /^c\.?a\.?$/i.test(entre)) { m = [bruto, bruto]; tokenIgual = eq; }
        }
      }
      if (!m) continue;
      const bpm = Number(m[1] || m[0]);
      if (!(bpm >= 20 && bpm <= 300)) continue;
      const izq = textos.filter(u => /^[whqes]\.{0,2}$/i.test(String(u.s || '').trim()) && cerca(u, tokenIgual) && u.x < tokenIgual.x && tokenIgual.x - u.x < 40)
        .sort((a, b) => b.x - a.x)[0];
      let neg = 1;
      if (izq) { const k = String(izq.s).trim().toLowerCase(); neg = sim[k[0]] * (k.indexOf('..') > 0 ? 1.75 : k.indexOf('.') > 0 ? 1.5 : 1); }
      estado.bpm = bpm * neg; estado.bpmOrigen = 'texto'; return;
    }
  }


  /* Ligaduras: la de unión (tie) une dos notas de la MISMA altura y prolonga el sonido; la de expresión (slur) une notas distintas y solo liga (legato). */
  function ligaduras(geo, res) {
    const ties = [], slurs = [], sp0 = res.pent.length ? res.pent[0].sp : 5;
    res.notas.forEach(n => { n.tieA = null; n.leg = false; });
    const vistas = new Set(); let sobran = 0;
    (geo.C || []).forEach(c => {
      const kk = Math.round(c.x0) + ',' + Math.round(c.x1) + ',' + Math.round(c.y0) + ',' + Math.round(c.y1); if (vistas.has(kk)) return; vistas.add(kk);
      const w = c.x1 - c.x0, h = c.y1 - c.y0; let mejor = null, md = 1e9;
      res.pent.forEach(p => { const yc = (c.y0 + c.y1) / 2, d = yc > p.ys[0] ? yc - p.ys[0] : yc < p.ys[4] ? p.ys[4] - yc : 0; if (d < md) { md = d; mejor = p; } });
      if (!mejor || md > 7 * mejor.sp) return; const sp = mejor.sp; if (w < 2 * sp || h > 5 * sp) return;
      const nots = res.notas.filter(n => n.st === mejor.id).sort((a, b) => a.x - b.x);
      const alIni = nots.filter(n => n.x > c.x0 - 2.2 * sp && n.x < c.x0 + 1.6 * sp && Math.abs(n.y - (n.y > (c.y0 + c.y1) / 2 ? n.y : n.y)) >= 0);
      const alFin = nots.filter(n => n.x > c.x1 - 2.4 * sp && n.x < c.x1 + 1.6 * sp);
      // empareja por altura (tie) y que la curva quede pegada a la cabeza (≤ 2 sp en vertical)
      let hecho = false;
      alIni.forEach(A => { const B = alFin.find(b => b !== A && b.midi === A.midi && b.x > A.x + sp); const pegada = Math.min(Math.abs(c.y0 - A.y), Math.abs(c.y1 - A.y)) < 2.2 * sp;
        if (B && pegada && h < 2.2 * sp && !A.tieA) { A.tieA = B; ties.push({ a: A, b: B, x0: c.x0, x1: c.x1 }); hecho = true; } });
      if (hecho) return;
      // tie que sale del final del sistema (sin nota destino aquí): se une a la primera nota igual del siguiente sistema
      if (c.x1 > mejor.x1 - 3 * sp && h < 2.2 * sp) { const A = alIni.find(a => Math.min(Math.abs(c.y0 - a.y), Math.abs(c.y1 - a.y)) < 2.2 * sp); if (A) { A.tieSale = true; ties.push({ a: A, b: null, x0: c.x0, x1: c.x1, sale: true }); } return; }
      // slur: las notas bajo la curva (menos la última) se tocan ligadas
      const bajo = nots.filter(n => n.x >= c.x0 - 1.5 * sp && n.x <= c.x1 + 1.5 * sp); if (bajo.length >= 2 && !hecho) { const ult = Math.max.apply(null, bajo.map(n => n.x)); bajo.forEach(n => { if (n.x < ult - 0.5) n.leg = true; }); slurs.push({ x0: c.x0, x1: c.x1, n: bajo.length }); }
    });
    // ties que salen del sistema → primera nota de igual altura en el pentagrama equivalente del sistema siguiente
    ties.filter(t => t.sale && !t.b).forEach(t => { const pA = res.pent[t.a.st], idx = res.pent.filter(p => p.sist === pA.sist).indexOf(pA), sigs = res.pent.filter(p => p.sist === pA.sist + 1); if (!sigs.length) return;
      // el sistema siguiente puede tener otro número de pentagramas (p. ej. 2 de piano → 4 de coro + piano): se busca la misma altura en cualquiera de la misma clave,
      // al inicio del sistema, prefiriendo el pentagrama equivalente por posición
      const cands = res.notas.filter(n => sigs.some(q => q.id === n.st && q.clave === pA.clave) && n.midi === t.a.midi && n.x < res.pent[n.st].x0 + 14 * res.pent[n.st].sp && n.compas === 0 && !res.notas.some(o => o.tieA === n));
      const pref = sigs[idx], B = cands.sort((a, b) => ((a.st === (pref && pref.id)) ? 0 : 1) - ((b.st === (pref && pref.id)) ? 0 : 1) || (a.x - res.pent[a.st].x0) - (b.x - res.pent[b.st].x0))[0];
      if (B) { t.a.tieA = B; t.b = B; t.sale = false; } });
    return { ties: ties.filter(t => t.b), slurs: slurs, sueltas: ties.filter(t => !t.b).length, curvas: vistas.size };
  }
  /* ===== Fase A · ESTRUCTURA: compases, repeticiones, casillas, saltos y secciones ===== */
  const RE_SECCION = /^(intro(ducci[oó]n)?|coro|estribillo|estrofa|verso|puente|interludio|instrumental|final|pre-?coro|tag|outro|cambio|tema)\b/i;
  function claseTexto(txt) {
    const t = txt.trim().replace(/\s+/g, ' ');
    let m;
    if ((m = /^d\.?\s?([cs])\.?(?:\s+al\s+(fine|coda))?\.?$/i.exec(t))) return { tipo: m[1].toLowerCase() === 'c' ? 'dc' : 'ds', al: m[2] ? m[2].toLowerCase() : null };
    if (/^fine\.?$/i.test(t)) return { tipo: 'fine' };
    if (/^(to coda|a la coda|a coda|→ ?coda)\.?$/i.test(t)) return { tipo: 'tocoda' };
    if (/^coda$/i.test(t)) return { tipo: 'coda' };
    if (/^(segno|signo)$/i.test(t)) return { tipo: 'segno' };
    if (t === '%' || t === '\uF0A6' || t === '\uD834\uDD0B') return { tipo: 'segno' };           // signo de segno tal como lo escribe Sibelius/Opus (carácter «%»)
    if (t === '\uF0DE' || t === '\uD834\uDD0C') return { tipo: 'codaSigno' };            // símbolo de coda (círculo con cruz): su papel (To Coda / Coda) se decide en expandir()
    if (/^\d{1,2}(\s?\.\s?\d{1,2})*\s?\.$|^\d(\s?,\s?\d)+\s?\.?$/.test(t)) return { tipo: 'volta', nums: (t.match(/\d+/g) || []).map(Number) };
    if (RE_SECCION.test(t) && t.length < 30) return { tipo: 'seccion', texto: t };
    const r = /^\[?([A-Z])\]?$/.exec(t); if (r) return { tipo: 'ensayo', texto: r[1], corchete: /^\[/.test(t) };
    return null;
  }
  function estructuraPagina(geo, res) {
    const sists = {}; res.pent.forEach(p => { (sists[p.sist] = sists[p.sist] || []).push(p); });
    const slots = [], avisos = [];
    Object.keys(sists).map(Number).sort((a, b) => a - b).forEach(sid => {
      const ps = sists[sid], ref = ps.find(p => p.barras) || ps[0], sp = ref.sp, top = ref.ys[0], bot = ref.ys[4];
      let bs = (ref.barras || []).map((x, i) => ({ x: x, x2: ref.barras2[i] }));
      const nm = bs.filter(b => b.x < ref.x1 - 2 * sp).length + 1, sl = [];
      for (let m = 0; m < nm; m++) sl.push({ sist: sid, m: m, x0: m ? bs[m - 1].x2 : ref.x0, x1: m < bs.length ? bs[m].x : ref.x1, y: top, sp: sp, rs: false, re: false, volta: null, marcas: [] });
      const slotDe = (x, tol) => { let b = null, bd = 1e9; sl.forEach(s => { const d = x < s.x0 ? s.x0 - x : x > s.x1 ? x - s.x1 : 0; if (d < bd) { bd = d; b = s; } }); return bd <= (tol || 0) ? b : null; };
      // puntos de repetición: dos puntos de la fuente especial entre las líneas 2-3 y 3-4
      const pts = geo.glifos.filter(g => g.esp && g.c === '™' && g.st === ref.id && g.y < top + 0.3 * sp && g.y > bot - 0.3 * sp);
      const usados = new Set();
      pts.forEach(a => { if (usados.has(a)) return; const b = pts.find(o => o !== a && !usados.has(o) && Math.abs(o.x - a.x) < 1.5 && Math.abs(Math.abs(o.y - a.y) - sp) < 0.45 * sp); if (!b) return; usados.add(a); usados.add(b);
        const cx = a.x + a.w / 2; let k = -1, kd = 1e9; bs.forEach((c, i) => { const d = cx < c.x ? c.x - cx : cx > c.x2 ? cx - c.x2 : 0; if (d < kd) { kd = d; k = i; } });
        if (k >= 0 && kd < 3 * sp) { const c = bs[k]; if (cx < c.x) { if (sl[k]) sl[k].re = true; } else if (sl[k + 1]) sl[k + 1].rs = true; }
        else if (cx > ref.x0 && cx < ref.x0 + 14 * sp) sl[0].rs = true; });
      // casillas: línea horizontal con gancho vertical a la izquierda, por encima del pentagrama
      geo.H.filter(h => h.y1 > top + 2 * sp && h.y1 < top + 22 * sp && Math.abs(h.x2 - h.x1) > 3 * sp).forEach(h => {
        const xa = Math.min(h.x1, h.x2), xb = Math.max(h.x1, h.x2); if (xa < ref.x0 - 2 || xb > ref.x1 + 2) return;
        const gancho = geo.V.some(v => Math.abs(v.x1 - xa) < 1.2 && Math.max(v.y1, v.y2) >= h.y1 - 1.2 && Math.max(v.y1, v.y2) <= h.y1 + 1.2 && Math.abs(v.y2 - v.y1) > 1.2 * sp);
        if (!gancho) return;
        const tx = geo.textos.filter(t => t.x >= xa - 2 && t.x <= xa + 14 * sp && t.y < h.y1 + 0.5 && t.y > h.y1 - 14 * sp).map(t => ({ t: t, c: claseTexto(t.s) })).find(o => o.c && o.c.tipo === 'volta');
        if (!tx) return; sl.forEach(s => { const cm = (s.x0 + s.x1) / 2; if (cm >= xa - 1 && cm <= xb + 1) s.volta = tx.c.nums; });   // el compás cae bajo la casilla aunque la barra final sobresalga unos puntos
      });
      // textos de estructura (secciones, letras de ensayo, saltos)
      geo.textos.forEach(t => { if (t.st !== ref.id && !ps.some(p => p.id === t.st)) return; const c = claseTexto(t.s); if (!c || c.tipo === 'volta') return;
        if (c.tipo === 'ensayo' && !(c.corchete || t.x < ref.x0 + 30 + 3 * sp)) return;
        if (t.y < top + 0.5 * sp || t.y > top + 14 * sp) return;                        // sobre el pentagrama superior del sistema
        const fin = c.tipo === 'dc' || c.tipo === 'ds' || c.tipo === 'fine' || c.tipo === 'tocoda';
        const s = slotDe(fin ? t.x + t.w - 2 : t.x + 2, 4 * sp); if (s && !s.marcas.some(m => m.tipo === c.tipo && m.texto === c.texto && m.al === c.al)) s.marcas.push(Object.assign({ x: t.x }, c)); });
      // símbolo de coda (círculo con cruz, glifo U+F0DE de la fuente especial): su papel (To Coda o Coda) se decide globalmente en expandir()
      geo.glifos.filter(g => (g.c === '\uF0DE' || g.c === '%') && g.tam >= 7).forEach(g => { if (g.c === '%') { if (g.y < bot - 2 * sp || g.y > top + 14 * sp) return; const t = slotDe(g.x + 2, 4 * sp); if (t && !t.marcas.some(m => m.tipo === 'segno')) t.marcas.push({ tipo: 'segno', x: g.x }); return; } if (g.y < bot - 2 * sp || g.y > top + 14 * sp) return; const cx = g.x + (g.w || 6) / 2, ini = sl.filter(q => q.x0 > ref.x0 + 3 * sp).reduce((r, q) => (Math.abs(q.x0 - cx) < 2.2 * sp && (!r || Math.abs(q.x0 - cx) < Math.abs(r.x0 - cx)) ? q : r), null);   // si el símbolo está sobre la barra que abre un compás, la coda empieza en ese compás; si no, es el compás que lo contiene (To Coda al final)
        const t = ini || slotDe(g.x + 2, 3 * sp); if (t && !t.marcas.some(m => m.tipo === 'codaSigno')) t.marcas.push({ tipo: 'codaSigno', x: g.x }); });
      // silencio de varios compases (barra gruesa «Ò» con el número encima): un solo compás impreso que dura N compases
      geo.glifos.filter(g => g.esp && g.c === '\u00D2' && g.tam > 40 && g.y >= bot - sp && g.y <= top + sp).forEach(g => { const t = slotDe(g.x + 5, 2 * sp); if (!t) return;
        const num = geo.textos.filter(q => /^\d{1,2}$/.test(q.s) && q.x >= t.x0 && q.x <= t.x1 && q.y > top + 0.3 * sp && q.y < top + 6 * sp).map(q => parseInt(q.s, 10)).filter(v => v >= 2)[0];
        if (num) t.nComp = num; });
      sl.forEach(s => slots.push(s));
    });
    return { slots: slots, avisos: avisos };
  }
  /* Expansor: de «compases impresos» a «compases tocados». S = lista global de compases con marcas.
     opc.repetirTrasSalto (por omisión no, como MuseScore). Devuelve {orden:[índices], avisos:[], clases} */
  function expandir(S, opc) {
    opc = opc || {}; const orden = [], avisos = [], n = S.length, has = (s, t) => (s.marcas || []).find(m => m.tipo === t);
    const k = s => (s.marcas || []).map(m => m.tipo);
    S = S.map(x => Object.assign({}, x, { marcas: (x.marcas || []).slice() }));
    const jIdx = S.findIndex(x => x.marcas.some(m => m.tipo === 'dc' || m.tipo === 'ds'));
    S.forEach((x, ix) => { const cs = x.marcas.findIndex(m => m.tipo === 'codaSigno'); if (cs < 0) return; if (jIdx < 0) { avisos.push('Hay un signo de coda pero ningún D.S./D.C.: se ignora'); x.marcas.splice(cs, 1); } else x.marcas[cs] = { tipo: ix <= jIdx ? 'tocoda' : 'coda', x: x.marcas[cs].x, deGlifo: true }; });
    let segno = S.findIndex(s => has(s, 'segno') || s.segno), coda = S.findIndex(s => has(s, 'coda') || s.coda);
    const hayFin = S.some(s => has(s, 'fine'));
    let i = 0, post = false, modo = null, saltoHecho = false, guard = 0, reg = 0, pase = 1, fin = false, volviendo = false;
    const iniRep = idx => { for (let j = idx; j >= 0; j--) { if (S[j].rs) return j; if (j < idx && S[j].re) return j + 1; } return 0; };
    const maxVolta = (a, b) => { let m = 0; for (let j = a; j < n; j++) { if (j > b && !S[j].volta) break; if (S[j].volta) m = Math.max(m, ...S[j].volta); } return m; };
    while (i < n && guard++ < 20000) {
      const s = S[i];
      if (s.rs && !volviendo) { reg = i; pase = 1; fin = false; }
      else if (fin && !s.volta) { reg = i; pase = 1; fin = false; }
      volviendo = false;
      const noRep = post && !opc.repetirTrasSalto, pEf = noRep ? 99 : pase;
      if (s.volta && !(s.volta.includes(pEf) || (pEf === 99 && s.volta.includes(maxVolta(reg, i))))) { i++; continue; }
      orden.push(i);
      const d = (s.marcas || []).find(m => m.tipo === 'dc' || m.tipo === 'ds');
      if (s.re && !noRep) {
        const r0 = s.rs && !volviendo && reg === i ? i : iniRep(i), total = Math.max(2, s.veces || 0, maxVolta(r0, i));
        if (pase < total) { pase++; reg = r0; i = r0; volviendo = true; continue; } fin = true;
      }
      if (d && !saltoHecho) { saltoHecho = true; post = true; modo = d.al || null; let dest = d.tipo === 'dc' ? 0 : segno;
        if (d.tipo === 'ds' && segno < 0) { avisos.push('D.S. sin signo (segno) en la partitura: se vuelve al inicio'); dest = 0; }
        if (d.al === 'coda' && coda < 0) avisos.push('Falta la Coda de destino');
        if (d.al === 'fine' && !hayFin) avisos.push('D.C./D.S. al Fine sin marca «Fine»');
        reg = dest; pase = 1; fin = false; i = dest; volviendo = true; continue; }
      if (post && has(s, 'tocoda') && (modo === 'coda' || modo === null) && coda >= 0 && coda > i) { i = coda; continue; }
      if (post && has(s, 'fine') && (modo === 'fine' || modo === null)) break;
      i++;
    }
    if (guard >= 20000) avisos.push('Recorrido interrumpido: bucle sin salida (revisar marcas)');
    return { orden: orden, avisos: avisos };
  }
  function lineaTiempo(res, estado) {
    estado = estado || res.estado || {}; const comp = estado.comp || [4, 4], largo = comp[0] * (4 / comp[1]);
    const bpm = estado.bpm || 90, segQ = 60 / bpm;
    const notas = [], informe = { compases: 0, validos: 0, dudosos: [] };
    res.pent.forEach(st => {
      if (!st.notas) return;
      const nb = st.barras.length + 1;
      for (let m = 0; m < nb; m++) {
        const ns = st.notas.filter(n => n.compas === m), rs = (st.sils || []).filter(r => r.compas === m);
        if (!ns.length && !rs.length) continue;
        const dos = ns.some(p => p.dir > 0 && ns.some(q => q.dir < 0 && Math.abs(p.x - q.x) < 3));       // dos voces solo si hay plicas opuestas en el mismo instante
        const carriles = { u: [], d: [] };
        ns.forEach(n => carriles[dos ? (n.dir < 0 ? 'd' : 'u') : 'u'].push({ tipo: 'n', x: n.x, dur: n.durBase, n: n }));
        rs.forEach(r => carriles[dos ? (r.y > st.ys[2] ? 'u' : 'd') : 'u'].push({ tipo: 'r', x: r.x, dur: r.dur }));
        let ok = true; const lan = [];
        ['u', 'd'].forEach(k => {
          const it = carriles[k].sort((a, b) => a.x - b.x); if (!it.length) return;
          let t = 0, i = 0;
          while (i < it.length) {                         // acorde = misma plica; no confundir semicorcheas cercanas
            const g = [it[i]], first = it[i]; let j = i + 1;
            while (j < it.length && it[j].tipo === 'n' && first.tipo === 'n') {
              const a = first.n && first.n.plica && first.n.plica.id;
              const b = it[j].n && it[j].n.plica && it[j].n.plica.id;
              const pa = first.n && first.n.plica, pb = it[j].n && it[j].n.plica, mismaPlica = !!a && !!b && (a === b || (pa.x !== undefined && pb.x !== undefined && Math.abs(pa.x - pb.x) < 0.35 * st.sp));   // misma plica: mismo id, o plicas coincidentes en x
              const cabezasCoinciden = (!a || !b) && Math.abs(it[j].x - first.x) < 2.2;
              if (!mismaPlica && !cabezasCoinciden) break;
              g.push(it[j++]);
            }
            g.forEach(e => { e.t = t; });
            t += g[0].dur; i = j;
          }
          // La validez se decide por carril, no por pentagrama completo: un carril
          // imperfecto no debe empujar a la otra voz al respaldo proporcional.
          const laneOk = Math.abs(t - largo) <= 0.06 || (m === 0 && t < largo);
          lan.push({ k: k, total: t, items: it, exact: laneOk });
          if (!laneOk) ok = false;
        });
        informe.compases++; if (ok) informe.validos++; else informe.dudosos.push({ pent: st.id, etiqueta: st.etiqueta, compas: m + 1, sumas: lan.map(l => l.total), esperado: largo });
        // Posición proporcional solo para el carril cuya suma no valida; los demás
        // conservan su secuencia rítmica exacta.
        const x0 = m === 0 ? Math.min.apply(null, ns.concat(rs).map(e => e.x)) - 2 : st.barras[m - 1], x1 = m < st.barras.length ? st.barras[m] : st.x1;
        lan.forEach(l => l.items.forEach(e => {
          if (e.tipo !== 'n') return; const n = e.n;
          const tt = l.exact ? e.t : ((n.x - x0) / Math.max(1, x1 - x0)) * largo, du = l.exact ? e.dur : Math.min(e.dur, 1);
          notas.push({ pent: st.id, compas: m, t: tt, dur: du, midi: n.midi, nombre: n.nombre, x: n.x, y: n.y, rango: 0, claveSol: st.clave === 'sol', exacto: l.exact, etiqueta: st.etiqueta, tipo: st.tipo, rol: st.rol, carril: l.k, nota: n });
        }));
      }
    });
    // voces: por pentagrama y momento, de la nota más aguda a la más grave
    const gr = {}; notas.forEach(n => { const k = n.pent + '|' + n.compas + '|' + n.t.toFixed(2); (gr[k] = gr[k] || []).push(n); });
    Object.values(gr).forEach(a => { a.sort((x, y) => y.midi - x.midi); a.forEach((n, i) => { n.rango = i; }); });
    // compases de inicio de cada compás del sistema (para ordenar en el tiempo global): se alinean por índice de compás
    const ordenSist = []; res.pent.forEach(st => { ordenSist.push(st); });
    const compIni = {}; notas.forEach(n => { const sId = res.pent[n.pent].sist; compIni[sId + '|' + n.compas] = n.compas * largo; });
    notas.forEach(n => { n.sist = res.pent[n.pent].sist; n.tAbs = n.sist * 1e4 + n.compas * largo + n.t; });
    const ordenS = Array.from(new Set(notas.map(n => n.sist))).sort((a, b) => a - b); const base = {}; let acum = 0;
    const nSl = {}, extra = {}; ((res.estr && res.estr.slots) || []).forEach(sl => { nSl[sl.sist] = (nSl[sl.sist] || 0) + 1; (extra[sl.sist] = extra[sl.sist] || [])[sl.m] = Math.max(1, sl.nComp || 1) - 1; });
    const ofs = (sId, m) => { let o = 0; const e = extra[sId] || []; for (let j = 0; j < m; j++) o += e[j] || 0; return o; };      // compases extra que ocupan los silencios de varios compases anteriores
    const slotL = {};
    const slotT = {}; (Object.keys(nSl).map(Number).concat(ordenS).filter((v, i, a) => a.indexOf(v) === i)).sort((a, b) => a - b).forEach(sId => { base[sId] = acum; const mx = Math.max(notas.filter(n => n.sist === sId).reduce((m, n) => Math.max(m, n.compas + 1), 0), nSl[sId] || 0); for (let m = 0; m < mx; m++) { slotT[sId + '|' + m] = acum + (m + ofs(sId, m)) * largo; slotL[sId + '|' + m] = (1 + ((extra[sId] || [])[m] || 0)) * largo; } acum += (mx + ofs(sId, mx)) * largo; });
    notas.forEach(n => { n.tq = base[n.sist] + (n.compas + ofs(n.sist, n.compas)) * largo + n.t; n.seg = n.tq * segQ; n.durSeg = n.dur * segQ; });
    // SINCRONIZACIÓN ENTRE PENTAGRAMAS:
    // Se comparan centros de cabezas (no ejes de plicas). Primero se forman
    // columnas locales por pentagrama usando la plica compartida de un acorde;
    // después se emparejan columnas entre pentagramas, sin fusionar dos eventos
    // distintos de una misma voz. Si un carril tiene tiempo validado, prevalece
    // sobre el tiempo aproximado del otro. Las duraciones nunca se alteran aquí.
    const porSistemaCompas = new Map();
    notas.forEach(n => {
      const k = n.sist + '|' + n.compas;
      if (!porSistemaCompas.has(k)) porSistemaCompas.set(k, []);
      porSistemaCompas.get(k).push(n);
    });
    let columnasAlineadas = 0, desfaseMaxQ = 0;
    porSistemaCompas.forEach(lista => {
      const porPent = new Map();
      lista.forEach(n => {
        if (!porPent.has(n.pent)) porPent.set(n.pent, []);
        porPent.get(n.pent).push(n);
      });
      const eventos = [];
      porPent.forEach((arr, pentId) => {
        const st = res.pent[pentId], sp = st && st.sp ? st.sp : 10;
        const ancho = arr.map(n => (n.nota && n.nota.w) || 6).sort((a,b)=>a-b);
        const tolLocal = Math.max(1.5, Math.min(sp * 0.28, (ancho[Math.floor(ancho.length/2)] || 6) * 0.42));
        arr.sort((a,b) => ((a.nota.x + (a.nota.w || 6)/2) - (b.nota.x + (b.nota.w || 6)/2)));
        const grupos = [];
        arr.forEach(n => {
          const raw = n.nota || {}, center = raw.x + (raw.w || 6)/2;
          const pid = raw.plica && raw.plica.id ? raw.plica.id : null;
          let g = null;
          if (pid) g = grupos.find(x => x.plicaId === pid);
          if (!g) {
            const last = grupos[grupos.length-1];
            if (last && !pid && Math.abs(center-last.x) <= tolLocal) g = last;
          }
          if (!g) { g = { pent: pentId, x: center, plicaId: pid, items: [] }; grupos.push(g); }
          g.items.push(n);
          g.x = g.items.reduce((sum,q)=>sum + q.nota.x + (q.nota.w || 6)/2,0)/g.items.length;
        });
        grupos.forEach(g => {
          const ts = g.items.map(n=>n.t).sort((a,b)=>a-b);
          g.t = ts[Math.floor(ts.length/2)];
          g.exacto = g.items.some(n=>n.exacto);
          g.sp = sp;
          eventos.push(g);
        });
      });
      // Emparejamiento uno-a-uno entre pentagramas. Una columna nunca puede
      // absorber dos ataques distintos del mismo pentagrama.
      const usados = new Set();
      eventos.sort((a,b)=>a.x-b.x);
      eventos.forEach(a => {
        if (usados.has(a)) return;
        let mejor = null, md = Infinity;
        eventos.forEach(b => {
          if (b === a || b.pent === a.pent || usados.has(b)) return;
          const tol = Math.max(2.0, Math.min(a.sp,b.sp) * 0.42);
          const d = Math.abs(a.x-b.x);
          if (d <= tol && d < md) { mejor=b; md=d; }
        });
        if (!mejor) return;
        usados.add(a); usados.add(mejor);
        let comun;
        if (a.exacto && !mejor.exacto) comun = a.t;
        else if (!a.exacto && mejor.exacto) comun = mejor.t;
        else comun = (a.t + mejor.t) / 2;
        [a,mejor].forEach(g => g.items.forEach(n => {
          desfaseMaxQ = Math.max(desfaseMaxQ, Math.abs(n.t-comun));
          n.t = comun;
          n.tq = base[n.sist] + (n.compas + ofs(n.sist, n.compas))*largo + comun;
          n.seg = n.tq*segQ;
        }));
        columnasAlineadas++;
      });
    });
    informe.columnasAlineadas = columnasAlineadas;
    informe.desfaseMaxQ = Math.round(desfaseMaxQ * 1000) / 1000;
    // ligaduras de unión: la primera nota suena toda la suma y las siguientes no se vuelven a atacar
    const porRaw = new Map(); notas.forEach(n => porRaw.set(n.nota, n)); const entra = new Set();
    notas.forEach(n => { if (n.nota && n.nota.tieA) { const b = porRaw.get(n.nota.tieA); if (b) entra.add(b); } });
    notas.forEach(n => { if (entra.has(n)) return; let fin = n, cnt = 0; while (fin.nota && fin.nota.tieA && cnt++ < 12) { const b = porRaw.get(fin.nota.tieA); if (!b || b === fin || b.midi !== fin.midi || b.seg < fin.seg + 0.01) break; b.ligada = true; fin = b; }
      if (fin !== n) { n.durSeg = fin.seg + fin.durSeg - n.seg; n.dur = n.durSeg / segQ; n.unida = cnt; } });
    return { slotT: slotT, slotL: slotL, totalQ: acum, notas: notas, informe: informe, bpm: bpm, comp: comp, largoQ: largo, segQ: segQ };
  }
  function sistemaDe(res, ip) { let s = 0; for (let i = 1; i <= ip; i++) { const a = res.pent[i - 1], b = res.pent[i]; if (a.ys[4] - b.ys[0] > 10 * a.sp) s++; } return s; }
  const API = { estructuraPagina, expandir, claseTexto, geometria, lineaTiempo, tempoDe, analizarPagina, hallarPentagramas, midiDe, nombreNota, G, NOMBRES_ES };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.SonoroMotor = API;
})(typeof window !== 'undefined' ? window : this);
</script>
</body>
</html>
