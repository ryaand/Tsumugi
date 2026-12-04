const randomPick = ({ fix, KanaItem, setRandomCard, setRomaji, setFix }) => {
  const randomIndex = Math.floor(Math.random() * KanaItem.length)
  let prev

  if (randomIndex == fix) {
    if (randomIndex == (KanaItem.length - 1)) {
      const question = KanaItem[0]
      setRandomCard(question.char)
      setRomaji(question.romaji)
      prev = 0
    } else {
      const tes = randomIndex + 1
      const question = KanaItem[tes]
      setRandomCard(question.char)
      setRomaji(question.romaji)
      prev = tes
    }
  } else {
    const question = KanaItem[randomIndex]
    setRandomCard(question.char)
    setRomaji(question.romaji)
    prev = randomIndex
  }
  setFix(prev)
}

const checkingAnswer = ({ randomPick, fix, KanaItem, setRandomCard, setRomaji, setFix, answer, setStreak, romaji, streak, highestStreak, setHighestStreak, setAnswer }) => {
  randomPick({ fix, KanaItem, setRandomCard, setRomaji, setFix })
  if (answer.toLowerCase() === romaji) {
    setStreak(streak + 1)
    if ((streak + 1) > highestStreak) {
      setHighestStreak(streak + 1)
    }
  } else {
    setStreak(0)
  }
  setAnswer('')
}

export { randomPick, checkingAnswer }