// Menampilkan status loading, error, atau data kosong
export default function Message({ type, text }) {
  const defaults = {
    loading: 'Memuat data...',
    error: 'Terjadi kesalahan.',
    empty: 'Data tidak ditemukan.',
  }

  return (
    <div className={`message message--${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {type === 'loading' && <div className="spinner" />}
      <p>{text || defaults[type]}</p>
    </div>
  )
}
