import { useState } from "react"
interface Props { onSearch: (city: string) => void; loading: boolean }
export default function SearchBar({ onSearch, loading }: Props) {
  const [input, setInput] = useState("")
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); if (input.trim()) onSearch(input.trim()) }
  return (
    <form onSubmit={handleSubmit} className="search-form">
      <input type="text" placeholder="Search city... (e.g. London, New York, Tokyo)"
        value={input} onChange={e => setInput(e.target.value)} className="search-input" disabled={loading} />
      <button type="submit" className="search-btn" disabled={loading || !input.trim()}>
        {loading ? "..." : "Search"}
      </button>
    </form>
  )
}
