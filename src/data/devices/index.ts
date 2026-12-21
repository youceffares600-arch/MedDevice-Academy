import type { DeviceLesson } from '../../types/academy.ts';
import { CARDIAC_DEVICES } from './cardiac.ts';
import { DIAGNOSTIC_DEVICES } from './diagnostics.ts';
import { IMAGING_DEVICES } from './imaging.ts';
import { LIFE_SUPPORT_DEVICES } from './lifeSupport.ts';

export const ALL_DEVICES: DeviceLesson[] = [
  ...CARDIAC_DEVICES,
  ...IMAGING_DEVICES,
  ...LIFE_SUPPORT_DEVICES,
  ...DIAGNOSTIC_DEVICES,
].sort((a, b) => a.order - b.order);

export const RECOMMENDED_DEVICE_IDS = ['ecg', 'monitor', 'defibrillator', 'ultrasound', 'ventilator'];

export function getDeviceById(id: string): DeviceLesson | undefined {
  return ALL_DEVICES.find((d) => d.id === id);
}
