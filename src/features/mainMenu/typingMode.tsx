import { Button } from "#components/ui/button"
import { Input } from "#components/ui/input"
import { randomPick } from "#lib/kanaUtils"
import { useEffect, useState } from "react"

const TypingMode = ({ typingMode, close, kanas }) => {
  const KanaItem = kanas
  interface item {
    id: string
    char: string
    romaji: string
  }
  const defaultPlayingPage = "top-0 left-0 w-screen bg-white h-screen z-50"
  const togglePlayingPage = `${defaultPlayingPage} ${typingMode}`

  // random kana
  const [random, setRandom] = useState<item | null>(null)
  const [prev, setPrev] = useState(-1)
  let randomIndex

  // check user answer
  const [answer, setAnswer] = useState('')
  
  // streak answer
  const [streak, setStreak] = useState(0)
  const [highestStreak, setHighestStreak] = useState(streak)

  console.log(random)
  
  const cekJawaban = () => {
    randomPick({ KanaItem, setRandom, prev, setPrev, randomIndex })

    if (answer.toLowerCase() === random?.romaji) {
      setStreak(streak + 1)
      if ((streak + 1) > highestStreak) {
        setHighestStreak(streak + 1)
      }
    } else {
      setStreak(0)
    }
    setAnswer('')
  }

  useEffect(() => {
    randomPick({ KanaItem, setRandom, prev, setPrev, randomIndex })
  }, [])

  return (
    <div className={togglePlayingPage}>
      <Button onClick={close}>X</Button>
      <div className="w-full h-full justify-center items-center flex-col flex">
        <p>Streak: {streak}    |     Highest Streak: {highestStreak}</p>
        <div className="font-bold zoom-1000">{random?.char}</div>
        <div className="flex-col flex items-center justify-center gap-2">
          <form onSubmit={e => { e.preventDefault(); cekJawaban() }}>
            <Input value={answer} onChange={e => setAnswer(e.target.value)} autoFocus autoComplete="off" spellCheck="false" required></Input>
          </form>
        </div>
      </div>
    </div>
  )
}

export default TypingMode