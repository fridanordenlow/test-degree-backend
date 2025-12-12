// src/models/query.ts
import { ParsedQs } from 'qs';

export interface NewReleasesQuery extends ParsedQs {
  limit?: string;
  offset?: string;
}
