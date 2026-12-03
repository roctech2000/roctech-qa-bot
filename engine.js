/* ============================================================
 * engine.js — intent recognition + scoring. No dependencies.
 * Works in the browser (window.QAEngine) and in Node (module.exports)
 * so you can unit-test it before shipping.
 * ============================================================ */
(function (root, factory) {
  var e = factory();
  if (typeof module === 'object' && module.exports) module.exports = e;
  else root.QAEngine = e;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var CJK = /[\u3400-\u9fff]/;

  function norm(s) {
    return String(s || '').toLowerCase().replace(/[\s\.,!\?;:'"()\[\]{}，。！？；：、"“”]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function hasKey(q, key) {
    key = norm(key);
    if (!key) return false;
    if (CJK.test(key)) return q.indexOf(key) !== -1;
    var re = new RegExp('(^|[^a-z0-9])' + key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)');
    return re.test(q);
  }

  // Return all canonical values in a synonym group that the query hits.
  function matchGroup(q, group) {
    var out = [];
    var keys = Object.keys(group).sort(function (a, b) { return norm(b).length - norm(a).length; });
    for (var i = 0; i < keys.length; i++) {
      if (hasKey(q, keys[i])) {
        var v = group[keys[i]];
        if (out.indexOf(v) === -1) out.push(v);
      }
    }
    return out;
  }

  var CASE_WORDS = ['case','cases','customer','customers','story','stories','example','examples','install','案例','客户','故事','实例'];
  var TOPIC_WORDS = ['catalog','catalogue','product line','product lines','product range','technical','technote','faq','selling point','selling points','keyword','keywords','seo','source','sources','gap','gaps','产品线','产品','目录','技术','卖点','关键词','来源'];
  var GREET = ['hello','hi','hey','good morning','good afternoon','你好','您好','嗨'];
  var THANKS = ['thank','thanks','thankyou','appreciate','谢谢','感谢'];
  var MORE = ['more','next','another','also','else','更多','还有','下一个','再说','其他的'];
  var COMPARE = ['compare','comparison','difference','versus','vs','比较','对比','区别'];

  function hitsAny(q, words) {
    for (var i = 0; i < words.length; i++) if (hasKey(q, words[i])) return true;
    return false;
  }

  function byYear(c, years) {
    if (!years.length) return true;
    return c.year && years.indexOf(String(c.year)) !== -1;
  }

  function inList(field, list) {
    if (!list.length) return true;
    var f = String(field || '').toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (f.indexOf(String(list[i]).toLowerCase()) !== -1) return true;
    }
    return false;
  }

  function create(kb) {
    function filterCases(q) {
      var countries = matchGroup(q, kb.synonyms.country || {});
      var regions = matchGroup(q, kb.synonyms.region || {});
      var categories = matchGroup(q, kb.synonyms.category || {});
      var industries = matchGroup(q, kb.synonyms.industry || {});
      var years = (q.match(/\b(19|20)\d{2}\b/g) || []);
      var tagHints = [];
      if (hasKey(q, 'repeat') || hasKey(q, 'repeat buyer') || hasKey(q, '复购') || hasKey(q, '回头客')) tagHints.push('repeat buyer');
      if (hasKey(q, 'polish') || hasKey(q, '抛光')) tagHints.push('polish');
      if (hasKey(q, 'plasma')) tagHints.push('plasma');
      if (hasKey(q, '2x4') || hasKey(q, '4 m') || hasKey(q, '2040')) tagHints.push('exchange');
      if (hasKey(q, 'sheet and tube') || hasKey(q, 'sheet-and-tube') || hasKey(q, '板管') || hasKey(q, 'tube')) tagHints.push('sheet-and-tube');
      if (hasKey(q, '6000w') || hasKey(q, '6kw') || hasKey(q, 'thick plate') || hasKey(q, '厚板')) tagHints.push('6000w');
      if (hasKey(q, 'enclosed') || hasKey(q, 'enclosure') || hasKey(q, 'full cover') || hasKey(q, '全封闭')) tagHints.push('enclosure');

      var active = countries.length || regions.length || categories.length || industries.length || years.length || tagHints.length;
      var results = kb.cases.filter(function (c) {
        var hay = [c.title, c.country, c.region, c.category, c.industry, c.customer, c.product, c.outcome]
          .concat(c.tags || []).join(' ').toLowerCase();
        var okCountry = !countries.length || countries.some(function (v) { return hay.indexOf(v.toLowerCase()) !== -1; });
        var okRegion = !regions.length || regions.some(function (v) { return String(c.region).toLowerCase().indexOf(v.toLowerCase()) !== -1; });
        var okCat = !categories.length || categories.some(function (v) { return inList(c.category, [v]) || hay.indexOf(v.toLowerCase()) !== -1; });
        var okInd = !industries.length || industries.some(function (v) { return hay.indexOf(v.toLowerCase()) !== -1; });
        var okYear = byYear(c, years);
        var okTag = !tagHints.length || tagHints.some(function (t) { return hay.indexOf(t) !== -1; });
        return okCountry && okRegion && okCat && okInd && okYear && okTag;
      });
      return {
        results: results, active: active, countries: countries, regions: regions,
        categories: categories, industries: industries, years: years
      };
    }

    function caseCards(cases) {
      return cases.map(function (c) {
        return {
          flag: c.flag, country: c.country, title: c.title,
          product: c.product, outcome: c.outcome,
          url: c.url, label: 'Read full case'
        };
      });
    }

    function describeFilters(f) {
      var bits = [];
      if (f.countries.length) bits.push(f.countries.join(' / '));
      if (f.regions.length) bits.push(f.regions.join(' / '));
      if (f.categories.length) bits.push(f.categories.join(' / '));
      if (f.industries.length) bits.push(f.industries.join(' / '));
      if (f.years.length) bits.push(f.years.join(' / '));
      return bits.join(', ');
    }

    function chipsFor(intent, f, results) {
      var chips = [];
      if (intent === 'case' && results.length) {
        chips.push('Show me more');
        chips.push('Compare these');
        chips.push('Any in Europe?');
        chips.push('List all 12 cases');
      }
      if (intent === 'spec') {
        chips.push('Show me a related case');
        chips.push('What certifications do you have?');
      }
      if (intent === 'company') {
        chips.push('Show me customer cases');
        chips.push('Which spindle do you use?');
      }
      if (intent === 'stats') {
        chips.push('Show me cases in Europe');
        chips.push('Which machine mills aluminium?');
      }
      if (!chips.length) chips = kb.starters.slice(0, 4);
      return chips;
    }

    function answer(query, context) {
      context = context || {};
      var q = norm(query);
      var out = { intent: 'fallback', text: '', cases: [], links: [], chips: [], debug: {} };

      if (!q) {
        out.text = 'Ask me about machine specs, company facts, or the customer cases.';
        out.chips = kb.starters.slice(0, 5);
        return out;
      }

      // greeting / thanks
      if (hitsAny(q, GREET)) {
        out.intent = 'chitchat';
        out.text = 'Hi. I can help with ' + kb.meta.brand + ' machine configurations, company details, and the ' + kb.cases.length + ' customer cases. What do you need?';
        out.chips = kb.starters.slice(0, 5);
        return out;
      }
      if (hitsAny(q, THANKS)) {
        out.intent = 'chitchat';
        out.text = 'You are welcome. Ask me anything else — specs, certifications, or a case in a specific country.';
        out.chips = ['Show me all cases', 'Which spindle do you use?'];
        return out;
      }

      // follow-up: more / compare on previous case set
      var prev = context.lastCases || [];
      if (hitsAny(q, MORE) && prev.length) {
        out.intent = 'case';
        out.text = 'Here are the cases from that result set (' + prev.length + '):';
        out.cases = caseCards(prev);
        out.links = prev.map(function (c) { return { label: c.country, url: c.url }; });
        out.chips = chipsFor('case', null, prev);
        return out;
      }
      if (hitsAny(q, COMPARE) && prev.length >= 2) {
        out.intent = 'case';
        out.text = 'Comparing ' + prev.length + ' cases — each card shows the machine and the reported outcome:';
        out.cases = caseCards(prev);
        out.links = prev.map(function (c) { return { label: c.country, url: c.url }; });
        out.chips = chipsFor('case', null, prev);
        return out;
      }

      // stats
      var isStats = hitsAny(q, ['how many','how much','count','number of','多少','几个','几','总共','数量']);
      if (isStats && !hasKey(q, 'case')) {
        var countries = {};
        kb.cases.forEach(function (c) { countries[c.country] = 1; });
        out.intent = 'stats';
        out.text = kb.meta.brand + ' knowledge base: ' + kb.cases.length + ' documented customer cases across ' +
          Object.keys(countries).length + ' countries, plus ' + kb.topics.length + ' topic guides. Machine lines: ' +
          kb.specs.map(function (s) { return s.label; }).join(', ') + '.';
        out.links = [{ label: 'Machine-readable index (JSON)', url: kb.meta.kbUrl + 'index.json' }];
        out.chips = chipsFor('stats');
        return out;
      }

      // company intents
      var companyKeys = matchGroup(q, kb.synonyms.company || {});
      var specKeys = matchGroup(q, kb.synonyms.spec || {});
      var caseWord = hitsAny(q, CASE_WORDS);
      var topicWord = hitsAny(q, TOPIC_WORDS);
      var f = filterCases(q);

      // priority: an explicit case word or any case filter -> case search
      if (caseWord || f.active) {
        var results = f.results;
        // "all cases" with no filter
        if (!f.active && (hasKey(q, 'all') || hasKey(q, 'list') || hasKey(q, 'every') || hasKey(q, '所有') || hasKey(q, '全部'))) {
          results = kb.cases.slice();
        }
        out.intent = 'case';
        out.rawCases = results;
        out.debug.filters = describeFilters(f);
        if (results.length) {
          out.text = 'Found ' + results.length + ' case' + (results.length === 1 ? '' : 's') +
            (f.active ? ' matching ' + describeFilters(f) : ' in the knowledge base') + '.';
          out.cases = caseCards(results);
          out.links = results.map(function (c) { return { label: c.country, url: c.url }; });
        } else {
          var opts = Array.from(new Set(kb.cases.map(function (c) { return c.country; }))).join(', ');
          out.text = 'No case matches ' + (describeFilters(f) || 'that query') + '. Available countries: ' + opts + '.';
          out.links = [{ label: 'Full case index', url: kb.meta.kbUrl + 'cases/' }];
        }
        out.chips = chipsFor('case', f, results);
        return out;
      }

      // spec intent
      if (specKeys.length) {
        var found = kb.specs.filter(function (s) { return specKeys.indexOf(s.key) !== -1; });
        out.intent = 'spec';
        if (found.length) {
          var lines = found.map(function (s) {
            return '**' + s.label + '**: ' + s.value + ' — ' + s.detail;
          });
          out.text = lines.join('\n\n');
          out.links = found.map(function (s) { return { label: s.label + ' (source)', url: s.source }; });
        } else {
          out.text = 'Specs on file: ' + kb.specs.map(function (s) { return s.label + ' = ' + s.value; }).join('; ') + '.';
          out.links = [{ label: 'README (source)', url: kb.meta.kbUrl + 'README.md' }];
        }
        out.chips = chipsFor('spec');
        return out;
      }

      // company intent
      if (companyKeys.length) {
        out.intent = 'company';
        var facts = [];
        if (companyKeys.indexOf('intro') !== -1 || companyKeys.length === 0) facts.push({ label: 'Overview', value: kb.company.intro });
        kb.company.facts.forEach(function (x) {
          if (companyKeys.indexOf(x.label.toLowerCase()) !== -1 || companyKeys.indexOf(x.labelZh) !== -1 ||
              companyKeys.indexOf('experience') !== -1 && x.label === 'Experience' ||
              companyKeys.indexOf('certifications') !== -1 && x.label === 'Certifications' ||
              companyKeys.indexOf('support') !== -1 && x.label === 'Support' ||
              companyKeys.indexOf('accuracy') !== -1 && x.label === 'Accuracy' ||
              companyKeys.indexOf('patents') !== -1 && x.label === 'Patents') {
            facts.push(x);
          }
        });
        if (!facts.length) facts = [{ label: 'Overview', value: kb.company.intro }].concat(kb.company.facts.slice(0, 3));
        var textBits = facts.map(function (x) { return '**' + x.label + '**: ' + x.value; });
        if (companyKeys.indexOf('contact') !== -1) {
          var c = kb.company.contact;
          textBits.push('**Contact**: ' + c.phone + ' · ' + c.email + ' · WhatsApp ' + c.whatsapp);
          out.links.push({ label: kb.meta.website, url: c.website });
          out.links.push({ label: kb.meta.website2, url: c.website2 });
        }
        out.text = textBits.join('\n\n');
        out.links.push({ label: 'Company profile (source)', url: kb.company.source });
        out.chips = chipsFor('company');
        return out;
      }

      // topic intent
      if (topicWord) {
        out.intent = 'topic';
        out.text = 'Reference guides in the knowledge base:';
        out.links = kb.topics.map(function (t) { return { label: t.title + ' — ' + t.summary, url: t.url }; });
        out.chips = ['Show me customer cases', 'Which controller do you use?'];
        return out;
      }

      // fallback
      out.text = kb.fallback;
      out.chips = kb.starters.slice(0, 5);
      return out;
    }

    return { answer: answer, norm: norm };
  }

  return { create: create, norm: norm, hasKey: hasKey, matchGroup: matchGroup };
});
