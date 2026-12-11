// Confirms with Google who is signing in. An email sent by the browser is never
// trusted on its own: it must come from a token Google issued for this site.
const { OAuth2Client } = require('google-auth-library');

const GOOGLE_CLIENT_ID =
  process.env.GOOGLE_CLIENT_ID || '122617857973-nab161i8ad6vl76fdr77kpee9cp0pal1.apps.googleusercontent.com';

const client = new OAuth2Client(GOOGLE_CLIENT_ID);

const isTrue = (v) => v === true || v === 'true';

// Official Google button: signed ID token
async function fromIdToken(idToken) {
  const ticket = await client.verifyIdToken({ idToken, audience: GOOGLE_CLIENT_ID });
  return ticket.getPayload();
}

// Google popup: access token. The audience check rejects tokens issued to other sites.
async function fromAccessToken(accessToken) {
  const info = await client.getTokenInfo(accessToken);
  if (info.aud !== GOOGLE_CLIENT_ID) throw new Error('Token was issued for another client');
  const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (!res.ok) throw new Error(`Google userinfo returned ${res.status}`);
  return res.json();
}

// Returns { email, name, picture }, or throws when Google does not confirm the account.
async function verifyGoogleLogin({ credential, accessToken }) {
  let profile;
  if (typeof credential === 'string' && credential) profile = await fromIdToken(credential);
  else if (typeof accessToken === 'string' && accessToken) profile = await fromAccessToken(accessToken);
  else throw new Error('No Google token');

  if (!profile || !profile.email || !isTrue(profile.email_verified)) {
    throw new Error('Google has not verified this email');
  }
  return {
    email: String(profile.email).toLowerCase().trim(),
    name: String(profile.name || '').trim(),
    picture: String(profile.picture || '')
  };
}

module.exports = { GOOGLE_CLIENT_ID, verifyGoogleLogin };
