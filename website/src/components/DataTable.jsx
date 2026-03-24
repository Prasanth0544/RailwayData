import { useState, useEffect, useRef } from 'react'
import { Search, ChevronLeft, ChevronRight, Download, Eye, EyeOff, Copy, ArrowUp, ArrowDown, ChevronsUpDown } from 'lucide-react'
import useDebounce from '../hooks/useDebounce'

/**
 * DataTable — full-featured reusable table with:
 *  - Column sorting (asc → desc → off, per column)
 *  - CSV export (current filtered + visible columns)
 *  - Copy cell value on click (toast)
 *  - Column visibility toggle (dropdown)
 *  - Debounced column value filter
 *  - Clickable headers to activate filter
 *  - Skeleton loading rows
 *  - Ctrl+F shortcut
 *  - Pagination
 */
export default function DataTable({
  docs = [],
  loading = false,
  page,
  totalPages,
  filteredCount,
  onPageChange,
  tableSearch,
  onTableSearchChange,
  collectionName,
  filterCol,
  filterVal,
  onFilterColChange,
  onFilterValChange,
}) {
  const searchRef = useRef(null)
  const debouncedFilterVal = useDebounce(filterVal, 250)

  // ── Sort state ──
  const [sortCol, setSortCol] = useState('')
  const [sortDir, setSortDir] = useState('asc') // 'asc' | 'desc'

  // ── Column visibility ──
  const [hiddenCols, setHiddenCols] = useState(new Set())
  const [showColMenu, setShowColMenu] = useState(false)
  const colMenuRef = useRef(null)

  // ── Toast ──
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(null)

  const allColumns = docs.length > 0
    ? Object.keys(docs[0]).filter(k => k !== '_id')
    : []
  const columns = allColumns.filter(c => !hiddenCols.has(c))

  // Ctrl+F → focus search
  useEffect(() => {
    const handler = e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Close col menu on outside click
  useEffect(() => {
    const handler = e => {
      if (colMenuRef.current && !colMenuRef.current.contains(e.target)) {
        setShowColMenu(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // ── Sort handler ──
  function handleSortClick(col) {
    if (sortCol !== col) {
      setSortCol(col)
      setSortDir('asc')
    } else if (sortDir === 'asc') {
      setSortDir('desc')
    } else {
      setSortCol('')
      setSortDir('asc')
    }
  }

  // ── Column filter handler ──
  function handleFilterColClick(col) {
    if (filterCol === col) {
      onFilterColChange(''); onFilterValChange('')
    } else {
      onFilterColChange(col); onFilterValChange('')
    }
  }

  // ── Toast helper ──
  function showToast(msg) {
    clearTimeout(toastTimer.current)
    setToast(msg)
    toastTimer.current = setTimeout(() => setToast(null), 2000)
  }

  // ── Copy cell ──
  function handleCellClick(value) {
    const text = value === null || value === undefined
      ? ''
      : typeof value === 'object' ? JSON.stringify(value) : String(value)
    navigator.clipboard.writeText(text).then(() => {
      showToast(`Copied: "${text.slice(0, 40)}${text.length > 40 ? '…' : ''}"`)
    }).catch(() => showToast('Copy failed'))
  }

  // ── Apply filters & sort ──
  let visibleDocs = (filterCol && debouncedFilterVal)
    ? docs.filter(doc => {
        const cell = doc[filterCol]
        const s = cell == null ? '' : typeof cell === 'object' ? JSON.stringify(cell) : String(cell)
        return s.toLowerCase().includes(debouncedFilterVal.toLowerCase())
      })
    : [...docs]

  if (sortCol) {
    visibleDocs = [...visibleDocs].sort((a, b) => {
      const av = a[sortCol] ?? ''
      const bv = b[sortCol] ?? ''
      const an = Number(av), bn = Number(bv)
      const cmp = !isNaN(an) && !isNaN(bn)
        ? an - bn
        : String(av).localeCompare(String(bv))
      return sortDir === 'asc' ? cmp : -cmp
    })
  }

  // ── CSV Export ──
  function exportCSV() {
    const rows = [
      columns.join(','),
      ...visibleDocs.map(doc =>
        columns.map(col => {
          const v = doc[col]
          const s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v)
          return `"${s.replace(/"/g, '""')}"`
        }).join(',')
      )
    ]
    const blob = new Blob([rows.join('\n')], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${collectionName}_export.csv`
    a.click()
    URL.revokeObjectURL(url)
    showToast(`Exported ${visibleDocs.length} rows as CSV`)
  }

  // ── Sort icon helper ──
  function SortIcon({ col }) {
    if (sortCol !== col) return <ChevronsUpDown size={13} style={{ opacity: 0.35, marginLeft: 4 }} />
    return sortDir === 'asc'
      ? <ArrowUp size={13} style={{ marginLeft: 4, color: 'var(--teal)' }} />
      : <ArrowDown size={13} style={{ marginLeft: 4, color: 'var(--rose)' }} />
  }

  // ── Skeleton ──
  if (loading) {
    return (
      <div className="glass-static" style={{ padding: '1.5rem' }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>{Array.from({ length: 5 }).map((_, i) => (
                <th key={i}><div className="skeleton skeleton-th" /></th>
              ))}</tr>
            </thead>
            <tbody>{Array.from({ length: 8 }).map((_, r) => (
              <tr key={r}>{Array.from({ length: 5 }).map((_, c) => (
                <td key={c}><div className="skeleton skeleton-td" /></td>
              ))}</tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    )
  }

  const hiddenCount = hiddenCols.size

  return (
    <>
      {/* ── Keyword search ── */}
      <div className="search-bar" style={{ marginBottom: '0.75rem' }}>
        <Search className="search-icon" size={18} />
        <input
          ref={searchRef}
          type="text"
          placeholder={`Keyword search in ${collectionName}… (Ctrl+F)`}
          value={tableSearch}
          onChange={e => onTableSearchChange(e.target.value)}
        />
      </div>

      {/* ── Toolbar: filter row + action buttons ── */}
      {allColumns.length > 0 && (
        <div className="table-toolbar">
          {/* Column filter */}
          <div className="filter-row" style={{ margin: 0, flex: 1 }}>
            <select
              className="filter-select"
              value={filterCol}
              onChange={e => { onFilterColChange(e.target.value); onFilterValChange('') }}
            >
              <option value="">— Filter by column —</option>
              {allColumns.map(col => (
                <option key={col} value={col}>{col}</option>
              ))}
            </select>

            {filterCol && (
              <div className="search-bar filter-value-bar">
                <Search className="search-icon" size={16} />
                <input
                  type="text"
                  placeholder={`Value in "${filterCol}"…`}
                  value={filterVal}
                  onChange={e => onFilterValChange(e.target.value)}
                  autoFocus
                />
              </div>
            )}

            {(filterCol || filterVal) && (
              <button className="clear-filter-btn"
                onClick={() => { onFilterColChange(''); onFilterValChange('') }}>
                ✕ Clear
              </button>
            )}

            {filterCol && debouncedFilterVal && (
              <span className="filter-match-count">{visibleDocs.length} / {docs.length} rows</span>
            )}
          </div>

          {/* Action buttons */}
          <div className="table-actions">
            {/* Column visibility */}
            <div className="col-vis-wrapper" ref={colMenuRef}>
              <button
                className={`action-btn${hiddenCount > 0 ? ' action-btn-active' : ''}`}
                onClick={() => setShowColMenu(v => !v)}
                title="Show/hide columns"
              >
                {hiddenCount > 0 ? <EyeOff size={15} /> : <Eye size={15} />}
                Columns{hiddenCount > 0 ? ` (${hiddenCount} hidden)` : ''}
              </button>

              {showColMenu && (
                <div className="col-vis-menu">
                  <div className="col-vis-header">
                    <span>Columns</span>
                    <button
                      className="col-vis-reset"
                      onClick={() => setHiddenCols(new Set())}
                    >Show all</button>
                  </div>
                  {allColumns.map(col => (
                    <label key={col} className="col-vis-item">
                      <input
                        type="checkbox"
                        checked={!hiddenCols.has(col)}
                        onChange={() => {
                          setHiddenCols(prev => {
                            const next = new Set(prev)
                            next.has(col) ? next.delete(col) : next.add(col)
                            return next
                          })
                        }}
                      />
                      {col}
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* CSV Export */}
            <button className="action-btn" onClick={exportCSV} title="Export visible rows as CSV">
              <Download size={15} />
              Export CSV
            </button>
          </div>
        </div>
      )}

      {/* ── Table ── */}
      <div className="glass-static" style={{ padding: '1.5rem' }}>
        <div className="table-container">
          <table className="data-table">
            <thead>
              <tr>
                {columns.map(key => (
                  <th key={key} className="sortable-th">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 4 }}>
                      {/* Left: filter toggle */}
                      <span
                        className={filterCol === key ? 'th-filter-label th-filter-active' : 'th-filter-label'}
                        onClick={() => handleFilterColClick(key)}
                        title={`Filter by ${key}`}
                      >
                        {key}
                        {filterCol === key && <span className="th-arrow">▼</span>}
                      </span>
                      {/* Right: sort toggle */}
                      <span
                        className="th-sort-btn"
                        onClick={() => handleSortClick(key)}
                        title={`Sort by ${key}`}
                      >
                        <SortIcon col={key} />
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visibleDocs.length === 0 ? (
                <tr>
                  <td colSpan={columns.length} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-muted)' }}>
                    No rows match the current filter.
                  </td>
                </tr>
              ) : (
                visibleDocs.map((doc, idx) => (
                  <tr key={idx} className="data-row">
                    {columns.map((k, ci) => (
                      <td
                        key={ci}
                        className={`copyable-cell${filterCol === k ? ' td-active' : ''}`}
                        title="Click to copy"
                        onClick={() => handleCellClick(doc[k])}
                      >
                        {renderValue(doc[k])}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ── Pagination ── */}
        <div className="pagination">
          <button disabled={page <= 1} onClick={() => onPageChange(p => p - 1)}>
            <ChevronLeft size={14} /> Prev
          </button>
          <span className="page-info">
            Page {page} of {totalPages} ({(filteredCount ?? 0).toLocaleString()} docs)
          </span>
          <button disabled={page >= totalPages} onClick={() => onPageChange(p => p + 1)}>
            Next <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* ── Toast ── */}
      {toast && (
        <div className="toast">
          <Copy size={13} />
          {toast}
        </div>
      )}
    </>
  )
}

function renderValue(v) {
  if (v === null || v === undefined) return '—'
  if (typeof v === 'boolean') return v ? '✅' : '❌'
  if (Array.isArray(v)) {
    if (v.length === 0) return '[]'
    if (v.length <= 3 && v.every(x => typeof x !== 'object')) return v.join(', ')
    return `Array(${v.length})`
  }
  if (typeof v === 'object') return JSON.stringify(v).slice(0, 60) + '…'
  const s = String(v)
  return s.length > 80 ? s.slice(0, 77) + '…' : s
}
