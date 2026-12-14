function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}
function scale(v, max) {
  const k = 140 / max
  return Math.round(v * k)
}

export const GENERATORS = {
  // №1. Планиметрия — с уникальными чертежами
  n1: () => {
    const type = randInt(1, 3)
    if (type === 1) {
      const triples = [[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25]]
      const [a,b,c] = pick(triples)
      const max = Math.max(a,b,c)
      const sa = scale(a,max), sb = scale(b,max)
      const x0 = 60, y0 = 150
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        <polygon points="${x0},${y0} ${x0},${y0-sa} ${x0+sb},${y0}" fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
        <rect x="${x0}" y="${y0-15}" width="15" height="15" fill="none" stroke="#999" stroke-width="1"/>
        <text x="${x0-15}" y="${y0-sa-6}" fill="#aaa" font-size="13">A</text>
        <text x="${x0+sb+6}" y="${y0+6}" fill="#aaa" font-size="13">B</text>
        <text x="${x0-15}" y="${y0+16}" fill="#aaa" font-size="13">C</text>
        <text x="${x0-22}" y="${y0-sa/2}" fill="#fff" font-size="12">${a}</text>
        <text x="${x0+sb/2}" y="${y0+16}" fill="#fff" font-size="12">${b}</text>
        <text x="${x0+sb/2+10}" y="${y0-sa/2-6}" fill="#fff" font-size="12">?</text>
      </svg>`
      return {
        text: `В треугольнике ABC угол C равен 90°, AC = ${a}, BC = ${b}. Найдите AB.`,
        answer: String(c),
        solution: `AB² = ${a}² + ${b}² = ${a*a} + ${b*b} = ${c*c}, AB = ${c}.`,
        image,
      }
    }
    if (type === 2) {
      const even = randInt(1, 6) * 2
      const s = (even*even)/4
      const side = scale(even, 12)
      const h = Math.round(side * Math.sqrt(3)/2)
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        <polygon points="150,${120-h} ${150-side/2},120 ${150+side/2},120" fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
        <text x="150" y="110" fill="#fff" font-size="12" text-anchor="middle">${even}</text>
        <text x="150" y="140" fill="#aaa" font-size="12" text-anchor="middle">равносторонний</text>
      </svg>`
      return {
        text: `Сторона равностороннего треугольника равна ${even}. Найдите его площадь, делённую на √3.`,
        answer: String(s),
        solution: `S = (a²√3)/4 = ${s}√3. Делим на √3: ${s}.`,
        image,
      }
    }
    const r = randInt(2, 12)
    const R = 55
    const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <circle cx="150" cy="90" r="${R}" fill="none" stroke="#6C5CE7" stroke-width="2"/>
      <line x1="150" y1="90" x2="${150+R}" y2="90" stroke="#777" stroke-dasharray="4 4" stroke-width="1"/>
      <circle cx="150" cy="90" r="3" fill="#aaa"/>
      <text x="150" y="108" fill="#aaa" font-size="12" text-anchor="middle">O</text>
      <text x="${150+R/2}" y="82" fill="#fff" font-size="12" text-anchor="middle">r=${r}</text>
    </svg>`
    return {
      text: `Найдите длину окружности радиуса ${r}, делённую на π.`,
      answer: String(2*r),
      solution: `C = 2πr = ${2*r}π. Делим на π: ${2*r}.`,
      image,
    }
  },

  // №2. Векторы и координаты — с координатной сеткой
  n2: () => {
    const type = randInt(1, 3)
    const grid = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#2a2f3a" stroke-width="1"/>
        </pattern>
      </defs>
      <rect width="300" height="180" fill="url(#g)"/>
      <line x1="150" y1="0" x2="150" y2="180" stroke="#555" stroke-width="1"/>
      <line x1="0" y1="90" x2="300" y2="90" stroke="#555" stroke-width="1"/>
    </svg>`
    if (type === 1) {
      const ax = randInt(-6, 6), ay = randInt(-4, 4)
      const bx = randInt(-6, 6), by = randInt(-4, 4)
      const px = (x) => 150 + x * 20
      const py = (y) => 90 - y * 20
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        <defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#2a2f3a" stroke-width="1"/></pattern></defs>
        <rect width="300" height="180" fill="url(#g)"/>
        <line x1="150" y1="0" x2="150" y2="180" stroke="#555" stroke-width="1"/>
        <line x1="0" y1="90" x2="300" y2="90" stroke="#555" stroke-width="1"/>
        <line x1="150" y1="90" x2="${px(ax)}" y2="${py(ay)}" stroke="#6C5CE7" stroke-width="2"/>
        <line x1="150" y1="90" x2="${px(bx)}" y2="${py(by)}" stroke="#FF6B6B" stroke-width="2"/>
        <text x="${px(ax)+5}" y="${py(ay)-5}" fill="#A29BFE" font-size="12">a</text>
        <text x="${px(bx)+5}" y="${py(by)-5}" fill="#FFB3B3" font-size="12">b</text>
      </svg>`
      return {
        text: `Даны векторы a(${ax}; ${ay}) и b(${bx}; ${by}). Найдите скалярное произведение a · b.`,
        answer: String(ax*bx + ay*by),
        solution: `a · b = ${ax}·${bx} + ${ay}·${by} = ${ax*bx + ay*by}.`,
        image,
      }
    }
    if (type === 2) {
      const triples = [[3,4,5],[6,8,10],[5,12,13],[8,15,17]]
      const [x,y,len] = pick(triples)
      const px = 150 + x * 12
      const py = 90 - y * 12
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        <defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#2a2f3a" stroke-width="1"/></pattern></defs>
        <rect width="300" height="180" fill="url(#g)"/>
        <line x1="150" y1="0" x2="150" y2="180" stroke="#555" stroke-width="1"/>
        <line x1="0" y1="90" x2="300" y2="90" stroke="#555" stroke-width="1"/>
        <line x1="150" y1="90" x2="${px}" y2="${py}" stroke="#6C5CE7" stroke-width="2"/>
        <circle cx="${px}" cy="${py}" r="3" fill="#6C5CE7"/>
        <text x="${px+5}" y="${py-5}" fill="#A29BFE" font-size="12">a(${x};${y})</text>
      </svg>`
      return {
        text: `Найдите длину вектора a(${x}; ${y}).`,
        answer: String(len),
        solution: `|a| = √(${x}² + ${y}²) = ${len}.`,
        image,
      }
    }
    const [a,b,c] = pick([[3,4,5],[6,8,10]])
    const x1 = randInt(-5, 3), y1 = randInt(-3, 3)
    const x2 = x1 + a, y2 = y1 + b
    const px = (x) => 150 + x * 12
    const py = (y) => 90 - y * 12
    const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#2a2f3a" stroke-width="1"/></pattern></defs>
      <rect width="300" height="180" fill="url(#g)"/>
      <line x1="150" y1="0" x2="150" y2="180" stroke="#555" stroke-width="1"/>
      <line x1="0" y1="90" x2="300" y2="90" stroke="#555" stroke-width="1"/>
      <line x1="${px(x1)}" y1="${py(y1)}" x2="${px(x2)}" y2="${py(y2)}" stroke="#6C5CE7" stroke-width="2"/>
      <circle cx="${px(x1)}" cy="${py(y1)}" r="3" fill="#6C5CE7"/>
      <circle cx="${px(x2)}" cy="${py(y2)}" r="3" fill="#6C5CE7"/>
      <text x="${px(x1)-10}" y="${py(y1)-6}" fill="#A29BFE" font-size="12">A</text>
      <text x="${px(x2)+5}" y="${py(y2)-6}" fill="#A29BFE" font-size="12">B</text>
    </svg>`
    return {
      text: `Даны точки A(${x1}; ${y1}) и B(${x2}; ${y2}). Найдите длину отрезка AB.`,
      answer: String(c),
      solution: `AB = √(${a}² + ${b}²) = ${c}.`,
      image,
    }
  },

  // №3. Стереометрия — куб/цилиндр/шар с подписями
  n3: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const a = randInt(2, 12)
      const image = `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
        <polygon points="80,140 80,50 180,50 180,140" fill="none" stroke="#6C5CE7" stroke-width="2"/>
        <polygon points="80,50 120,20 220,20 180,50" fill="none" stroke="#6C5CE7" stroke-width="2"/>
        <polygon points="180,140 220,110 220,20 180,50" fill="none" stroke="#6C5CE7" stroke-width="2"/>
        <text x="60" y="100" fill="#fff" font-size="12">${a}</text>
        <text x="125" y="160" fill="#aaa" font-size="12">a = ${a}</text>
      </svg>`
      return {
        text: `Ребро куба равно ${a}. Найдите его объём.`,
        answer: String(a*a*a),
        solution: `V = a³ = ${a*a*a}.`,
        image,
      }
    }
    if (type === 2) {
      const r = randInt(1, 9), h = randInt(1, 9)
      const rx = 30 + r * 4
      const hh = 30 + h * 10
      const image = `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="150" cy="50" rx="${rx}" ry="${rx/3}" fill="none" stroke="#6C5CE7" stroke-width="2"/>
        <line x1="${150-rx}" y1="50" x2="${150-rx}" y2="${50+hh}" stroke="#6C5CE7" stroke-width="2"/>
        <line x1="${150+rx}" y1="50" x2="${150+rx}" y2="${50+hh}" stroke="#6C5CE7" stroke-width="2"/>
        <ellipse cx="150" cy="${50+hh}" rx="${rx}" ry="${rx/3}" fill="none" stroke="#6C5CE7" stroke-width="2"/>
        <text x="150" y="45" fill="#fff" font-size="12" text-anchor="middle">r = ${r}</text>
        <text x="${150+rx+6}" y="${50+hh/2}" fill="#fff" font-size="12">h = ${h}</text>
      </svg>`
      return {
        text: `Радиус основания цилиндра равен ${r}, высота равна ${h}. Найдите объём цилиндра, делённый на π.`,
        answer: String(r*r*h),
        solution: `V = πr²h = ${r*r*h}π. Делим на π: ${r*r*h}.`,
        image,
      }
    }
    if (type === 3) {
      const a = randInt(1, 9)
      const image = `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
        <polygon points="60,150 60,70 180,70 180,150" fill="none" stroke="#6C5CE7" stroke-width="2"/>
        <polygon points="60,70 100,40 220,40 180,70" fill="none" stroke="#6C5CE7" stroke-width="2"/>
        <polygon points="180,150 220,120 220,40 180,70" fill="none" stroke="#6C5CE7" stroke-width="2"/>
        <text x="55" y="115" fill="#fff" font-size="11">${a}</text>
        <text x="115" y="165" fill="#fff" font-size="11">${a+1}</text>
        <text x="200" y="100" fill="#fff" font-size="11">${a+2}</text>
      </svg>`
      return {
        text: `Найдите объём прямоугольного параллелепипеда с рёбрами ${a}, ${a+1} и ${a+2}.`,
        answer: String(a*(a+1)*(a+2)),
        solution: `V = ${a}·${a+1}·${a+2} = ${a*(a+1)*(a+2)}.`,
        image,
      }
    }
    const r = randInt(1, 6)
    const R = 30 + r * 8
    const image = `<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
      <circle cx="150" cy="100" r="${R}" fill="none" stroke="#6C5CE7" stroke-width="2"/>
      <ellipse cx="150" cy="100" rx="${R}" ry="${R/3}" fill="none" stroke="#555" stroke-dasharray="4 4" stroke-width="1"/>
      <line x1="150" y1="100" x2="${150+R}" y2="100" stroke="#777" stroke-dasharray="4 4" stroke-width="1"/>
      <text x="150" y="${100+R+18}" fill="#fff" font-size="12" text-anchor="middle">r = ${r}</text>
    </svg>`
    return {
      text: `Радиус шара равен ${r}. Найдите его объём, делённый на π.`,
      answer: String((4*r*r*r)/3),
      solution: `V = (4/3)π·${r*r*r} = ${(4*r*r*r)/3}π. Делим на π: ${(4*r*r*r)/3}.`,
      image,
    }
  },

  // №4. Вероятность (классическая) — без чертежей
  n4: () => {
    const type = randInt(1, 3)
    if (type === 1) {
      const sum = randInt(2, 12)
      const good = [0,0,1,2,3,4,5,6,5,4,3,2,1][sum]
      const p = good / 36
      return {
        text: `В случайном эксперименте бросают две игральные кости. Найдите вероятность того, что в сумме выпадет ${sum} очков. Ответ округлите до сотых.`,
        answer: p.toFixed(2).replace('.', ','),
        solution: `Всего 36 исходов, подходящих ${good}. P = ${good}/36 ≈ ${p.toFixed(2)}.`,
      }
    }
    if (type === 2) {
      const total = randInt(20, 100)
      const yellow = randInt(1, Math.floor(total/2))
      const notY = total - yellow
      return {
        text: `В фирме такси ${total} машин, из них ${yellow} — жёлтые. Найдите вероятность того, что приедет не жёлтая машина.`,
        answer: String(notY/total).replace('.', ','),
        solution: `Не жёлтых: ${notY}. P = ${notY}/${total} = ${notY/total}.`,
      }
    }
    const total = randInt(10, 50)
    const happy = randInt(1, Math.floor(total/2))
    return {
      text: `На экзамене ${total} билетов, из них ${happy} — счастливые. Найдите вероятность того, что попадётся счастливый.`,
      answer: String(happy/total).replace('.', ','),
      solution: `P = ${happy}/${total} = ${happy/total}.`,
    }
  },

  // №5. Вероятность (сложные события) — без чертежей
  n5: () => {
    const type = randInt(1, 3)
    if (type === 1) {
      const p1 = randInt(5, 95)/100
      const p2 = randInt(5, 95)/100
      return {
        text: `Вероятность того, что первая машина приедет вовремя, равна ${p1}, вторая — ${p2}. Найдите вероятность того, что обе приедут вовремя.`,
        answer: String(Number((p1*p2).toFixed(4))).replace('.', ','),
        solution: `P = ${p1} · ${p2} = ${Number((p1*p2).toFixed(4))}.`,
      }
    }
    if (type === 2) {
      const p = randInt(5, 95)/100
      return {
        text: `Вероятность попадания в мишень при одном выстреле равна ${p}. Найдите вероятность промаха.`,
        answer: String(Number((1-p).toFixed(2))).replace('.', ','),
        solution: `P(промах) = 1 − ${p} = ${1-p}.`,
      }
    }
    return {
      text: `Монету бросают три раза. Найдите вероятность того, что орёл выпадет ровно два раза.`,
      answer: '0,375',
      solution: `Всего исходов 8. Подходящих 3. P = 3/8 = 0,375.`,
    }
  },

  // №6. Уравнения — без чертежей
  n6: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const a = randInt(2, 9), c = randInt(2, 9)
      const x = randInt(-9, 9)
      const b = randInt(1, 20)
      const d = (a - c) * x + b
      return {
        text: `Решите уравнение: ${a}x + ${b} = ${c}x + ${d}. В ответе укажите x.`,
        answer: String(x),
        solution: `${a}x − ${c}x = ${d} − ${b} → x = ${x}.`,
      }
    }
    if (type === 2) {
      const p = randInt(-9, 9)
      const q = randInt(-9, 9)
      const b = -(p+q), c = p*q
      return {
        text: `Решите уравнение: x² ${b>=0?'+ '+b:'− '+(-b)}x ${c>=0?'+ '+c:'− '+(-c)} = 0. В ответе укажите больший корень.`,
        answer: String(Math.max(p,q)),
        solution: `Корни: ${p} и ${q}. Больший: ${Math.max(p,q)}.`,
      }
    }
    if (type === 3) {
      const base = randInt(2, 5)
      const exp = randInt(2, 4)
      const target = base**exp
      const shift = randInt(-3, 3)
      return {
        text: `Решите уравнение: ${base}^(x ${shift>=0?'+ '+shift:'− '+(-shift)}) = ${target}. В ответе укажите x.`,
        answer: String(exp - shift),
        solution: `${target} = ${base}^${exp} → x = ${exp - shift}.`,
      }
    }
    const a = randInt(1, 6), b = randInt(1, 9)
    return {
      text: `Решите уравнение: log_${a} x = ${b}. В ответе укажите x.`,
      answer: String(a**b),
      solution: `x = ${a}^${b} = ${a**b}.`,
    }
  },

  // №7. Вычисления и преобразования — без чертежей
  n7: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const a = randInt(2, 5)
      const m = randInt(2, 6)
      const n = randInt(1, m)
      return {
        text: `Найдите значение выражения: ${a}^${m} · ${a}^(−${n}).`,
        answer: String(a**(m-n)),
        solution: `${a}^(${m}−${n}) = ${a** (m-n)}.`,
      }
    }
    if (type === 2) {
      const a = randInt(2, 5), m = randInt(1, 5), p = randInt(1, 5)
      return {
        text: `Найдите значение выражения: (${a}^${m})^${p}.`,
        answer: String(a**(m*p)),
        solution: `${a}^(${m}·${p}) = ${a**(m*p)}.`,
      }
    }
    if (type === 3) {
      const a = randInt(2, 6), b = randInt(2, 6)
      return {
        text: `Найдите значение выражения: √${a*a} · √${b*b}.`,
        answer: String(a*b),
        solution: `${a} · ${b} = ${a*b}.`,
      }
    }
    const base = randInt(2, 5), arg = randInt(2, 3), extra = randInt(1, 6)
    return {
      text: `Найдите значение выражения: log_${base} ${base**arg} + ${extra}.`,
      answer: String(arg + extra),
      solution: `log = ${arg}, сумма = ${arg + extra}.`,
    }
  },

  // №8. Производная и первообразная — график касательной
  n8: () => {
    const type = randInt(1, 3)
    if (type === 1) {
      const a = randInt(1, 5), b = randInt(-5, 5), x0 = randInt(-3, 3)
      const deriv = 2*a*x0 + b
      return {
        text: `Найдите значение производной функции f(x) = ${a}x² ${b>=0?'+ '+b:'− '+(-b)}x в точке x = ${x0}.`,
        answer: String(deriv),
        solution: `f'(x) = ${2*a}x ${b>=0?'+ '+b:'− '+(-b)} → ${deriv}.`,
      }
    }
    if (type === 2) {
      const a = randInt(1, 4), b = randInt(-5, 5)
      const x = randInt(-3, 3)
      const kk = 2*a*x + b
      return {
        text: `Прямая y = ${kk}x + 7 параллельна касательной к графику функции f(x) = ${a}x² ${b>=0?'+ '+b:'− '+(-b)}x. Найдите абсциссу точки касания.`,
        answer: String(x),
        solution: `f'(x) = ${2*a}x ${b>=0?'+ '+b:'− '+(-b)} = ${kk} → x = ${x}.`,
      }
    }
    const a = randInt(3, 9), x = randInt(1, 4)
    const res = (a/3)*x**3
    return {
      text: `Найдите значение первообразной F(x) = (${a}/3)x³ в точке x = ${x}.`,
      answer: String(res),
      solution: `F(${x}) = (${a}/3)·${x**3} = ${res}.`,
    }
  },

  // №9. Прикладные задачи — без чертежей
  n9: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const v = randInt(30, 120)
      const t = pick([0.25, 0.5, 1, 1.5, 2])
      return {
        text: `Автомобиль движется со скоростью ${v} км/ч. Какой путь он пройдёт за ${t*60} минут? Ответ дайте в километрах.`,
        answer: String(v*t),
        solution: `${t*60} мин = ${t} ч. S = ${v}·${t} = ${v*t}.`,
      }
    }
    if (type === 2) {
      const p = randInt(100, 1000), d = pick([5,10,15,20,25])
      return {
        text: `Товар стоил ${p} рублей. Цену повысили на ${d}%. Сколько стал стоить товар?`,
        answer: String(p*(1+d/100)),
        solution: `Новая цена: ${p*(1+d/100)}.`,
      }
    }
    if (type === 3) {
      const [ss, vv, tt] = pick([[100,50,2],[120,60,2],[150,50,3],[200,80,2.5],[180,60,3]])
      return {
        text: `Поезд едет со скоростью ${vv} км/ч. За какое время он проедет ${ss} км? Ответ дайте в часах.`,
        answer: String(tt),
        solution: `t = ${ss}/${vv} = ${tt} ч.`,
      }
    }
    const salary = pick([20000, 30000, 40000, 50000, 60000])
    return {
      text: `Налог на доходы составляет 13% от заработной платы. Зарплата ${salary} рублей. Сколько рублей составит налог?`,
      answer: String(salary*0.13),
      solution: `0,13 · ${salary} = ${salary*0.13}.`,
    }
  },

  // №10. Текстовые задачи — без чертежей
  n10: () => {
    const type = randInt(1, 3)
    if (type === 1) {
      const v1 = randInt(10, 30), v2 = randInt(10, 30), t = randInt(1, 5)
      return {
        text: `Два велосипедиста выехали навстречу друг другу из пунктов, расстояние между которыми ${(v1+v2)*t} км, со скоростями ${v1} км/ч и ${v2} км/ч. Через сколько часов они встретятся?`,
        answer: String(t),
        solution: `Скорость сближения: ${v1+v2}. Время: ${(v1+v2)*t}/(${v1+v2}) = ${t}.`,
      }
    }
    if (type === 2) {
      const own = randInt(10, 25), cur = randInt(1, 5), t = randInt(1, 4)
      return {
        text: `Катер прошёл ${(own+cur)*t} км по течению реки за ${t} ч. Скорость течения ${cur} км/ч. Найдите собственную скорость катера.`,
        answer: String(own),
        solution: `По течению: ${own+cur}. Собственная: ${own+cur}−${cur} = ${own}.`,
      }
    }
    const pairs = [[2,6,1.5],[3,6,2],[4,4,2],[2,2,1],[3,3,1.5]]
    const [a,b,t] = pick(pairs)
    return {
      text: `Один рабочий выполняет работу за ${a} часов, другой — за ${b} часа. За сколько часов они выполнят работу вместе?`,
      answer: String(t),
      solution: `1/${a}+1/${b}, время = ${t} ч.`,
    }
  },

  // №11. Графики функций — мини-график с подписью
  n11: () => {
    const type = randInt(1, 2)
    if (type === 1) {
      const k = randInt(1, 5), b = randInt(-5, 5), x = randInt(-5, 5)
      const y = k*x + b
      const px = (v) => 150 + v*18
      const py = (v) => 90 - v*10
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        <line x1="0" y1="90" x2="300" y2="90" stroke="#555"/>
        <line x1="150" y1="0" x2="150" y2="180" stroke="#555"/>
        <line x1="${px(-8)}" y1="${py(-8*k+b)}" x2="${px(8)}" y2="${py(8*k+b)}" stroke="#6C5CE7" stroke-width="2"/>
      </svg>`
      return {
        text: `Функция задана формулой y = ${k}x ${b>=0?'+ '+b:'− '+(-b)}. Найдите значение функции при x = ${x}.`,
        answer: String(y),
        solution: `y = ${k}·${x} ${b>=0?'+ '+b:'− '+(-b)} = ${y}.`,
        image,
      }
    }
    const a = pick([1,-1,2,-2]), b = randInt(-5,5), c = randInt(-5,5), x = randInt(-4,4)
    const y = a*x*x + b*x + c
    return {
      text: `Функция задана формулой y = ${a}x² ${b>=0?'+ '+b:'− '+(-b)}x ${c>=0?'+ '+c:'− '+(-c)}. Найдите значение функции при x = ${x}.`,
      answer: String(y),
      solution: `y = ${y}.`,
    }
  },

  // №12. Исследование функций — график параболы с вершиной
  n12: () => {
    const a = pick([1,-1,2,-2])
    const x0 = randInt(-4, 4)
    const b = -2*a*x0
    const c = randInt(-8, 8)
    const isMin = a > 0
    const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
      <line x1="0" y1="90" x2="300" y2="90" stroke="#555"/>
      <line x1="150" y1="0" x2="150" y2="180" stroke="#555"/>
      <path d="M 60,160 Q 150,10 240,160" fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
      <circle cx="150" cy="80" r="4" fill="#FF6B6B"/>
      <text x="158" y="76" fill="#aaa" font-size="11">x₀ = ${x0}</text>
    </svg>`
    return {
      text: `Найдите точку ${isMin ? 'минимума' : 'максимума'} функции f(x) = ${a}x² ${b>=0?'+ '+b:'− '+(-b)}x ${c>=0?'+ '+c:'− '+(-c)}.`,
      answer: String(x0),
      solution: `f'(x) = ${2*a}x ${b>=0?'+ '+b:'− '+(-b)} = 0 → x = ${x0}.`,
      image,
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
