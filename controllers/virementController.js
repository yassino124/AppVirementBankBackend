const Virement = require('../models/virement');

exports.getAll = async (req, res) => {
  try {
    // يسترجع virements الخاصة بالمستخدم فقط
    const virements = await Virement.find({ userId: req.user.userId });
    res.json(virements);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

exports.create = async (req, res) => {
  const { societe, compte, montant, motif, beneficiaire, rib, statut } = req.body;

  if (!societe || !compte || !montant || !motif || !beneficiaire || !rib) {
    return res.status(400).json({ message: "Champs obligatoires manquants" });
  }

  try {
    const nouveauVirement = new Virement({
      userId: req.user.userId,
      societe,
      compte,
      montant,
      motif,
      beneficiaire,
      rib,
      statut: statut || 'En attente'
    });

    await nouveauVirement.save();
    res.status(201).json(nouveauVirement);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur lors de l'ajout du virement" });
  }
};

exports.update = async (req, res) => {
  const { id } = req.params;

  try {
    const updated = await Virement.findOneAndUpdate(
      { _id: id, userId: req.user.userId }, // حماية: فقط virements الخاصة بالمستخدم
      req.body,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Virement introuvable ou accès refusé" });
    }

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la modification' });
  }
};

exports.delete = async (req, res) => {
  const { id } = req.params;

  try {
    const deleted = await Virement.findOneAndDelete({ _id: id, userId: req.user.userId }); // حماية: فقط virements الخاصة بالمستخدم

    if (!deleted) {
      return res.status(404).json({ message: "Virement introuvable ou accès refusé" });
    }

    res.json({ message: 'Virement supprimé' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Erreur lors de la suppression' });
  }
};