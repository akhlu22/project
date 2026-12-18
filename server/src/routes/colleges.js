import { Router } from 'express';
import mongoose from 'mongoose';
import College from '../models/College.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();
const degreeOptions = [
  'BA', 'BSc', 'BCom', 'BBA', 'BCA', 'B.Ed', 'B.Voc', 'BFA',
  'BHM', 'LLB', 'BA LLB', 'MA', 'MSc', 'MCom', 'MBA', 'MCA', 'PGDCA'
];

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function degreeRegex(value) {
  const pattern = escapeRegex(value).replace(/\\\./g, '\\.?');
  return new RegExp(`(?<![a-z])${pattern}(?![a-z])`, 'i');
}

function toPublicCollege(college) {
  return {
    id: college.sourceId,
    recordType: college.recordType,
    name: college.name,
    category: college.category,
    district: college.district,
    address: college.address,
    courses: college.courses,
    phone: college.phone,
    email: college.email,
    annualFee: college.annualFee,
    feeAcademicYear: college.feeAcademicYear,
    website: college.website,
    affiliatedUniversity: college.affiliatedUniversity,
    universityWebsite: college.universityWebsite,
    feeStatus: college.feeStatus,
    recordStatus: college.recordStatus,
    sourceNote: college.sourceNote
  };
}

router.get('/filters', asyncHandler(async (req, res) => {
  const districts = await College.distinct('district', { recordType: 'college', district: { $ne: '' } });
  res.json({ districts: districts.sort((a, b) => a.localeCompare(b)), degrees: degreeOptions });
}));

router.get('/stats', asyncHandler(async (req, res) => {
  const [collegeCount, universityCount, districtCount] = await Promise.all([
    College.countDocuments({ recordType: 'college' }),
    College.countDocuments({ recordType: 'university' }),
    College.distinct('district', { recordType: 'college', district: { $ne: '' } })
  ]);
  res.json({ collegeCount, universityCount, districtCount: districtCount.length });
}));

router.get('/', asyncHandler(async (req, res) => {
  const query = typeof req.query.q === 'string' ? req.query.q.trim().slice(0, 100) : '';
  const district = typeof req.query.district === 'string' ? req.query.district.trim().slice(0, 80) : '';
  const degree = typeof req.query.degree === 'string' ? req.query.degree.trim().slice(0, 80) : '';
  const category = typeof req.query.category === 'string' ? req.query.category.trim().slice(0, 40) : '';
  const kind = typeof req.query.kind === 'string' ? req.query.kind : 'college';
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(24, Math.max(1, Number.parseInt(req.query.limit, 10) || 12));
  const filter = {};

  if (kind === 'college' || kind === 'university') filter.recordType = kind;
  if (district) filter.district = new RegExp(`^${escapeRegex(district)}$`, 'i');
  if (degree) filter.courses = degreeRegex(degree);
  if (category) filter.category = new RegExp(`^${escapeRegex(category)}`, 'i');
  if (query) {
    const search = new RegExp(escapeRegex(query), 'i');
    filter.$or = [
      { name: search },
      { district: search },
      { address: search },
      { courses: search },
      { affiliatedUniversity: search }
    ];
  }

  const [items, total] = await Promise.all([
    College.find(filter)
      .sort({ name: 1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    College.countDocuments(filter)
  ]);

  res.json({
    items: items.map(toPublicCollege),
    pagination: { page, limit, total, pages: Math.ceil(total / limit) }
  });
}));

router.get('/:sourceId', asyncHandler(async (req, res) => {
  const sourceId = req.params.sourceId.slice(0, 100);
  const conditions = [{ sourceId }];
  if (mongoose.isValidObjectId(sourceId)) conditions.push({ _id: sourceId });
  const college = await College.findOne({ $or: conditions }).lean();

  if (!college) return res.status(404).json({ message: 'College or university not found.' });
  res.json({ item: toPublicCollege(college) });
}));

export default router;
