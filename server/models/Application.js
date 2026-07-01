import mongoose from 'mongoose';

const STATUS_OPTIONS = ['Applied', 'Interview', 'Offer', 'Rejected', 'Withdrawn'];

const applicationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      maxlength: [200, 'Company name cannot exceed 200 characters'],
    },
    jobTitle: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      maxlength: [200, 'Job title cannot exceed 200 characters'],
    },
    jobUrl: {
      type: String,
      trim: true,
      default: '',
    },
    dateApplied: {
      type: Date,
      required: [true, 'Date applied is required'],
      default: Date.now,
    },
    status: {
      type: String,
      enum: {
        values: STATUS_OPTIONS,
        message: `Status must be one of: ${STATUS_OPTIONS.join(', ')}`,
      },
      default: 'Applied',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, 'Notes cannot exceed 2000 characters'],
      default: '',
    },
  },
  { timestamps: true }
);

const Application = mongoose.model('Application', applicationSchema);
export default Application;
