import { getStore } from '@netlify/blobs';
import { createComparisonHandler } from '../../comparison.mjs';

export default (request) => createComparisonHandler(getStore('capillion-standings'))(request);
