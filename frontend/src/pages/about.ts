export function renderAboutPage(container: HTMLElement): void {
  const header = document.createElement('header');
  header.classList.add('about__header');
  container.append(header);

  const title = document.createElement('h1');
  title.classList.add('about__title');
  title.textContent = 'FactoryFlow';
  header.append(title);

  const tagline = document.createElement('p');
  tagline.classList.add('about__tagline');
  tagline.textContent = 'Планирование загрузки производственного оборудования для небольших мастерских';
  header.append(tagline);

  const mainElement = document.createElement('main');
  mainElement.classList.add('about__main');
  container.append(mainElement);

  const features = document.createElement('section');
  features.classList.add('about__section');
  mainElement.append(features);

  const featuresTitle = document.createElement('h2');
  featuresTitle.classList.add('about__section-title');
  featuresTitle.textContent = 'Возможности';
  features.append(featuresTitle);

  const featuresList = document.createElement('ul');
  featuresList.classList.add('about__list');
  features.append(featuresList);

  const featureItemList = [
    'Станки и их статус',
    'Заказы',
    'Операции',
    'Расписание',
  ];

  for (const item of featureItemList) {
    const featureItem = document.createElement('li');
    featureItem.classList.add('about__item');
    featureItem.textContent = item;
    featuresList.append(featureItem);
  }

  const team = document.createElement('section');
  team.classList.add('about__section');
  mainElement.append(team);

  const teamTitle = document.createElement('h2');
  teamTitle.classList.add('about__section-title');
  teamTitle.textContent = 'Команда';
  team.append(teamTitle);

  const teamList = document.createElement('ul');
  teamList.classList.add('about__list');
  team.append(teamList);

  const teamItemList = [
    'Павел — бэкенд: REST API, Prisma, проверка конфликтов расписания',
    'Мансур — фронтенд: страницы, Timeline, API-клиент',
  ];
  for (const item of teamItemList) {
    const teamItem = document.createElement('li');
    teamItem.classList.add('about__item');
    teamItem.textContent = item;
    teamList.append(teamItem);
  }
  

  const techSection = document.createElement('section');
  techSection.classList.add('about__section');
  mainElement.append(techSection);

  const techTitle = document.createElement('h2');
  techTitle.classList.add('about__section-title');
  techTitle.textContent = 'Технологии';
  techSection.append(techTitle);

  const techList = document.createElement('ul');
  techList.classList.add('about__list');
  techSection.append(techList);

  const techItems = [
    'Frontend: HTML, CSS, TypeScript, Vite',
    'Backend: Node.js, Express, Prisma, PostgreSQL',
    'Tests: Vitest',
    'Tools: Prettier',
    'Deploy: Vercel',
  ];


  for (const item of techItems) {
    const li = document.createElement('li');
    li.classList.add('about__item');
    li.textContent = item;
    techList.append(li);
  }


  const footerElement = document.createElement('footer');
  footerElement.classList.add('about__footer');
  container.append(footerElement);

  const repoLink = document.createElement('a');
  repoLink.href = 'https://github.com/gordienkodev/factoryflow';
  repoLink.target = '_blank';
  repoLink.rel = 'noopener';
  repoLink.classList.add('about__link');
  repoLink.textContent = 'Репозиторий';
  
  const boardLink = document.createElement('a');
  boardLink.href = 'https://github.com/users/gordienkodev/projects/5';
  boardLink.target = '_blank';
  boardLink.rel = 'noopener';
  boardLink.classList.add('about__link');
  boardLink.textContent = 'Доска задач';

  const pavelLink = document.createElement('a');
  pavelLink.href = 'https://github.com/gordienkodev';
  pavelLink.target = '_blank';
  pavelLink.rel = 'noopener';
  pavelLink.classList.add('about__link');
  pavelLink.textContent = 'github.com/gordienkodev';

  const mansurLink = document.createElement('a');
  mansurLink.href = 'https://github.com/mpshenov';
  mansurLink.target = '_blank';
  mansurLink.rel = 'noopener';
  mansurLink.classList.add('about__link');
  mansurLink.textContent = 'github.com/mpshenov';

  const footerLinks = document.createElement('p');
  footerLinks.classList.add('about__footer-links');
  footerLinks.append(repoLink, ' · ', boardLink, ' · ', pavelLink, ' · ', mansurLink);

  footerElement.append(footerLinks);
}
