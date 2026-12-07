// Branded HTML version of a plain-text email. Not a route (the name starts with "_").
// The words are never changed here: the HTML is built from the same text that goes out as the text version.
// Rules of the text it reads:
//   blocks are separated by one empty line; the closing block follows TWO empty lines;
//   the last line of the closing block is the seller line and goes to the footer;
//   a block of lines "1. ..." is a numbered list, a block of lines "- ..." is a bullet list;
//   a short first line without end punctuation, followed by more lines, is a heading;
//   a line "Label: https://..." is a button with that label; a web address alone on a line is a button that
//   carries the words of the line before it when that line ends with a colon.
// The look (colours, wordmark, button) is the BRAND object of the site, taken from the site's own stylesheet.

const URL_RE = /https?:\/\/[^\s<>()]+[^\s<>().,;:!?]/g;

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function inline(line, b) {
  let out = '';
  let last = 0;
  String(line).replace(URL_RE, (url, at) => {
    out += esc(line.slice(last, at)) +
      '<a href="' + esc(url) + '" style="color:' + b.link + ';text-decoration:underline;word-break:break-all">' +
      esc(url.replace(/^https?:\/\//, '')) + '</a>';
    last = at + url.length;
    return url;
  });
  return out + esc(line.slice(last));
}

function button(label, url, b) {
  return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 22px"><tr>' +
    '<td bgcolor="' + b.btnBg + '" style="background:' + b.btnBg + ';border-radius:12px">' +
    '<a href="' + esc(url) + '" style="display:inline-block;padding:15px 24px;font:700 16px/1.2 ' + b.font +
    ';color:' + b.btnText + ';text-decoration:none;border-radius:12px">' + esc(label) + '</a></td></tr></table>';
}

function block(lines, b) {
  const p = 'margin:0 0 18px;font:400 16px/1.6 ' + b.font + ';color:' + b.text;
  const li = 'margin:0 0 8px;font:400 16px/1.6 ' + b.font + ';color:' + b.text;
  let html = '';
  let rest = lines.slice();

  // heading: short first line without end punctuation, followed by more lines
  if (rest.length > 1 && rest[0].length <= 60 && !/[.,:;!?]$/.test(rest[0]) && !/^(\d+\.|-)\s/.test(rest[0]) && !/https?:\/\//.test(rest[0])) {
    html += '<h2 style="margin:26px 0 10px;font:' + b.headFont + ';color:' + b.head + '">' + esc(rest[0]) + '</h2>';
    rest = rest.slice(1);
  }

  if (rest.every((l) => /^\d+\.\s/.test(l))) {
    return html + '<ol style="margin:0 0 18px;padding:0 0 0 22px">' +
      rest.map((l) => '<li style="' + li + '">' + inline(l.replace(/^\d+\.\s+/, ''), b) + '</li>').join('') + '</ol>';
  }
  if (rest.every((l) => /^-\s/.test(l))) {
    return html + '<ul style="margin:0 0 18px;padding:0 0 0 20px">' +
      rest.map((l) => '<li style="' + li + '">' + inline(l.replace(/^-\s+/, ''), b) + '</li>').join('') + '</ul>';
  }

  let para = [];
  const flush = () => { if (para.length) { html += '<p style="' + p + '">' + para.map((l) => inline(l, b)).join('<br>') + '</p>'; para = []; } };
  for (const l of rest) {
    const labelled = /^([^:]{2,80}):\s+(https?:\/\/\S+)$/.exec(l);
    const bare = /^(https?:\/\/\S+)$/.exec(l);
    if (labelled) { flush(); html += button(labelled[1], labelled[2], b); continue; }
    if (bare) {
      const before = para.length && /:$/.test(para[para.length - 1]) ? para.pop().replace(/:$/, '') : '';
      flush();
      html += button(before || bare[1].replace(/^https?:\/\//, ''), bare[1], b);
      continue;
    }
    para.push(l);
  }
  flush();
  return html;
}

export function brandHtml(text, b, lang) {
  const clean = String(text).replace(/\r/g, '').replace(/\s+$/, '');
  const cut = clean.lastIndexOf('\n\n\n');
  const main = cut >= 0 ? clean.slice(0, cut) : clean;
  const closing = cut >= 0 ? clean.slice(cut).trim().split('\n') : [];
  const seller = closing.length > 1 ? closing.pop() : '';

  const body = main.split(/\n{2,}/).map((blk) => block(blk.split('\n').filter((l) => l.trim()), b)).join('');
  const sign = closing.length
    ? '<p style="margin:40px 0 0;font:400 16px/1.6 ' + b.font + ';color:' + b.text + '">' +
      closing.map((l, i) => (i === closing.length - 1 && closing.length > 1 ? '<strong>' + esc(l) + '</strong>' : esc(l))).join('<br>') + '</p>'
    : '';

  return '<!doctype html><html lang="' + esc(lang || 'en') + '"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only">' +
    '<title>' + esc(b.name) + '</title></head>' +
    '<body style="margin:0;padding:0;background:' + b.page + '">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="' + b.page + '" style="background:' + b.page + '"><tr><td align="center" style="padding:24px 12px">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px">' +
    '<tr><td bgcolor="' + b.barBg + '" style="background:' + b.barBg + ';padding:20px 28px;border-radius:14px 14px 0 0;border:1px solid ' + b.line + ';border-bottom:0">' + b.bar + '</td></tr>' +
    '<tr><td style="height:4px;line-height:4px;font-size:0;background:' + b.accent + '" bgcolor="' + b.accent + '">&nbsp;</td></tr>' +
    '<tr><td bgcolor="' + b.card + '" style="background:' + b.card + ';padding:30px 28px 32px;border:1px solid ' + b.line + ';border-top:0;border-radius:0 0 14px 14px">' + body + sign + '</td></tr>' +
    (seller
      ? '<tr><td style="padding:18px 28px 6px;font:400 13px/1.55 ' + b.font + ';color:' + b.muted + '">' + inline(seller, Object.assign({}, b, { link: b.muted })) +
        '<br><a href="' + esc(b.site) + '" style="color:' + b.muted + ';text-decoration:underline">' + esc(b.site.replace(/^https?:\/\//, '')) + '</a></td></tr>'
      : '') +
    '</table></td></tr></table></body></html>';
}
