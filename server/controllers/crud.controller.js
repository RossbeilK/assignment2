// Generic CRUD factory for Mongoose models
export const makeCrud = (Model) => ({
  list: async (req, res) => {
    const docs = await Model.find({});
    res.json(docs);
  },
  get: async (req, res) => {
    const doc = await Model.findById(req.params.id);
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json(doc);
  },
  create: async (req, res) => {
    const doc = await Model.create(req.body);
    res.status(201).json(doc);
  },
  update: async (req, res) => {
    const doc = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json(doc);
  },
  remove: async (req, res) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ error: "Not found" });
    res.json({ ok: true });
  },
  removeAll: async (req, res) => {
    const r = await Model.deleteMany({});
    res.json({ deletedCount: r.deletedCount });
  }
});
