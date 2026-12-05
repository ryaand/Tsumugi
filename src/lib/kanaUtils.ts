const randomPick = ({ KanaItem, setRandom, prev, setPrev, randomIndex }) => {
  do {
    randomIndex = Math.floor(Math.random() * KanaItem.length)
  } while (prev == randomIndex);

  setRandom(KanaItem[randomIndex])
  setPrev(randomIndex)
}

export { randomPick }