const { supabaseAnon } = require('../supabaseClient');

async function supabaseAuth(req, res, next) {
  const auth = req.headers['authorization'];
  if (!auth || !auth.startsWith('Bearer ')) {
    req.user = null;
    return next();
  }
  const token = auth.split(' ')[1];
  try {
    const { data, error } = await supabaseAnon.auth.getUser(token);
    if (error || !data?.user) {
      req.user = null;
    } else {
      req.user = data.user;
    }
  } catch (err) {
    req.user = null;
  }
  return next();
}

module.exports = supabaseAuth;
