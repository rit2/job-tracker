import express from 'express';
import Application from '../models/Application.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

// All routes below require a valid JWT
router.use(protect);

// GET /api/applications — get all applications for the logged-in user
router.get('/', async (req, res) => {
  try {
    const applications = await Application.find({ userId: req.user.id })
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    console.error('GET /applications error:', err);
    res.status(500).json({ message: 'Server error. Could not fetch applications.' });
  }
});

// POST /api/applications — create a new application
router.post('/', async (req, res) => {
  try {
    const { company, jobTitle, jobUrl, dateApplied, status, notes } = req.body;

    if (!company || !jobTitle) {
      return res.status(400).json({ message: 'Company name and job title are required.' });
    }

    const application = await Application.create({
      userId: req.user.id,
      company,
      jobTitle,
      jobUrl: jobUrl || '',
      dateApplied: dateApplied || Date.now(),
      status: status || 'Applied',
      notes: notes || '',
    });

    res.status(201).json(application);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(' ') });
    }
    console.error('POST /applications error:', err);
    res.status(500).json({ message: 'Server error. Could not create application.' });
  }
});

// PUT /api/applications/:id — update an existing application
router.put('/:id', async (req, res) => {
  try {
    const application = await Application.findOne({
      _id: req.params.id,
      userId: req.user.id, // ensure ownership
    });

    if (!application) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    const { company, jobTitle, jobUrl, dateApplied, status, notes } = req.body;

    // Only update fields that were sent
    if (company !== undefined) application.company = company;
    if (jobTitle !== undefined) application.jobTitle = jobTitle;
    if (jobUrl !== undefined) application.jobUrl = jobUrl;
    if (dateApplied !== undefined) application.dateApplied = dateApplied;
    if (status !== undefined) application.status = status;
    if (notes !== undefined) application.notes = notes;

    const updated = await application.save();
    res.json(updated);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ message: messages.join(' ') });
    }
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid application ID.' });
    }
    console.error('PUT /applications/:id error:', err);
    res.status(500).json({ message: 'Server error. Could not update application.' });
  }
});

// DELETE /api/applications/:id — delete an application
router.delete('/:id', async (req, res) => {
  try {
    const application = await Application.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id, // ensure ownership
    });

    if (!application) {
      return res.status(404).json({ message: 'Application not found.' });
    }

    res.json({ message: 'Application deleted successfully.' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid application ID.' });
    }
    console.error('DELETE /applications/:id error:', err);
    res.status(500).json({ message: 'Server error. Could not delete application.' });
  }
});

export default router;
