/**
 * Launch Studio Client Portal: upload backend
 * MedMasters Collaborative, LLC
 *
 * Lives inside the Google Sheet "Launch Studio Client Portal"
 * (Extensions > Apps Script). Runs as you, so clients never sign in to Google.
 *
 * What it does
 *   - Launch Studio menu in the Sheet: add a client, make a test client,
 *     turn a client's code off, copy a client's link.
 *   - Each client gets a private Drive subfolder inside
 *     "Launch Studio Client Uploads" and a private link code.
 *   - The branded upload page (portal/upload/) sends files here with that code.
 *     Files land in that client's folder. Every upload is logged in the
 *     Uploads tab, and you get one email per batch.
 *
 * What it never stores: client emails, passwords, payment details,
 * patient information. The upload page tells clients not to send those.
 */

// ---------- Settings you can change ----------
var PARENT_FOLDER_ID = '1iOdKBb3ZojsgfUpcZK8dX0GdhQ9fLWU1'; // "Launch Studio Client Uploads"
var PORTAL_URL = 'https://drsrennie-stack.github.io/medmasters-launch-studie/portal/upload/';
var MAX_FILE_MB = 25;          // per file (Google's request limit is about 50 MB after encoding)
var MAX_UPLOADS_PER_HOUR = 150; // per client code, stops runaway scripts
var SEND_EMAIL_ON_UPLOAD = true;

var ALLOWED = [
  'jpg', 'jpeg', 'png', 'gif', 'webp', 'heic', 'heif', 'svg', 'tif', 'tiff',
  'pdf', 'doc', 'docx', 'txt', 'rtf', 'csv', 'xls', 'xlsx', 'ppt', 'pptx',
  'key', 'pages', 'numbers',
  'mp4', 'mov', 'm4v', 'webm',
  'ai', 'eps', 'psd', 'zip'
];

var CLIENTS = 'Clients';
var UPLOADS = 'Uploads';
var CLIENT_HEADERS = ['Code', 'Business', 'Folder ID', 'Folder', 'Active', 'Created', 'Portal link'];
var UPLOAD_HEADERS = ['Time', 'Business', 'Kind', 'File name', 'Size (MB)', 'File'];

// ---------- Sheet menu ----------
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Launch Studio')
    .addItem('Add a client', 'addClient')
    .addItem('Make a test client', 'addTestClient')
    .addSeparator()
    .addItem('Show link for selected client', 'showSelectedLink')
    .addItem('Turn off selected client code', 'turnOffSelected')
    .addSeparator()
    .addItem('Set up tabs (first time only)', 'setup')
    .addToUi();
}

function setup() {
  var ss = SpreadsheetApp.getActive();
  ensureSheet_(ss, CLIENTS, CLIENT_HEADERS);
  ensureSheet_(ss, UPLOADS, UPLOAD_HEADERS);
  DriveApp.getFolderById(PARENT_FOLDER_ID); // confirms access, triggers the Drive permission prompt
  SpreadsheetApp.getUi().alert('Ready. Tabs are set up and the upload folder is connected.');
}

function addClient() {
  var ui = SpreadsheetApp.getUi();
  var r = ui.prompt('Add a client', 'Business name (this names their Drive folder):', ui.ButtonSet.OK_CANCEL);
  if (r.getSelectedButton() !== ui.Button.OK) return;
  var name = String(r.getResponseText() || '').trim();
  if (!name) { ui.alert('No name entered. Nothing was created.'); return; }
  var c = createClient_(name);
  showLinkDialog_(c.business, c.link);
}

function addTestClient() {
  var c = createClient_('TEST Sample Client');
  showLinkDialog_(c.business, c.link);
}

function createClient_(business) {
  var ss = SpreadsheetApp.getActive();
  var sh = ensureSheet_(ss, CLIENTS, CLIENT_HEADERS);
  var parent = DriveApp.getFolderById(PARENT_FOLDER_ID);
  var folder = parent.createFolder(business.slice(0, 100));
  var code = newCode_();
  var link = PORTAL_URL + '?c=' + code;
  sh.appendRow([code, business, folder.getId(), folder.getUrl(), true, new Date(), link]);
  return { code: code, business: business, link: link };
}

function showSelectedLink() {
  var row = selectedClientRow_();
  if (!row) return;
  showLinkDialog_(row.business, PORTAL_URL + '?c=' + row.code);
}

function turnOffSelected() {
  var row = selectedClientRow_();
  if (!row) return;
  var ui = SpreadsheetApp.getUi();
  var ok = ui.alert('Turn off this code?', row.business + ' will no longer be able to upload with their current link. Their files stay in Drive.', ui.ButtonSet.YES_NO);
  if (ok !== ui.Button.YES) return;
  SpreadsheetApp.getActive().getSheetByName(CLIENTS).getRange(row.index, 5).setValue(false);
  CacheService.getScriptCache().remove('c_' + row.code);
}

function selectedClientRow_() {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getActiveSheet();
  var ui = SpreadsheetApp.getUi();
  if (sh.getName() !== CLIENTS || sh.getActiveRange().getRow() < 2) {
    ui.alert('Click a client row in the Clients tab first.');
    return null;
  }
  var i = sh.getActiveRange().getRow();
  var v = sh.getRange(i, 1, 1, 2).getValues()[0];
  return { index: i, code: String(v[0]), business: String(v[1]) };
}

function showLinkDialog_(business, link) {
  var html = HtmlService.createHtmlOutput(
    '<div style="font:15px/1.5 Arial,sans-serif;color:#1B1B1D">' +
    '<p><b>' + esc_(business) + '</b></p>' +
    '<p>Private upload link. Put it in the welcome email or their portal note:</p>' +
    '<input id="l" readonly value="' + esc_(link) + '" style="width:100%;padding:8px;font:14px monospace" onclick="this.select()">' +
    '<p style="margin-top:14px"><a href="' + esc_(link) + '" target="_blank" rel="noopener">Open it to test</a></p>' +
    '</div>'
  ).setWidth(520).setHeight(220);
  SpreadsheetApp.getUi().showModalDialog(html, 'Client link');
}

// ---------- Web app ----------
// GET  ?action=check&c=CODE  -> { ok, business }
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'check') {
    var client = findClient_(p.c);
    if (!client) return json_({ ok: false, error: 'code' });
    return json_({ ok: true, business: client.business, maxMB: MAX_FILE_MB, allowed: ALLOWED });
  }
  return json_({ ok: true, service: 'Launch Studio uploads' });
}

// POST body is JSON sent as text/plain (no CORS preflight):
//   { c, action: 'upload', name, type, data }   data = base64 file bytes
//   { c, action: 'note',   text }
//   { c, action: 'done',   count }               one email per batch
function doPost(e) {
  var body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad request' }); }
  var client = findClient_(body.c);
  if (!client) return json_({ ok: false, error: 'code' });
  if (!underLimit_(client.code)) return json_({ ok: false, error: 'limit' });

  var folder = DriveApp.getFolderById(client.folderId);
  var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd HHmm');

  if (body.action === 'upload') {
    var name = cleanName_(body.name);
    var ext = (name.split('.').pop() || '').toLowerCase();
    if (name.indexOf('.') < 0 || ALLOWED.indexOf(ext) < 0) return json_({ ok: false, error: 'type' });
    var bytes;
    try { bytes = Utilities.base64Decode(String(body.data || '')); } catch (err) { return json_({ ok: false, error: 'bad file' }); }
    if (!bytes.length) return json_({ ok: false, error: 'empty' });
    if (bytes.length > MAX_FILE_MB * 1024 * 1024) return json_({ ok: false, error: 'size' });
    var blob = Utilities.newBlob(bytes, String(body.type || 'application/octet-stream').slice(0, 100), stamp + ' ' + name);
    var file = folder.createFile(blob);
    log_(client.business, 'File', file.getName(), bytes.length, file.getUrl());
    return json_({ ok: true, name: name });
  }

  if (body.action === 'note') {
    var text = String(body.text || '').slice(0, 20000).trim();
    if (!text) return json_({ ok: false, error: 'empty' });
    var nf = folder.createFile('Note from client ' + stamp + '.txt', text, MimeType.PLAIN_TEXT);
    log_(client.business, 'Note', nf.getName(), text.length, nf.getUrl());
    return json_({ ok: true });
  }

  if (body.action === 'done') {
    if (SEND_EMAIL_ON_UPLOAD) {
      var n = Math.max(0, Math.min(1000, parseInt(body.count, 10) || 0));
      var me = Session.getEffectiveUser().getEmail();
      MailApp.sendEmail(me, 'Launch Studio upload: ' + client.business,
        client.business + ' just sent ' + n + ' file' + (n === 1 ? '' : 's') + '.\n\nFolder: ' +
        'https://drive.google.com/drive/folders/' + client.folderId);
    }
    return json_({ ok: true });
  }

  return json_({ ok: false, error: 'bad request' });
}

// ---------- Helpers ----------
function findClient_(code) {
  code = String(code || '').trim();
  if (!/^[A-Za-z0-9]{10,40}$/.test(code)) return null;
  var cache = CacheService.getScriptCache();
  var hit = cache.get('c_' + code);
  if (hit) return JSON.parse(hit);
  var sh = SpreadsheetApp.getActive().getSheetByName(CLIENTS);
  if (!sh || sh.getLastRow() < 2) return null;
  var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 5).getValues();
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i][0]) === code && rows[i][4] === true) {
      var c = { code: code, business: String(rows[i][1]), folderId: String(rows[i][2]) };
      cache.put('c_' + code, JSON.stringify(c), 600);
      return c;
    }
  }
  return null;
}

function underLimit_(code) {
  var cache = CacheService.getScriptCache();
  var key = 'n_' + code + '_' + Math.floor(Date.now() / 3600000);
  var n = parseInt(cache.get(key) || '0', 10) + 1;
  cache.put(key, String(n), 3700);
  return n <= MAX_UPLOADS_PER_HOUR;
}

function log_(business, kind, name, size, url) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = ensureSheet_(SpreadsheetApp.getActive(), UPLOADS, UPLOAD_HEADERS);
    sh.appendRow([new Date(), business, kind, name, Math.round(size / 10485.76) / 100, url]);
  } finally { lock.releaseLock(); }
}

function ensureSheet_(ss, name, headers) {
  var sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) {
    sh.appendRow(headers);
    sh.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function newCode_() {
  var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  var raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Date.now() + Math.random());
  var out = '';
  for (var i = 0; i < 14; i++) out += chars.charAt(((raw[i] % 256) + 256) % 256 % chars.length);
  return out;
}

function cleanName_(n) {
  n = String(n || 'file').replace(/[\\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim();
  return (n || 'file').slice(-120);
}

function esc_(s) {
  return String(s).replace(/[&<>"']/g, function (ch) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
  });
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
