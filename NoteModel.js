const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    owner: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', // This creates the relational tie to the User collection
        required: true 
    },
    isArchived: { type: Boolean, default: false } // Soft-delete flag
}, { timestamps: true });

module.exports = mongoose.model('Note', noteSchema);