# Векториум

Адаптивный MVP-сайт сервиса онлайн-репетиторов по математике и информатике для учеников 5-11 классов.

## Запуск

```bash
npm install
npm run dev
```

Откройте `http://localhost:3000`.

## Проверка

```bash
npm run lint
npm run build
```

## Telegram

Создайте `.env.local` по примеру `.env.example`:

```bash
TELEGRAM_BOT_TOKEN=
TELEGRAM_STUDENT_CHAT_ID=
TELEGRAM_TUTOR_CHAT_ID=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Если Telegram-переменные не заданы, приложение не падает. В development заявки выводятся в серверную консоль без публикации в клиентскую консоль.

## Где менять данные

- Цены: `src/data/prices.ts`
- Демонстрационные карточки преподавателей: `src/data/tutors.ts`
- FAQ: `src/data/faq.ts`
- Направления обучения: `src/data/subjects.ts`
- Контакты и реквизиты: `src/components/Footer.tsx` и юридические страницы в `src/app/privacy`, `src/app/consent`, `src/app/terms`
- Валидация форм: `src/lib/validation.ts`
- Формат Telegram-сообщений: `src/lib/telegram.ts`

## Страницы

- `/` — основной сценарий для родителей и учеников
- `/tutors` — отдельный сценарий для преподавателей
- `/thank-you` — страница после успешной отправки
- `/privacy`, `/consent`, `/terms` — шаблонные юридические страницы

Перед публикацией юридические документы и реквизиты нужно проверить и заполнить вместе с юристом или ответственным лицом.
