import type { Pattern } from '../../types';
import { twoPointerPattern } from './two-pointer';
import { slidingWindowPattern } from './sliding-window';
import { binarySearchPattern } from './binary-search';
import { fastSlowPointerPattern } from './fast-slow-pointer';
import { mergeIntervalsPattern } from './merge-intervals';
import { backtrackingPattern } from './backtracking';
import { dynamicProgrammingPattern } from './dynamic-programming';
import { monotonicStackPattern } from './monotonic-stack';

export const patterns: Pattern[] = [
  twoPointerPattern,
  slidingWindowPattern,
  binarySearchPattern,
  fastSlowPointerPattern,
  mergeIntervalsPattern,
  backtrackingPattern,
  dynamicProgrammingPattern,
  monotonicStackPattern,
];
