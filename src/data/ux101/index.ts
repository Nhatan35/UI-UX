import { UX101_GROUPS, UX101_LABS } from './groups';
import { UX101_PART_A } from './partA';
import { UX101_PART_B } from './partB';
import { UX101_QUIZ } from './quiz';
import type { Ux101Principle } from '../../types/curriculum';

export { UX101_GROUPS, UX101_LABS, UX101_QUIZ };

export const UX101_PRINCIPLES: Ux101Principle[] = [...UX101_PART_A, ...UX101_PART_B];
export const ALL_UX101_PRINCIPLES = UX101_PRINCIPLES;

export function getUx101GroupById(groupId: string) {
  return UX101_GROUPS.find((g) => g.id === groupId);
}

export function getPrinciplesByGroup(groupId: string) {
  return UX101_PRINCIPLES.filter((p) => p.groupId === groupId);
}
