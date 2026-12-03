import { newsVisual } from './if-news-visuals.js';
import { newsAdaptive } from './if-news-adaptive.js';

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function card(item) {
  const node = element('article', 'ifnews-card');
  if (item.label) node.append(element('p', 'ifnews-label', item.label));
  node.append(element('h3', 'ifnews-card__title', item.title), element('p', 'ifnews-copy', item.text));
  return node;
}

export function newsOverview() {
  const root = element('div', 'ifnews-overview');
  const desktop = element('div', 'ifnews-overview__desktop');
  const summary = element('div', 'ifnews-overview__summary');
  summary.append(...[
  {
    "label": "ЗАКАЗЧИК",
    "title": "Редакция IF News",
    "text": "Много постов каждый день, а сотрудников не хватало на ведение канала."
  },
  {
    "label": "КЛЮЧЕВОЕ РЕШЕНИЕ",
    "title": "Решает редактор",
    "text": "Бот берёт на себя подготовку, но не публикует материал сам."
  }
].map(card));
  desktop.append(newsVisual('492'), summary);
  root.append(desktop, newsAdaptive());
  return root;
}

function renderNewsBlock(block) {
  if (block.type === 'news-cards') {
    const grid = element('div', `ifnews-cards ifnews-cards--${block.tone}`);
    grid.style.setProperty('--news-columns', block.columns);
    grid.append(...block.items.map(card));
    return grid;
  }
  if (block.type === 'news-diagram') return newsVisual(block.visual);
  if (block.type === 'news-logic') {
    const grid = element('div', 'ifnews-cards ifnews-logic');
    for (const item of block.items) {
      const panel = element('article', 'ifnews-card');
      panel.append(element('h3', 'ifnews-card__title', item.title));
      for (const part of item.parts) {
        const section = element('div', 'ifnews-logic__part');
        section.append(element('h4', null, part.title), element('p', 'ifnews-copy', part.text));
        panel.append(section);
      }
      grid.append(panel);
    }
    return grid;
  }
  if (block.type === 'news-nodes') {
    const group = element('div', 'ifnews-nodes');
    const header = element('header', 'ifnews-nodes__header');
    header.append(element('h3', null, block.title), element('p', null, block.text));
    group.append(header);
    for (const item of block.items) {
      const row = element('article', 'ifnews-node');
      row.append(
        element('span', 'ifnews-node__number', item.number),
        element('h4', null, item.title),
        element('p', null, item.text),
      );
      group.append(row);
    }
    return group;
  }
  if (block.type === 'news-footer') return element('p', 'ifnews-label', block.text);
}

export const ifNewsCase = {
  id: 'if-news',
  category: 'engineer',
  title: 'IF News',
  subtitle: 'Автоматизация редакции Telegram-канала',
  format: 'Автоматизация',
  tools: ['n8n', 'JavaScript', 'Telegram', 'AI'],
  viewClass: 'case-study--if-news',
  backdrop: ['./assets/if-news/82c19.svg', './assets/if-news/0c110.svg', './assets/if-news/ed855.svg'],
  tags: [
    { label: 'Автоматизация', width: 139 },
    { label: 'n8n + JavaScript', width: 150 },
    { label: 'Telegram + AI', width: 145 },
    { label: 'Google Sheets', width: 157 },
  ],
  gallery: [],
  createCover: () => newsVisual('492'),
  renderOverview: newsOverview,
  createBlockRenderer: () => renderNewsBlock,
  sections: [
  {
    "id": "overview",
    "menuLabel": "Задача и мой вклад",
    "eyebrow": "01 / О ПРОЕКТЕ",
    "title": "Зачем понадобилась автоматизация",
    "blocks": [
      {
        "type": "text",
        "text": "Редакция IF News выпускала много постов каждый день. Сотрудников не хватало, чтобы вручную отбирать новости, собирать контекст и готовить черновики для канала."
      },
      {
        "type": "news-cards",
        "tone": "default",
        "columns": 2,
        "items": [
          {
            "title": "Что было вручную",
            "text": "Найти свежий инфоповод, проверить тему и повторы, собрать факты, написать текст в стиле канала и согласовать его."
          },
          {
            "title": "Что сделала я",
            "text": "Спроектировала и собрала воркфлоу: подключила источники и API, написала правила и промпты, настроила бота и учёт состояний, протестировала и передала решение редакции."
          }
        ]
      }
    ]
  },
  {
    "id": "architecture",
    "menuLabel": "Архитектура n8n",
    "eyebrow": "02 / АРХИТЕКТУРА",
    "title": "Два входа в один процесс",
    "blocks": [
      {
        "type": "text",
        "text": "По расписанию n8n готовит одну новость. Telegram запускает отдельную ветку, когда редактор нажимает кнопку или пишет ответ в чат."
      },
      {
        "type": "news-diagram",
        "visual": "529"
      }
    ]
  },
  {
    "id": "telegram",
    "menuLabel": "Сценарий в Telegram",
    "eyebrow": "03 / РЕДАКЦИОННЫЙ СЦЕНАРИЙ",
    "title": "Редактор остаётся в Telegram",
    "blocks": [
      {
        "type": "text",
        "text": "У материала есть ID и состояние в Google Sheets, поэтому правки можно продолжить с того же черновика, не начиная поиск новости заново."
      },
      {
        "type": "news-diagram",
        "visual": "759"
      },
      {
        "type": "news-cards",
        "tone": "default",
        "columns": 3,
        "items": [
          {
            "label": "01 / ОДОБРИТЬ",
            "title": "Готовим визуал",
            "text": "Бот отправляет ТЗ и промпт, а затем отмечает черновик как approved."
          },
          {
            "label": "02 / РЕДАКТИРОВАТЬ",
            "title": "Возвращаем на проверку",
            "text": "Редактор пишет замечание. AI обновляет текст, и бот снова присылает черновик."
          },
          {
            "label": "03 / ОТКЛОНИТЬ",
            "title": "Фиксируем причину",
            "text": "Бот запрашивает причину. По задумке воркфлоу она сохраняется в Rejected."
          }
        ]
      }
    ]
  },
  {
    "id": "prompts",
    "menuLabel": "Промпты и данные",
    "eyebrow": "04 / ЛОГИКА РЕШЕНИЯ",
    "title": "Как работают промпты и данные",
    "blocks": [
      {
        "type": "text",
        "text": "JavaScript отбирает и маршрутизирует материалы. Модели обогащают контекст и работают с текстом. Google Sheets хранит состояние, Telegram принимает решение редактора."
      },
      {
        "type": "news-logic",
        "items": [
          {
            "title": "Что передаётся моделям",
            "parts": [
              {
                "title": "01 / Дополнительный контекст",
                "text": "Perplexity (sonar-pro) получает тему и собирает краткое пояснение и дополнительные факты на русском."
              },
              {
                "title": "02 / Черновик и переписывание",
                "text": "GPT-4o: системный промпт задаёт тон, структуру, оформление чисел, валют, ссылок и Telegram HTML. Отдельно передаются данные новости, а при правках — текущий текст и замечание редактора."
              },
              {
                "title": "03 / ТЗ и промпт на визуал",
                "text": "После одобрения GPT-4o описывает композицию, стиль, цвета и настроение, затем даёт промпт на английском. Само изображение процесс не генерирует."
              }
            ]
          },
          {
            "title": "Что сохраняется в таблицах",
            "parts": [
              {
                "title": "Drafts",
                "text": "ID, заголовок, текст, исходная ссылка, статус, чат и время. При правке обновляется тот же черновик."
              },
              {
                "title": "Rejected",
                "text": "ID черновика, причина отказа и время решения."
              },
              {
                "title": "Published",
                "text": "История для проверки повторов. В этом экспорте процесс её читает, но не публикует пост в канал."
              },
              {
                "title": "Статусы черновика",
                "text": "pending_moderation  /  pending_edit  /  pending_reject approved  /  rejected"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "nodes",
    "menuLabel": "Все 40 узлов",
    "eyebrow": "05 / СПРАВОЧНИК ПО УЗЛАМ",
    "title": "Что делает каждый из 40 узлов",
    "blocks": [
      {
        "type": "text",
        "text": "Названия сохранены как в n8n. Нумерация нужна для навигации по кейсу: ветки запускаются по условиям, а не одним линейным списком."
      },
      {
        "type": "news-nodes",
        "title": "A / Подготовка новости",
        "text": "Расписание → отбор → генерация → модерация",
        "items": [
          {
            "number": "01",
            "title": "Schedule Trigger",
            "text": "Запускает подготовку по расписанию. В экспорте задан интервал 5 минут."
          },
          {
            "number": "02",
            "title": "Code: Fetch RSS Feeds",
            "text": "Читает пять RSS-лент, приводит поля к общему формату и убирает повторы по заголовку."
          },
          {
            "number": "03",
            "title": "HTTP Request: Get Channel Posts",
            "text": "Предусмотрен запрос к истории канала для сверки с уже вышедшими материалами."
          },
          {
            "number": "04",
            "title": "Code: Filter Banned + Dedup Channel",
            "text": "Исключает запрещённые темы и проверяет заголовки на совпадения с историей канала."
          },
          {
            "number": "05",
            "title": "HTTP Request: Google Trends",
            "text": "Получает тренды через SerpAPI для оценки актуальности."
          },
          {
            "number": "06",
            "title": "Code: Filter by Trends",
            "text": "Начисляет баллы за совпадения с трендами. Если совпадений нет, не отбрасывает весь пул."
          },
          {
            "number": "07",
            "title": "Google Sheets: Read Published",
            "text": "Читает реестр Published для второй проверки повторов."
          },
          {
            "number": "08",
            "title": "Code: Dedup + Select Best",
            "text": "Сверяет заголовки с реестром и берёт одну свежую новость с наибольшей оценкой."
          },
          {
            "number": "09",
            "title": "IF: Has Valid News?",
            "text": "Проверяет hasNews: подходящая новость идёт на обогащение, пустой пул — в NoOp."
          },
          {
            "number": "10",
            "title": "HTTP Request: Research Topic",
            "text": "Perplexity (sonar-pro) получает тему и возвращает дополнительный контекст на русском."
          },
          {
            "number": "11",
            "title": "HTTP Request: Generate Post",
            "text": "GPT-4o формирует пост из новости, ссылки и контекста по редакционным правилам."
          },
          {
            "number": "12",
            "title": "Code: Prepare Draft Data",
            "text": "Формирует ID и объект черновика: текст, исходные поля, статус, чат и время."
          },
          {
            "number": "13",
            "title": "Google Sheets: Save Draft",
            "text": "Создаёт строку в Drafts со статусом pending_moderation."
          },
          {
            "number": "14",
            "title": "Telegram: Send for Moderation",
            "text": "Отправляет черновик с ID и кнопками «Одобрить», «Редактировать» и «Отклонить»."
          },
          {
            "number": "15",
            "title": "NoOp: No News Today",
            "text": "Завершает цикл без подготовки поста, если нет подходящего материала."
          }
        ]
      },
      {
        "type": "news-nodes",
        "title": "B / Нажатия кнопок",
        "text": "Разбор действия → одобрение, правка или отклонение",
        "items": [
          {
            "number": "16",
            "title": "Telegram Trigger",
            "text": "Принимает два типа событий из чата: обычное сообщение и нажатие inline-кнопки."
          },
          {
            "number": "17",
            "title": "IF: Is Callback Query?",
            "text": "Отправляет нажатие в разбор действия, а сообщение — в ветку поиска состояния."
          },
          {
            "number": "18",
            "title": "Code: Parse Callback",
            "text": "Извлекает действие, ID черновика, чата, сообщения и callback-запроса."
          },
          {
            "number": "19",
            "title": "Switch: Action Router",
            "text": "Направляет нажатие в одну из трёх веток: одобрение, правка, отклонение."
          },
          {
            "number": "20",
            "title": "Google Sheets: Get Draft (Approve)",
            "text": "Находит одобренный редактором черновик по ID."
          },
          {
            "number": "21",
            "title": "HTTP Request: Generate Image TZ",
            "text": "GPT-4o готовит текстовое ТЗ дизайнеру и англоязычный промпт для изображения."
          },
          {
            "number": "22",
            "title": "Telegram: Send Image TZ",
            "text": "Отправляет редактору ТЗ и промпт в Telegram."
          },
          {
            "number": "23",
            "title": "Google Sheets: Update Approved",
            "text": "Меняет статус строки в Drafts на approved."
          },
          {
            "number": "24",
            "title": "Telegram: Answer Callback (Approve)",
            "text": "Подтверждает нажатие кнопки сообщением «Одобрено»."
          },
          {
            "number": "25",
            "title": "Telegram: Ask What to Change",
            "text": "Просит редактора написать замечания к посту."
          },
          {
            "number": "26",
            "title": "Google Sheets: Set Edit State",
            "text": "Ставит pending_edit, связывая следующий текстовый ответ с черновиком."
          },
          {
            "number": "27",
            "title": "Telegram: Answer Callback (Edit)",
            "text": "Подтверждает нажатие и предлагает написать правки."
          },
          {
            "number": "28",
            "title": "Telegram: Ask Reject Reason",
            "text": "Запрашивает причину отклонения материала."
          },
          {
            "number": "29",
            "title": "Google Sheets: Set Reject State",
            "text": "Ставит pending_reject: ожидается текст с причиной отклонения."
          },
          {
            "number": "30",
            "title": "Telegram: Answer Callback (Reject)",
            "text": "Подтверждает нажатие и предлагает написать причину."
          }
        ]
      },
      {
        "type": "news-nodes",
        "title": "C / Текстовые ответы",
        "text": "Определение состояния → новый черновик или фиксация отказа",
        "items": [
          {
            "number": "31",
            "title": "Google Sheets: Get User State",
            "text": "Ищет ожидающее действие в Drafts. В сохранённом экспорте запрос фильтрует только pending_edit."
          },
          {
            "number": "32",
            "title": "Code: Determine Context",
            "text": "По чату и состоянию определяет, что прислал редактор: правку или причину отказа."
          },
          {
            "number": "33",
            "title": "Switch: Edit or Reject?",
            "text": "Направляет edit_text на переписывание, reject_reason — на фиксацию отказа."
          },
          {
            "number": "34",
            "title": "Google Sheets: Get Draft for Edit",
            "text": "Находит исходный текст черновика по ID."
          },
          {
            "number": "35",
            "title": "HTTP Request: Rewrite Post",
            "text": "Передаёт GPT-4o текущий текст и замечание, сохраняя редакционные правила."
          },
          {
            "number": "36",
            "title": "Google Sheets: Update Rewritten",
            "text": "Записывает новую версию в ту же строку и возвращает pending_moderation."
          },
          {
            "number": "37",
            "title": "Telegram: Send Rewritten Post",
            "text": "Снова присылает черновик на проверку. Кнопка правок меняется на «Ещё правки»."
          },
          {
            "number": "38",
            "title": "Google Sheets: Update Rejected Status",
            "text": "Закрывает работу над материалом статусом rejected."
          },
          {
            "number": "39",
            "title": "Google Sheets: Log to Rejected",
            "text": "Записывает ID, причину и время отклонения в отдельный лист Rejected."
          },
          {
            "number": "40",
            "title": "Telegram: Confirm Rejection",
            "text": "Сообщает редактору, что материал отклонён, а причина сохранена."
          }
        ]
      }
    ]
  },
  {
    "id": "result",
    "menuLabel": "Результат и ограничения",
    "eyebrow": "06 / РЕЗУЛЬТАТ",
    "title": "Что передала редакции",
    "blocks": [
      {
        "type": "text",
        "text": "Редакция получила единый процесс: он готовит черновик и принимает правки, а решение о материале остаётся за человеком."
      },
      {
        "type": "news-cards",
        "tone": "result",
        "columns": 2,
        "items": [
          {
            "label": "РЕЗУЛЬТАТ",
            "title": "Процесс и инструкция",
            "text": "Я протестировала и передала решение в эксплуатацию. В экспорте 40 узлов и 9 заметок по настройке. Замеров экономии времени и стоимости не было."
          },
          {
            "label": "ГРАНИЦА",
            "title": "Редактор утверждает, бот готовит",
            "text": "Одобрение запускает подготовку текстового ТЗ для визуала. В сохранённом экспорте нет шага автоматической публикации и нет генерации самой картинки."
          }
        ]
      },
      {
        "type": "news-cards",
        "tone": "default",
        "columns": 1,
        "items": [
          {
            "title": "Что важно при чтении схемы",
            "text": "Схемы и экран бота реконструированы по сохранённому экспорту. Этот файл выключен и использует заглушки подключений. В ряде мест код ожидает данные из нескольких потоков, но их объединение в связях не показано. Запрос состояния читает только pending_edit, хотя логика предусматривает и pending_reject. Поэтому схемы описывают задуманное поведение; они не подтверждают запуск именно этой версии."
          }
        ]
      },
      {
        "type": "news-footer",
        "text": "IF NEWS  /  INVESTFUTURE  /  АВТОМАТИЗАЦИЯ РЕДАКЦИИ"
      }
    ]
  }
],
};
