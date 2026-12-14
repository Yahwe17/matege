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
function frac(num, den) {
  return `<span class="frac"><span class="num">${num}</span><span class="den">${den}</span></span>`
}

export const GENERATORS = {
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
        solution: `По теореме Пифагора: AB<sup>2</sup> = ${a}<sup>2</sup> + ${b}<sup>2</sup> = ${a*a} + ${b*b} = ${c*c}, AB = ${c}.`,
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
        solution: `S = ${frac(`${even}<sup>2</sup>√3`, '4')} = ${s}√3. Делим на √3: ${s}.`,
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

  n2: () => {
    const type = randInt(1, 3)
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
        solution: `|a| = √(${x}<sup>2</sup> + ${y}<sup>2</sup>) = ${len}.`,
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
      solution: `AB = √(${a}<sup>2</sup> + ${b}<sup>2</sup>) = ${c}.`,
      image,
    }
  },

  n3: () => {
    const type = randInt(1, 4)
    if (type === 1) {
      const a = randInt(2, 12)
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
    const r = randInt(1, 6)
    return {
      text: `Радиус шара равен ${r}. Найдите его объём, делённый на π.`,
      answer: String((4*r*r*r)/3),
      solution: `V = ${frac('4', '3')}πr<sup>3</sup> = ${frac('4', '3')}π · ${r*r*r} = ${(4*r*r*r)/3}π. Делим на π: ${(4*r*r*r)/3}.`,
    }
  },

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
        text: `В фирме такси ${total} машин, из них ${yellow} — жёлтые. Найдите вероятность того, что приедет
