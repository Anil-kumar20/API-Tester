const express = require('express');
const router = express.Router();
const { supabaseAdmin } = require('../supabaseClient');

router.post('/', async (req, res) => {
  const { user_id, title, description, items } = req.body;
  if (!user_id || !title) return res.status(400).json({ error: 'user_id and title required' });
  try {
    const { data, error } = await supabaseAdmin.from('collections').insert([{ user_id, title, description, items }]);
    if (error) return res.status(500).json({ error: error.message });
    return res.json({ ok: true, data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get('/:user_id', async (req, res) => {
  const { user_id } = req.params;
  try {
    const { data, error } = await supabaseAdmin.from('collections').select('*').eq('user_id', user_id).order('created_at', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });
    return res.json({ data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

module.exports = router;
