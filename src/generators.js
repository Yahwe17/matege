function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}
function frac(num, den) {
  return `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`
}

const GRID = 16
function snap(v) {
  return Math.round(v / GRID) * GRID
}
const defsGrid = `<defs><pattern id="grid" width="${GRID}" height="${GRID}" patternUnits="userSpaceOnUse"><path d="M ${GRID} 0 L 0 0 0 ${GRID}" fill="none" stroke="#2a2f3a" stroke-width="1"/></pattern></defs><rect width="300" height="180" fill="url(#grid)"/>`

function poly(a, b, c) {
  const bPart = b === 0 ? '' : (b > 0 ? ` + ${b}x` : ` − ${-b}x`)
  const cPart = c === 0 ? '' : (c > 0 ? ` + ${c}` : ` − ${-c}`)
  return `${a}x<sup>2</sup>${bPart}${cPart}`
}

export const GENERATORS = {
  n1: () => {
    const type = randInt(1, 5)
    if (type === 1) {
      const triples = [[3,4,5],[6,8,10],[5,12,13],[8,15,17],[9,12,15],[7,24,25]]
      const [a,b,c] = pick(triples)
      const max = Math.max(a,b,c)
      const sa = snap((a / max) * 128)
      const sb = snap((b / max) * 128)
      const x0 = snap(64), y0 = snap(160)
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        ${defsGrid}
        <polygon points="${x0},${y0} ${x0},${y0-sa} ${x0+sb},${y0}" fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
        <rect x="${x0}" y="${y0-16}" width="16" height="16" fill="none" stroke="#999" stroke-width="1"/>
        <text x="${x0-16}" y="${y0-sa-6}" fill="#aaa" font-size="13">A</text>
        <text x="${x0+sb+8}" y="${y0+8}" fill="#aaa" font-size="13">B</text>
        <text x="${x0-16}" y="${y0+20}" fill="#aaa" font-size="13">C</text>
        <text x="${x0-24}" y="${y0-sa/2}" fill="#fff" font-size="12">${a}</text>
        <text x="${x0+sb/2}" y="${y0+20}" fill="#fff" font-size="12">${b}</text>
        <text x="${x0+sb/2+12}" y="${y0-sa/2-8}" fill="#fff" font-size="12">?</text>
      </svg>`
      return {
        text: `В треугольнике ABC угол C равен 90°, AC = ${a}, BC = ${b}. Найдите AB.`,
        answer: String(c),
        solution: `По теореме Пифагора: AB<sup>2</sup> = ${a}<sup>2</sup> + ${b}<sup>2</sup> = ${a*a} + ${b*b} = ${c*c}, AB = ${c}.`,
        image,
      }
    }
    if (type === 2) {
      const even = randInt(1, 6) * 2
      const s = (even*even)/4
      const side = snap((even / 12) * 96)
      const h = snap(side * Math.sqrt(3) / 2)
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        ${defsGrid}
        <polygon points="${snap(150)},${snap(128 - h)} ${snap(150 - side/2)},128 ${snap(150 + side/2)},128" fill="none" stroke="#6C5CE7" stroke-width="2.5"/>
        <text x="150" y="112" fill="#fff" font-size="12" text-anchor="middle">${even}</text>
        <text x="150" y="148" fill="#aaa" font-size="12" text-anchor="middle">равносторонний</text>
      </svg>`
      return {
        text: `Сторона равностороннего треугольника равна ${even}. Найдите его площадь, делённую на √3.`,
        answer: String(s),
        solution: `S = ${frac(`${even}<sup>2</sup>√3`, '4')} = ${s}√3. Делим на √3: ${s}.`,
        image,
      }
    }
    if (type === 3) {
      const r = randInt(2, 12)
      const R = snap(48 + r * 2)
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        ${defsGrid}
        <circle cx="150" cy="90" r="${R}" fill="none" stroke="#6C5CE7" stroke-width="2"/>
        <line x1="150" y1="90" x2="${150 + R}" y2="90" stroke="#777" stroke-dasharray="4 4" stroke-width="1"/>
        <circle cx="150" cy="90" r="3" fill="#aaa"/>
        <text x="150" y="108" fill="#aaa" font-size="12" text-anchor="middle">O</text>
        <text x="${150 + R/2}" y="82" fill="#fff" font-size="12" text-anchor="middle">r=${r}</text>
      </svg>`
      return {
        text: `Найдите длину окружности радиуса ${r}, делённую на π.`,
        answer: String(2*r),
        solution: `C = 2πr = ${2*r}π. Делим на π: ${2*r}.`,
        image,
      }
    }
    if (type === 4) {
      const central = 2 * randInt(20, 60)
      const inscribed = central / 2
      return {
        text: `Точка O — центр окружности. Угол AOB равен ${central}°. Найдите вписанный угол ACB, опирающийся на ту же дугу AB.`,
        answer: String(inscribed),
        solution: `Вписанный угол равен половине центрального, опирающегося на ту же дугу: ${central}° ÷ 2 = ${inscribed}°.`,
      }
    }
    // type === 5
    if (randInt(0, 1) === 0) {
      const a = randInt(3, 10)
      const b = a + 2 * randInt(1, 4)
      const h = randInt(2, 8)
      const area = ((a + b) / 2) * h
      return {
        text: `В трапеции основания равны ${a} и ${b}, высота равна ${h}. Найдите площадь трапеции.`,
        answer: String(area),
        solution: `S = (a + b)/2 · h = (${a} + ${b})/2 · ${h} = ${area}.`,
      }
    }
    const a = randInt(3, 10)
    const h = randInt(2, 8)
    const area = a * h
    return {
      text: `В параллелограмме основание равно ${a}, высота равна ${h}. Найдите площадь параллелограмма.`,
      answer: String(area),
      solution: `S = a · h = ${a} · ${h} = ${area}.`,
    }
  },

  n2: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const ax = randInt(-4, 4), ay = randInt(-3, 3)
      const bx = randInt(-4, 4), by = randInt(-3, 3)
      const px = (x) => 150 + x * GRID
      const py = (y) => 90 - y * GRID
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        ${defsGrid}
        <line x1="150" y1="0" x2="150" y2="180" stroke="#555" stroke-width="1"/>
        <line x1="0" y1="90" x2="300" y2="90" stroke="#555" stroke-width="1"/>
        <line x1="150" y1="90" x2="${px(ax)}" y2="${py(ay)}" stroke="#6C5CE7" stroke-width="2"/>
        <line x1="150" y1="90" x2="${px(bx)}" y2="${py(by)}" stroke="#FF6B6B" stroke-width="2"/>
        <text x="${px(ax)+6}" y="${py(ay)-6}" fill="#A29BFE" font-size="12">a</text>
        <text x="${px(bx)+6}" y="${py(by)-6}" fill="#FFB3B3" font-size="12">b</text>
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
      const px = 150 + x * GRID
      const py = 90 - y * GRID
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        ${defsGrid}
        <line x1="150" y1="0" x2="150" y2="180" stroke="#555" stroke-width="1"/>
        <line x1="0" y1="90" x2="300" y2="90" stroke="#555" stroke-width="1"/>
        <line x1="150" y1="90" x2="${px}" y2="${py}" stroke="#6C5CE7" stroke-width="2"/>
        <circle cx="${px}" cy="${py}" r="3" fill="#6C5CE7"/>
        <text x="${px+6}" y="${py-6}" fill="#A29BFE" font-size="12">a(${x};${y})</text>
      </svg>`
      return {
        text: `Найдите длину вектора a(${x}; ${y}).`,
        answer: String(len),
        solution: `|a| = √(${x}<sup>2</sup> + ${y}<sup>2</sup>) = ${len}.`,
        image,
      }
    }
    if (type === 3) {
      const [a,b,c] = pick([[3,4,5],[6,8,10]])
      const x1 = randInt(-4, 2), y1 = randInt(-3, 2)
      const x2 = x1 + a, y2 = y1 + b
      const px = (x) => 150 + x * GRID
      const py = (y) => 90 - y * GRID
      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        ${defsGrid}
        <line x1="150" y1="0" x2="150" y2="180" stroke="#555" stroke-width="1"/>
        <line x1="0" y1="90" x2="300" y2="90" stroke="#555" stroke-width="1"/>
        <line x1="${px(x1)}" y1="${py(y1)}" x2="${px(x2)}" y2="${py(y2)}" stroke="#6C5CE7" stroke-width="2"/>
        <circle cx="${px(x1)}" cy="${py(y1)}" r="3" fill="#6C5CE7"/>
        <circle cx="${px(x2)}" cy="${py(y2)}" r="3" fill="#6C5CE7"/>
        <text x="${px(x1)-12}" y="${py(y1)-6}" fill="#A29BFE" font-size="12">A</text>
        <text x="${px(x2)+6}" y="${py(y2)-6}" fill="#A29BFE" font-size="12">B</text>
      </svg>`
      return {
        text: `Даны точки A(${x1}; ${y1}) и B(${x2}; ${y2}). Найдите длину отрезка AB.`,
        answer: String(c),
        solution: `AB = √(${a}<sup>2</sup> + ${b}<sup>2</sup>) = ${c}.`,
        image,
      }
    }
    const ax = randInt(-5, 5), ay = randInt(-5, 5)
    const bx = randInt(-5, 5), by = randInt(-5, 5)
    const sx = ax + bx, sy = ay + by
    return {
      text: `Даны векторы a(${ax}; ${ay}) и b(${bx}; ${by}). Найдите сумму координат вектора a + b.`,
      answer: String(sx + sy),
      solution: `a + b = (${ax}+${bx}; ${ay}+${by}) = (${sx}; ${sy}). Сумма координат: ${sx} + ${sy} = ${sx+sy}.`,
    }
  },

  n3: () => {
    const type = randInt(1, 7)
    if (type === 1) {
      const a = randInt(2, 10)
      return {
        text: `Ребро куба равно ${a}. Найдите его объём.`,
        answer: String(a*a*a),
        solution: `V = a<sup>3</sup> = ${a}<sup>3</sup> = ${a*a*a}.`,
      }
    }
    if (type === 2) {
      const r = randInt(1, 9), h = randInt(1, 9)
      return {
        text: `Радиус основания цилиндра равен ${r}, высота равна ${h}. Найдите объём цилиндра, делённый на π.`,
        answer: String(r*r*h),
        solution: `V = πr<sup>2</sup>h = π · ${r}<sup>2</sup> · ${h} = ${r*r*h}π. Делим на π: ${r*r*h}.`,
      }
    }
    if (type === 3) {
      const a = randInt(1, 9)
      return {
        text: `Найдите объём прямоугольного параллелепипеда с рёбрами ${a}, ${a+1} и ${a+2}.`,
        answer: String(a*(a+1)*(a+2)),
        solution: `V = ${a}·${a+1}·${a+2} = ${a*(a+1)*(a+2)}.`,
      }
    }
    if (type === 4) {
      const r = randInt(1, 6)
      return {
        text: `Радиус шара равен ${r}. Найдите его объём, делённый на π.`,
        answer: String((4*r*r*r)/3),
        solution: `V = ${frac('4', '3')}πr<sup>3</sup> = ${frac('4', '3')}π · ${r*r*r} = ${(4*r*r*r)/3}π. Делим на π: ${(4*r*r*r)/3}.`,
      }
    }
    if (type === 5) {
      const k = randInt(1, 3)
      const r = 3 * k
      const h = randInt(1, 5)
      const v = r * r * h / 3
      return {
        text: `Радиус основания конуса равен ${r}, высота равна ${h}. Найдите объём конуса, делённый на π.`,
        answer: String(v),
        solution: `V = ${frac('1', '3')}πr<sup>2</sup>h = ${frac('1', '3')}π · ${r*r} · ${h} = ${v}π. Делим на π: ${v}.`,
      }
    }
    if (type === 6) {
      const r = randInt(1, 6)
      return {
        text: `Радиус шара равен ${r}. Найдите площадь его поверхности, делённую на π.`,
        answer: String(4*r*r),
        solution: `S = 4πr<sup>2</sup> = 4π · ${r*r} = ${4*r*r}π. Делим на π: ${4*r*r}.`,
      }
    }
    const a = randInt(2, 6)
    const k = randInt(1, 2)
    const h = 3 * k
    const v = a * a * k
    return {
      text: `В правильной четырёхугольной пирамиде сторона основания равна ${a}, высота равна ${h}. Найдите объём пирамиды.`,
      answer: String(v),
      solution: `V = ${frac('1', '3')}S<sub>осн</sub> · h = ${frac('1', '3')} · ${a*a} · ${h} = ${v}.`,
    }
  },

  n4: () => {
    const type = randInt(1, 4)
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
    if (type === 3) {
      const total = randInt(10, 50)
      const happy = randInt(1, Math.floor(total/2))
      return {
        text: `На экзамене ${total} билетов, из них ${happy} — счастливые. Найдите вероятность того, что попадётся счастливый.`,
        answer: String(happy/total).replace('.', ','),
        solution: `P = ${happy}/${total} = ${happy/total}.`,
      }
    }
    const N = pick([10, 20, 25, 50])
    const K = randInt(1, N - 1)
    const p = K / N
    return {
      text: `В урне ${N} шаров, из них ${K} красных. Найдите вероятность того, что вынутый шар красный.`,
      answer: p.toFixed(2).replace('.', ','),
      solution: `P = ${K}/${N} = ${p.toFixed(2)}.`,
    }
  },

  n5: () => {
    const type = randInt(1, 4)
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
    if (type === 3) {
      return {
        text: `Монету бросают три раза. Найдите вероятность того, что орёл выпадет ровно два раза.`,
        answer: '0,375',
        solution: `Всего исходов 8. Подходящих 3. P = ${frac('3', '8')} = 0,375.`,
      }
    }
    const p = pick([0.5, 0.6, 0.7, 0.8])
    const P = 1 - (1 - p) * (1 - p)
    return {
      text: `Вероятность попадания в мишень при одном выстреле равна ${p}. Стреляют два раза. Найдите вероятность того, что цель будет поражена хотя бы один раз.`,
      answer: String(Number(P.toFixed(2))).replace('.', ','),
      solution: `P(хотя бы один) = 1 − P(ни одного) = 1 − (1−${p})<sup>2</sup> = ${Number(P.toFixed(2))}.`,
    }
  },

  n6: () => {
    const type = randInt(1, 5)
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
        text: `Решите уравнение: x<sup>2</sup> ${b>=0?'+ '+b:'− '+(-b)}x ${c>=0?'+ '+c:'− '+(-c)} = 0. В ответе укажите больший корень.`,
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
        text: `Решите уравнение: ${base}<sup>(x ${shift>=0?'+ '+shift:'− '+(-shift)})</sup> = ${target}. В ответе укажите x.`,
        answer: String(exp - shift),
        solution: `${target} = ${base}<sup>${exp}</sup> → x = ${exp - shift}.`,
      }
    }
    if (type === 4) {
      const a = randInt(1, 6), b = randInt(1, 9)
      return {
        text: `Решите уравнение: log<sub>${a}</sub> x = ${b}. В ответе укажите x.`,
        answer: String(a**b),
        solution: `x = ${a}<sup>${b}</sup> = ${a**b}.`,
      }
    }
    const b = randInt(3, 6)
    const a = randInt(1, b*b - 1)
    const x = b*b - a
    return {
      text: `Решите уравнение: √(x + ${a}) = ${b}. В ответе укажите x.`,
      answer: String(x),
      solution: `x + ${a} = ${b}<sup>2</sup> = ${b*b} → x = ${b*b} − ${a} = ${x}.`,
    }
  },

  n7: () => {
    const type = randInt(1, 6)
    if (type === 1) {
      const a = randInt(2, 5)
      const m = randInt(2, 6)
      const n = randInt(1, m)
      return {
        text: `Найдите значение выражения: ${a}<sup>${m}</sup> · ${a}<sup>−${n}</sup>.`,
        answer: String(a**(m-n)),
        solution: `${a}<sup>(${m}−${n})</sup> = ${a**(m-n)}.`,
      }
    }
    if (type === 2) {
      const a = randInt(2, 5), m = randInt(1, 5), p = randInt(1, 5)
      return {
        text: `Найдите значение выражения: (${a}<sup>${m}</sup>)<sup>${p}</sup>.`,
        answer: String(a**(m*p)),
        solution: `${a}<sup>(${m}·${p})</sup> = ${a**(m*p)}.`,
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
    if (type === 4) {
      const base = randInt(2, 5), arg = randInt(2, 3), extra = randInt(1, 6)
      return {
        text: `Найдите значение выражения: log<sub>${base}</sub> ${base**arg} + ${extra}.`,
        answer: String(arg + extra),
        solution: `log<sub>${base}</sub> ${base**arg} = ${arg}, сумма = ${arg + extra}.`,
      }
    }
    if (type === 5) {
      const a = randInt(2, 5), b = randInt(2, 10)
      return {
        text: `Найдите значение выражения: ${a}<sup>log<sub>${a}</sub> ${b}</sup>.`,
        answer: String(b),
        solution: `По определению логарифма: ${a}<sup>log<sub>${a}</sub> ${b}</sup> = ${b}.`,
      }
    }
    const a = randInt(2, 5)
    const m = randInt(3, 5), n = randInt(1, m - 1)
    return {
      text: `Найдите значение выражения: log<sub>${a}</sub> ${a**m} − log<sub>${a}</sub> ${a**n}.`,
      answer: String(m - n),
      solution: `log<sub>${a}</sub> ${a**m} = ${m}, log<sub>${a}</sub> ${a**n} = ${n}. Разность: ${m - n}.`,
    }
  },

  n8: () => {
    const type = randInt(1, 5)
    if (type === 1) {
      const a = randInt(1, 5), b = randInt(-5, 5), x0 = randInt(-3, 3)
      const deriv = 2*a*x0 + b
      return {
        text: `Найдите значение производной функции f(x) = ${poly(a, b, 0)} в точке x = ${x0}.`,
        answer: String(deriv),
        solution: `f'(x) = ${2*a}x ${b>=0?'+ '+b:'− '+(-b)} → ${deriv}.`,
      }
    }
    if (type === 2) {
      const a = randInt(1, 4), b = randInt(-5, 5)
      const x = randInt(-3, 3)
      const kk = 2*a*x + b
      return {
        text: `Прямая y = ${kk}x + 7 параллельна касательной к графику функции f(x) = ${poly(a, b, 0)}. Найдите абсциссу точки касания.`,
        answer: String(x),
        solution: `f'(x) = ${2*a}x ${b>=0?'+ '+b:'− '+(-b)} = ${kk} → x = ${x}.`,
      }
    }
    if (type === 3) {
      const a = randInt(3, 9), x = randInt(1, 4)
      const res = (a/3)*x**3
      return {
        text: `Найдите значение первообразной F(x) = ${frac(a, 3)}x<sup>3</sup> в точке x = ${x}.`,
        answer: String(res),
        solution: `F(${x}) = ${frac(a, 3)} · ${x}<sup>3</sup> = ${res}.`,
      }
    }
    if (type === 4) {
      const a = randInt(1, 5), t0 = randInt(1, 5), b = randInt(0, 10)
      const v = 2*t0 + a
      return {
        text: `Материальная точка движется прямолинейно по закону s(t) = t<sup>2</sup> + ${a}t + ${b} (s — в метрах, t — в секундах). Найдите скорость в момент t = ${t0} с.`,
        answer: String(v),
        solution: `v(t) = s'(t) = 2t + ${a}. При t = ${t0}: 2·${t0} + ${a} = ${v}.`,
      }
    }
    const a = randInt(1, 5), x0 = randInt(1, 4)
    const deriv = 3*x0*x0 + a
    return {
      text: `Найдите значение производной функции f(x) = x<sup>3</sup> + ${a}x в точке x = ${x0}.`,
      answer: String(deriv),
      solution: `f'(x) = 3x<sup>2</sup> + ${a}. При x = ${x0}: 3·${x0*x0} + ${a} = ${deriv}.`,
    }
  },

  n9: () => {
    const type = randInt(1, 5)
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
        solution: `t = ${frac(ss, vv)} = ${tt} ч.`,
      }
    }
    if (type === 4) {
      const salary = pick([20000, 30000, 40000, 50000, 60000])
      return {
        text: `Налог на доходы составляет 13% от заработной платы. Зарплата ${salary} рублей. Сколько рублей составит налог?`,
        answer: String(salary*0.13),
        solution: `0,13 · ${salary} = ${salary*0.13}.`,
      }
    }
    const P = randInt(2, 10) * 100
    const d = pick([10, 15, 20, 25])
    const S = P * (1 - d / 100)
    return {
      text: `Товар после скидки ${d}% стал стоить ${S} рублей. Найдите первоначальную цену.`,
      answer: String(P),
      solution: `P = S / (1 − ${d}/100) = ${S} / ${(1 - d/100).toFixed(2)} = ${P}.`,
    }
  },

  n10: () => {
    const type = randInt(1, 4)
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
    if (type === 3) {
      const pairs = [[2,6,1.5],[3,6,2],[4,4,2],[2,2,1],[3,3,1.5]]
      const [a,b,t] = pick(pairs)
      return {
        text: `Один рабочий выполняет работу за ${a} часов, другой — за ${b} часа. За сколько часов они выполнят работу вместе?`,
        answer: String(t),
        solution: `Время = ${t} ч.`,
      }
    }
    const m = randInt(1, 3)
    const p1 = pick([10, 20, 30, 40])
    const p2 = pick([10, 20, 30, 40])
    const ans = (p1 + p2) / 2
    return {
      text: `Смешали ${m} кг раствора с концентрацией ${p1}% и ${m} кг раствора с концентрацией ${p2}%. Найдите концентрацию получившейся смеси (в %).`,
      answer: String(ans),
      solution: `Кислоты: ${m}·${p1/100} + ${m}·${p2/100} = ${m*(p1+p2)/100}. Общая масса: ${2*m}. Концентрация: ${ans}%.`,
    }
  },

  n11: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const k = pick([-3, -2, -1, 1, 2, 3])
      const b = randInt(-5, 5)
      const x = randInt(-5, 5)
      const y = k * x + b

      const px = (v) => 150 + v * GRID
      const py = (v) => 90 - v * GRID

      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        ${defsGrid}
        <line x1="0" y1="90" x2="300" y2="90" stroke="#555" stroke-width="1"/>
        <line x1="150" y1="0" x2="150" y2="180" stroke="#555" stroke-width="1"/>
        <line x1="${px(-6)}" y1="${py(-6*k + b)}" x2="${px(6)}" y2="${py(6*k + b)}" stroke="#6C5CE7" stroke-width="2"/>
        <circle cx="${px(x)}" cy="${py(y)}" r="3" fill="#FF6B6B"/>
      </svg>`
      const bPart = b === 0 ? '' : (b > 0 ? ` + ${b}` : ` − ${-b}`)
      return {
        text: `Функция задана формулой y = ${k}x${bPart}. Найдите значение функции при x = ${x}.`,
        answer: String(y),
        solution: `y = ${k}·${x}${bPart} = ${y}.`,
        image,
        gridSize: GRID,
      }
    }
    if (type === 2) {
      const a = pick([1, -1, 2, -2])
      const b = randInt(-5, 5)
      const c = randInt(-5, 5)
      const x = randInt(-4, 4)
      const y = a * x * x + b * x + c

      const pts = []
      for (let i = -6; i <= 6; i += 0.5) {
        const yy = a * i * i + b * i + c
        pts.push(`${150 + i * GRID},${90 - yy * GRID}`)
      }

      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        ${defsGrid}
        <line x1="0" y1="90" x2="300" y2="90" stroke="#555" stroke-width="1"/>
        <line x1="150" y1="0" x2="150" y2="180" stroke="#555" stroke-width="1"/>
        <polyline points="${pts.join(' ')}" fill="none" stroke="#6C5CE7" stroke-width="2.2"/>
        <circle cx="${150 + x * GRID}" cy="${90 - y * GRID}" r="3" fill="#FCC419"/>
      </svg>`
      return {
        text: `Функция задана формулой y = ${poly(a, b, c)}. Найдите значение функции при x = ${x}.`,
        answer: String(y),
        solution: `y = ${a}·${x}<sup>2</sup>${b === 0 ? '' : (b > 0 ? ` + ${b}` : ` − ${-b}`)}·${x}${c === 0 ? '' : (c > 0 ? ` + ${c}` : ` − ${-c}`)} = ${y}.`,
        image,
        gridSize: GRID,
      }
    }
    if (type === 3) {
      const x0 = pick([1, 2, 5])
      const k = x0 * randInt(1, 5)
      const y = k / x0
      return {
        text: `Функция задана формулой y = ${k}/x. Найдите значение функции при x = ${x0}.`,
        answer: String(y),
        solution: `y = ${k}/${x0} = ${y}.`,
      }
    }
    const a = randInt(2, 3), x = randInt(1, 4)
    const y = a ** x
    return {
      text: `Функция задана формулой y = ${a}<sup>x</sup>. Найдите значение функции при x = ${x}.`,
      answer: String(y),
      solution: `y = ${a}<sup>${x}</sup> = ${y}.`,
    }
  },

  n12: () => {
    const type = randInt(1, 3)
    if (type === 1) {
      const a = pick([1, -1, 2, -2])
      const x0 = randInt(-4, 4)
      const b = -2 * a * x0
      const c = randInt(-6, 6)
      const isMin = a > 0

      const y0 = a * x0 * x0 + b * x0 + c

      let S = 2
      for (let tryS = 16; tryS >= 2; tryS -= 2) {
        let ok = true
        for (let i = -6; i <= 6; i += 1) {
          const xx = x0 + i
          const yy = a * xx * xx + b * xx + c
          if (Math.abs((yy - y0) * tryS) > 60) { ok = false; break }
        }
        if (ok) { S = tryS; break }
      }

      const cx = 150 - x0 * S
      const cy = 90 + y0 * S

      const px = (x) => cx + x * S
      const py = (y) => cy - y * S

      const pts = []
      for (let i = -8; i <= 8; i += 0.25) {
        const xx = x0 + i
        const yy = a * xx * xx + b * xx + c
        pts.push(`${px(xx)},${py(yy)}`)
      }

      const image = `<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg">
        ${defsGrid}
        <line x1="0" y1="${cy}" x2="300" y2="${cy}" stroke="#555" stroke-width="1"/>
        <line x1="${cx}" y1="0" x2="${cx}" y2="180" stroke="#555" stroke-width="1"/>
        <polyline points="${pts.join(' ')}" fill="none" stroke="#6C5CE7" stroke-width="2.2"/>
        <circle cx="${px(x0)}" cy="${py(y0)}" r="3" fill="#FF6B6B" stroke="#fff" stroke-width="1"/>
        <text x="${px(x0) + 8}" y="${py(y0) + 4}" fill="#FFB3B3" font-size="11">x₀ = ${x0}</text>
      </svg>`
      return {
        text: `Найдите точку ${isMin ? 'минимума' : 'максимума'} функции f(x) = ${poly(a, b, c)}.`,
        answer: String(x0),
        solution: `f'(x) = ${2 * a}x ${b >= 0 ? '+ ' + b : '− ' + (-b)} = 0 → x = ${x0}. Это точка ${isMin ? 'минимума' : 'максимума'}.`,
        image,
        gridSize: S,
      }
    }
    const a = randInt(-5, 5)
    if (type === 2) {
      return {
        text: `Найдите точку минимума функции f(x) = x<sup>3</sup> − 3x<sup>2</sup> + ${a}.`,
        answer: '2',
        solution: `f'(x) = 3x<sup>2</sup> − 6x = 3x(x − 2). Критические точки: 0 и 2. При x = 2 производная меняет знак с − на +, это минимум.`,
      }
    }
    return {
      text: `Найдите точку максимума функции f(x) = x<sup>3</sup> − 3x<sup>2</sup> + ${a}.`,
      answer: '0',
      solution: `f'(x) = 3x<sup>2</sup> − 6x = 3x(x − 2). Критические точки: 0 и 2. При x = 0 производная меняет знак с + на −, это максимум.`,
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
