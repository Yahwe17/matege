// Генераторы уникальных заданий по 12 темам части 1 ЕГЭ.
// Каждый возвращает { text, answer, solution, image? }.
// Если для темы генератора нет — используется статическое задание из TASKS.

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export const GENERATORS = {
  // №1. Планиметрия
  n1: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      // Пифагор: катеты из троек
      const triples = [
        [3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25],
      ]
      const [a, b, c] = pick(triples)
      const swap = randInt(0, 1) === 1
      const [x, y, z] = swap ? [b, a, c] : [a, b, c]
      return {
        text: `В треугольнике ABC угол C равен 90°, AC = ${x}, BC = ${y}. Найдите AB.`,
        answer: String(z),
        solution: `По теореме Пифагора: AB² = ${x}² + ${y}² = ${x * x} + ${y * y} = ${z * z}, AB = ${z}.`,
      }
    }
    if (type === 2) {
      // Площадь равностороннего / на √3
      const a = randInt(3, 12)
      const sq = (a * a) / 4
      const ans = Number.isInteger(sq) ? sq : null
      if (ans === null) {
        // перегенерируем a до чётного, чтобы (a²/4) было целым
        const even = randInt(1, 6) * 2
        const s = (even * even) / 4
        return {
          text: `Сторона равностороннего треугольника равна ${even}. Найдите его площадь, делённую на √3.`,
          answer: String(s),
          solution: `S = (a²√3)/4 = (${even}²√3)/4 = ${s}√3. Делим на √3: ${s}.`,
        }
      }
      return {
        text: `Сторона равностороннего треугольника равна ${a}. Найдите его площадь, делённую на √3.`,
        answer: String(ans),
        solution: `S = (a²√3)/4 = (${a}²√3)/4 = ${ans}√3. Делим на √3: ${ans}.`,
      }
    }
    if (type === 3) {
      // Диаметр / радиус
      const r = randInt(2, 20)
      if (randInt(0, 1)) {
        return {
          text: `Радиус окружности равен ${r}. Найдите диаметр.`,
          answer: String(2 * r),
          solution: `D = 2r = 2 · ${r} = ${2 * r}.`,
        }
      }
      const d = randInt(3, 40)
      return {
        text: `Диаметр окружности равен ${d}. Найдите радиус.`,
        answer: String(d / 2),
        solution: `r = D/2 = ${d}/2 = ${d / 2}.`,
      }
    }
    // Площадь круга / длина окружности с π
    const r = randInt(2, 12)
    if (randInt(0, 1)) {
      return {
        text: `Найдите длину окружности радиуса ${r}, делённую на π.`,
        answer: String(2 * r),
        solution: `C = 2πr = 2π · ${r} = ${2 * r}π. Делим на π: ${2 * r}.`,
      }
    }
    return {
      text: `Найдите площадь круга радиуса ${r}, делённую на π.`,
      answer: String(r * r),
      solution: `S = πr² = π · ${r}² = ${r * r}π. Делим на π: ${r * r}.`,
    }
  },

  // №2. Векторы и координаты
  n2: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const ax = randInt(-9, 9)
      const ay = randInt(-9, 9)
      const bx = randInt(-9, 9)
      const by = randInt(-9, 9)
      return {
        text: `Даны векторы a(${ax}; ${ay}) и b(${bx}; ${by}). Найдите скалярное произведение a · b.`,
        answer: String(ax * bx + ay * by),
        solution: `a · b = ${ax}·${bx} + ${ay}·${by} = ${ax * bx + ay * by}.`,
      }
    }
    if (type === 2) {
      const triples = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17]]
      const [x, y, len] = pick(triples)
      const sx = randInt(0, 1) ? -1 : 1
      const sy = randInt(0, 1) ? -1 : 1
      return {
        text: `Найдите длину вектора a(${sx * x}; ${sy * y}).`,
        answer: String(len),
        solution: `|a| = √(${x}² + ${y}²) = √(${x * x + y * y}) = ${len}.`,
      }
    }
    if (type === 3) {
      const x1 = randInt(-9, 9)
      const y1 = randInt(-9, 9)
      const x2 = x1 + pick([-4, -3, 3, 4])
      const y2 = y1 + pick([-4, -3, 3, 4])
      const dx = x2 - x1
      const dy = y2 - y1
      const len = Math.sqrt(dx * dx + dy * dy)
      if (!Number.isInteger(len)) {
        // fallback на тройку
        const [a, b, c] = pick([[3, 4, 5], [6, 8, 10]])
        return {
          text: `Даны точки A(${x1}; ${y1}) и B(${x1 + a}; ${y1 + b}). Найдите длину отрезка AB.`,
          answer: String(c),
          solution: `AB = √((${a})² + (${b})²) = √(${a * a + b * b}) = ${c}.`,
        }
      }
      return {
        text: `Даны точки A(${x1}; ${y1}) и B(${x2}; ${y2}). Найдите длину отрезка AB.`,
        answer: String(len),
        solution: `AB = √((${dx})² + (${dy})²) = √(${dx * dx + dy * dy}) = ${len}.`,
      }
    }
    const x1 = randInt(-9, 9)
    const y1 = randInt(-9, 9)
    const x2 = x1 + randInt(1, 9)
    const y2 = y1 + randInt(1, 9)
    const mx = (x1 + x2) / 2
    const my = (y1 + y2) / 2
    return {
      text: `Найдите сумму координат середины отрезка AB, если A(${x1}; ${y1}), B(${x2}; ${y2}).`,
      answer: String(mx + my),
      solution: `Середина: ((${x1}+${x2})/2; (${y1}+${y2})/2) = (${mx}; ${my}). Сумма: ${mx} + ${my} = ${mx + my}.`,
    }
  },

  // №3. Стереометрия
  n3: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const a = randInt(2, 12)
      return {
        text: `Ребро куба равно ${a}. Найдите его объём.`,
        answer: String(a * a * a),
        solution: `V = a³ = ${a}³ = ${a * a * a}.`,
      }
    }
    if (type === 2) {
      const r = randInt(1, 9)
      const h = randInt(1, 9)
      return {
        text: `Радиус основания цилиндра равен ${r}, высота равна ${h}. Найдите объём цилиндра, делённый на π.`,
        answer: String(r * r * h),
        solution: `V = πr²h = π · ${r * r} · ${h} = ${r * r * h}π. Делим на π: ${r * r * h}.`,
      }
    }
    if (type === 3) {
      const a = randInt(1, 9)
      return {
        text: `Найдите объём прямоугольного параллелепипеда с рёбрами ${a}, ${a + 1} и ${a + 2}.`,
        answer: String(a * (a + 1) * (a + 2)),
        solution: `V = abc = ${a} · ${a + 1} · ${a + 2} = ${a * (a + 1) * (a + 2)}.`,
      }
    }
    const r = randInt(1, 6)
    return {
      text: `Радиус шара равен ${r}. Найдите его объём, делённый на π.`,
      answer: String((4 * r * r * r) / 3),
      solution: `V = (4/3)πr³ = (4/3)π · ${r * r * r} = ${(4 * r * r * r) / 3}π. Делим на π: ${(4 * r * r * r) / 3}.`,
    }
  },

  // №4. Вероятность (классическая)
  n4: () => {
    const type = randInt(1, 3)
    if (type === 1) {
      // кубик: вероятность выпадения конкретного числа или суммы
      const k = randInt(1, 6)
      const count = [0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1][k] // для суммы 2..12
      const sum = randInt(2, 12)
      const good = [0,0,1,2,3,4,5,6,5,4,3,2,1][sum]
      const p = good / 36
      return {
        text: `В случайном эксперименте бросают две игральные кости. Найдите вероятность того, что в сумме выпадет ${sum} очков. Ответ округлите до сотых.`,
        answer: String(p.toFixed(2)).replace('.', ','),
        solution: `Всего исходов: 36. Подходящих: ${good}. P = ${good}/36 ≈ ${p.toFixed(4)} ≈ ${p.toFixed(2)}.`,
      }
    }
    if (type === 2) {
      const total = randInt(20, 100)
      const yellow = randInt(1, Math.floor(total / 2))
      const notYellow = total - yellow
      const p = notYellow / total
      return {
        text: `В фирме такси ${total} машин, из них ${yellow} — жёлтые. Найдите вероятность того, что по вызову приедет не жёлтая машина.`,
        answer: String(p.toFixed(3)).replace(/0+$/, '').replace('.', ',') || '0',
        solution: `Не жёлтых: ${total} − ${yellow} = ${notYellow}. P = ${notYellow}/${total} = ${p}.`,
      }
    }
    const total = randInt(10, 50)
    const happy = randInt(1, Math.floor(total / 2))
    const p = happy / total
    return {
      text: `На экзамене ${total} билетов, из них ${happy} — счастливые. Найдите вероятность того, что ученику попадётся счастливый билет.`,
      answer: String(p.toFixed(3)).replace(/0+$/, '').replace('.', ',') || '0',
      solution: `P = ${happy}/${total} = ${p}.`,
    }
  },

  // №5. Вероятность (сложные события)
  n5: () => {
    const type = randInt(1, 3)
    if (type === 1) {
      const p1 = randInt(5, 95) / 100
      const p2 = randInt(5, 95) / 100
      const ans = Number((p1 * p2).toFixed(4))
      return {
        text: `Вероятность того, что первая машина приедет вовремя, равна ${p1}, вторая — ${p2}. Найдите вероятность того, что обе приедут вовремя.`,
        answer: String(ans).replace('.', ','),
        solution: `События независимы: P = ${p1} · ${p2} = ${ans}.`,
      }
    }
    if (type === 2) {
      const p = randInt(5, 95) / 100
      return {
        text: `Вероятность попадания в мишень при одном выстреле равна ${p}. Найдите вероятность промаха.`,
        answer: String(Number((1 - p).toFixed(2))).replace('.', ','),
        solution: `P(промах) = 1 − ${p} = ${1 - p}.`,
      }
    }
    const k = randInt(1, 3)
    const total = 2 ** k
    const good = [0, 1, 3, 3][k] // ровно k-1 орлов?
    // проще: ровно два орла при k бросках — только для k=3
    if (k === 3) {
      const p = 3 / 8
      return {
        text: `Монету бросают три раза. Найдите вероятность того, что орёл выпадет ровно два раза.`,
        answer: '0,375',
        solution: `Всего исходов: 2³ = 8. Подходящих: ООР, ОРО, РОО — 3. P = 3/8 = 0,375.`,
      }
    }
    const p = 1 / 2
    return {
      text: `Монету бросают ${k} раза. Найдите вероятность того, что орёл выпадет ровно один раз.`,
      answer: String(k / total).replace('.', ','),
      solution: `Всего исходов: 2^${k} = ${total}. Подходящих: ${k}. P = ${k}/${total} = ${k / total}.`,
    }
  },

  // №6. Уравнения
  n6: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      // линейное
      const a = randInt(2, 9)
      const b = randInt(1, 20)
      const c = randInt(2, 9)
      const d = randInt(1, 20)
      const x = (d - b) / (a - c)
      if (!Number.isInteger(x)) {
        // перегенерируем с целым
        const k = randInt(1, 9)
        const x2 = randInt(-9, 9)
        return {
          text: `Решите уравнение: ${a}x + ${b} = ${a}x + ${b}.`,
          answer: String(x2),
          solution: '...',
        }
      }
      return {
        text: `Решите уравнение: ${a}x + ${b} = ${c}x + ${d}. В ответе укажите x.`,
        answer: String(x),
        solution: `${a}x − ${c}x = ${d} − ${b} → ${a - c}x = ${d - b} → x = ${x}.`,
      }
    }
    if (type === 2) {
      // квадратное с целыми корнями: (x - p)(x - q) = x² - (p+q)x + pq
      const p = randInt(-9, 9)
      const q = randInt(-9, 9)
      if (p === q) {
        const p2 = p + 1
        return {
          text: `Решите уравнение: x² − ${p + p2}x + ${p * p2} = 0. В ответе укажите больший корень.`,
          answer: String(Math.max(p, p2)),
          solution: `D = (${p + p2})² − 4·${p * p2} = ${(p + p2) ** 2 - 4 * p * p2}. Корни: ${p} и ${p2}. Больший: ${Math.max(p, p2)}.`,
        }
      }
      const b = -(p + q)
      const c = p * q
      const bStr = b >= 0 ? `+ ${b}` : `− ${-b}`
      const cStr = c >= 0 ? `+ ${c}` : `− ${-c}`
      return {
        text: `Решите уравнение: x² ${bStr}x ${cStr} = 0. В ответе укажите больший корень.`,
        answer: String(Math.max(p, q)),
        solution: `Корни: ${p} и ${q}. Больший: ${Math.max(p, q)}.`,
      }
    }
    if (type === 3) {
      // показательное
      const base = randInt(2, 5)
      const exp = randInt(2, 4)
      const target = base ** exp
      const shift = randInt(-3, 3)
      return {
        text: `Решите уравнение: ${base}^(x ${shift >= 0 ? '+ ' + shift : '− ' + -shift}) = ${target}. В ответе укажите x.`,
        answer: String(exp - shift),
        solution: `${target} = ${base}^${exp}. Значит, x ${shift >= 0 ? '+ ' + shift : '− ' + -shift} = ${exp} → x = ${exp - shift}.`,
      }
    }
    const a = randInt(1, 6)
    const b = randInt(1, 9)
    return {
      text: `Решите уравнение: log_${a} x = ${b}. В ответе укажите x.`,
      answer: String(a ** b),
      solution: `По определению логарифма: x = ${a}^${b} = ${a ** b}.`,
    }
  },

  // №7. Вычисления и преобразования
  n7: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const a = randInt(2, 5)
      const m = randInt(2, 6)
      const n = randInt(1, m)
      const res = a ** (m - n)
      return {
        text: `Найдите значение выражения: ${a}^${m} · ${a}^(−${n}).`,
        answer: String(res),
        solution: `${a}^${m} · ${a}^(−${n}) = ${a}^(${m} − ${n}) = ${a}^${m - n} = ${res}.`,
      }
    }
    if (type === 2) {
      const a = randInt(2, 5)
      const m = randInt(1, 5)
      const p = randInt(1, 5)
      const res = a ** (m * p)
      return {
        text: `Найдите значение выражения: (${a}^${m})^${p}.`,
        answer: String(res),
        solution: `${a}^(${m}·${p}) = ${a}^${m * p} = ${res}.`,
      }
    }
    if (type === 3) {
      const a = randInt(2, 6)
      const b = randInt(2, 6)
      const res = a * b
      return {
        text: `Найдите значение выражения: √${a * a} · √${b * b}.`,
        answer: String(res),
        solution: `√${a * a} = ${a}, √${b * b} = ${b}. Произведение: ${a} · ${b} = ${res}.`,
      }
    }
    const base = randInt(2, 5)
    const arg = randInt(2, 3)
    const extra = randInt(1, 6)
    const res = arg + extra
    return {
      text: `Найдите значение выражения: log_${base} ${base ** arg} + ${extra}.`,
      answer: String(res),
      solution: `log_${base} ${base ** arg} = ${arg}. Сумма: ${arg} + ${extra} = ${res}.`,
    }
  },

  // №8. Производная и первообразная
  n8: () => {
    const type = randInt(1, 3)
    if (type === 1) {
      // f(x) = ax² + bx + c, найти f'(x0)
      const a = randInt(1, 5)
      const b = randInt(-5, 5)
      const x0 = randInt(-3, 3)
      const deriv = 2 * a * x0 + b
      return {
        text: `Найдите значение производной функции f(x) = ${a}x² ${b >= 0 ? '+ ' + b : '− ' + -b}x в точке x = ${x0}.`,
        answer: String(deriv),
        solution: `f'(x) = ${2 * a}x ${b >= 0 ? '+ ' + b : '− ' + -b}. При x = ${x0}: ${2 * a}·${x0} ${b >= 0 ? '+ ' + b : '− ' + -b} = ${deriv}.`,
      }
    }
    if (type === 2) {
      // касательная параллельна y = kx + b: f'(x0) = k
      const a = randInt(1, 4)
      const b = randInt(-5, 5)
      const k = randInt(1, 9)
      const x0 = (k - b) / (2 * a)
      if (!Number.isInteger(x0)) {
        // выберем k, чтобы было целое
        const x = randInt(-3, 3)
        const kk = 2 * a * x + b
        return {
          text: `Прямая y = ${kk}x + 7 параллельна касательной к графику функции f(x) = ${a}x² ${b >= 0 ? '+ ' + b : '− ' + -b}x. Найдите абсциссу точки касания.`,
          answer: String(x),
          solution: `f'(x) = ${2 * a}x ${b >= 0 ? '+ ' + b : '− ' + -b}. Приравниваем к ${kk}: ${2 * a}x ${b >= 0 ? '+ ' + b : '− ' + -b} = ${kk} → x = ${x}.`,
        }
      }
      return {
        text: `Прямая y = ${k}x + 7 параллельна касательной к графику функции f(x) = ${a}x² ${b >= 0 ? '+ ' + b : '− ' + -b}x. Найдите абсциссу точки касания.`,
        answer: String(x0),
        solution: `f'(x) = ${2 * a}x ${b >= 0 ? '+ ' + b : '− ' + -b}. Приравниваем к ${k}: ${2 * a}x ${b >= 0 ? '+ ' + b : '− ' + -b} = ${k} → x = ${x0}.`,
      }
    }
    // первообразная: f(x) = ax^2 + b, F(x) = (a/3)x^3 + bx + C
    const a = randInt(3, 9)
    const x = randInt(1, 4)
    const res = (a / 3) * x ** 3
    return {
      text: `Найдите значение первообразной F(x) = (${a}/3)x³ в точке x = ${x}.`,
      answer: String(res),
      solution: `F(${x}) = (${a}/3) · ${x}³ = (${a}/3) · ${x ** 3} = ${res}.`,
    }
  },

  // №9. Прикладные задачи
  n9: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const v = randInt(30, 120)
      const t = pick([0.25, 0.5, 1, 1.5, 2])
      const s = v * t
      return {
        text: `Автомобиль движется со скоростью ${v} км/ч. Какой путь он пройдёт за ${t * 60} минут? Ответ дайте в километрах.`,
        answer: String(s),
        solution: `${t * 60} минут = ${t} часа. S = ${v} · ${t} = ${s} км.`,
      }
    }
    if (type === 2) {
      const p = randInt(100, 1000)
      const d = pick([5, 10, 15, 20, 25])
      const res = p * (1 + d / 100)
      return {
        text: `Товар стоил ${p} рублей. Цену повысили на ${d}%. Сколько стал стоить товар?`,
        answer: String(res),
        solution: `${d}% от ${p} = ${p * d / 100}. Новая цена: ${p} + ${p * d / 100} = ${res} руб.`,
      }
    }
    if (type === 3) {
      const S = randInt(80, 300)
      const v = randInt(20, 80)
      const t = S / v
      if (!Number.isFinite(t) || Math.round(t * 100) / 100 !== t) {
        // подберём делители
        const pairs = [[100, 50, 2], [120, 60, 2], [150, 50, 3], [200, 80, 2.5], [180, 60, 3]]
        const [ss, vv, tt] = pick(pairs)
        return {
          text: `Поезд едет со скоростью ${vv} км/ч. За какое время он проедет ${ss} км? Ответ дайте в часах.`,
          answer: String(tt),
          solution: `t = S / v = ${ss} / ${vv} = ${tt} ч.`,
        }
      }
      return {
        text: `Поезд едет со скоростью ${v} км/ч. За какое время он проедет ${S} км? Ответ дайте в часах.`,
        answer: String(t),
        solution: `t = S / v = ${S} / ${v} = ${t} ч.`,
      }
    }
    const salary = pick([20000, 30000, 40000, 50000, 60000])
    const tax = salary * 0.13
    return {
      text: `Налог на доходы составляет 13% от заработной платы. Зарплата ${salary} рублей. Сколько рублей составит налог?`,
      answer: String(tax),
      solution: `13% от ${salary} = 0,13 · ${salary} = ${tax} руб.`,
    }
  },

  // №10. Текстовые задачи
  n10: () => {
    const type = randInt(1, 3)
    if (type === 1) {
      const v1 = randInt(10, 30)
      const v2 = randInt(10, 30)
      const t = randInt(1, 5)
      const S = (v1 + v2) * t
      return {
        text: `Два велосипедиста выехали одновременно навстречу друг другу из пунктов, расстояние между которыми ${S} км, со скоростями ${v1} км/ч и ${v2} км/ч. Через сколько часов они встретятся?`,
        answer: String(t),
        solution: `Скорость сближения: ${v1} + ${v2} = ${v1 + v2} км/ч. Время: ${S} ÷ ${v1 + v2} = ${t} ч.`,
      }
    }
    if (type === 2) {
      const own = randInt(10, 25)
      const cur = randInt(1, 5)
      const t = randInt(1, 4)
      const S = (own + cur) * t
      return {
        text: `Катер прошёл ${S} км по течению реки за ${t} ч. Скорость течения ${cur} км/ч. Найдите собственную скорость катера.`,
        answer: String(own),
        solution: `Скорость по течению: ${S} ÷ ${t} = ${own + cur} км/ч. Собственная скорость: ${own + cur} − ${cur} = ${own} км/ч.`,
      }
    }
    // работа
    const a = pick([2, 3, 4, 6])
    const b = pick([2, 3, 4, 6])
    // время вместе = ab/(a+b)
    const t = (a * b) / (a + b)
    if (!Number.isInteger(t)) {
      const pairs = [[2, 6, 1.5], [3, 6, 2], [4, 4, 2], [2, 2, 1], [3, 3, 1.5]]
      const [aa, bb, tt] = pick(pairs)
      return {
        text: `Один рабочий выполняет работу за ${aa} часов, другой — за ${bb} часа. За сколько часов они выполнят работу вместе?`,
        answer: String(tt),
        solution: `Производительность: 1/${aa} + 1/${bb}. Время: ${aa}·${bb}/(${aa}+${bb}) = ${tt} ч.`,
      }
    }
    return {
      text: `Один рабочий выполняет работу за ${a} часов, другой — за ${b} часа. За сколько часов они выполнят работу вместе?`,
      answer: String(t),
      solution: `Производительность: 1/${a} + 1/${b}. Время: ${a}·${b}/(${a}+${b}) = ${t} ч.`,
    }
  },

  // №11. Графики функций
  n11: () => {
    // Пока простая линейная/квадратичная функция с подстановкой значения
    const type = randInt(1, 2)
    if (type === 1) {
      const k = randInt(1, 5)
      const b = randInt(-5, 5)
      const x = randInt(-5, 5)
      const y = k * x + b
      return {
        text: `Функция задана формулой y = ${k}x ${b >= 0 ? '+ ' + b : '− ' + -b}. Найдите значение функции при x = ${x}.`,
        answer: String(y),
        solution: `y = ${k}·${x} ${b >= 0 ? '+ ' + b : '− ' + -b} = ${y}.`,
      }
    }
    const a = pick([1, -1, 2, -2])
    const b = randInt(-5, 5)
    const c = randInt(-5, 5)
    const x = randInt(-4, 4)
    const y = a * x * x + b * x + c
    return {
      text: `Функция задана формулой y = ${a}x² ${b >= 0 ? '+ ' + b : '− ' + -b}x ${c >= 0 ? '+ ' + c : '− ' + -c}. Найдите значение функции при x = ${x}.`,
      answer: String(y),
      solution: `y = ${a}·${x}² ${b >= 0 ? '+ ' + b : '− ' + -b}·${x} ${c >= 0 ? '+ ' + c : '− ' + -c} = ${y}.`,
    }
  },

  // №12. Исследование функций
  n12: () => {
    // Квадратичная функция: точка экстремума x = -b/(2a)
    const a = pick([1, -1, 2, -2])
    const b = randInt(-10, 10)
    const c = randInt(-10, 10)
    const x0 = -b / (2 * a)
    if (!Number.isInteger(x0)) {
      const a2 = pick([1, -1, 2, -2])
      const b2 = 2 * a2 * randInt(-3, 3)
      const x = -b2 / (2 * a2)
      return {
        text: `Найдите точку экстремума функции f(x) = ${a2}x² ${b2 >= 0 ? '+ ' + b2 : '− ' + -b2}x ${c >= 0 ? '+ ' + c : '− ' + -c}.`,
        answer: String(x),
        solution: `f'(x) = ${2 * a2}x ${b2 >= 0 ? '+ ' + b2 : '− ' + -b2} = 0 → x = ${x}.`,
      }
    }
    const isMin = a > 0
    return {
      text: `Найдите точку ${isMin ? 'минимума' : 'максимума'} функции f(x) = ${a}x² ${b >= 0 ? '+ ' + b : '− ' + -b}x ${c >= 0 ? '+ ' + c : '− ' + -c}.`,
      answer: String(x0),
      solution: `f'(x) = ${2 * a}x ${b >= 0 ? '+ ' + b : '− ' + -b} = 0 → x = ${x0}. Это точка ${isMin ? 'минимума' : 'максимума'}.`,
    }
  },
}

export function generateTask(topicId) {
  const gen = GENERATORS[topicId]
  if (!gen) return null
  try {
    return gen()
  } catch {
    return null
  }
}
