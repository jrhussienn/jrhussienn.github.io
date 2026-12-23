(function () {
  var list = document.getElementById('work-list');
  var empty = document.getElementById('work-empty');
  if (!list) return;

  var PLAY = '<svg viewBox="0 0 12 14" aria-hidden="true"><path d="M0 0l12 7-12 7z"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // Turn a YouTube / Vimeo / Instagram link into an embeddable player URL.
  function embedUrl(raw) {
    var u;
    try { u = new URL(String(raw).trim()); } catch (e) { return null; }
    var host = u.hostname.replace(/^www\./, '');
    var p = u.pathname;

    if (host === 'youtu.be') {
      var id = p.slice(1).split('/')[0];
      if (id) return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1';
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
      if (p === '/watch') {
        var v = u.searchParams.get('v');
        if (v) return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v) + '?autoplay=1&rel=0&modestbranding=1';
      }
      var m = p.match(/^\/(shorts|embed|live)\/([^/]+)/);
      if (m) return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(m[2]) + '?autoplay=1&rel=0&modestbranding=1';
    }
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      var vm = p.match(/(\d{6,})/);
      if (vm) return 'https://player.vimeo.com/video/' + vm[1] + '?autoplay=1&title=0&byline=0&portrait=0';
    }
    if (host === 'instagram.com') {
      var ig = p.match(/^\/(reel|reels|p|tv)\/([^/]+)/);
      if (ig) return 'https://www.instagram.com/' + ig[1] + '/' + ig[2] + '/embed/captioned/';
    }
    return null;
  }

  function card(item, i) {
    var title = esc(item.title);
    var meta = esc(item.meta);
    var caption = esc(item.caption);
    var poster = item.poster ? esc(item.poster) : '';
    var embed = item.video ? embedUrl(item.video) : null;
    var playable = Boolean(embed);

    var li = document.createElement('li');
    li.className = 'work-item';

    var head = '<div class="work-head">' +
      '<span class="work-index">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<h2 class="work-title">' + title + '</h2>' +
      (meta ? '<span class="label work-meta">' + meta + '</span>' : '') +
      '</div>';

    var media;
    if (playable) {
      media = '<button class="media" type="button" data-embed="' + esc(embed) + '" ' +
        'aria-label="Play ' + title + '">' +
        (poster ? '<img src="' + poster + '" alt="' + title + '" loading="lazy" decoding="async">' : '') +
        '<span class="play"><span>' + PLAY + '</span></span></button>';
    } else if (poster) {
      media = '<div class="media"><img src="' + poster + '" alt="' + title + '" loading="lazy" decoding="async"></div>';
    } else {
      media = '';
    }

    li.innerHTML = head + media + (caption ? '<p class="work-caption">' + caption + '</p>' : '');
    return li;
  }

  function mount(items) {
    list.innerHTML = '';
    items.forEach(function (item, i) { list.appendChild(card(item, i)); });
    if (empty) empty.hidden = items.length > 0;
  }

  list.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.media[data-embed]');
    if (!btn) return;
    var src = btn.getAttribute('data-embed');
    var frame = document.createElement('iframe');
    frame.src = src;
    frame.title = btn.getAttribute('aria-label') || 'Video';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.loading = 'lazy';
    var box = document.createElement('div');
    box.className = 'media';
    box.appendChild(frame);
    btn.replaceWith(box);
  });

  // Timestamped so the CDN never serves a stale copy after an edit.
  fetch('/content/works.json?v=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (data) {
      var items = (data && data.items) || [];
      // A work appears once it has a poster frame or a video link.
      mount(items.filter(function (it) { return it && (it.poster || it.video); }));
    })
    .catch(function () {
      if (empty) empty.hidden = false;
    });
})();
