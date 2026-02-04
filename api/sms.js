export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'method_not_allowed' });

  const { to, message, otp, type, leadId } = req.body || {};
  if (!to || !message) return res.status(400).json({ error: 'missing_to_or_message' });

  // TODO: send SMS using your provider here
  // Example: call MSG91/Fast2SMS/Twilio API using fetch + provider API key from env

  return res.status(200).json({ ok: true, received: { to, type, leadId, otpPresent: !!otp } });
}