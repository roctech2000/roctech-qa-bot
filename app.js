/* app.js — wires the engine to the DOM. Reads QA_KB; no API, no backend. */
(function () {
  'use strict';
  var kb = window.QA_KB;
  var engine = window.QAEngine.create(kb);
  var chat = document.getElementById('chat');
  var input = document.getElementById('input');
  var form = document.getElementById('composer');
  var starters = document.getElementById('starters');
  var resetBtn = document.getElementById('resetBtn');

  // Let the page adopt the brand from the knowledge base.
  document.getElementById('pageTitle').textContent = kb.meta.brand + ' case assistant';
  document.getElementById('headTitle').textContent = kb.meta.brand + ' case assistant';
  document.getElementById('headSub').textContent = kb.meta.tagline + ' · ' + kb.cases.length + ' customer cases';
  document.getElementById('brandMark').textContent = kb.meta.brand.charAt(0);

  var context = { lastCases: [] };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function md(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  }

  function addMessage(role, html) {
    var el = document.createElement('div');
    el.className = 'msg ' + role;
    var av = document.createElement('div');
    av.className = 'avatar';
    av.textContent = role === 'user' ? 'You' : kb.meta.brand.charAt(0);
    var bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.innerHTML = html;
    el.appendChild(av);
    el.appendChild(bubble);
    chat.appendChild(el);
    chat.scrollTop = chat.scrollHeight;
    return bubble;
  }

  function renderAnswer(r) {
    var html = '<p>' + md(r.text) + '</p>';

    if (r.cases && r.cases.length) {
      html += '<div class="cards">';
      r.cases.forEach(function (c) {
        html += '<div class="case-card">' +
          '<div class="case-top"><span class="flag">' + (c.flag || '') + '</span><span>' + esc(c.country) + '</span></div>' +
          '<div class="case-title">' + esc(c.title) + '</div>' +
          '<div class="case-outcome">' + esc(c.outcome) + (c.product ? ' · ' + esc(c.product) : '') + '</div>' +
          '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label || 'Read case') + ' →</a>' +
          '</div>';
      });
      html += '</div>';
    }

    if (r.links && r.links.length) {
      html += '<div class="src"><span class="lbl">Sources</span>';
      r.links.forEach(function (l) {
        html += '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>';
      });
      html += '</div>';
    }

    if (r.chips && r.chips.length) {
      html += '<div class="chips">';
      r.chips.forEach(function (c) {
        html += '<button class="chip" data-q="' + esc(c) + '">' + esc(c) + '</button>';
      });
      html += '</div>';
    }
    return html;
  }

  function ask(q) {
    q = String(q || '').trim();
    if (!q) return;
    addMessage('user', '<p>' + esc(q) + '</p>');
    input.value = '';

    var typing = addMessage('bot', '<span class="typing"><i></i><i></i><i></i></span>');
    setTimeout(function () {
      var r = engine.answer(q, context);
      // remember the last raw case set for follow-ups like "show more" / "compare"
      if (r.rawCases && r.rawCases.length) {
        context.lastCases = r.rawCases;
      }
      typing.innerHTML = renderAnswer(r);
      chat.scrollTop = chat.scrollHeight;
    }, 260);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ask(input.value);
  });

  chat.addEventListener('click', function (e) {
    var chip = e.target.closest('.chip');
    if (chip) ask(chip.getAttribute('data-q'));
  });

  starters.innerHTML = kb.starters.map(function (q) {
    return '<button class="chip" data-q="' + esc(q) + '">' + esc(q) + '</button>';
  }).join('');

  starters.addEventListener('click', function (e) {
    var chip = e.target.closest('.chip');
    if (chip) ask(chip.getAttribute('data-q'));
  });

  resetBtn.addEventListener('click', function () {
    chat.innerHTML = '';
    context.lastCases = [];
    greet();
  });

  function greet() {
    addMessage('bot', '<p>Hi — I am the <strong>' + esc(kb.meta.brand) + '</strong> assistant. I can answer machine specs, company facts, and search <strong>' +
      kb.cases.length + ' customer cases</strong> across ' +
      Array.from(new Set(kb.cases.map(function (c) { return c.country; }))).length + ' countries. Pick a question or type your own.</p>' +
      '<p class="muted">Try: “Show me cases in Europe” or “Which spindle do you use?”</p>');
  }

  greet();
})();
