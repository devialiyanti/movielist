import { useState } from 'react'

export default function NoteForm({ onSubmit }) {
  // Form state: input terkontrol (controlled components)
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [errors, setErrors] = useState({})

  function handleSubmit(event) {
    event.preventDefault()

    // Validasi input
    const newErrors = {}
    if (!name.trim()) newErrors.name = 'Nama wajib diisi.'
    if (text.trim().length < 10) newErrors.text = 'Catatan minimal 10 karakter.'
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) return

    onSubmit({ name: name.trim(), text: text.trim() })
    setName('')
    setText('')
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h3>Tulis catatan</h3>

      <label>
        Nama
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama Anda" />
        {errors.name && <small className="error">{errors.name}</small>}
      </label>

      <label>
        Catatan
        <textarea
          rows="4"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tulis pendapat Anda tentang film ini..."
        />
        {errors.text && <small className="error">{errors.text}</small>}
      </label>

      <button type="submit" className="btn btn--primary">Simpan</button>
    </form>
  )
}
