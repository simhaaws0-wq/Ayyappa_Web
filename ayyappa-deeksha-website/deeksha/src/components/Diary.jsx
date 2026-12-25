import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Pencil, Trash2, Plus, Save, Download, Upload } from 'lucide-react'
import { diaryFields } from '../data/journey.js'
import { addDays, dateKey, formatDate } from '../hooks/useDeeksha.js'

const blank = () => Object.fromEntries(diaryFields.map(([k]) => [k, '']))

export default function Diary({ day, deeksha, entries, setEntries, saveError }) {
  const date = addDays(deeksha.start, day - 1)
  const key = dateKey(date)
  const entry = entries[key]
  const future = key > dateKey(deeksha.now)
  const [draft, setDraft] = useState(null)
  const [confirming, setConfirming] = useState(false)
  const [message, setMessage] = useState('')
  const fileInput = useRef(null)

  const save = (e) => {
    e.preventDefault()
    if (!Object.values(draft).some((v) => v.trim())) return setMessage('Write something in at least one box before saving.')
    setEntries((all) => ({ ...all, [key]: draft }))
    setDraft(null)
    setMessage('')
  }
  const remove = () => {
    setEntries((all) => {
      const next = { ...all }
      delete next[key]
      return next
    })
    setConfirming(false)
  }
  const backup = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: 'deeksha-diary.json' })
    a.click()
    URL.revokeObjectURL(url)
  }
  const restore = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    try {
      const data = JSON.parse(await file.text())
      const clean = {}
      for (const [k, v] of Object.entries(data)) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || !v || typeof v !== 'object') continue
        clean[k] = Object.fromEntries(diaryFields.map(([f]) => [f, String(v[f] ?? '')]))
      }
      if (!Object.keys(clean).length) return setMessage('That file has no diary entries.')
      setEntries((all) => ({ ...all, ...clean }))
      setMessage(`Restored ${Object.keys(clean).length} entries.`)
    } catch {
      setMessage('That file could not be read as a diary backup.')
    }
  }

  return (
    <motion.div className="glass mt-8 p-5 sm:p-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h3 className="m-0 font-head text-2xl text-gold">Day {day} Diary</h3>
      <p className="mt-1 text-cream/60">{formatDate(date)}</p>

      {draft ? (
        <form onSubmit={save} className="grid gap-4 md:grid-cols-2">
          {diaryFields.map(([k, label]) => (
            <label key={k} className="text-gold">{label}
              <textarea rows="4" className="field mt-1" value={draft[k]} onChange={(e) => setDraft({ ...draft, [k]: e.target.value })} />
            </label>
          ))}
          <div className="flex gap-3 md:col-span-2">
            <button type="submit" className="btn btn-saffron"><Save size={18} />Save entry</button>
            <button type="button" className="btn" onClick={() => { setDraft(null); setMessage('') }}>Cancel</button>
          </div>
        </form>
      ) : entry ? (
        <>
          <div className="grid gap-4 md:grid-cols-2">
            {diaryFields.filter(([k]) => entry[k]).map(([k, label]) => (
              <div key={k} className="rounded-xl bg-ink/60 p-4">
                <p className="m-0 font-semibold text-saffron">{label}</p>
                <p className="m-0 mt-1 whitespace-pre-wrap break-words">{entry[k]}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="btn" onClick={() => setDraft({ ...blank(), ...entry })}><Pencil size={18} />Edit</button>
            {confirming ? (
              <>
                <button className="btn bg-maroon" onClick={remove}><Trash2 size={18} />Yes, delete</button>
                <button className="btn" onClick={() => setConfirming(false)}>Keep it</button>
              </>
            ) : (
              <button className="btn" onClick={() => setConfirming(true)}><Trash2 size={18} />Delete</button>
            )}
          </div>
        </>
      ) : future ? (
        <p>This day is still ahead. Its page opens on {formatDate(date)}. Swami Saranam.</p>
      ) : (
        <>
          <p>No entry yet for this day.</p>
          <button className="btn btn-saffron" onClick={() => setDraft(blank())}><Plus size={18} />Add entry</button>
        </>
      )}

      <p role="status" className="text-saffron">{saveError ? 'This browser is not allowing storage, so entries will be lost on refresh.' : message}</p>
      <div className="flex flex-wrap gap-3 border-0 border-t border-solid border-gold/20 pt-4">
        <button className="btn text-sm" onClick={backup}><Download size={16} />Back up diary</button>
        <button className="btn text-sm" onClick={() => fileInput.current.click()}><Upload size={16} />Restore</button>
        <input ref={fileInput} type="file" accept="application/json" hidden onChange={restore} />
      </div>
    </motion.div>
  )
}
