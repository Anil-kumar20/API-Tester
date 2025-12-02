const express = require('express');
const router = express.Router();
const { supabaseAdmin } = require('../supabaseClient');

// Save history (frontend may also write directly to Supabase)
router.post('/', async (req, res) => {
  const {
    user_id, url, method, headers, params, request_body,
    response_status, response_headers, response_body, duration_ms
  } = req.body;

  if (!user_id) return res.status(400).json({ error: 'user_id required' });

  try {
    const { data, error } = await supabaseAdmin.from('request_history').insert([{
      user_id, url, method, headers, params, request_body,
      response_status, response_headers, response_body, duration_ms
    }]);
    if (error) return res.status(500).json({ error: error.message });
    return res.json({ ok: true, data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/:user_id', async (req, res) => {
  const { user_id } = req.params;
  try {
    const { data, error } = await supabaseAdmin.from('request_history').select('*').eq('user_id', user_id).order('created_at', { ascending: false }).limit(200);
    if (error) return res.status(500).json({ error: error.message });
    return res.json({ data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
