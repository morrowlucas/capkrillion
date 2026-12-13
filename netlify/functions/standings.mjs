import { getStore } from '@netlify/blobs';
import { loadDailyBank } from '../../question-bank.mjs';
import { createComparisonHandler } from '../../comparison.mjs';

export default (request) =>
  createComparisonHandler(getStore('capillion-standings'), Date.now,
    (date) => loadDailyBank(getStore('capillion-questions'), date))(request);
