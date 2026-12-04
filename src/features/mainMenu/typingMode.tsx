import { Button } from "#components/ui/button"
import { Input } from "#components/ui/input"
import { checkingAnswer, randomPick } from "#lib/kanaUtils"
import { useEffect, useState } from "react"

const TypingMode = ({ tes, close, kanas }) => {
  const KanaItem = kanas

  const defaultPlayingPage = "top-0 left-0 w-screen bg-white h-screen z-50"
  const togglePlayingPage = `${defaultPlayingPage} ${tes}`

  // random kana
  const [randomCard, setRandomCard] = useState()
  const [fix, setFix] = useState(0)
  
  // check user answer
  const [answer, setAnswer] = useState('')
  const [romaji, setRomaji] = useState()

  // streak answer
  const [streak, setStreak] = useState(0)
  const [highestStreak, setHighestStreak] = useState(streak)

  useEffect(() => {
    randomPick({ fix, KanaItem, setRandomCard, setRomaji, setFix })
  }, [])

  return (
    <div className={togglePlayingPage}>
      <Button onClick={close}>X</Button>
      <div className="w-full h-full justify-center items-center flex-col flex">
        <p>Streak: {streak}    |     Highest Streak: {highestStreak}</p>
        <div className="font-bold zoom-1000">{randomCard}</div>
        <div className="flex-col flex items-center justify-center gap-2">
          <form onSubmit={e => { e.preventDefault(); checkingAnswer({ randomPick, fix, KanaItem, setRandomCard, setRomaji, setFix, answer, setStreak, romaji, streak, highestStreak, setHighestStreak, setAnswer }) }}>
            <Input value={answer} onChange={e => setAnswer(e.target.value)} autoFocus autoComplete="off" spellCheck="false" required></Input>
          </form>
        </div>
      </div>
    </div>
  )
}

export default TypingMode