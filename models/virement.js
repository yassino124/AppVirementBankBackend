const mongoose = require('mongoose');

const VirementSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  societe: { type: String, required: true },
  compte: { type: String, required: true },
  montant: { type: Number, required: true },
  motif: { type: String, required: true },
  beneficiaire: { type: String, required: true },
  rib: { type: String, required: true },
  statut: { type: String, default: 'En attente' }
}, { timestamps: true });

module.exports = mongoose.model('Virement', VirementSchema);
