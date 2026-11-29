import {
  createOperation,
  getMachines,
  getOrders,
  updateOperation,
} from '../api';
import type { Operation } from '../types';
import {
  moscowDateOf,
  moscowInterval,
  moscowTimeOf,
} from '../utils/production-time';
import {
  fieldRow,
  openScheduleDialog,
  requiredInput,
  requiredSelect,
  withLabel,
  type ScheduleFormOptions,
} from './schedule-dialog';

export function openOperationForm(
  container: HTMLElement,
  {
    date: scheduleDate,
    onSaved,
    operation,
  }: ScheduleFormOptions & {
    operation?: Operation;
  },
): void {
  const initialDate = operation
    ? moscowDateOf(operation.startTime)
    : scheduleDate;
  const initialStart = operation ? moscowTimeOf(operation.startTime) : '';
  const initialEnd = operation ? moscowTimeOf(operation.endTime) : '';
  const order = requiredSelect('Выберите заказ');
  const machine = requiredSelect('Выберите станок');
  const date = requiredInput('date', initialDate);
  const startTime = requiredInput('time', initialStart);
  const endTime = requiredInput('time', initialEnd);
  for (const input of [startTime, endTime]) {
    input.min = '08:00';
    input.max = '20:00';
  }

  const workingHours = document.createElement('p');
  workingHours.className = 'schedule-dialog__hint';
  workingHours.textContent = 'Рабочее время 08:00–20:00 МСК';

  if (operation) {
    const label = operation.order
      ? `${operation.order.number} · ${operation.order.name}`
      : `Заказ №${operation.orderId}`;
    order.add(new Option(label, String(operation.orderId), true, true));
    order.disabled = true;
  }

  openScheduleDialog(container, {
    title: operation ? 'Редактирование операции' : 'Новая операция',
    fields: [
      withLabel('Заказ', order),
      withLabel('Станок', machine),
      withLabel('Дата', date),
      fieldRow(withLabel('Начало', startTime), withLabel('Окончание', endTime)),
      workingHours,
    ],
    async load() {
      const [orders, machines] = await Promise.all([
        operation ? [] : getOrders(),
        getMachines(),
      ]);
      const availableMachines = machines.filter(
        ({ id, isActive }) => isActive || id === operation?.machineId,
      );
      if (!operation && orders.length === 0) {
        throw new Error('Нет заказов для планирования.');
      }
      if (availableMachines.length === 0) {
        throw new Error('Для операции нужен активный станок.');
      }
      for (const { id, number, name } of orders) {
        order.add(new Option(`${number} · ${name}`, String(id)));
      }
      for (const { id, name, isActive } of availableMachines) {
        machine.add(
          new Option(isActive ? name : `${name} (неактивен)`, String(id)),
        );
      }
      if (operation) {
        machine.value = String(operation.machineId);
      }
    },
    async save() {
      const machineId = Number(machine.value);
      if (operation) {
        const dateChanged = date.value !== initialDate;
        const startChanged = dateChanged || startTime.value !== initialStart;
        const endChanged = dateChanged || endTime.value !== initialEnd;
        const machineChanged = machineId !== operation.machineId;
        if (!startChanged && !endChanged && !machineChanged) {
          return;
        }

        const interval =
          startChanged || endChanged
            ? moscowInterval(
                date.value,
                startTime.value,
                date.value,
                endTime.value,
              )
            : undefined;
        await updateOperation(operation.id, {
          machineId: machineChanged ? machineId : undefined,
          startTime: startChanged ? interval?.startTime : undefined,
          endTime: endChanged ? interval?.endTime : undefined,
        });
        return;
      }

      await createOperation({
        orderId: Number(order.value),
        machineId,
        ...moscowInterval(
          date.value,
          startTime.value,
          date.value,
          endTime.value,
        ),
      });
    },
    onSaved,
  });
}
