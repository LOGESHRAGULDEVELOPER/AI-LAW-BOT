async function sendWhatsApp({ to, body }) {
  // Stub: log and return success
  console.log('[TwilioStub] WhatsApp to', to, 'body:', body);
  return { sid: 'stub_sid' };
}

module.exports = { sendWhatsApp };
