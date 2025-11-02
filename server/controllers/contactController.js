import Contact from '../models/Contact.js';

export const createItem = async (req, res) => {
  try { const item = await Contact.create(req.body); res.status(201).json(item); }
  catch (e) { res.status(400).json({ error: e.message }); }
};
export const getItems = async (_req, res) => {
  try { const items = await Contact.find(); res.json(items); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
export const getItem = async (req, res) => {
  try { const item = await Contact.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' }); res.json(item);
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const updateItem = async (req, res) => {
  try { const item = await Contact.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!item) return res.status(404).json({ error: 'Not found' }); res.json(item);
  } catch (e) { res.status(400).json({ error: e.message }); }
};
export const deleteItem = async (req, res) => {
  try { const item = await Contact.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Not found' }); res.json({ success: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
};
export const deleteAll = async (_req, res) => {
  try { const r = await Contact.deleteMany({}); res.json({ deletedCount: r.deletedCount }); }
  catch (e) { res.status(500).json({ error: e.message }); }
};
