import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Database, Search, ArrowLeft, Layers, FileText, Hash,
  Train, MapPin, Calendar, CreditCard, Users, ChevronLeft, ChevronRight,
  AlertCircle, Server
} from 'lucide-react'

const API = 'http://localhost:3001/api'

const CATEGORY_ICONS = {
  'Train Data': <Train size={18} />,
  'Station Data': <MapPin size={18} />,
  'Schedule (Metro/Local)': <Calendar size={18} />,
  'Pricing & Classes': <CreditCard size={18} />,
  'User / Runtime': <Users size={18} />,
  'Other': <Layers size={18} />,
}

export default function ExplorerPage() {
  const { collectionName } = useParams()
  const navigate = useNavigate()

  const [stats, setStats] = useState(null)
  const [collections, setCollections] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Detail view state
  const [detailData, setDetailData] = useState(null)
  const [detailSchema, setDetailSchema] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [tableSearch, setTableSearch] = useState('')

  // Load stats and collections
  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        const [statsRes, colsRes] = await Promise.all([
          fetch(`${API}/stats`),
          fetch(`${API}/collections`)
        ])
        if (!statsRes.ok || !colsRes.ok) throw new Error('API not reachable')
        setStats(await statsRes.json())
        setCollections(await colsRes.json())
      } catch (e) {
        setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  // Load collection detail
  useEffect(() => {
    if (!collectionName) {
      setDetailData(null)
      setDetailSchema(null)
      return
    }
    async function loadDetail() {
      setDetailLoading(true)
      try {
        const searchParam = tableSearch ? `&search=${encodeURIComponent(tableSearch)}` : ''
        const [dataRes, schemaRes] = await Promise.all([
          fetch(`${API}/collections/${collectionName}?page=${page}&limit=50${searchParam}`),
          fetch(`${API}/collections/${collectionName}/schema`)
        ])
        setDetailData(await dataRes.json())
        setDetailSchema(await schemaRes.json())
      } catch (e) {
        setError(e.message)
      } finally {
        setDetailLoading(false)
      }
    }
    loadDetail()
  }, [collectionName, page, tableSearch])

  // Group collections by category
  const grouped = {}
  const filtered = collections.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  for (const col of filtered) {
    const cat = col.category || 'Other'
    if (!grouped[cat]) grouped[cat] = []
    grouped[cat].push(col)
  }

  // Loading state
  if (loading) {
    return (
      <div className="page">
        <div className="loading"><div className="spinner" /> Loading collections...</div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="page">
        <div className="glass-static" style={{ padding: '2rem', textAlign: 'center' }}>
          <AlertCircle size={40} style={{ color: 'var(--rose)', marginBottom: '1rem' }} />
          <h3 style={{ color: 'var(--rose)', marginBottom: '0.5rem' }}>Connection Error</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Cannot connect to API server. Make sure the backend is running:
          </p>
          <div className="code-block" style={{ textAlign: 'left', maxWidth: '400px', margin: '1rem auto' }}>
{`cd website
node server.js`}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Error: {error}</p>
        </div>
      </div>
    )
  }

  // Collection detail view
  if (collectionName && detailData) {
    const isEmpty = detailData.totalDocs === 0
    return (
      <div className="page fade-in">
        <button className="back-btn" onClick={() => { navigate('/explorer'); setPage(1); setTableSearch('') }}>
          <ArrowLeft size={16} /> Back to Collections
        </button>

        <div className="detail-header">
          <div>
            <div className="detail-title">{collectionName}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
              Source: {detailSchema?.source || 'Unknown'}
            </div>
          </div>
          <div className="detail-meta">
            <div className="detail-meta-item">
              <Hash size={14} />
              <span><strong>{detailData.totalDocs.toLocaleString()}</strong> documents</span>
            </div>
            <div className="detail-meta-item">
              <FileText size={14} />
              <span>{detailSchema?.fields?.length || 0} fields</span>
            </div>
          </div>
        </div>

        {/* Schema Table (shown for all, prominent for empty) */}
        {detailSchema?.fields?.length > 0 && (
          <div className="glass-static" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Layers size={18} /> Schema
              {isEmpty && <span className="collection-badge badge-empty">Empty Collection</span>}
            </h3>
            {detailSchema.description && (
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                {detailSchema.description}
              </p>
            )}
            <div className="table-container">
              <table className="schema-table">
                <thead>
                  <tr>
                    <th>Field</th>
                    <th>Type</th>
                    <th>Sample</th>
                    <th>Key</th>
                  </tr>
                </thead>
                <tbody>
                  {detailSchema.fields.map((f, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{f.field}</td>
                      <td><span className="collection-badge badge-data">{f.type}</span></td>
                      <td style={{ color: 'var(--text-muted)' }}>{String(f.sample || '-')}</td>
                      <td>{f.pk ? <span className="pk-badge">PK</span> : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty collection with no schema */}
        {isEmpty && (!detailSchema?.fields || detailSchema.fields.length === 0) && (
          <div className="glass-static" style={{ padding: '2rem', textAlign: 'center' }}>
            <AlertCircle size={36} style={{ color: 'var(--amber)', marginBottom: '1rem' }} />
            <h3>Empty Collection — Runtime Only</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              {detailSchema?.description || 'This collection has no predefined schema. It gets populated at runtime when users interact with the app.'}
            </p>
          </div>
        )}

        {/* Data Table (if has documents) */}
        {!isEmpty && (
          <>
            <div className="search-bar" style={{ marginBottom: '1rem' }}>
              <Search className="search-icon" size={18} />
              <input
                type="text"
                placeholder={`Search in ${collectionName}...`}
                value={tableSearch}
                onChange={(e) => { setTableSearch(e.target.value); setPage(1) }}
              />
            </div>

            {detailLoading ? (
              <div className="loading"><div className="spinner" /> Loading data...</div>
            ) : (
              <div className="glass-static" style={{ padding: '1.5rem' }}>
                <div className="table-container">
                  <table className="data-table">
                    <thead>
                      <tr>
                        {detailData.docs.length > 0 &&
                          Object.keys(detailData.docs[0])
                            .filter(k => k !== '_id')
                            .map(key => <th key={key}>{key}</th>)
                        }
                      </tr>
                    </thead>
                    <tbody>
                      {detailData.docs.map((doc, idx) => (
                        <tr key={idx}>
                          {Object.entries(doc)
                            .filter(([k]) => k !== '_id')
                            .map(([k, v], ci) => (
                              <td key={ci} title={typeof v === 'object' ? JSON.stringify(v) : String(v)}>
                                {renderValue(v)}
                              </td>
                            ))
                          }
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="pagination">
                  <button disabled={page <= 1} onClick={() => setPage(p => p - 1)}>
                    <ChevronLeft size={14} /> Prev
                  </button>
                  <span className="page-info">
                    Page {page} of {detailData.totalPages} ({detailData.filteredCount.toLocaleString()} docs)
                  </span>
                  <button disabled={page >= detailData.totalPages} onClick={() => setPage(p => p + 1)}>
                    Next <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    )
  }

  // Main collection list view
  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1 className="page-title">Data Explorer</h1>
        <p className="page-subtitle">
          Browse all collections in the RailwayData MongoDB database. Click any collection to view its data.
        </p>
      </div>

      {/* Stats Bar */}
      {stats && (
        <div className="stats-bar">
          <div className="stat-card glass">
            <div className="stat-icon indigo"><Database size={22} /></div>
            <div>
              <div className="stat-value">{stats.totalCollections}</div>
              <div className="stat-label">Collections</div>
            </div>
          </div>
          <div className="stat-card glass">
            <div className="stat-icon teal"><Hash size={22} /></div>
            <div>
              <div className="stat-value">{stats.totalDocuments.toLocaleString()}</div>
              <div className="stat-label">Total Documents</div>
            </div>
          </div>
          <div className="stat-card glass">
            <div className="stat-icon rose"><Server size={22} /></div>
            <div>
              <div className="stat-value">{stats.dataSource}</div>
              <div className="stat-label">Data Source</div>
            </div>
          </div>
          <div className="stat-card glass">
            <div className="stat-icon amber"><Layers size={22} /></div>
            <div>
              <div className="stat-value">{collections.filter(c => c.count > 0).length}</div>
              <div className="stat-label">With Data</div>
            </div>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="search-bar">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          placeholder="Search collections..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Collections Grid by Category */}
      {Object.entries(grouped).map(([category, cols]) => (
        <div key={category} className="category-section">
          <div className="category-title">
            {CATEGORY_ICONS[category] || <Layers size={18} />}
            {category}
            <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.85rem' }}>
              ({cols.length})
            </span>
          </div>
          <div className="collections-grid">
            {cols.map(col => (
              <div
                key={col.name}
                className="collection-card glass"
                onClick={() => { navigate(`/explorer/${col.name}`); setPage(1); setTableSearch('') }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <div className="collection-name">{col.name}</div>
                  <span className={`collection-badge ${col.count > 0 ? 'badge-data' : col.description ? 'badge-runtime' : 'badge-empty'}`}>
                    {col.count > 0 ? 'data' : col.description ? 'runtime' : 'empty'}
                  </span>
                </div>
                {col.count > 0 ? (
                  <div className="collection-count">{col.count.toLocaleString()} docs</div>
                ) : (
                  <div className="collection-count empty">Schema only</div>
                )}
                <div className="collection-source">Source: {col.source}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

// Helper: render cell value
function renderValue(v) {
  if (v === null || v === undefined) return '—'
  if (typeof v === 'boolean') return v ? '✅' : '❌'
  if (Array.isArray(v)) {
    if (v.length === 0) return '[]'
    if (v.length <= 3 && v.every(x => typeof x !== 'object')) return v.join(', ')
    return `Array(${v.length})`
  }
  if (typeof v === 'object') return JSON.stringify(v).slice(0, 60) + '...'
  const s = String(v)
  return s.length > 80 ? s.slice(0, 77) + '...' : s
}
