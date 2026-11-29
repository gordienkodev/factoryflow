import type { Operation, Downtime, ScheduleResponse } from '../types';
import { moscowTimeOf, moscowDateOf } from '../utils/production-time';
import { timeToMinutes } from '../utils/time';
import { calculatePosition, calculateWidth } from './geometry';

const DAY_START_MINUTES = 8 * 60;
const DAY_END_MINUTES = 20 * 60;
const PIXELS_PER_MINUTE = 2;

export function renderTimeline(
  container: HTMLElement,
  data: ScheduleResponse,
  onEditOperation: (operation: Operation) => void,
): void {
  container.replaceChildren();

  const operationsByMachine = new Map<number, Operation[]>();
  for (const operation of data.operations) {
    const list = operationsByMachine.get(operation.machineId) ?? [];
    list.push(operation);
    operationsByMachine.set(operation.machineId, list);
  }

  const downtimesByMachine = new Map<number, Downtime[]>();
  for (const downtime of data.downtimes) {
    const list = downtimesByMachine.get(downtime.machineId) ?? [];
    list.push(downtime);
    downtimesByMachine.set(downtime.machineId, list);
  }

  const header = document.createElement('div');
  header.className = 'timeline-header';
  container.append(header);

  const corner = document.createElement('div');
  corner.className = 'timeline-corner';
  header.append(corner);

  for (let hour = 8; hour <= 19; hour++) {
    const cell = document.createElement('div');
    cell.className = 'timeline-hour';
    cell.textContent = `${String(hour).padStart(2, '0')}:00`;
    header.append(cell);
  }

  for (const machine of data.machines) {
    const row = document.createElement('div');
    row.className = 'timeline-row';

    const label = document.createElement('div');
    label.className = 'timeline-label';
    label.textContent = machine.name;

    const track = document.createElement('div');
    track.className = 'timeline-track';

    row.append(label, track);
    container.append(row);

    const operations = operationsByMachine.get(machine.id) ?? [];
    for (const operation of operations) {
      const block = document.createElement('button');
      block.type = 'button';
      block.className = 'timeline-block timeline-block--operation';

      const start = timeToMinutes(moscowTimeOf(operation.startTime));
      const end = timeToMinutes(moscowTimeOf(operation.endTime));
      if (start < DAY_START_MINUTES || end > DAY_END_MINUTES) continue;

      block.style.left = `${calculatePosition(start, DAY_START_MINUTES, PIXELS_PER_MINUTE)}px`;
      block.style.width = `${calculateWidth(end - start, PIXELS_PER_MINUTE)}px`;

      block.textContent = operation.order?.number ?? '';
      block.title = `${moscowTimeOf(operation.startTime)}–${moscowTimeOf(operation.endTime)}`;
      block.setAttribute(
        'aria-label',
        `Редактировать операцию ${operation.order?.number ?? operation.id}, ${machine.name}, ${block.title}`,
      );
      block.addEventListener('click', () => onEditOperation(operation));

      track.append(block);
    }

    const downtimes = downtimesByMachine.get(machine.id) ?? [];
    for (const downtime of downtimes) {
      const startDay = moscowDateOf(downtime.startTime);
      const endDay = moscowDateOf(downtime.endTime);

      if (startDay > data.date || endDay < data.date) continue;

      let start = timeToMinutes(moscowTimeOf(downtime.startTime));
      let end = timeToMinutes(moscowTimeOf(downtime.endTime));

      if (startDay < data.date) start = DAY_START_MINUTES;
      if (endDay > data.date) end = DAY_END_MINUTES;

      start = Math.max(start, DAY_START_MINUTES);
      end = Math.min(end, DAY_END_MINUTES);

      if (end <= start) continue;

      const block = document.createElement('div');
      block.className = 'timeline-block timeline-block--downtime';

      if (start < DAY_START_MINUTES || end > DAY_END_MINUTES) continue;

      block.style.left = `${calculatePosition(start, DAY_START_MINUTES, PIXELS_PER_MINUTE)}px`;
      block.style.width = `${calculateWidth(end - start, PIXELS_PER_MINUTE)}px`;
      block.textContent = downtime.reason;
      block.title = `${moscowTimeOf(downtime.startTime)}–${moscowTimeOf(downtime.endTime)}`;

      track.append(block);
    }
  }
}
