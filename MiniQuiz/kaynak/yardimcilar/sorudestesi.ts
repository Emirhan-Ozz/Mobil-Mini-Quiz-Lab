import { Question } from '../tipler/quiz';

function shuffle<T>(list: readonly T[]): T[] {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Şıkların yerini değiştirip doğru cevabın yeni indexini hesaplıyor
function shuffleOptions(q: Question): Question {
  const order = shuffle([0, 1, 2, 3] as const);
  return {
    ...q,
    options: [q.options[order[0]], q.options[order[1]], q.options[order[2]], q.options[order[3]]],
    correctAnswer: order.indexOf(q.correctAnswer) as Question['correctAnswer'],
  };
}

// Sorular iskambil destesi gibi dağıtılıyor: deste bitene kadar aynı soru iki kez gelmez.
// Deste yeniden karıştırılırken son quizde çıkan sorular en alta konuyor,
// o yüzden art arda iki quizde ortak soru olmuyor.
export function createQuestionDeck(pool: readonly Question[]) {
  let deck: Question[] = [];
  let lastIds = new Set<number>();

  return function draw(count: number): Question[] {
    const picked = deck.splice(0, count);

    if (picked.length < count) {
      const avoid = new Set([...lastIds, ...picked.map((q) => q.id)]);
      const pickedIds = new Set(picked.map((q) => q.id));
      const fresh = pool.filter((q) => !avoid.has(q.id));
      const recent = pool.filter((q) => avoid.has(q.id) && !pickedIds.has(q.id));
      deck = [...shuffle(fresh), ...shuffle(recent)];
      picked.push(...deck.splice(0, count - picked.length));
    }

    lastIds = new Set(picked.map((q) => q.id));
    return picked.map(shuffleOptions);
  };
}
