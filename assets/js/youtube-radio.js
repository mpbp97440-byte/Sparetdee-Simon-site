// Radio MPBP440 — lecteur YouTube officiel, 64 titres entiers, clic visiteur requis.
(() => {
  const tracks = [{"n": 1, "title": "Un soleil dans l'ombre", "artist": "Sparetdee Simon", "duration": "03:31", "videoId": "o_frxHA2NZI", "channel": "Sparetdee Simon - Topic"}, {"n": 2, "title": "La Mista Gringa", "artist": "Sparetdee Simon", "duration": "03:29", "videoId": "56OSa-o9frY", "channel": "Sparetdee Simon - Topic"}, {"n": 3, "title": "La france se soulève", "artist": "Sparetdee Simon", "duration": "03:17", "videoId": "38iMh2L0HRY", "channel": "Sparetdee Simon - Topic"}, {"n": 4, "title": "Le temps ou cousin", "artist": "Sparetdee Simon", "duration": "03:35", "videoId": "GxuICzppR4U", "channel": "Sparetdee Simon - Topic"}, {"n": 5, "title": "Comme un pansement", "artist": "Sparetdee Simon", "duration": "03:36", "videoId": "pohgjF0sBEA", "channel": "Sparetdee Simon - Topic"}, {"n": 6, "title": "Savoir la savouré", "artist": "Sparetdee Simon", "duration": "03:19", "videoId": "JStJJfAtA58", "channel": "Sparetdee Simon - Topic"}, {"n": 7, "title": "Rien de plus rien de moins", "artist": "Sparetdee Simon", "duration": "04:20", "videoId": "swurXdZTQfg", "channel": "Sparetdee Simon - Topic"}, {"n": 8, "title": "Le Réseau Fantôme", "artist": "Sparetdee Simon", "duration": "03:34", "videoId": "YYIjo4SKsLk", "channel": "Sparetdee Simon - Topic"}, {"n": 9, "title": "Climat sous contrôle", "artist": "Sparetdee Simon", "duration": "03:39", "videoId": "D4J7sBeZv9s", "channel": "Sparetdee Simon - Topic"}, {"n": 10, "title": "3 Minutes 35", "artist": "Sparetdee Simon", "duration": "03:35", "videoId": "_tdQdWvJXKc", "channel": "Sparetdee Simon - Topic"}, {"n": 11, "title": "Le système", "artist": "Sparetdee Simon", "duration": "04:16", "videoId": "aI8o6vHCjG8", "channel": "Sparetdee Simon - Topic"}, {"n": 12, "title": "Rêves et cauchemards", "artist": "Sparetdee Simon", "duration": "03:40", "videoId": "XP_9H8YmAUc", "channel": "Sparetdee Simon - Topic"}, {"n": 13, "title": "Aujourd'hui", "artist": "Sparetdee Simon", "duration": "02:53", "videoId": "__QIb_0U11w", "channel": "Sparetdee Simon - Topic"}, {"n": 14, "title": "Je sais que tu sais", "artist": "Juste Une Plume", "duration": "03:14", "videoId": "jkKGmZDQMtE", "channel": "Juste Une Plume - Topic"}, {"n": 15, "title": "Jour de pluie", "artist": "Makéda Muse", "duration": "02:57", "videoId": "WbsU2lan3MU", "channel": "Makéda Muse - Topic"}, {"n": 16, "title": "Sixième sens", "artist": "Makéda Muse", "duration": "02:14", "videoId": "a1E3ebYDJxM", "channel": "Makéda Muse - Topic"}, {"n": 17, "title": "J'existe", "artist": "Makéda Muse", "duration": "03:17", "videoId": "vx-1-67JFjg", "channel": "Makéda Muse - Topic"}, {"n": 18, "title": "Je laisse la porte ouverte", "artist": "Makéda Muse", "duration": "03:35", "videoId": "4WSXW7dV4xE", "channel": "Makéda Muse - Topic"}, {"n": 19, "title": "Dois-je me taire", "artist": "Sparetdee Simon", "duration": "03:57", "videoId": "xiJeSZpaDfg", "channel": "Sparetdee Simon - Topic"}, {"n": 20, "title": "11 hivers et 11 étés", "artist": "Sparetdee Simon", "duration": "03:44", "videoId": "VilrxH41aVY", "channel": "Sparetdee Simon - Topic"}, {"n": 21, "title": "L'argent", "artist": "Sparetdee Simon", "duration": "03:07", "videoId": "h8PYq0tYX9U", "channel": "Sparetdee Simon - Topic"}, {"n": 22, "title": "Je vous pousse tous", "artist": "Sparetdee Simon", "duration": "03:53", "videoId": "rqTg4FXN05Q", "channel": "Sparetdee Simon - Topic"}, {"n": 23, "title": "Bizouzouzou ours", "artist": "Sparetdee Simon", "duration": "03:15", "videoId": "X6jDqUC0VUc", "channel": "Sparetdee Simon - Topic"}, {"n": 24, "title": "L'asticot getga", "artist": "Sparetdee Simon", "duration": "03:18", "videoId": "6moVNS7yLj0", "channel": "Sparetdee Simon - Topic"}, {"n": 25, "title": "Monde alternatif", "artist": "Sparetdee Simon", "duration": "03:11", "videoId": "s0oMzPU_4_Y", "channel": "Sparetdee Simon - Topic"}, {"n": 26, "title": "Dernier chapitre", "artist": "Sparetdee Simon", "duration": "03:33", "videoId": "AP2jKkylJdc", "channel": "Sparetdee Simon - Topic"}, {"n": 27, "title": "Loin de mon île", "artist": "Sparetdee Simon", "duration": "03:44", "videoId": "PoX8TVMZQfo", "channel": "Sparetdee Simon - Topic"}, {"n": 28, "title": "Miel et soie", "artist": "Sparetdee Simon", "duration": "02:29", "videoId": "fT2oixgJyso", "channel": "Sparetdee Simon - Topic"}, {"n": 29, "title": "Fiainana Tsotra", "artist": "Sparetdee Simon", "duration": "02:32", "videoId": "jUMq4HRTFeQ", "channel": "Sparetdee Simon - Topic"}, {"n": 30, "title": "Bouffe Ma Vie", "artist": "Sparetdee Simon", "duration": "02:35", "videoId": "URXOh7uC1Dc", "channel": "Sparetdee Simon - Topic"}, {"n": 31, "title": "Que restera t'il de moi", "artist": "Sparetdee Simon", "duration": "03:55", "videoId": "Vph-QHAo-MQ", "channel": "Sparetdee Simon - Topic"}, {"n": 32, "title": "Mon influence", "artist": "Sparetdee Simon, Makéda Muse", "duration": "03:46", "videoId": "TDXw9Q4XWIY", "channel": "Sparetdee Simon - Topic"}, {"n": 33, "title": "Karma", "artist": "Makéda Muse", "duration": "03:32", "videoId": "J3VqgZnwWLg", "channel": "Makéda Muse - Topic"}, {"n": 34, "title": "Petit démon", "artist": "Juste Une Plume", "duration": "02:44", "videoId": "jGU5CrggKZg", "channel": "Juste Une Plume - Topic"}, {"n": 35, "title": "Couronne de béton", "artist": "Sparetdee Simon", "duration": "03:49", "videoId": "Yl-VpXiKxYo", "channel": "Sparetdee Simon - Topic"}, {"n": 36, "title": "L'entropie du coffre", "artist": "Sparetdee Simon", "duration": "04:24", "videoId": "4l4D25-cQ_o", "channel": "Sparetdee Simon - Topic"}, {"n": 37, "title": "Néons carnivores", "artist": "Sparetdee Simon, Makéda Muse", "duration": "03:42", "videoId": "a3d7WUvSm4Q", "channel": "Sparetdee Simon - Topic"}, {"n": 38, "title": "Le miroir des autres", "artist": "Sparetdee Simon, Makéda Muse", "duration": "04:07", "videoId": "CGqaYq2EPss", "channel": "Sparetdee Simon - Topic"}, {"n": 39, "title": "Faim sans ventre", "artist": "Sparetdee Simon, Makéda Muse", "duration": "03:34", "videoId": "CW6CTmRsF4M", "channel": "Sparetdee Simon - Topic"}, {"n": 40, "title": "Sous pression", "artist": "Sparetdee Simon", "duration": "04:47", "videoId": "O-f0RlNvrow", "channel": "Sparetdee Simon - Topic"}, {"n": 41, "title": "Sommeil programmé", "artist": "Sparetdee Simon, Makéda Muse", "duration": "04:19", "videoId": "Xoi9GjOGIqk", "channel": "Sparetdee Simon - Topic"}, {"n": 42, "title": "Sous le même toit", "artist": "Sparetdee Simon, Makéda Muse", "duration": "04:51", "videoId": "sKUpXFLYO2I", "channel": "Sparetdee Simon - Topic"}, {"n": 43, "title": "BrainRot Society - Remix", "artist": "Sparetdee Simon", "duration": "04:00", "videoId": "OPwQ7jBEoYg", "channel": "Sparetdee Simon - Topic"}, {"n": 44, "title": "Légalize la kalité - Remix", "artist": "Sparetdee Simon", "duration": "04:14", "videoId": "ssVWcgRCCk4", "channel": "Sparetdee Simon - Topic"}, {"n": 45, "title": "Prince des étoiles remix", "artist": "Sparetdee Simon", "duration": "04:01", "videoId": "IJxt7Sju9cA", "channel": "Sparetdee Simon - Topic"}, {"n": 46, "title": "Le bizz c'est bon 2.0", "artist": "Sparetdee Simon", "duration": "03:26", "videoId": "YjYFfAVNVvc", "channel": "Sparetdee Simon - Topic"}, {"n": 47, "title": "L'éveil des lumélys", "artist": "Sparetdee Simon", "duration": "02:29", "videoId": "MYhWYJPKyLE", "channel": "Sparetdee Simon - Topic"}, {"n": 48, "title": "Mon domaine enchanté", "artist": "Sparetdee Simon", "duration": "02:58", "videoId": "tYHkTJZf8tM", "channel": "Sparetdee Simon - Topic"}, {"n": 49, "title": "Le refuge des rêves", "artist": "Sparetdee Simon", "duration": "02:29", "videoId": "47Uze95qdFk", "channel": "Sparetdee Simon - Topic"}, {"n": 50, "title": "Les murmures de sylvaria", "artist": "Sparetdee Simon", "duration": "02:59", "videoId": "w88id2cmRFw", "channel": "Sparetdee Simon - Topic"}, {"n": 51, "title": "La couronne des cristaux", "artist": "Sparetdee Simon", "duration": "02:58", "videoId": "VtOr4Ag7HcI", "channel": "Sparetdee Simon - Topic"}, {"n": 52, "title": "Les secrets du palais", "artist": "Sparetdee Simon", "duration": "02:59", "videoId": "DbPw-YmrATo", "channel": "Sparetdee Simon - Topic"}, {"n": 53, "title": "Les galeries oubliées", "artist": "Sparetdee Simon", "duration": "02:59", "videoId": "F2bqtrhnyWU", "channel": "Sparetdee Simon - Topic"}, {"n": 54, "title": "Le berceau des étoiles", "artist": "Sparetdee Simon", "duration": "02:30", "videoId": "YKSub4coxAg", "channel": "Sparetdee Simon - Topic"}, {"n": 55, "title": "ZephyrKart _ Turbo Lumélys", "artist": "Sparetdee Simon", "duration": "02:28", "videoId": "JxEXI-3Lb7o", "channel": "Sparetdee Simon - Topic"}, {"n": 56, "title": "Cache-cache _ les petits mystères", "artist": "Sparetdee Simon", "duration": "01:59", "videoId": "Ty4EorT7OHk", "channel": "Sparetdee Simon - Topic"}, {"n": 57, "title": "Mini-jeu _ défi de rapidité", "artist": "Sparetdee Simon", "duration": "01:59", "videoId": "e-5WqZ9Mzr0", "channel": "Sparetdee Simon - Topic"}, {"n": 58, "title": "Mini-jeu _ défi d'exploration", "artist": "Sparetdee Simon", "duration": "02:29", "videoId": "4ZIDY4gBc84", "channel": "Sparetdee Simon - Topic"}, {"n": 59, "title": "Mini-jeu _ défi de collection", "artist": "Sparetdee Simon", "duration": "01:59", "videoId": "bqCFU1UZe8o", "channel": "Sparetdee Simon - Topic"}, {"n": 60, "title": "Tir des cristaux _ précision magique", "artist": "Sparetdee Simon", "duration": "01:59", "videoId": "zAiFd1tattA", "channel": "Sparetdee Simon - Topic"}, {"n": 61, "title": "Les runes du savoir", "artist": "Sparetdee Simon", "duration": "02:29", "videoId": "gMATn_bbVk8", "channel": "Sparetdee Simon - Topic"}, {"n": 62, "title": "L'alchimie des jardins", "artist": "Sparetdee Simon", "duration": "02:28", "videoId": "WejyMfu2Hsc", "channel": "Sparetdee Simon - Topic"}, {"n": 63, "title": "La forge des accélérateurs", "artist": "Sparetdee Simon", "duration": "02:29", "videoId": "1tmderiKzTY", "channel": "Sparetdee Simon - Topic"}, {"n": 64, "title": "Le secret du château", "artist": "Sparetdee Simon", "duration": "02:59", "videoId": "IkMMH5GHhRQ", "channel": "Sparetdee Simon - Topic"}];
  const mount = document.getElementById('youtubeRadio');
  if (!mount || mount.dataset.ready) return;
  mount.dataset.ready = '1';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  mount.innerHTML = `
    <div class="youtubeRadio__head"><div><p class="v12-eyebrow">Radio MPBP440 · YouTube</p><h3>64 titres en entier</h3><p>Appuie sur « Écouter la playlist » ou choisis un titre. Lecture entière sans compte, publicités YouTube possibles.</p></div></div>
    <div class="youtubeRadio__frame"><div id="youtubeRadioPlayer"></div></div>
    <div class="youtubeRadio__controls"><button type="button" id="youtubeRadioPlay" class="youtubeRadio__play">▶ Écouter la playlist</button><button type="button" id="youtubeRadioPause">⏸ Pause</button><button type="button" id="youtubeRadioPrev">Titre précédent</button><button type="button" id="youtubeRadioNext">Titre suivant</button><button type="button" id="youtubeRadioFullscreen">Plein écran / PiP</button><button type="button" id="youtubeRadioWakeSettings">Réglage écran éveillé</button><button type="button" id="youtubeRadioQuit">Quitter le lecteur</button></div>
    <div id="youtubeRadioConsent" class="youtubeRadio__consent" role="dialog" aria-modal="false" aria-labelledby="youtubeRadioConsentTitle" hidden>
      <h4 id="youtubeRadioConsentTitle">Garder l’écran allumé pendant l’écoute ?</h4>
      <p>Pour écouter toute la playlist sans que le téléphone se mette en veille, MPBP440 peut demander à votre appareil de garder l’écran éveillé <strong>uniquement pendant la lecture</strong>. Cela utilise davantage de batterie. Dès que vous mettez en pause, quittez le lecteur ou fermez la page, cette autorisation prend fin et votre téléphone revient automatiquement à vos réglages habituels.</p>
      <p><strong>En choisissant « J’accepte », vous autorisez le maintien de l’écran allumé pendant la lecture.</strong> Vous pouvez aussi écouter sans cette option : la mise en veille pourra alors couper le son.</p>
      <div class="youtubeRadio__consentActions">
        <button type="button" id="youtubeRadioConsentAccept" class="youtubeRadio__play">J’accepte — garder l’écran éveillé et écouter</button>
        <button type="button" id="youtubeRadioConsentRefuse">Écouter sans anti-veille</button>
        <button type="button" id="youtubeRadioConsentCancel">Annuler</button>
      </div>
    </div>
    <p id="youtubeRadioWake" aria-live="polite">Anti-veille : aucune autorisation demandée pour le moment.</p><p id="youtubeRadioNow" aria-live="polite">Prêt — 1. ${esc(tracks[0].title)} — ${esc(tracks[0].artist)}</p>
    <ol class="youtubeRadio__list">${tracks.map((t,i)=>`<li><button type="button" data-i="${i}"><span>${i+1}. ${esc(t.title)}</span><small>${esc(t.artist)} · ${esc(t.duration)}</small></button></li>`).join('')}</ol>`;
  let current = 0, player = null, playerReady = false, pendingPlay = null;
  let wakeLock = null, desiredPlaying = false, wakeConsent = null, pendingConsentAction = null, consentBeforeSettings = null;
  const wakeStatus = document.getElementById('youtubeRadioWake');
  const requestWakeLock = async () => {
    if (wakeConsent !== true) return;
    if (!('wakeLock' in navigator) || document.visibilityState !== 'visible') {
      if (wakeStatus) wakeStatus.textContent = 'Maintien d’écran non disponible sur ce navigateur : le téléphone peut se mettre en veille.';
      return;
    }
    try {
      if (!wakeLock) {
        wakeLock = await navigator.wakeLock.request('screen');
        wakeLock.addEventListener('release', () => { wakeLock = null; });
      }
      if (wakeStatus) wakeStatus.textContent = 'Autorisation acceptée : écran maintenu éveillé pendant la lecture. Pause, sortie du lecteur ou fermeture de la page = retour à vos réglages. Verrouiller manuellement le téléphone coupe YouTube sur iPhone.';
    } catch (_) {
      if (wakeStatus) wakeStatus.textContent = 'Le téléphone a refusé le maintien d’écran (batterie ou réglages) : la veille peut couper le son.';
    }
  };
  const releaseWakeLock = async (message) => { try { if (wakeLock) await wakeLock.release(); } catch (_) {} wakeLock = null; if (message && wakeStatus) wakeStatus.textContent = message; };
  const consentBox = document.getElementById('youtubeRadioConsent');
  const askWakeConsent = action => {
    pendingConsentAction = action;
    if (consentBox) { consentBox.hidden = false; consentBox.scrollIntoView({behavior:'smooth', block:'nearest'}); }
    const accept = document.getElementById('youtubeRadioConsentAccept');
    if (accept) accept.focus({preventScroll:true});
  };
  const runWithWakeConsent = action => {
    if (wakeConsent === null) askWakeConsent(action);
    else action();
  };
  const setMediaSession = i => {
    if (!('mediaSession' in navigator) || !tracks[i]) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: tracks[i].title, artist: tracks[i].artist, album: 'Radio MPBP440', artwork: [{ src: `https://i.ytimg.com/vi/${tracks[i].videoId}/hqdefault.jpg`, sizes: '480x360', type: 'image/jpeg' }] });
      navigator.mediaSession.setActionHandler('play', () => runWithWakeConsent(() => { desiredPlaying = true; requestWakeLock(); if (playerReady && player) player.playVideo(); }));
      navigator.mediaSession.setActionHandler('pause', () => { desiredPlaying = false; if (playerReady && player) player.pauseVideo(); releaseWakeLock('Lecture en pause : anti-veille libéré, retour à vos réglages habituels.'); });
      navigator.mediaSession.setActionHandler('previoustrack', () => loadTrack((current - 1 + tracks.length) % tracks.length));
      navigator.mediaSession.setActionHandler('nexttrack', () => loadTrack((current + 1) % tracks.length));
    } catch (_) {}
  };
  const mark = i => { current=i; setMediaSession(i); mount.querySelectorAll('.youtubeRadio__list button').forEach((b,j)=>b.classList.toggle('on',j===i)); if(tracks[i]) document.getElementById('youtubeRadioNow').textContent = `Lecture : ${i+1}. ${tracks[i].title} — ${tracks[i].artist}`; };
  mark(0);
  // Lecteur YouTube API préchargé avec le titre 1 en attente (cue) :
  // le clic sur le bouton jaune appelle playVideo() dans le geste de
  // l'utilisateur, ce qui lance réellement la lecture sur iPhone.
  // L'ancien iframe créé au clic avec playlist= affichait le titre 2
  // sans démarrer.
  const loadTrackNow = i => {
    desiredPlaying = true; requestWakeLock();
    mark(i);
    if (playerReady && player) { player.loadVideoById(tracks[i].videoId); }
    else { pendingPlay = i; }
  };
  const loadTrack = i => runWithWakeConsent(() => loadTrackNow(i));
  const startPlaylist = () => {
    desiredPlaying = true; requestWakeLock();
    mark(0);
    if (playerReady && player) {
      const data = player.getVideoData && player.getVideoData();
      if (data && data.video_id === tracks[0].videoId) player.playVideo();
      else player.loadVideoById(tracks[0].videoId);
    } else { pendingPlay = 0; }
  };
  document.getElementById('youtubeRadioPlay').addEventListener('click',()=>runWithWakeConsent(startPlaylist));
  document.getElementById('youtubeRadioConsentAccept').addEventListener('click',()=>{
    wakeConsent = true; consentBeforeSettings = null;
    if (consentBox) consentBox.hidden = true;
    const action = pendingConsentAction; pendingConsentAction = null;
    if (action) action(); else if (desiredPlaying) requestWakeLock();
    else if (wakeStatus) wakeStatus.textContent = 'Autorisation acceptée : l’écran sera maintenu éveillé dès le lancement de la lecture.';
  });
  document.getElementById('youtubeRadioConsentRefuse').addEventListener('click',()=>{
    wakeConsent = false; consentBeforeSettings = null;
    releaseWakeLock('Écoute sans anti-veille : vos réglages habituels restent actifs, la veille peut couper le son.');
    if (consentBox) consentBox.hidden = true;
    const action = pendingConsentAction; pendingConsentAction = null;
    if (action) action();
  });
  document.getElementById('youtubeRadioConsentCancel').addEventListener('click',()=>{
    wakeConsent = consentBeforeSettings; consentBeforeSettings = null;
    pendingConsentAction = null;
    if (consentBox) consentBox.hidden = true;
    if (wakeStatus) wakeStatus.textContent = wakeConsent === true ? 'Réglage inchangé : autorisation anti-veille toujours acceptée.' : 'Lancement annulé : aucune autorisation anti-veille accordée.'; if (wakeConsent === true && desiredPlaying) requestWakeLock();
  });
  document.getElementById('youtubeRadioWakeSettings').addEventListener('click',()=>{
    consentBeforeSettings = wakeConsent;
    wakeConsent = null;
    releaseWakeLock();
    askWakeConsent(desiredPlaying ? () => requestWakeLock() : null);
  });
  document.getElementById('youtubeRadioQuit').addEventListener('click',()=>{
    desiredPlaying = false; pendingPlay = null; pendingConsentAction = null; wakeConsent = null;
    if (playerReady && player) player.pauseVideo();
    if (consentBox) consentBox.hidden = true;
    releaseWakeLock('Lecteur quitté : anti-veille libéré, retour à vos réglages habituels.');
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
  });
  document.getElementById('youtubeRadioPause').addEventListener('click',()=>{
    desiredPlaying = false;
    if (playerReady && player) player.pauseVideo();
    releaseWakeLock('Lecture en pause : anti-veille libéré, retour à vos réglages habituels.');
    if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
  });
  document.getElementById('youtubeRadioFullscreen').addEventListener('click',()=>{
    const frame = mount.querySelector('iframe');
    if (frame && frame.requestFullscreen) frame.requestFullscreen().catch(()=>{});
    else if (frame && frame.webkitEnterFullscreen) frame.webkitEnterFullscreen();
  });
  document.addEventListener('visibilitychange',()=>{
    if (document.visibilityState !== 'visible') releaseWakeLock();
    if (document.visibilityState === 'visible' && desiredPlaying) {
      requestWakeLock();
      // Après un appel ou un retour sur la page, tenter de reprendre.
      // iOS peut exiger un nouvel appui : dans ce cas le bouton jaune relance.
      if (playerReady && player && player.getPlayerState && player.getPlayerState() !== YT.PlayerState.PLAYING) {
        try { player.playVideo(); } catch (_) {}
      }
    }
  });
  window.addEventListener('pagehide',()=>releaseWakeLock());
  window.addEventListener('beforeunload',()=>releaseWakeLock());
  document.getElementById('youtubeRadioNext').addEventListener('click',()=>loadTrack((current+1)%tracks.length));
  document.getElementById('youtubeRadioPrev').addEventListener('click',()=>loadTrack((current-1+tracks.length)%tracks.length));
  mount.querySelectorAll('.youtubeRadio__list button').forEach(b=>b.addEventListener('click',()=>{loadTrack(+b.dataset.i); mount.scrollIntoView({behavior:'smooth',block:'start'});}));
  const initPlayer = () => {
    player = new YT.Player('youtubeRadioPlayer', {
      videoId: tracks[0].videoId,
      playerVars: { playsinline: 1, rel: 0 },
      events: {
        onReady: () => {
          playerReady = true;
          if (pendingPlay !== null) { const i = pendingPlay; pendingPlay = null; mark(i); player.loadVideoById(tracks[i].videoId); }
        },
        onStateChange: e => {
          if (e.data === YT.PlayerState.ENDED && desiredPlaying) loadTrackNow((current+1)%tracks.length);
          if (e.data === YT.PlayerState.PAUSED) { desiredPlaying = false; releaseWakeLock('Lecture en pause : anti-veille libéré, retour à vos réglages habituels.'); }
          if (e.data === YT.PlayerState.PLAYING) {
            if (wakeConsent === null) {
              // Lecture lancée via le bouton natif YouTube : on met en pause
              // pour demander d'abord le choix anti-veille, sans rien imposer.
              desiredPlaying = false;
              const id0 = player.getVideoData && player.getVideoData().video_id;
              const i0 = tracks.findIndex(t=>t.videoId===id0);
              player.pauseVideo();
              askWakeConsent(() => loadTrackNow(i0 >= 0 ? i0 : current));
              return;
            }
            desiredPlaying = true; requestWakeLock();
            if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'playing';
            const id = player.getVideoData && player.getVideoData().video_id;
            const i = tracks.findIndex(t=>t.videoId===id);
            if (i >= 0 && i !== current) mark(i);
          }
        }
      }
    });
  };
  if (window.YT && window.YT.Player) initPlayer();
  else {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => { if (prev) prev(); initPlayer(); };
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(tag);
  }
})();
