import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'csv-parse/sync';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import College from '../models/College.js';

const csvPath = fileURLToPath(new URL('../../../himachal_pradesh_colleges.csv', import.meta.url));

try {
  await connectDatabase();
  const csv = await readFile(csvPath, 'utf8');
  const rows = parse(csv, { columns: true, skip_empty_lines: true, bom: true, relax_column_count: false });
  const operations = rows.map((row) => ({
    updateOne: {
      filter: { sourceId: row.college_id },
      update: {
        $set: {
          recordType: row.record_type,
          name: row.college_name_as_published,
          category: row.ownership_or_category,
          district: row.district,
          address: row.address_as_published,
          courses: row.courses_as_published,
          phone: row.phone_as_published,
          email: row.email_as_published,
          annualFee: row.total_annual_fee_inr ? Number(row.total_annual_fee_inr) : null,
          feeAcademicYear: row.fee_academic_year,
          website: row.college_website_url,
          affiliatedUniversity: row.affiliated_university,
          universityWebsite: row.university_website_url,
          feeStatus: row.fee_status,
          recordStatus: row.record_status,
          sourceNote: row.source_note
        }
      },
      upsert: true
    }
  }));

  if (operations.length) await College.bulkWrite(operations, { ordered: false });
  console.log(`Seeded ${rows.length} college and university records.`);
} catch (error) {
  console.error('Database seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
