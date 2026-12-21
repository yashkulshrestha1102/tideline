import { part1 } from './part1';
import { part2 } from './part2';
import { part3 } from './part3';
import type { NoticeLang } from './types';

export type { NoticeLang, NoticeText } from './types';

/**
 * English + all 22 languages of the Eighth Schedule to the Constitution of India
 * (DPDP Act s.5(3)). Translations should be checked by a native speaker before relying on them.
 */
export const noticeLanguages: NoticeLang[] = [...part1, ...part2, ...part3];
