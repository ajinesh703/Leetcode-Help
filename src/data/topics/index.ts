import type { Topic } from '../../types';
import { arrayTopic } from './array';
import { stringTopic } from './string';
import { linkedListTopic } from './linked-list';
import { stackTopic } from './stack';
import { hashMapTopic } from './hash-map';
import { treeTopic } from './tree';
import { graphTopic } from './graph';
import { heapTopic } from './heap';

export const topics: Topic[] = [
  arrayTopic,
  stringTopic,
  linkedListTopic,
  stackTopic,
  hashMapTopic,
  treeTopic,
  graphTopic,
  heapTopic,
];
