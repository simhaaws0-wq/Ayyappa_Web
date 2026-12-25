import { useState } from 'react'
import useDeeksha from '../hooks/useDeeksha.js'
import useStorage from '../hooks/useStorage.js'
import Section from '../components/Section.jsx'
import Tracker from '../components/Tracker.jsx'
import Diary from '../components/Diary.jsx'

export default function Journey() {
  const deeksha = useDeeksha()
  const [entries, setEntries, saveError] = useStorage('deeksha.diary', {})
  const [picked, setPicked] = useState(null)
  const day = picked ?? Math.max(1, deeksha.currentDay)

  return (
    <Section title="41 DAYS OF FAITH – MY PATH TO SWAMI AYYAPPAN" intro="Choose a day to open its diary.">
      <Tracker deeksha={deeksha} selected={day} onSelect={setPicked} entries={entries} />
      {/* key resets the form when the day changes */}
      <Diary key={day} day={day} deeksha={deeksha} entries={entries} setEntries={setEntries} saveError={saveError} />
    </Section>
  )
}
