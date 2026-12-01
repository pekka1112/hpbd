function doPost(e) {
  const properties = PropertiesService.getScriptProperties();
  const expectedSecret = properties.getProperty('WISH_API_SECRET');
  const recipient = properties.getProperty('RECIPIENT_EMAIL');
  const params = e && e.parameter ? e.parameter : {};

  if (!expectedSecret || !recipient) {
    return jsonResponse({ ok: false, error: 'server_not_configured' });
  }
  if (params.secret !== expectedSecret) {
    return jsonResponse({ ok: false, error: 'unauthorized' });
  }

  const name = String(params.name || '').trim();
  const message = String(params.message || '').trim();
  const photoData = String(params.photo || '');
  const clientIp = String(params.clientIp || '');

  if (!name || name.length > 80 || !message || message.length > 4000 || photoData.length > 1400000) {
    return jsonResponse({ ok: false, error: 'invalid_request' });
  }

  let rateLimitKey = '';
  if (clientIp) {
    const ipHash = Utilities.base64EncodeWebSafe(
      Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, clientIp)
    ).replace(/=+$/, '').slice(0, 40);
    rateLimitKey = `wish:${ipHash}`;
    if (CacheService.getScriptCache().get(rateLimitKey)) {
      return jsonResponse({ ok: false, error: 'rate_limited' });
    }
  }

  const escapedName = escapeHtml(name);
  const escapedMessage = escapeHtml(message).replace(/\r?\n/g, '<br>');
  const attachments = [];
  let photoNote = '';

  if (photoData) {
    const match = photoData.match(/^data:(image\/(?:jpeg|png|gif|webp));base64,([A-Za-z0-9+/=]+)$/);
    if (!match) {
      return jsonResponse({ ok: false, error: 'invalid_request' });
    }

    const bytes = Utilities.base64Decode(match[2]);
    if (bytes.length > 1000000) {
      return jsonResponse({ ok: false, error: 'invalid_request' });
    }

    const extension = match[1] === 'image/jpeg' ? 'jpg' : match[1].split('/')[1];
    attachments.push(Utilities.newBlob(bytes, match[1], `ky-niem.${extension}`));
    photoNote = '\n\nNgười gửi có đính kèm một ảnh kỷ niệm.';
  }

  const subjectName = name.replace(/[\r\n]/g, ' ').slice(0, 80);
  try {
    MailApp.sendEmail({
      to: recipient,
      subject: `Lời chúc sinh nhật mới từ ${subjectName}`,
      body: `Người gửi: ${name}\n\nLời chúc:\n${message}${photoNote}`,
      htmlBody: `<p><strong>Người gửi:</strong> ${escapedName}</p><p><strong>Lời chúc:</strong></p><p>${escapedMessage}</p>${photoData ? '<p>Ảnh kỷ niệm được đính kèm trong email.</p>' : ''}`,
      attachments
    });
  } catch (error) {
    console.error('MailApp failed to send wish:', error);
    return jsonResponse({ ok: false, error: 'mail_send_failed' });
  }

  if (rateLimitKey) {
    CacheService.getScriptCache().put(rateLimitKey, 'sent', 30);
  }
  return jsonResponse({ ok: true });
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
