export const TASKS = [
  // --- №1. Планиметрия ---
  {
    id: 'n1-1', topicId: 'n1', examNumber: 1, difficulty: 'base',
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
    id: 'n1-2', topicId: 'n1', examNumber: 1, difficulty: 'base',
    text: 'Сторона равностороннего треугольника равна 6. Найдите его площадь, делённую на √3.',
    answer: '9',
    solution: 'Площадь равностороннего треугольника: S = (a²√3)/4 = (36√3)/4 = 9√3. Делим на √3: 9.',
  },
  {
    id: 'n1-3', topicId: 'n1', examNumber: 1, difficulty: 'base',
    text: 'Радиус окружности равен 5. Найдите диаметр.',
    answer: '10',
    solution: 'Диаметр = 2 × радиус = 2 × 5 = 10.',
  },
  {
    id: 'n1-4', topicId: 'n1', examNumber: 1, difficulty: 'base',
    text: 'Площадь круга равна 25π. Найдите радиус.',
    answer: '5',
    solution: 'S = πr² = 25π → r² = 25 → r = 5.',
  },

  // --- №2. Векторы и координаты ---
  {
    id: 'n2-1', topicId: 'n2', examNumber: 2, difficulty: 'base',
    text: 'Даны векторы a(3; 4) и b(1; 2). Найдите скалярное произведение a · b.',
    answer: '11',
    solution: 'a · b = 3·1 + 4·2 = 3 + 8 = 11.',
  },
  {
    id: 'n2-2', topicId: 'n2', examNumber: 2, difficulty: 'base',
    text: 'Найдите длину вектора a(3; 4).',
    answer: '5',
    solution: '|a| = √(3² + 4²) = √(9 + 16) = √25 = 5.',
  },
  {
    id: 'n2-3', topicId: 'n2', examNumber: 2, difficulty: 'base',
    text: 'Даны точки A(1; 2) и B(4; 6). Найдите длину отрезка AB.',
    answer: '5',
    solution: 'AB = √((4 − 1)² + (6 − 2)²) = √(9 + 16) = 5.',
  },
  {
    id: 'n2-4', topicId: 'n2', examNumber: 2, difficulty: 'base',
    text: 'Даны векторы a(2; −1) и b(3; 4). Найдите скалярное произведение a · b.',
    answer: '2',
    solution: 'a · b = 2·3 + (−1)·4 = 6 − 4 = 2.',
  },

  // --- №3. Стереометрия ---
  {
    id: 'n3-1', topicId: 'n3', examNumber: 3, difficulty: 'base',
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
    id: 'n3-2', topicId: 'n3', examNumber: 3, difficulty: 'base',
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
    id: 'n3-3', topicId: 'n3', examNumber: 3, difficulty: 'base',
    text: 'Площадь поверхности куба равна 96. Найдите его ребро.',
    answer: '4',
    solution: 'S = 6a² = 96 → a² = 16 → a = 4.',
  },
  {
    id: 'n3-4', topicId: 'n3', examNumber: 3, difficulty: 'base',
    text: 'Радиус шара равен 3. Найдите его объём, делённый на π.',
    answer: '36',
    solution: 'V = (4/3)πr³ = (4/3)π · 27 = 36π. Делим на π: 36.',
  },

  // --- №4. Вероятность (классическая) ---
  {
    id: 'n4-1', topicId: 'n4', examNumber: 4, difficulty: 'base',
    text: 'В случайном эксперименте бросают две игральные кости. Найдите вероятность того, что в сумме выпадет 8 очков. Ответ округлите до сотых.',
    answer: '0,14',
    solution: 'Всего исходов 6 × 6 = 36. Сумма 8: (2,6), (3,5), (4,4), (5,3), (6,2) — 5 исходов. P = 5/36 ≈ 0,1388 ≈ 0,14.',
  },
  {
    id: 'n4-2', topicId: 'n4', examNumber: 4, difficulty: 'base',
    text: 'В фирме такси 50 машин, из них 10 — жёлтые. Найдите вероятность того, что по вызову приедет не жёлтая машина.',
    answer: '0,8',
    solution: 'Не жёлтых: 50 − 10 = 40. P = 40/50 = 0,8.',
  },
  {
    id: 'n4-3', topicId: 'n4', examNumber: 4, difficulty: 'base',
    text: 'На экзамене 25 билетов, из них 5 — счастливые. Найдите вероятность того, что ученику попадётся счастливый билет.',
    answer: '0,2',
    solution: 'P = 5/25 = 0,2.',
  },
  {
    id: 'n4-4', topicId: 'n4', examNumber: 4, difficulty: 'base',
    text: 'В лотерее 1000 билетов, из них 5 выигрышных. Найдите вероятность того, что купленный билет не выигрышный.',
    answer: '0,995',
    solution: 'Невыигрышных: 1000 − 5 = 995. P = 995/1000 = 0,995.',
  },

  // --- №5. Вероятность (сложные события) ---
  {
    id: 'n5-1', topicId: 'n5', examNumber: 5, difficulty: 'base',
    text: 'Монету бросают три раза. Найдите вероятность того, что орёл выпадет ровно два раза.',
    answer: '0,375',
    solution: 'Всего исходов: 2³ = 8. Подходящие: ООР, ОРО, РОО — 3 исхода. P = 3/8 = 0,375.',
  },
  {
    id: 'n5-2', topicId: 'n5', examNumber: 5, difficulty: 'base',
    text: 'Вероятность того, что первая машина приедет вовремя, равна 0,9, вторая — 0,8. Найдите вероятность того, что обе приедут вовремя.',
    answer: '0,72',
    solution: 'События независимы: P = 0,9 · 0,8 = 0,72.',
  },
  {
    id: 'n5-3', topicId: 'n5', examNumber: 5, difficulty: 'base',
    text: 'Вероятность попадания в мишень при одном выстреле равна 0,6. Найдите вероятность промаха.',
    answer: '0,4',
    solution: 'P(промах) = 1 − 0,6 = 0,4.',
  },
  {
    id: 'n5-4', topicId: 'n5', examNumber: 5, difficulty: 'base',
    text: 'Найдите вероятность того, что при броске одной игральной кости выпадет не менее 5 очков.',
    answer: '0,33',
    solution: 'Подходящие исходы: 5 и 6 — 2 из 6. P = 2/6 ≈ 0,33 (округление до сотых).',
  },

  // --- №6. Уравнения ---
  {
    id: 'n6-1', topicId: 'n6', examNumber: 6, difficulty: 'base',
    text: 'Решите уравнение: 5x − 3 = 2x + 6. В ответе укажите x.',
    answer: '3',
    solution: '5x − 3 = 2x + 6 → 5x − 2x = 6 + 3 → 3x = 9 → x = 3.',
  },
  {
    id: 'n6-2', topicId: 'n6', examNumber: 6, difficulty: 'base',
    text: 'Решите уравнение: x² − 5x + 6 = 0. В ответе укажите больший корень.',
    answer: '3',
    solution: 'D = 25 − 24 = 1. Корни: (5 ± 1)/2 → x₁ = 2, x₂ = 3. Больший корень: 3.',
  },
  {
    id: 'n6-3', topicId: 'n6', examNumber: 6, difficulty: 'base',
    text: 'Решите уравнение: 2/(x − 1) = 3/x. В ответе укажите x.',
    answer: '3',
    solution: '2x = 3(x − 1) → 2x = 3x − 3 → x = 3. Проверка: x ≠ 0 и x ≠ 1, корень 3 подходит.',
  },
  {
    id: 'n6-4', topicId: 'n6', examNumber: 6, difficulty: 'base',
    text: 'Решите уравнение: 2^(x+1) = 8. В ответе укажите x.',
    answer: '2',
    solution: '8 = 2³. Значит, x + 1 = 3 → x = 2.',
  },

  // --- №7. Вычисления и преобразования ---
  {
    id: 'n7-1', topicId: 'n7', examNumber: 7, difficulty: 'base',
    text: 'Найдите значение выражения: log₂ 8 + log₂ 4.',
    answer: '5',
    solution: 'log₂ 8 = 3, log₂ 4 = 2. Сумма: 3 + 2 = 5.',
  },
  {
    id: 'n7-2', topicId: 'n7', examNumber: 7, difficulty: 'base',
    text: 'Найдите значение выражения: 2⁵ · 2⁻³.',
    answer: '4',
    solution: 'При умножении степеней с одинаковым основанием показатели складываются: 5 + (−3) = 2. 2² = 4.',
  },
  {
    id: 'n7-3', topicId: 'n7', examNumber: 7, difficulty: 'base',
    text: 'Найдите значение выражения: √16 · √25.',
    answer: '20',
    solution: '√16 = 4, √25 = 5. Произведение: 4 · 5 = 20.',
  },
  {
    id: 'n7-4', topicId: 'n7', examNumber: 7, difficulty: 'base',
    text: 'Найдите значение выражения: 3⁻² · 9.',
    answer: '1',
    solution: '3⁻² = 1/9. Умножаем на 9: 1.',
  },

  // --- №8. Производная и первообразная ---
  {
    id: 'n8-1', topicId: 'n8', examNumber: 8, difficulty: 'base',
    text: 'Найдите производную функции f(x) = 3x² + 2x в точке x = 1.',
    answer: '8',
    solution: "f'(x) = 6x + 2. При x = 1: 6·1 + 2 = 8.",
  },
  {
    id: 'n8-2', topicId: 'n8', examNumber: 8, difficulty: 'base',
    text: 'Найдите производную функции f(x) = x³ − 3x в точке x = 2.',
    answer: '9',
    solution: "f'(x) = 3x² − 3. При x = 2: 3·4 − 3 = 9.",
  },
  {
    id: 'n8-3', topicId: 'n8', examNumber: 8, difficulty: 'base',
    text: 'Найдите производную функции f(x) = cos x в точке x = 0.',
    answer: '0',
    solution: "f'(x) = −sin x. −sin 0 = 0.",
  },
  {
    id: 'n8-4', topicId: 'n8', examNumber: 8, difficulty: 'base',
    text: 'Прямая y = 4x + 7 параллельна касательной к графику функции f(x) = x² + 3x − 5. Найдите абсциссу точки касания.',
    answer: '0.5',
    solution: "f'(x) = 2x + 3. Приравниваем к 4: 2x + 3 = 4 → x = 0,5.",
  },

  // --- №9. Прикладные задачи ---
  {
    id: 'n9-1', topicId: 'n9', examNumber: 9, difficulty: 'base',
    text: 'Автомобиль движется со скоростью 72 км/ч. Какой путь он пройдёт за 30 минут? Ответ дайте в километрах.',
    answer: '36',
    solution: '30 минут = 0,5 часа. S = v · t = 72 · 0,5 = 36 км.',
  },
  {
    id: 'n9-2', topicId: 'n9', examNumber: 9, difficulty: 'base',
    text: 'Товар стоил 800 рублей. Цену повысили на 15%. Сколько стал стоить товар?',
    answer: '920',
    solution: '15% от 800 = 120. Новая цена: 800 + 120 = 920 руб.',
  },
  {
    id: 'n9-3', topicId: 'n9', examNumber: 9, difficulty: 'base',
    text: 'Поезд едет со скоростью 60 км/ч. За какое время он проедет 150 км? Ответ дайте в часах.',
    answer: '2.5',
    solution: 't = S / v = 150 / 60 = 2,5 часа.',
  },
  {
    id: 'n9-4', topicId: 'n9', examNumber: 9, difficulty: 'base',
    text: 'Налог на доходы составляет 13% от заработной платы. Зарплата 40 000 рублей. Сколько рублей составит налог?',
    answer: '5200',
    solution: '13% от 40 000 = 0,13 · 40 000 = 5200 руб.',
  },

  // --- №10. Текстовые задачи ---
  {
    id: 'n10-1', topicId: 'n10', examNumber: 10, difficulty: 'base',
    text: 'Два велосипедиста выехали одновременно навстречу друг другу из пунктов, расстояние между которыми 60 км, со скоростями 12 км/ч и 18 км/ч. Через сколько часов они встретятся?',
    answer: '2',
    solution: 'Скорость сближения: 12 + 18 = 30 км/ч. Время: 60 ÷ 30 = 2 часа.',
  },
  {
    id: 'n10-2', topicId: 'n10', examNumber: 10, difficulty: 'base',
    text: 'Катер прошёл 40 км по течению реки за 2 часа. Скорость течения 3 км/ч. Найдите собственную скорость катера.',
    answer: '17',
    solution: 'Скорость по течению: 40 ÷ 2 = 20 км/ч. Собственная скорость: 20 − 3 = 17 км/ч.',
  },
  {
    id: 'n10-3', topicId: 'n10', examNumber: 10, difficulty: 'base',
    text: 'Один рабочий выполняет работу за 6 часов, другой — за 3 часа. За сколько часов они выполнят работу вместе?',
    answer: '2',
    solution: 'Производительность первого: 1/6, второго: 1/3 = 2/6. Вместе: 3/6 = 1/2 работы в час. Время: 2 часа.',
  },
  {
    id: 'n10-4', topicId: 'n10', examNumber: 10, difficulty: 'base',
    text: 'Из пункта A в пункт B, расстояние между которыми 80 км, выехал автомобиль со скоростью 40 км/ч. Через сколько часов он прибудет в пункт B?',
    answer: '2',
    solution: 't = S / v = 80 / 40 = 2 часа.',
  },

  // --- №11. Графики функций ---
  {
    id: 'n11-1', topicId: 'n11', examNumber: 11, difficulty: 'base',
    text: 'Функция задана формулой y = 2x + 3. Найдите значение функции при x = 4.',
    answer: '11',
    solution: 'y = 2·4 + 3 = 11.',
  },
  {
    id: 'n11-2', topicId: 'n11', examNumber: 11, difficulty: 'base',
    text: 'Функция задана формулой y = x² − 2x + 1. Найдите значение функции при x = 3.',
    answer: '4',
    solution: 'y = 9 − 6 + 1 = 4.',
  },
  {
    id: 'n11-3', topicId: 'n11', examNumber: 11, difficulty: 'base',
    text: 'Функция задана формулой y = −x + 5. Найдите значение функции при x = 2.',
    answer: '3',
    solution: 'y = −2 + 5 = 3.',
  },
  {
    id: 'n11-4', topicId: 'n11', examNumber: 11, difficulty: 'base',
    text: 'Функция задана формулой y = x² + 1. Найдите значение функции при x = 2.',
    answer: '5',
    solution: 'y = 4 + 1 = 5.',
  },

  // --- №12. Исследование функций ---
  {
    id: 'n12-1', topicId: 'n12', examNumber: 12, difficulty: 'base',
    text: 'Найдите точку минимума функции f(x) = x² − 6x + 5.',
    answer: '3',
    solution: "f'(x) = 2x − 6 = 0 → x = 3.",
  },
  {
    id: 'n12-2', topicId: 'n12', examNumber: 12, difficulty: 'base',
    text: 'Найдите наибольшее значение функции f(x) = −x² + 4x на отрезке [0; 4].',
    answer: '4',
    solution: "f'(x) = −2x + 4 = 0 → x = 2. f(2) = 4. f(0) = 0, f(4) = 0. Наибольшее: 4.",
  },
  {
    id: 'n12-3', topicId: 'n12', examNumber: 12, difficulty: 'base',
    text: 'Найдите точку максимума функции f(x) = −x² + 6x − 1.',
    answer: '3',
    solution: "f'(x) = −2x + 6 = 0 → x = 3.",
  },
  {
    id: 'n12-4', topicId: 'n12', examNumber: 12, difficulty: 'base',
    text: 'Найдите наименьшее значение функции f(x) = x² − 4x + 7 на отрезке [0; 3].',
    answer: '3',
    solution: "f'(x) = 2x − 4 = 0 → x = 2. f(2) = 3, f(0) = 7, f(3) = 4. Наименьшее: 3.",
  },
]
