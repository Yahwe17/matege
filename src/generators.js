// Генераторы уникальных заданий.
// Каждый генератор возвращает объект { text, answer, solution, image? }.
// Если для темы генератора нет — тренажёр берёт задание из TASKS (статика).

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export const GENERATORS = {
  // Тема 1: Простейшая текстовая задача
  t1: () => {
    const price = randInt(15, 60)
    const budget = randInt(100, 600)
    const answer = Math.floor(budget / price)
    const spent = answer * price
    const rest = budget - spent

    return {
      text: `Сырок стоит ${price} рублей. Какое наибольшее число сырков можно купить на ${budget} рублей?`,
      answer: String(answer),
      solution: `${budget} ÷ ${price} ≈ ${(budget / price).toFixed(2)}. Берём целую часть: ${answer} сырков (${spent} руб.). Остаток ${rest} руб. — на следующий не хватает.`,
    }
  },
}

export function generateTask(topicId) {
  const gen = GENERATORS[topicId]
  if (!gen) return null
  return gen()
}
