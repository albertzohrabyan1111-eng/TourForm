# Complete Your Tour Profile

**A responsive profile-completion form with client-side validation.**  
**Адаптивная форма заполнения профиля с проверкой данных на стороне браузера.**  
**Անձնական պրոֆիլի լրացման հարմարվողական ձև՝ տվյալների ստուգմամբ բրաուզերում։**

---

## 🇬🇧 English

### About the project

Complete Your Tour Profile is a front-end form designed to help users enter their profile and contact details in a consistent format.

### What problem does it solve?

Forms can receive incomplete or incorrectly formatted information: a missing name, an invalid email address, or a phone number that does not follow the expected format. This project checks the entered values in the browser before accepting the form as complete. It helps users notice mistakes and correct them immediately.

**Important:** this is currently a front-end validation demo. It does not send, store, or submit the entered information to a server.

### Features

- Required-field checks.
- First and last name validation — Latin letters only.
- Email format validation.
- Armenian phone number validation: `+374` followed by 8 digits.
- Passport format validation: 2 uppercase Latin letters followed by 6 digits (for example, `AD123456`).
- Description field length validation: 10–1000 characters.
- Live character counter for the description.
- Visual error highlighting and an information icon with a hint.
- Responsive layout for smaller screens.
- Form reset after all validation checks pass.

### Technologies

- HTML5
- CSS3
- JavaScript (ES6 syntax)

### Project structure

```text
project/
├── index.html
├── style.css
├── script.js
└── img/
    └── fon.jpg
```

The `img/fon.jpg` file is used as the page background. Add your own image at this path, or update the background URL in `style.css`.

### Run locally

1. Download or clone the project.
2. Keep `index.html`, `style.css`, and `script.js` in the same folder.
3. Add the background image at `img/fon.jpg` (or change its path in the CSS).
4. Open `index.html` in your browser.

No build tools or package installation are required.

### Validation rules

| Field | Rule |
|---|---|
| First name | Required; Latin letters only |
| Last name | Required; Latin letters only |
| Email | Required; must match the email pattern in `script.js` |
| Phone | Required; `+374` and exactly 8 digits |
| Passport details | Required; 2 uppercase Latin letters + 6 digits |
| Additional information | Required; from 10 to 1000 characters |

### Possible future improvements

- Connect the form to a backend or API.
- Add server-side validation.
- Improve email validation to support a wider range of valid addresses.
- Add clearer success and field-specific error messages.
- Add accessibility improvements, including explicit labels and keyboard-friendly error announcements.

---

## 🇷🇺 Русский

### О проекте

**Complete Your Tour Profile** — это front-end форма, предназначенная для заполнения личного профиля и контактных данных в едином формате.

### Какую проблему решает проект?

При заполнении форм пользователи могут случайно оставлять обязательные поля пустыми или вводить данные в неправильном формате: например, указывать некорректный email или телефон. Проект проверяет введённые данные прямо в браузере до того, как форма будет считаться заполненной. Это помогает быстрее находить ошибки и исправлять их.

**Важно:** сейчас это демонстрация клиентской валидации. Данные никуда не отправляются, не сохраняются и не передаются на сервер.

### Возможности

- Проверка обязательных полей.
- Проверка имени и фамилии — только латинские буквы.
- Проверка формата электронной почты.
- Проверка армянского номера телефона: `+374` и ещё 8 цифр.
- Проверка паспортных данных: 2 заглавные латинские буквы и 6 цифр (например, `AD123456`).
- Проверка дополнительной информации: от 10 до 1000 символов.
- Счётчик символов, обновляющийся при вводе текста.
- Подсветка ошибок и информационная иконка с подсказкой.
- Адаптация интерфейса под небольшие экраны.
- Очистка формы после успешного прохождения всех проверок.

### Используемые технологии

- HTML5
- CSS3
- JavaScript (синтаксис ES6)

### Структура проекта

```text
project/
├── index.html
├── style.css
├── script.js
└── img/
    └── fon.jpg
```

Файл `img/fon.jpg` используется как фоновое изображение страницы. Добавьте своё изображение по этому пути или измените путь к нему в `style.css`.

### Как запустить

1. Скачайте или клонируйте проект.
2. Убедитесь, что `index.html`, `style.css` и `script.js` находятся в одной папке.
3. Добавьте фоновое изображение `img/fon.jpg` или измените его путь в CSS.
4. Откройте `index.html` в браузере.

Сборка проекта и установка дополнительных пакетов не требуются.

### Правила проверки

| Поле | Правило |
|---|---|
| Имя | Обязательное; только латинские буквы |
| Фамилия | Обязательное; только латинские буквы |
| Email | Обязательное; должен соответствовать шаблону из `script.js` |
| Телефон | Обязательное; `+374` и ровно 8 цифр |
| Паспортные данные | Обязательное; 2 заглавные латинские буквы + 6 цифр |
| Дополнительная информация | Обязательное; от 10 до 1000 символов |

### Идеи для дальнейшего развития

- Подключить backend или API.
- Добавить проверку данных на сервере.
- Расширить проверку email, чтобы поддерживалось больше допустимых адресов.
- Добавить понятные сообщения об успешном заполнении и ошибки для каждого поля.
- Улучшить доступность: добавить корректные подписи полей и удобные для клавиатуры уведомления об ошибках.

---

## 🇦🇲 Հայերեն

### Նախագծի մասին

**Complete Your Tour Profile**-ը front-end ձև է, որը նախատեսված է անձնական պրոֆիլի և կապի տվյալները լրացնելու համար՝ սահմանված ձևաչափով։

### Ի՞նչ խնդիր է լուծում նախագիծը

Ձևաթղթերը լրացնելիս օգտատերերը կարող են մոռանալ պարտադիր դաշտերը կամ տվյալները մուտքագրել սխալ ձևաչափով․ օրինակ՝ սխալ էլեկտրոնային հասցե կամ հեռախոսահամար։ Նախագիծը ստուգում է մուտքագրված տվյալները անմիջապես բրաուզերում, որպեսզի օգտատերը կարողանա նկատել և ուղղել սխալները մինչև ձևը լրացված համարվի։

**Կարևոր է․** այս պահին նախագիծը միայն բրաուզերում աշխատող ստուգման ցուցադրություն է։ Տվյալները չեն ուղարկվում, չեն պահպանվում և չեն փոխանցվում սերվերին։

### Հնարավորություններ

- Պարտադիր դաշտերի ստուգում։
- Անվան և ազգանվան ստուգում՝ միայն լատինատառ տառեր։
- Էլեկտրոնային փոստի հասցեի ձևաչափի ստուգում։
- Հայաստանի հեռախոսահամարի ստուգում՝ `+374` և դրանից հետո 8 թվանշան։
- Անձնագրային տվյալների ստուգում՝ 2 մեծատառ լատինական տառ և 6 թվանշան (օրինակ՝ `AD123456`)։
- Լրացուցիչ տեղեկության երկարության ստուգում՝ 10–1000 նիշ։
- Տեքստ մուտքագրելիս նիշերի քանակի ավտոմատ հաշվիչ։
- Սխալ դաշտերի տեսողական ընդգծում և հուշումով տեղեկատվական նշան։
- Հարմարեցվող դասավորություն փոքր էկրանների համար։
- Բոլոր ստուգումները հաջող անցնելուց հետո ձևի մաքրում։

### Օգտագործված տեխնոլոգիաներ

- HTML5
- CSS3
- JavaScript (ES6 շարահյուսություն)

### Նախագծի կառուցվածքը

```text
project/
├── index.html
├── style.css
├── script.js
└── img/
    └── fon.jpg
```

`img/fon.jpg` ֆայլն օգտագործվում է որպես էջի ֆոնային նկար։ Տեղադրեք ձեր նկարը նշված հասցեում կամ փոխեք դրա ճանապարհը `style.css` ֆայլում։

### Ինչպե՞ս գործարկել

1. Ներբեռնեք կամ կլոնավորեք նախագիծը։
2. Համոզվեք, որ `index.html`, `style.css` և `script.js` ֆայլերը նույն պանակում են։
3. Ավելացրեք ֆոնային նկարը՝ `img/fon.jpg` հասցեում, կամ փոխեք դրա ճանապարհը CSS-ում։
4. Բացեք `index.html` ֆայլը բրաուզերում։

Նախագիծը գործարկելու համար build գործիքներ կամ լրացուցիչ փաթեթներ տեղադրելու կարիք չկա։

### Ստուգման կանոններ

| Դաշտ | Կանոն |
|---|---|
| Անուն | Պարտադիր է․ միայն լատինատառ տառեր |
| Ազգանուն | Պարտադիր է․ միայն լատինատառ տառեր |
| Email | Պարտադիր է․ պետք է համապատասխանի `script.js`-ում նշված ձևաչափին |
| Հեռախոս | Պարտադիր է․ `+374` և ճիշտ 8 թվանշան |
| Անձնագրային տվյալներ | Պարտադիր է․ 2 մեծատառ լատինական տառ + 6 թվանշան |
| Լրացուցիչ տեղեկություն | Պարտադիր է․ 10–1000 նիշ |

### Հետագա զարգացման հնարավորություններ

- Միացնել ձևը backend-ին կամ API-ին։
- Ավելացնել տվյալների ստուգում սերվերի կողմից։
- Ընդլայնել email-ի ստուգումը՝ ավելի շատ վավեր հասցեներ ընդունելու համար։
- Ավելացնել լրացման հաջողության և յուրաքանչյուր դաշտի սխալի հստակ հաղորդագրություններ։
- Բարելավել հասանելիությունը՝ դաշտերին ճիշտ պիտակներ և ստեղնաշարով հարմար սխալների ծանուցումներ ավելացնելով։

---

## License

No license has been specified for this project yet.
