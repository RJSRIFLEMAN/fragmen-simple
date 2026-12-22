// Isi dengan Project URL dan anon/publishable key Supabase (JANGAN service_role).
window.CONFIG = { url: 'https://zhptksytrkpbidwvshoc.supabase.co', key: 'sb_publishable_s8cejGxSptq0pEn4kbpkfg_6TgY9qHv', room: 'fragmen-natal' }
// Nama harus persis sama dengan file di folder media/
window.CUES = [
  'Narasi (Adakah Tempat Baginya)', 'Keluarga Menuju Ke Kota', 'Jamur Inn (Libur Tlah Tiba)',
  'Apolos menyambut di Jamur Inn', 'Maria Yusuf Berjalan', 'Narasi 2', 'Lobi Jamur Inn', 'Rumah Si Miskin',
  'Ketuk Rumah Si Miskin', 'Bel Rumah Si Kaya', 'Telp Keluar Mama', 'Telp Masuk Boss Erwin', 'Telp Keluar Rini',
  'Bel Rumah Si Kaya', 'Narasi (Adakah Tempat Baginya)', 'Tok Tok Tok'
].map((t, i) => ({ title: t, file: 'media/' + encodeURIComponent(`${i + 1}. ${t}.mp4`) }))

// Tanpa url/key: hanya untuk uji dua tab di browser yang sama.
window.link = (onMessage, onStatus) => {
  const c = window.CONFIG
  if (!c.url || !c.key) {
    const b = new BroadcastChannel(c.room)
    b.onmessage = e => onMessage(e.data)
    onStatus('Mode uji lokal: config.js belum diisi')
    return m => b.postMessage(m)
  }
  const ch = supabase.createClient(c.url, c.key).channel('media-room:' + c.room)
  ch.on('broadcast', { event: 'm' }, p => onMessage(p.payload))
    .subscribe(s => onStatus(s === 'SUBSCRIBED' ? 'Tersambung' : 'Menyambung ulang…'))
  return m => { ch.send({ type: 'broadcast', event: 'm', payload: m }) }
}
