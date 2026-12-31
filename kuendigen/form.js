(() => {
  'use strict';
  const address = 'https://wqhymmtiawfwjikdaujo.supabase.co/functions/v1/flotaryx-contract-cancellation';
  const by = (id) => document.getElementById(id);
  const form = by('form');
  const send = by('send');
  const names = { fleet: 'Flotaryx Fleet', garage: 'Flotaryx Garage', personal: 'Flotaryx Personal' };
  const signs = 'Bitte nur Buchstaben, Ziffern und die Zeichen . , \' & ( ) # + / _ - verwenden.';
  const messages = {
    product: () => 'Bitte wählen Sie einen Vertrag aus.',
    name: () => by('name').value.trim().length < 2 ? 'Bitte geben Sie Ihren Vor- und Nachnamen ein.' : signs,
    email: () => 'Bitte geben Sie eine gültige E-Mail-Adresse ein, zum Beispiel name@example.com.',
    reference: () => signs,
    reason: () => 'Bitte nennen Sie den Grund.',
    end: () => 'Bitte geben Sie ein Datum ab heute ein (deutsche Zeit).',
  };
  // The day in Germany, as on the server, whatever the clock of the device says.
  const today = () => new Intl.DateTimeFormat('sv-SE', { dateStyle: 'short', timeZone: 'Europe/Berlin' }).format(new Date());
  // The same declaration keeps its number, so a second click or a retry after a lost answer makes no second one.
  let last = { values: '', request: '' };

  const values = () => {
    const data = new FormData(form);
    return {
      product: data.get('product') ?? '', name: data.get('name').trim(), email: data.get('email').trim(), reference: data.get('reference').trim(),
      type: data.get('type'), reason: data.get('type') === 'extraordinary' ? data.get('reason').trim() : '',
      end: data.get('when') === 'day' ? data.get('end') : '',
    };
  };
  const show = (fields) => {
    for (const field of Object.keys(messages)) {
      const wrong = fields.includes(field);
      by(field + '-error').textContent = wrong ? messages[field]() : '';
      const input = by(field === 'product' ? 'product-field' : field);
      if (wrong) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
    if (fields.length) (fields[0] === 'product' ? form.elements.product[0] : by(fields[0])).focus();
    return !fields.length;
  };
  const wrong = (v) => [
    ['product', !v.product], ['name', v.name.length < 2], ['email', !by('email').validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)],
    ['reason', v.type === 'extraordinary' && !v.reason], ['end', form.elements.when.value === 'day' && (!v.end || v.end < today())],
  ].filter(([, bad]) => bad).map(([field]) => field);

  const failed = (text, v) => {
    const lines = ['Hiermit kündige ich den folgenden Vertrag.', '', 'Vertrag: ' + names[v.product], 'Name: ' + v.name, 'E-Mail-Adresse beim Kauf: ' + v.email,
      ...v.reference ? ['Rechnungsnummer oder Name: ' + v.reference] : [],
      'Art der Kündigung: ' + (v.type === 'extraordinary' ? 'außerordentlich (aus wichtigem Grund)' : 'ordentlich'), ...v.reason ? ['Grund: ' + v.reason] : [],
      'Der Vertrag soll enden: ' + (v.end ? 'am ' + v.end.split('-').reverse().join('.') : 'zum nächstmöglichen Zeitpunkt')];
    by('failed-mail').href = 'mailto:support@flotaryx.com?subject=' + encodeURIComponent('Kündigung ' + names[v.product]) + '&body=' + encodeURIComponent(lines.join('\r\n'));
    by('failed-text').textContent = text;
    by('failed').hidden = false;
  };

  const toggle = () => {
    by('reason-field').hidden = form.elements.type.value !== 'extraordinary';
    by('end-field').hidden = form.elements.when.value !== 'day';
    by('end').min = today();
  };
  form.addEventListener('change', toggle);
  window.addEventListener('pageshow', toggle);
  by('end').addEventListener('focus', toggle);
  toggle();

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (send.disabled) return;
    by('failed').hidden = true;
    toggle();
    const v = values();
    if (!show(wrong(v))) return;
    if (JSON.stringify(v) !== last.values) last = { values: JSON.stringify(v), request: crypto.randomUUID() };
    send.disabled = true;
    send.textContent = 'Wird gesendet …';
    try {
      const answer = await fetch(address, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, request: last.request }), signal: AbortSignal.timeout(30000) });
      const body = await answer.json();
      if (answer.ok && body.text) {
        by('receipt').textContent = body.text;
        by('ask').hidden = true;
        by('done').hidden = false;
        document.title = 'Ihre Kündigung ist eingegangen – Flotaryx';
        window.scrollTo(0, 0);
        by('done-title').focus();
      } else if (answer.status === 400 && Object.hasOwn(messages, body.field ?? '')) {
        show([body.field]);
      } else {
        failed(answer.status === 429 ? 'Von Ihrem Anschluss kamen gerade sehr viele Kündigungen. Versuchen Sie es in einer Stunde noch einmal oder kündigen Sie jetzt per E-Mail.'
          : 'Ihre Kündigung konnte hier nicht gesendet werden. Bitte versuchen Sie es noch einmal oder kündigen Sie per E-Mail.', v);
      }
    } catch {
      failed('Es kam keine Antwort. Bitte klicken Sie noch einmal auf „jetzt kündigen“. Ihre Kündigung wird dadurch nicht doppelt erfasst.', v);
    }
    send.disabled = false;
    send.textContent = 'jetzt kündigen';
  });

  by('save').addEventListener('click', () => {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\ufeff' + by('receipt').textContent.replaceAll('\n', '\r\n') + '\r\n'], { type: 'text/plain;charset=utf-8' }));
    link.download = 'Flotaryx-Kuendigung.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  });
  by('print').addEventListener('click', () => window.print());
})();
