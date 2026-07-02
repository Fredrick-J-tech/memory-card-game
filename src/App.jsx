
import React, { useEffect, useState } from 'react'
import GameHeader from './components/GameHeader'
import Card from './components/Card';
import WinMessage from './WinMessage';

const cardValues = [
  "🍎",
  "🍌",
  "🍒",
  "🥭",
  "🍈",
  "🫐",
  "🍓",
  "🍋",
  "🍎",
  "🍌",
  "🍒",
  "🥭",
  "🍈",
  "🫐",
  "🍓",
  "🍋",
  
];

const App = () => {
  const [cards, setCards] = useState([])
  const [flippedCards, setFlippedCards] = useState([])
  const [matchedCards, setMatchedCards] = useState([])
  const [score, setScore] = useState(0)
  const [moves, setMoves] = useState(0)
  const [isLocked, setIsLocked] = useState(false)

  const shuffleArray = (array) => {
    const shuffled = [...array]

    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }

    return shuffled
  }

  const initializeGame = () => {
    // SHUFFLE THE CARDS

    const shuffled = shuffleArray (cardValues)

    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }))

    setCards(finalCards)
    setIsLocked(false)
    setMoves(0)
    setScore(0)
    setMatchedCards([])
    setFlippedCards([])

  }

  useEffect(() => {
    initializeGame()
  }, [])

  const handleCardClick = (card) => {
    if (card.isFlipped || card.isMatched || isLocked || flippedCards.length === 2) {
      return
    }

    const newCards = cards.map((c) => {
      if (c.id === card.id) {
        return { ...c, isFlipped: true }
      }
      return c
    })

    setCards(newCards)

    const newFlippedCards = [...flippedCards, card.id]
    setFlippedCards(newFlippedCards)

    if (flippedCards.length === 1) {
      setIsLocked(true)
      const firstCard = cards[flippedCards[0]]

      if (firstCard.value === card.value) {
        setTimeout(() => {
          setMatchedCards((prev) => [...prev, firstCard.id, card.id])
          setScore((prev) => prev + 1)
          setCards((prev) =>
            prev.map((c) =>
              c.id === card.id || c.id === firstCard.id
                ? { ...c, isMatched: true }
                : c,
            ),
          )
          setFlippedCards([])
          setIsLocked(false)
        }, 500)
      } else {
        setTimeout(() => {
          const flippedBackCard = newCards.map((c) => {
            if (newFlippedCards.includes(c.id)) {
              return { ...c, isFlipped: false }
            }
            return c
          })

          setCards(flippedBackCard)
          setFlippedCards([])
          setIsLocked(false)
        }, 1000)
      }

      setMoves((prev) => prev + 1)
    }
  }

  const isGameComplete = matchedCards.length === cardValues.length

  return (
    <div className='app'>
      <GameHeader score={score} moves={moves} onReset={initializeGame} />
      {isGameComplete &&<WinMessage moves={moves}/>}

      <div className='cards-grid'>
        {cards.map((card) => (
          <Card key={card.id} card={card} onClick={handleCardClick} />
        ))}
      </div>
    </div>
  )
}

export default App
