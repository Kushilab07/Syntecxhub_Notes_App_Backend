const Note = require('./NoteModel');

// CREATE a Note
exports.createNote = async (req, res) => {
    try {
        const note = new Note({
            title: req.body.title,
            content: req.body.content,
            owner: req.user.userId // Extracted from the JWT by authMiddleware
        });
        await note.save();
        res.status(201).json({ message: 'Note created', note });
    } catch (error) {
        res.status(500).json({ error: 'Failed to create note' });
    }
};

// READ All Notes (Only for the logged-in user, and not archived)
exports.getNotes = async (req, res) => {
    try {
        const notes = await Note.find({ owner: req.user.userId, isArchived: false })
            .populate('owner', 'email') // Fetches the user's email from the User collection
            .exec();
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch notes' });
    }
};

// READ a Single Note
exports.getSingleNote = async (req, res) => {
    try {
        const note = await Note.findOne({ _id: req.params.id, owner: req.user.userId })
            .populate('owner', 'email');
        if (!note || note.isArchived) return res.status(404).json({ error: 'Note not found' });
        res.status(200).json(note);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch note' });
    }
};

// SOFT-DELETE (Archive) a Note
exports.archiveNote = async (req, res) => {
    try {
        const note = await Note.findOneAndUpdate(
            { _id: req.params.id, owner: req.user.userId }, 
            { isArchived: true }, // We just hide it, we don't delete it
            { new: true }
        );
        if (!note) return res.status(404).json({ error: 'Note not found' });
        res.status(200).json({ message: 'Note archived securely' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to archive note' });
    }
};