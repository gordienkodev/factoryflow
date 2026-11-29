import { openDowntimeForm } from '../forms/downtime-form';
import { openOperationForm } from '../forms/operation-form';
import { todayInMoscow } from '../utils/production-time';
import { getSchedule } from '../api';
import { renderTimeline } from '../timeline/render';
import './schedule.css';

function shiftDate(date: string, days: number): string {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

export function renderSchedulePage(container: HTMLElement): void {
  let currentDate = todayInMoscow();

  const title = document.createElement('h1');
  title.tabIndex = -1;
  title.textContent = 'Расписание';

  const dateBar = document.createElement('div');
  dateBar.className = 'schedule-date';

  const prevButton = document.createElement('button');
  prevButton.type = 'button';
  prevButton.className = 'schedule-date-button';
  prevButton.textContent = '←';

  const dateLabel = document.createElement('span');
  dateLabel.className = 'schedule-date-value';

  const nextButton = document.createElement('button');
  nextButton.type = 'button';
  nextButton.className = 'schedule-date-button';
  nextButton.textContent = '→';

  dateBar.append(prevButton, dateLabel, nextButton);

  const actions = document.createElement('div');
  actions.className = 'schedule-actions';

  const operation = document.createElement('button');
  operation.type = 'button';
  operation.className = 'schedule-button schedule-button--primary';
  operation.textContent = '+ Операция';
  const downtime = document.createElement('button');
  downtime.type = 'button';
  downtime.className = 'schedule-button';
  downtime.textContent = '+ Простой';
  actions.append(operation, downtime);

  const status = document.createElement('p');
  status.className = 'schedule-status';
  status.setAttribute('role', 'status');

  const timeline = document.createElement('div');
  timeline.className = 'schedule-timeline';

  container.append(title, dateBar, actions, status, timeline);

  function renderDateLabel(): void {
    const [year, month, day] = currentDate.split('-');
    dateLabel.textContent = `${day}.${month}.${year}`;
  }

  async function loadSchedule(): Promise<void> {
    const requested = currentDate;
    try {
      const data = await getSchedule(currentDate);
      if (requested !== currentDate) {
        return;
      }
      renderTimeline(timeline, data, (operation) => {
        status.textContent = '';
        openOperationForm(container, {
          date: requested,
          operation,
          onSaved: () => {
            status.textContent = 'Операция сохранена.';
            void loadSchedule();
          },
        });
      });
    } catch (error) {
      timeline.replaceChildren();
      status.textContent =
        error instanceof Error
          ? error.message
          : 'Не удалось загрузить расписание';
    }
  }

  prevButton.addEventListener('click', () => {
    currentDate = shiftDate(currentDate, -1);
    renderDateLabel();
    void loadSchedule();
  });

  nextButton.addEventListener('click', () => {
    currentDate = shiftDate(currentDate, 1);
    renderDateLabel();
    void loadSchedule();
  });

  operation.addEventListener('click', () => {
    status.textContent = '';
    openOperationForm(container, {
      date: currentDate,
      onSaved: () => {
        status.textContent = 'Операция добавлена.';
        void loadSchedule();
      },
    });
  });

  downtime.addEventListener('click', () => {
    status.textContent = '';
    openDowntimeForm(container, {
      date: currentDate,
      onSaved: () => {
        status.textContent = 'Простой добавлен.';
        void loadSchedule();
      },
    });
  });
  renderDateLabel();
  void loadSchedule();
}
