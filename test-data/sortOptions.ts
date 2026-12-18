import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';

export interface SortCase {
  option: string;
  firstItem: string;
}

const file = path.join(__dirname, 'sortOptions.csv');

export const sortCases: SortCase[] = parse(fs.readFileSync(file, 'utf-8'), {
  columns: true,          // use the header row as property names
  skip_empty_lines: true,
  trim: true,
});

// The typecheck can't see inside a CSV, so check the rows when the file is read
for (const row of sortCases) {
  if (!row.option || !row.firstItem) {
    throw new Error(`Bad row in sortOptions.csv: ${JSON.stringify(row)}`);
  }
}