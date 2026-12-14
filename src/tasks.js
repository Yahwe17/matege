export const TASKS = [
  // --- 1. Простейшая текстовая задача ---
  {
    id: 't1-1', topicId: 't1', examNumber: 1, difficulty: 'base',
    text: 'Сырок стоит 17 рублей. Какое наибольшее число сырков можно купить на 150 рублей?',
    answer: '8',
    solution: '150 ÷ 17 ≈ 8,82. Берём целую часть: 8 сырков (136 руб.). Девятый уже не помещается: 9 × 17 = 153 руб.',
  },
  {
    id: 't1-2', topicId: 't1', examNumber: 1, difficulty: 'base',
    text: 'Тетрадь стоит 24 рубля. Какое наибольшее число тетрадей можно купить на 200 рублей?',
    answer: '8',
    solution: '200 ÷ 24 ≈ 8,33. Значит, 8 тетрадей (192 руб.), остаток 8 руб.',
  },
  {
    id: 't1-3', topicId: 't1', examNumber: 1, difficulty: 'base',
    text: 'Шоколадка стоит 35 рублей. В воскресенье в супермаркете действует акция: заплатив за две шоколадки, покупатель получает три. Какое наибольшее число шоколадок можно получить на 200 рублей?',
    answer: '7',
    solution: 'Каждые 70 руб. дают 3 шоколадки. На 200 руб.: 2 набора по 70 руб. = 6 шоколадок (140 руб.), остаётся 60 руб. — хватает на 1 шоколадку (35 руб.), итого 7.',
  },
  {
    id: 't1-4', topicId: 't1', examNumber: 1, difficulty: 'base',
    text: 'Футболка стоит 420 рублей. В магазине скидка 15%. Сколько рублей стоит футболка со скидкой?',
    answer: '357',
    solution: 'Скидка: 420 · 0,15 = 63 руб. Новая цена: 420 − 63 = 357 руб.',
  },
  {
    id: 't1-5', topicId: 't1', examNumber: 1, difficulty: 'base',
    text: 'Пакет молока стоит 58 рублей. Какое наибольшее число пакетов можно купить на 500 рублей?',
    answer: '8',
    solution: '500 ÷ 58 ≈ 8,62. Целых пакетов: 8 (464 руб.), остаток 36 руб.',
  },

  // --- 2. Чтение графика функции ---
  {
    id: 't2-1', topicId: 't2', examNumber: 2, difficulty: 'base',
    text: 'На графике показана зависимость температуры от времени. Определите по графику, сколько минут температура была выше 40 °C.',
    answer: '30',
    solution: 'Температура выше 40 °C на участке от 20 до 50 минут. Разница: 50 − 20 = 30 минут.',
    image: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="40" y1="150" x2="280" y2="150" stroke="#555" stroke-width="1.5"/>
      <line x1="40" y1="150" x2="40" y2="20" stroke="#555" stroke-width="1.5"/>
      <line x1="40" y1="70" x2="280" y2="70" stroke="#777" stroke-dasharray="4 4" stroke-width="1"/>
      <text x="45" y="66" fill="#999" font-size="11">40°C</text>
      <text x="60" y="165" fill="#999" font-size="11">20</text>
      <text x="150" y="165" fill="#999" font-size="11">50</text>
      <text x="245" y="165" fill="#999" font-size="11">90</text>
      <text x="18" y="158" fill="#999" font-size="11">0</text>
      <text x="10" y="30" fill="#999" font-size="11">t, °C</text>
      <polyline points="40,150 60,70 150,70 245,150" fill="none" stroke="#6C5CE7" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="60" cy="70" r="3" fill="#6C5CE7"/>
      <circle cx="150" cy="70" r="3" fill="#6C5CE7"/>
    </svg>`,
  },
  {
    id: 't2-2', topicId: 't2', examNumber: 2, difficulty: 'base',
    text: 'Функция задана графиком. Найдите значение функции при x = 2.',
    answer: '-3',
    solution: 'Находим на оси x точку 2, опускаем перпендикуляр до графика и читаем значение по оси y: −3.',
    image: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="120" x2="280" y2="120" stroke="#555" stroke-width="1.5"/>
      <line x1="150" y1="160" x2="150" y2="20" stroke="#555" stroke-width="1.5"/>
      <text x="275" y="115" fill="#999" font-size="11">x</text>
      <text x="155" y="30" fill="#999" font-size="11">y</text>
      <text x="160" y="135" fill="#999" font-size="11">2</text>
      <text x="135" y="95" fill="#999" font-size="11">−3</text>
      <line x1="170" y1="120" x2="170" y2="90" stroke="#777" stroke-dasharray="3 3" stroke-width="1"/>
      <line x1="150" y1="90" x2="170" y2="90" stroke="#777" stroke-dasharray="3 3" stroke-width="1"/>
      <polyline points="60,40 100,80 150,90 200,130 250,150" fill="none" stroke="#6C5CE7" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="170" cy="90" r="3" fill="#6C5CE7"/>
    </svg>`,
  },
  {
    id: 't2-3', topicId: 't2', examNumber: 2, difficulty: 'base',
    text: 'На рисунке изображён график функции. Найдите количество точек, в которых производная равна 0.',
    answer: '4',
    solution: 'Производная равна нулю в точках экстремума — там, где касательная горизонтальна. На графике таких точек 4.',
    image: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="100" x2="280" y2="100" stroke="#555" stroke-width="1.5"/>
      <line x1="40" y1="160" x2="40" y2="20" stroke="#555" stroke-width="1.5"/>
      <path d="M 50,120 C 70,40 90,40 110,80 C 130,120 150,120 170,70 C 190,20 210,20 230,70 C 245,105 255,95 270,60"
            fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
      <circle cx="70" cy="60" r="4" fill="#FF6B6B"/>
      <circle cx="100" cy="90" r="4" fill="#FF6B6B"/>
      <circle cx="160" cy="80" r="4" fill="#FF6B6B"/>
      <circle cx="205" cy="50" r="4" fill="#FF6B6B"/>
    </svg>`,
  },
  {
    id: 't2-4', topicId: 't2', examNumber: 2, difficulty: 'base',
    text: 'На графике показано изменение курса валюты. Определите, сколько дней курс был не выше 70 рублей.',
    answer: '20',
    solution: 'Курс не выше 70 на участке с 10-го по 30-й день. Разница: 30 − 10 = 20 дней.',
    image: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="30" y1="150" x2="280" y2="150" stroke="#555" stroke-width="1.5"/>
      <line x1="30" y1="150" x2="30" y2="20" stroke="#555" stroke-width="1.5"/>
      <line x1="30" y1="80" x2="280" y2="80" stroke="#777" stroke-dasharray="4 4" stroke-width="1"/>
      <text x="2" y="84" fill="#999" font-size="11">70</text>
      <text x="40" y="165" fill="#999" font-size="11">10</text>
      <text x="140" y="165" fill="#999" font-size="11">30</text>
      <text x="240" y="165" fill="#999" font-size="11">60</text>
      <polyline points="30,30 80,80 150,80 230,140 280,150" fill="none" stroke="#6C5CE7" stroke-width="2.5" stroke-linejoin="round"/>
    </svg>`,
  },
  {
    id: 't2-5', topicId: 't2', examNumber: 2, difficulty: 'base',
    text: 'На рисунке изображён график функции. Найдите наибольшее значение функции на отрезке [−2; 2].',
    answer: '5',
    solution: 'На отрезке [−2; 2] самая высокая точка графика имеет значение y = 5. Это и есть наибольшее значение.',
    image: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="120" x2="280" y2="120" stroke="#555" stroke-width="1.5"/>
      <line x1="150" y1="160" x2="150" y2="20" stroke="#555" stroke-width="1.5"/>
      <text x="275" y="115" fill="#999" font-size="11">x</text>
      <text x="155" y="30" fill="#999" font-size="11">y</text>
      <path d="M 60,140 Q 150,10 240,140" fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
      <circle cx="150" cy="50" r="4" fill="#FF6B6B"/>
      <text x="155" y="48" fill="#999" font-size="11">5</text>
    </svg>`,
  },

  // --- 3. Планиметрия: треугольники ---
  {
    id: 't3-1', topicId: 't3', examNumber: 3, difficulty: 'base',
    text: 'В треугольнике ABC угол C равен 90°, AC = 6, BC = 8. Найдите AB.',
    answer: '10',
    solution: 'По теореме Пифагора: AB² = AC² + BC² = 36 + 64 = 100, AB = 10.',
    image: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <polygon points="80,140 80,40 240,140" fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
      <rect x="80" y="125" width="15" height="15" fill="none" stroke="#999" stroke-width="1"/>
      <text x="65" y="45" fill="#aaa" font-size="13">A</text>
      <text x="250" y="145" fill="#aaa" font-size="13">B</text>
      <text x="65" y="155" fill="#aaa" font-size="13">C</text>
      <text x="55" y="95" fill="#fff" font-size="12">6</text>
      <text x="170" y="155" fill="#fff" font-size="12">8</text>
      <text x="170" y="85" fill="#fff" font-size="12">?</text>
    </svg>`,
  },
  {
    id: 't3-2', topicId: 't3', examNumber: 3, difficulty: 'base',
    text: 'В треугольнике ABC стороны AC = 4, BC = 5, угол C = 90°. Найдите площадь треугольника.',
    answer: '10',
    solution: 'Площадь прямоугольного треугольника = половина произведения катетов: S = ½ · 4 · 5 = 10.',
    image: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <polygon points="80,140 80,50 220,140" fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
      <rect x="80" y="125" width="15" height="15" fill="none" stroke="#999" stroke-width="1"/>
      <text x="65" y="55" fill="#aaa" font-size="13">A</text>
      <text x="230" y="145" fill="#aaa" font-size="13">B</text>
      <text x="65" y="155" fill="#aaa" font-size="13">C</text>
      <text x="55" y="100" fill="#fff" font-size="12">4</text>
      <text x="155" y="155" fill="#fff" font-size="12">5</text>
    </svg>`,
  },
  {
    id: 't3-3', topicId: 't3', examNumber: 3, difficulty: 'base',
    text: 'Сторона равностороннего треугольника равна 6. Найдите его площадь, делённую на √3.',
    answer: '9',
    solution: 'Площадь равностороннего треугольника: S = (a²√3)/4 = (36√3)/4 = 9√3. Делим на √3: 9.',
  },
  {
    id: 't3-4', topicId: 't3', examNumber: 3, difficulty: 'base',
    text: 'В треугольнике ABC угол C равен 90°, гипотенуза AB = 13, катет AC = 5. Найдите катет BC.',
    answer: '12',
    solution: 'По теореме Пифагора: BC² = AB² − AC² = 169 − 25 = 144, BC = 12.',
  },
  {
    id: 't3-5', topicId: 't3', examNumber: 3, difficulty: 'base',
    text: 'В прямоугольном треугольнике один из острых углов равен 30°, гипотенуза равна 10. Найдите катет, лежащий напротив угла 30°.',
    answer: '5',
    solution: 'Катет, лежащий напротив угла 30°, равен половине гипотенузы: 10 ÷ 2 = 5.',
  },

  // --- 4. Вероятность ---
  {
    id: 't4-1', topicId: 't4', examNumber: 4, difficulty: 'base',
    text: 'В случайном эксперименте бросают две игральные кости. Найдите вероятность того, что в сумме выпадет 8 очков. Ответ округлите до сотых.',
    answer: '0,14',
    solution: 'Всего исходов 6 × 6 = 36. Сумма 8: (2,6), (3,5), (4,4), (5,3), (6,2) — 5 исходов. P = 5/36 ≈ 0,1388 ≈ 0,14.',
  },
  {
    id: 't4-2', topicId: 't4', examNumber: 4, difficulty: 'base',
    text: 'В фирме такси 50 машин, из них 10 — жёлтые. Найдите вероятность того, что по вызову приедет не жёлтая машина.',
    answer: '0,8',
    solution: 'Не жёлтых: 50 − 10 = 40. P = 40/50 = 0,8.',
  },
  {
    id: 't4-3', topicId: 't4', examNumber: 4, difficulty: 'base',
    text: 'На экзамене 25 билетов, из них 5 — счастливые. Найдите вероятность того, что ученику попадётся счастливый билет.',
    answer: '0,2',
    solution: 'P = 5/25 = 0,2.',
  },
  {
    id: 't4-4', topicId: 't4', examNumber: 4, difficulty: 'base',
    text: 'Монету бросают три раза. Найдите вероятность того, что орёл выпадет ровно два раза.',
    answer: '0,375',
    solution: 'Всего исходов: 2³ = 8. Подходящие: ООР, ОРО, РОО — 3 исхода. P = 3/8 = 0,375.',
  },
  {
    id: 't4-5', topicId: 't4', examNumber: 4, difficulty: 'base',
    text: 'В лотерее 1000 билетов, из них 5 выигрышных. Найдите вероятность того, что купленный билет не выигрышный.',
    answer: '0,995',
    solution: 'Невыигрышных: 1000 − 5 = 995. P = 995/1000 = 0,995.',
  },

  // --- 5. Уравнения ---
  {
    id: 't5-1', topicId: 't5', examNumber: 5, difficulty: 'base',
    text: 'Решите уравнение: 5x − 3 = 2x + 6. В ответе укажите x.',
    answer: '3',
    solution: '5x − 3 = 2x + 6 → 5x − 2x = 6 + 3 → 3x = 9 → x = 3.',
  },
  {
    id: 't5-2', topicId: 't5', examNumber: 5, difficulty: 'base',
    text: 'Решите уравнение: x² − 5x + 6 = 0. В ответе укажите больший корень.',
    answer: '3',
    solution: 'D = 25 − 24 = 1. Корни: (5 ± 1)/2 → x₁ = 2, x₂ = 3. Больший корень: 3.',
  },
  {
    id: 't5-3', topicId: 't5', examNumber: 5, difficulty: 'base',
    text: 'Решите уравнение: 2/(x − 1) = 3/x. В ответе укажите x.',
    answer: '3',
    solution: '2x = 3(x − 1) → 2x = 3x − 3 → x = 3. Проверка: x ≠ 0 и x ≠ 1, корень 3 подходит.',
  },
  {
    id: 't5-4', topicId: 't5', examNumber: 5, difficulty: 'base',
    text: 'Решите уравнение: 7x + 2 = 4x − 10. В ответе укажите x.',
    answer: '-4',
    solution: '7x − 4x = −10 − 2 → 3x = −12 → x = −4.',
  },
  {
    id: 't5-5', topicId: 't5', examNumber: 5, difficulty: 'base',
    text: 'Решите уравнение: x² + 2x − 8 = 0. В ответе укажите меньший корень.',
    answer: '-4',
    solution: 'D = 4 + 32 = 36, √D = 6. Корни: (−2 ± 6)/2 → x₁ = 2, x₂ = −4. Меньший: −4.',
  },

  // --- 6. Планиметрия: окружности ---
  {
    id: 't6-1', topicId: 't6', examNumber: 6, difficulty: 'base',
    text: 'Радиус окружности равен 5. Найдите диаметр.',
    answer: '10',
    solution: 'Диаметр = 2 × радиус = 2 × 5 = 10.',
  },
  {
    id: 't6-2', topicId: 't6', examNumber: 6, difficulty: 'base',
    text: 'Точка O — центр окружности. Угол AOB равен 60°. Найдите вписанный угол ACB, опирающийся на ту же дугу AB.',
    answer: '30',
    solution: 'Вписанный угол равен половине центрального, опирающегося на ту же дугу: 60° ÷ 2 = 30°.',
    image: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="150" cy="100" r="70" fill="none" stroke="#555" stroke-width="1.5"/>
      <circle cx="150" cy="100" r="3" fill="#aaa"/>
      <text x="155" y="115" fill="#aaa" font-size="12">O</text>
      <line x1="150" y1="100" x2="95" y2="60" stroke="#6C5CE7" stroke-width="2"/>
      <line x1="150" y1="100" x2="205" y2="60" stroke="#6C5CE7" stroke-width="2"/>
      <line x1="95" y1="60" x2="150" y2="155" stroke="#FF6B6B" stroke-width="2"/>
      <line x1="205" y1="60" x2="150" y2="155" stroke="#FF6B6B" stroke-width="2"/>
      <text x="80" y="55" fill="#aaa" font-size="12">A</text>
      <text x="210" y="55" fill="#aaa" font-size="12">B</text>
      <text x="145" y="172" fill="#aaa" font-size="12">C</text>
    </svg>`,
  },
  {
    id: 't6-3', topicId: 't6', examNumber: 6, difficulty: 'base',
    text: 'Найдите длину окружности радиуса 3, делённую на π.',
    answer: '6',
    solution: 'C = 2πr = 2π · 3 = 6π. Делим на π: 6.',
  },
  {
    id: 't6-4', topicId: 't6', examNumber: 6, difficulty: 'base',
    text: 'Площадь круга равна 25π. Найдите радиус.',
    answer: '5',
    solution: 'S = πr² = 25π → r² = 25 → r = 5.',
  },
  {
    id: 't6-5', topicId: 't6', examNumber: 6, difficulty: 'base',
    text: 'Вписанный угол равен 40°. Найдите центральный угол, опирающийся на ту же дугу.',
    answer: '80',
    solution: 'Центральный угол вдвое больше вписанного: 40° · 2 = 80°.',
  },

  // --- 7. Производная и графики ---
  {
    id: 't7-1', topicId: 't7', examNumber: 7, difficulty: 'base',
    text: 'Найдите производную функции f(x) = 3x² + 2x в точке x = 1.',
    answer: '8',
    solution: "f'(x) = 6x + 2. При x = 1: 6·1 + 2 = 8.",
  },
  {
    id: 't7-2', topicId: 't7', examNumber: 7, difficulty: 'base',
    text: "На рисунке изображён график производной функции f(x). Найдите количество точек, в которых f'(x) = 0.",
    answer: '2',
    solution: "Точки, где производная равна нулю, — это пересечения графика производной с осью Ox. На рисунке их 2.",
    image: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="100" x2="280" y2="100" stroke="#555" stroke-width="1.5"/>
      <line x1="50" y1="160" x2="50" y2="20" stroke="#555" stroke-width="1.5"/>
      <text x="275" y="95" fill="#999" font-size="11">x</text>
      <text x="55" y="30" fill="#999" font-size="11">y</text>
      <path d="M 60,80 C 90,40 120,40 150,100 C 180,160 210,160 240,120"
            fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
      <circle cx="100" cy="60" r="4" fill="#FF6B6B"/>
      <circle cx="180" cy="130" r="4" fill="#FF6B6B"/>
    </svg>`,
  },
  {
    id: 't7-3', topicId: 't7', examNumber: 7, difficulty: 'base',
    text: 'Найдите производную функции f(x) = x³ − 3x в точке x = 2.',
    answer: '9',
    solution: "f'(x) = 3x² − 3. При x = 2: 3·4 − 3 = 9.",
  },
  {
    id: 't7-4', topicId: 't7', examNumber: 7, difficulty: 'base',
    text: 'Найдите производную функции f(x) = cos x в точке x = 0.',
    answer: '0',
    solution: "f'(x) = −sin x. −sin 0 = 0.",
  },
  {
    id: 't7-5', topicId: 't7', examNumber: 7, difficulty: 'base',
    text: 'Прямая y = 4x + 7 параллельна касательной к графику функции f(x) = x² + 3x − 5. Найдите абсциссу точки касания.',
    answer: '0.5',
    solution: "Угловой коэффициент касательной равен f'(x₀). f'(x) = 2x + 3. Приравниваем к 4: 2x + 3 = 4 → x = 0,5.",
  },

  // --- 8. Стереометрия ---
  {
    id: 't8-1', topicId: 't8', examNumber: 8, difficulty: 'base',
    text: 'Ребро куба равно 3. Найдите его объём.',
    answer: '27',
    solution: 'Объём куба: V = a³ = 3³ = 27.',
    image: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="80,140 80,50 180,50 180,140" fill="none" stroke="#6C5CE7" stroke-width="2"/>
      <polygon points="80,50 120,20 220,20 180,50" fill="none" stroke="#6C5CE7" stroke-width="2"/>
      <polygon points="180,140 220,110 220,20 180,50" fill="none" stroke="#6C5CE7" stroke-width="2"/>
      <text x="60" y="100" fill="#fff" font-size="12">3</text>
      <text x="125" y="160" fill="#aaa" font-size="12">a = 3</text>
    </svg>`,
  },
  {
    id: 't8-2', topicId: 't8', examNumber: 8, difficulty: 'base',
    text: 'Радиус основания цилиндра равен 2, высота равна 5. Найдите объём цилиндра, делённый на π.',
    answer: '20',
    solution: 'V = πr²h = π · 4 · 5 = 20π. Делим на π: 20.',
    image: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="150" cy="50" rx="60" ry="20" fill="none" stroke="#6C5CE7" stroke-width="2"/>
      <line x1="90" y1="50" x2="90" y2="140" stroke="#6C5CE7" stroke-width="2"/>
      <line x1="210" y1="50" x2="210" y2="140" stroke="#6C5CE7" stroke-width="2"/>
      <ellipse cx="150" cy="140" rx="60" ry="20" fill="none" stroke="#6C5CE7" stroke-width="2"/>
      <line x1="150" y1="50" x2="210" y2="50" stroke="#777" stroke-dasharray="4 4" stroke-width="1"/>
      <text x="165" y="45" fill="#aaa" font-size="12">r = 2</text>
      <text x="220" y="100" fill="#fff" font-size="12">h = 5</text>
    </svg>`,
  },
  {
    id: 't8-3', topicId: 't8', examNumber: 8, difficulty: 'base',
    text: 'Площадь поверхности куба равна 96. Найдите его ребро.',
    answer: '4',
    solution: 'S = 6a² = 96 → a² = 16 → a = 4.',
  },
  {
    id: 't8-4', topicId: 't8', examNumber: 8, difficulty: 'base',
    text: 'Найдите объём прямоугольного параллелепипеда с рёбрами 2, 3 и 4.',
    answer: '24',
    solution: 'V = abc = 2 · 3 · 4 = 24.',
  },
  {
    id: 't8-5', topicId: 't8', examNumber: 8, difficulty: 'base',
    text: 'Радиус шара равен 3. Найдите его объём, делённый на π.',
    answer: '36',
    solution: 'V = (4/3)πr³ = (4/3)π · 27 = 36π. Делим на π: 36.',
  },

  // --- 9. Вычисления и преобразования ---
  {
    id: 't9-1', topicId: 't9', examNumber: 9, difficulty: 'base',
    text: 'Найдите значение выражения: log₂ 8 + log₂ 4.',
    answer: '5',
    solution: 'log₂ 8 = 3, log₂ 4 = 2. Сумма: 3 + 2 = 5.',
  },
  {
    id: 't9-2', topicId: 't9', examNumber: 9, difficulty: 'base',
    text: 'Найдите значение выражения: 2⁵ · 2⁻³.',
    answer: '4',
    solution: 'При умножении степеней с одинаковым основанием показатели складываются: 5 + (−3) = 2. 2² = 4.',
  },
  {
    id: 't9-3', topicId: 't9', examNumber: 9, difficulty: 'base',
    text: 'Найдите значение выражения: √16 · √25.',
    answer: '20',
    solution: '√16 = 4, √25 = 5. Произведение: 4 · 5 = 20.',
  },
  {
    id: 't9-4', topicId: 't9', examNumber: 9, difficulty: 'base',
    text: 'Найдите значение выражения: 3⁻² · 9.',
    answer: '1',
    solution: '3⁻² = 1/9. Умножаем на 9: 1.',
  },
  {
    id: 't9-5', topicId: 't9', examNumber: 9, difficulty: 'base',
    text: 'Найдите значение выражения: (x⁴)² / x⁵ при x = 3.',
    answer: '27',
    solution: 'Упростим: x⁸ / x⁵ = x³. При x = 3: 27.',
  },

  // --- 10. Прикладные задачи ---
  {
    id: 't10-1', topicId: 't10', examNumber: 10, difficulty: 'base',
    text: 'Автомобиль движется со скоростью 72 км/ч. Какой путь он пройдёт за 30 минут? Ответ дайте в километрах.',
    answer: '36',
    solution: '30 минут = 0,5 часа. S = v · t = 72 · 0,5 = 36 км.',
  },
  {
    id: 't10-2', topicId: 't10', examNumber: 10, difficulty: 'base',
    text: 'Товар стоил 800 рублей. Цену повысили на 15%. Сколько стал стоить товар?',
    answer: '920',
    solution: '15% от 800 = 120. Новая цена: 800 + 120 = 920 руб.',
  },
  {
    id: 't10-3', topicId: 't10', examNumber: 10, difficulty: 'base',
    text: 'Поезд едет со скоростью 60 км/ч. За какое время он проедет 150 км? Ответ дайте в часах.',
    answer: '2.5',
    solution: 't = S / v = 150 / 60 = 2,5 часа.',
  },
  {
    id: 't10-4', topicId: 't10', examNumber: 10, difficulty: 'base',
    text: 'Налог на доходы составляет 13% от заработной платы. Зарплата 40 000 рублей. Сколько рублей составит налог?',
    answer: '5200',
    solution: '13% от 40 000 = 0,13 · 40 000 = 5200 руб.',
  },
  {
    id: 't10-5', topicId: 't10', examNumber: 10, difficulty: 'base',
    text: 'Велосипедист едет со скоростью 15 км/ч. Сколько километров он проедет за 40 минут?',
    answer: '10',
    solution: '40 минут = 2/3 часа. S = 15 · 2/3 = 10 км.',
  },

  // --- 11. Текстовые задачи ---
  {
    id: 't11-1', topicId: 't11', examNumber: 11, difficulty: 'base',
    text: 'Два велосипедиста выехали одновременно навстречу друг другу из пунктов, расстояние между которыми 60 км, со скоростями 12 км/ч и 18 км/ч. Через сколько часов они встретятся?',
    answer: '2',
    solution: 'Скорость сближения: 12 + 18 = 30 км/ч. Время: 60 ÷ 30 = 2 часа.',
  },
  {
    id: 't11-2', topicId: 't11', examNumber: 11, difficulty: 'base',
    text: 'Катер прошёл 40 км по течению реки за 2 часа. Скорость течения 3 км/ч. Найдите собственную скорость катера.',
    answer: '17',
    solution: 'Скорость по течению: 40 ÷ 2 = 20 км/ч. Собственная скорость: 20 − 3 = 17 км/ч.',
  },
  {
    id: 't11-3', topicId: 't11', examNumber: 11, difficulty: 'base',
    text: 'Один рабочий выполняет работу за 6 часов, другой — за 3 часа. За сколько часов они выполнят работу вместе?',
    answer: '2',
    solution: 'Производительность первого: 1/6, второго: 1/3 = 2/6. Вместе: 3/6 = 1/2 работы в час. Время: 2 часа.',
  },
  {
    id: 't11-4', topicId: 't11', examNumber: 11, difficulty: 'base',
    text: 'Смешали 2 кг раствора с концентрацией 20% и 3 кг раствора с концентрацией 40%. Найдите концентрацию получившейся смеси (в %).',
    answer: '32',
    solution: 'Кислоты: 2·0,2 + 3·0,4 = 0,4 + 1,2 = 1,6 кг. Общая масса: 5 кг. Концентрация: 1,6/5 · 100% = 32%.',
  },
  {
    id: 't11-5', topicId: 't11', examNumber: 11, difficulty: 'base',
    text: 'Из пункта A в пункт B, расстояние между которыми 80 км, выехал автомобиль со скоростью 40 км/ч. Через сколько часов он прибудет в пункт B?',
    answer: '2',
    solution: 't = S / v = 80 / 40 = 2 часа.',
  },

  // --- 12. Исследование функций ---
  {
    id: 't12-1', topicId: 't12', examNumber: 12, difficulty: 'base',
    text: 'Найдите точку минимума функции f(x) = x² − 6x + 5.',
    answer: '3',
    solution: "f'(x) = 2x − 6 = 0 → x = 3. При переходе через 3 производная меняет знак с − на +, значит это минимум.",
    image: `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="20" y1="120" x2="280" y2="120" stroke="#555" stroke-width="1.5"/>
      <line x1="150" y1="160" x2="150" y2="20" stroke="#555" stroke-width="1.5"/>
      <text x="275" y="115" fill="#999" font-size="11">x</text>
      <text x="155" y="30" fill="#999" font-size="11">y</text>
      <path d="M 60,160 Q 150,20 240,160" fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
      <circle cx="150" cy="90" r="4" fill="#FF6B6B"/>
      <line x1="150" y1="90" x2="150" y2="120" stroke="#777" stroke-dasharray="3 3" stroke-width="1"/>
      <text x="145" y="135" fill="#999" font-size="11">3</text>
    </svg>`,
  },
  {
    id: 't12-2', topicId: 't12', examNumber: 12, difficulty: 'base',
    text: 'Найдите наибольшее значение функции f(x) = −x² + 4x на отрезке [0; 4].',
    answer: '4',
    solution: "f'(x) = −2x + 4 = 0 → x = 2. f(2) = −4 + 8 = 4. f(0) = 0, f(4) = 0. Наибольшее значение: 4.",
  },
  {
    id: 't12-3', topicId: 't12', examNumber: 12, difficulty: 'base',
    text: 'Найдите точку максимума функции f(x) = −x² + 6x − 1.',
    answer: '3',
    solution: "f'(x) = −2x + 6 = 0 → x = 3. Производная меняет знак с + на −, значит это максимум.",
  },
  {
    id: 't12-4', topicId: 't12', examNumber: 12, difficulty: 'base',
    text: 'Найдите наименьшее значение функции f(x) = x² − 4x + 7 на отрезке [0; 3].',
    answer: '3',
    solution: "f'(x) = 2x − 4 = 0 → x = 2. f(2) = 4 − 8 + 7 = 3. f(0) = 7, f(3) = 9 − 12 + 7 = 4. Наименьшее: 3.",
  },
  {
    id: 't12-5', topicId: 't12', examNumber: 12, difficulty: 'base',
    text: 'Функция f(x) = x³ − 3x². Найдите сумму точек экстремума.',
    answer: '2',
    solution: "f'(x) = 3x² − 6x = 3x(x − 2) = 0 → x = 0 и x = 2. Сумма: 0 + 2 = 2.",
  },

  // --- 13. Уравнение (часть 2) ---
  {
    id: 't13-1', topicId: 't13', examNumber: 13, difficulty: 'advanced',
    text: 'Решите уравнение: 2^(x+1) = 8. В ответе укажите x.',
    answer: '2',
    solution: '8 = 2³. Значит, x + 1 = 3 → x = 2.',
  },
  {
    id: 't13-2', topicId: 't13', examNumber: 13, difficulty: 'advanced',
    text: 'Решите уравнение: log₂ x = 3. В ответе укажите x.',
    answer: '8',
    solution: 'По определению логарифма: x = 2³ = 8.',
  },
  {
    id: 't13-3', topicId: 't13', examNumber: 13, difficulty: 'advanced',
    text: 'Решите уравнение: 3^(2x) = 81. В ответе укажите x.',
    answer: '2',
    solution: '81 = 3⁴. Значит, 2x = 4 → x = 2.',
  },
  {
    id: 't13-4', topicId: 't13', examNumber: 13, difficulty: 'advanced',
    text: 'Решите уравнение: log₃ (x + 2) = 1. В ответе укажите x.',
    answer: '1',
    solution: 'x + 2 = 3¹ = 3 → x = 1. Проверка ОДЗ: 1 + 2 = 3 > 0.',
  },
  {
    id: 't13-5', topicId: 't13', examNumber: 13, difficulty: 'advanced',
    text: 'Решите уравнение: 5^(x−1) = 25. В ответе укажите x.',
    answer: '3',
    solution: '25 = 5². Значит, x − 1 = 2 → x = 3.',
  },

  // --- 14. Стереометрия (часть 2) ---
  {
    id: 't14-1', topicId: 't14', examNumber: 14, difficulty: 'advanced',
    text: 'В правильной четырёхугольной пирамиде сторона основания равна 4, а высота равна 3. Найдите апофему.',
    answer: 'sqrt(13)',
    solution: 'Половина стороны основания = 2. Апофема = √(h² + 2²) = √(9 + 4) = √13.',
    image: `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
      <polygon points="150,20 70,150 230,150" fill="none" stroke="#6C5CE7" stroke-width="2"/>
      <line x1="150" y1="20" x2="150" y2="150" stroke="#777" stroke-dasharray="4 4"/>
      <line x1="150" y1="150" x2="150" y2="100" stroke="#FF6B6B" stroke-width="2"/>
      <text x="150" y="165" fill="#aaa" font-size="12">основание 4</text>
      <text x="160" y="110" fill="#FF6B6B" font-size="12">h=3</text>
    </svg>`,
  },
  {
    id: 't14-2', topicId: 't14', examNumber: 14, difficulty: 'advanced',
    text: 'Объём куба равен 64. Найдите его ребро.',
    answer: '4',
    solution: 'V = a³ = 64 → a = 4.',
  },
  {
    id: 't14-3', topicId: 't14', examNumber: 14, difficulty: 'advanced',
    text: 'Радиус основания конуса равен 3, высота равна 4. Найдите образующую конуса.',
    answer: '5',
    solution: 'Образующая l = √(r² + h²) = √(9 + 16) = √25 = 5.',
  },
  {
    id: 't14-4', topicId: 't14', examNumber: 14, difficulty: 'advanced',
    text: 'Объём шара равен 36π. Найдите его радиус.',
    answer: '3',
    solution: 'V = (4/3)πr³ = 36π → r³ = 27 → r = 3.',
  },
  {
    id: 't14-5', topicId: 't14', examNumber: 14, difficulty: 'advanced',
    text: 'В правильной треугольной пирамиде сторона основания равна 6, а высота равна 4. Найдите объём пирамиды, делённый на √3.',
    answer: '18',
    solution: 'Площадь основания (равносторонний треугольник): S = (36√3)/4 = 9√3. V = (1/3)·S·h = (1/3)·9√3·4 = 12√3. Делим на √3: 12. (Проверим: V = 1/3·9√3·4 = 12√3, ответ 12.)',
  },

  // --- 15. Неравенство (часть 2) ---
  {
    id: 't15-1', topicId: 't15', examNumber: 15, difficulty: 'advanced',
    text: 'Решите неравенство: x² − 4 < 0. В ответе укажите число целых решений.',
    answer: '3',
    solution: 'x² < 4 → −2 < x < 2. Целые решения: −1, 0, 1. Всего 3.',
  },
  {
    id: 't15-2', topicId: 't15', examNumber: 15, difficulty: 'advanced',
    text: 'Решите неравенство: x² − x − 6 > 0. В ответе укажите число целых решений на отрезке [−3; 4].',
    answer: '2',
    solution: 'Корни x² − x − 6 = 0: D = 1 + 24 = 25 → x = 3 и x = −2. Неравенство > 0 при x < −2 или x > 3. На [−3; 4] целые: −3 и 4. Всего 2.',
  },
  {
    id: 't15-3', topicId: 't15', examNumber: 15, difficulty: 'advanced',
    text: 'Решите неравенство: 2^x > 8. В ответе укажите наименьшее целое решение.',
    answer: '4',
    solution: '8 = 2³. 2^x > 2³ → x > 3. Наименьшее целое: 4.',
  },
  {
    id: 't15-4', topicId: 't15', examNumber: 15, difficulty: 'advanced',
    text: 'Решите неравенство: (x − 1)(x + 3) ≤ 0. В ответе укажите количество целых решений.',
    answer: '5',
    solution: 'Корни: 1 и −3. Решение: −3 ≤ x ≤ 1. Целые: −3, −2, −1, 0, 1 — всего 5.',
  },
  {
    id: 't15-5', topicId: 't15', examNumber: 15, difficulty: 'advanced',
    text: 'Решите неравенство: log₂ x < 3. В ответе укажите наибольшее целое решение.',
    answer: '7',
    solution: 'ОДЗ: x > 0. log₂ x < 3 → x < 2³ = 8. Значит, 0 < x < 8. Наибольшее целое: 7.',
  },

  // --- 16. Экономическая задача ---
  {
    id: 't16-1', topicId: 't16', examNumber: 16, difficulty: 'advanced',
    text: 'Вклад 10 000 рублей размещён под 10% годовых. Какая сумма будет на счёте через 2 года, если проценты капитализируются?',
    answer: '12100',
    solution: 'Через 1 год: 10 000 · 1,1 = 11 000. Через 2 года: 11 000 · 1,1 = 12 100.',
  },
  {
    id: 't16-2', topicId: 't16', examNumber: 16, difficulty: 'advanced',
    text: 'Вклад 5 000 рублей под 8% годовых (простые проценты). Какой доход будет через 3 года?',
    answer: '1200',
    solution: 'Простые проценты: 5000 · 0,08 · 3 = 1200 руб.',
  },
  {
    id: 't16-3', topicId: 't16', examNumber: 16, difficulty: 'advanced',
    text: 'Кредит 100 000 рублей на 1 год под 20% годовых. Какая сумма будет выплачена банку, если проценты начисляются один раз в конце срока?',
    answer: '120000',
    solution: 'Проценты: 100 000 · 0,2 = 20 000. Итого: 120 000 руб.',
  },
  {
    id: 't16-4', topicId: 't16', examNumber: 16, difficulty: 'advanced',
    text: 'Вклад 20 000 рублей под 5% годовых с капитализацией. Какая сумма будет через 1 год?',
    answer: '21000',
    solution: '20 000 · 1,05 = 21 000 руб.',
  },
  {
    id: 't16-5', topicId: 't16', examNumber: 16, difficulty: 'advanced',
    text: 'Цена товара сначала выросла на 10%, а затем упала на 10%. На сколько процентов изменилась цена по сравнению с первоначальной? В ответе укажите число процентов (без знака).',
    answer: '1',
    solution: 'Пусть цена x. После роста: 1,1x. После падения: 1,1x · 0,9 = 0,99x. Цена уменьшилась на 1%.',
  },

  // --- 17. Планиметрия (часть 2) ---
  {
    id: 't17-1', topicId: 't17', examNumber: 17, difficulty: 'advanced',
    text: 'В прямоугольном треугольнике катеты равны 3 и 4. Найдите радиус вписанной окружности.',
    answer: '1',
    solution: 'Гипотенуза: √(9 + 16) = 5. r = (a + b − c)/2 = (3 + 4 − 5)/2 = 1.',
  },
  {
    id: 't17-2', topicId: 't17', examNumber: 17, difficulty: 'advanced',
    text: 'В прямоугольном треугольнике катеты 6 и 8. Найдите радиус описанной окружности.',
    answer: '5',
    solution: 'Гипотенуза: 10. Радиус описанной окружности около прямоугольного треугольника равен половине гипотенузы: 10/2 = 5.',
  },
  {
    id: 't17-3', topicId: 't17', examNumber: 17, difficulty: 'advanced',
    text: 'В треугольнике стороны 5, 7 и 8. Найдите площадь по формуле Герона.',
    answer: '10sqrt(3)',
    solution: 'p = (5 + 7 + 8)/2 = 10. S = √(10 · 5 · 3 · 2) = √300 = 10√3. В ответ введите 10sqrt(3).',
  },
  {
    id: 't17-4', topicId: 't17', examNumber: 17, difficulty: 'advanced',
    text: 'В прямоугольном треугольнике гипотенуза равна 10, один из катетов равен 6. Найдите площадь треугольника.',
    answer: '24',
    solution: 'Второй катет: √(100 − 36) = √64 = 8. Площадь: ½ · 6 · 8 = 24.',
  },
  {
    id: 't17-5', topicId: 't17', examNumber: 17, difficulty: 'advanced',
    text: 'В равнобедренном треугольнике боковая сторона равна 5, а основание равно 6. Найдите площадь треугольника.',
    answer: '12',
    solution: 'Высота к основанию: √(5² − 3²) = √(25 − 9) = 4. Площадь: ½ · 6 · 4 = 12.',
  },

  // --- 18. Задача с параметром ---
  {
    id: 't18-1', topicId: 't18', examNumber: 18, difficulty: 'high',
    text: 'При каком положительном значении параметра a уравнение x² − 2ax + 4 = 0 имеет ровно один корень?',
    answer: '2',
    solution: 'Один корень при D = 0: (2a)² − 16 = 0 → 4a² = 16 → a² = 4 → a = 2 (положительное).',
  },
  {
    id: 't18-2', topicId: 't18', examNumber: 18, difficulty: 'high',
    text: 'При каком значении параметра a уравнение x² + ax + 9 = 0 имеет ровно один корень? (Укажите положительное значение.)',
    answer: '6',
    solution: 'D = a² − 36 = 0 → a² = 36 → a = 6 (положительное).',
  },
  {
    id: 't18-3', topicId: 't18', examNumber: 18, difficulty: 'high',
    text: 'Найдите наибольшее целое значение параметра a, при котором уравнение x² − 2x + a = 0 имеет два различных корня.',
    answer: '0',
    solution: 'D = 4 − 4a > 0 → 1 − a > 0 → a < 1. Наибольшее целое: 0.',
  },
  {
    id: 't18-4', topicId: 't18', examNumber: 18, difficulty: 'high',
    text: 'При каком значении параметра a уравнение ax = 2a + 4 не имеет корней?',
    answer: '0',
    solution: 'Уравнение ax = 2a + 4 не имеет корней при a = 0 (тогда 0 = 4 — противоречие).',
  },
  {
    id: 't18-5', topicId: 't18', examNumber: 18, difficulty: 'high',
    text: 'При каком значении параметра a уравнение x² − 6x + a = 0 имеет корень, равный 2?',
    answer: '8',
    solution: 'Подставим x = 2: 4 − 12 + a = 0 → a = 8.',
  },

  // --- 19. Числа и их свойства ---
  {
    id: 't19-1', topicId: 't19', examNumber: 19, difficulty: 'high',
    text: 'Сколько трёхзначных чисел делятся на 5 и не делятся на 10?',
    answer: '90',
    solution: 'Трёхзначных чисел, оканчивающихся на 5: от 105 до 995, шаг 10 — всего (995 − 105)/10 + 1 = 90.',
  },
  {
    id: 't19-2', topicId: 't19', examNumber: 19, difficulty: 'high',
    text: 'Найдите сумму цифр числа 3¹⁰, если известно, что 3¹⁰ = 59049. В ответе укажите сумму цифр.',
    answer: '27',
    solution: '5 + 9 + 0 + 4 + 9 = 27.',
  },
  {
    id: 't19-3', topicId: 't19', examNumber: 19, difficulty: 'high',
    text: 'Сколько существует двузначных чисел, кратных 7?',
    answer: '13',
    solution: 'Двузначные числа, кратные 7: от 14 до 98, шаг 7. (98 − 14)/7 + 1 = 12 + 1 = 13.',
  },
  {
    id: 't19-4', topicId: 't19', examNumber: 19, difficulty: 'high',
    text: 'Число N делится на 3 и на 5. Делится ли N на 15? Ответ: 1 — да, 0 — нет.',
    answer: '1',
    solution: 'Если N делится на 3 и на 5, а 3 и 5 взаимно простые, то N делится на их произведение 15. Ответ: 1 (да).',
  },
  {
    id: 't19-5', topicId: 't19', examNumber: 19, difficulty: 'high',
    text: 'Найдите наименьшее натуральное число, которое при делении на 5 даёт остаток 3, а при делении на 4 даёт остаток 1.',
    answer: '13',
    solution: 'Числа с остатком 3 при делении на 5: 3, 8, 13, 18, … Проверяем остаток от деления на 4: 3 mod 4 = 3; 8 mod 4 = 0; 13 mod 4 = 1. Подходит 13.',
  },
]
