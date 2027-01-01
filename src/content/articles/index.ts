import type { Article } from '../types';
import { aideArticles } from './aide';
import { broArticles } from './bro';
import { websitesArticles } from './websites';

export const ARTICLES: Article[] = [
  ...aideArticles,
  ...broArticles,
  ...websitesArticles,
];
