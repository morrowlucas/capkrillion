import { getStore } from '@netlify/blobs';
import { createQuestionHandler } from '../../question-bank.mjs';

export default (request) =>
  createQuestionHandler(getStore('capillion-questions'), process.env.CAPILLION_ADMIN_TOKEN)(request);
