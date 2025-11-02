import Qualification from '../models/Qualification.js';
export const createItem = async (req, res) => { try { const x = await Qualification.create(req.body); res.status(201).json(x); } catch (e) { res.status(400).json({ error: e.message }); } };
export const getItems  = async (_req, res) => { try { res.json(await Qualification.find()); } catch (e) { res.status(500).json({ error: e.message }); } };
export const getItem   = async (req, res) => { try { const x = await Qualification.findById(req.params.id); if(!x) return res.status(404).json({error:'Not found'}); res.json(x);} catch(e){res.status(500).json({error:e.message});} };
export const updateItem= async (req, res) => { try { const x = await Qualification.findByIdAndUpdate(req.params.id, req.body, {new:true, runValidators:true}); if(!x) return res.status(404).json({error:'Not found'}); res.json(x);} catch(e){res.status(400).json({error:e.message});} };
export const deleteItem= async (req, res) => { try { const x = await Qualification.findByIdAndDelete(req.params.id); if(!x) return res.status(404).json({error:'Not found'}); res.json({success:true}); } catch(e){res.status(500).json({error:e.message});} };
export const deleteAll = async (_req, res) => { try { const r = await Qualification.deleteMany({}); res.json({deletedCount:r.deletedCount}); } catch(e){res.status(500).json({error:e.message});} };
