import { useState, useEffect } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import {
  Database, Search, ArrowLeft, Layers, FileText, Hash,
  Train, MapPin, Calendar, CreditCard, Users,
  AlertCircle, Server, RefreshCw
} from 'lucide-react'
import DataTable from '../components/DataTable'
import { fetchWithRetry } from '../utils/fetchWithRetry'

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
  const [searchParams, setSearchParams] = useSearchParams()

  // ── URL-synced filter/page state ──
  const page       = parseInt(searchParams.get('page')     || '1', 10)
  const tableSearch = searchParams.get('q')               || ''
  const filterCol  = searchParams.get('col')              || ''
  const filterVal  = searchParams.get('val')              || ''

  function updateParams(patches) {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      for (const [k, v] of Object.entries(patches)) {
        if (v === '' || v == null) next.delete(k)
        else next.set(k, String(v))
      }
      return next
    }, { replace: true })
  }

  const [stats, setStats]           = useState(null)
  const [collections, setCollections] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)

  const [detailData, setDetailData]     = useState(null)
  const [detailSchema, setDetailSchema] = useState(null)
  const [detailLoading, setDetailLoading] = useState(false)

  // ── Load stats + collections (with retry) ──
  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError(null)
        const [statsRes, colsRes] = await Promise.all([
          fetchWithRetry(`${API}/stats`),
          fetchWithRetry(`${API}/collections`),
        ])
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

  // ── Load collection detail (with retry) ──
  useEffect(() => {
    if (!collectionName) {
      setDetailData(null)
      setDetailSchema(null)
      return
    }
    async function loadDetail() {
      setDetailLoading(true)
      try {
        const qParam = tableSearch ? `&search=${encodeURIComponent(tableSearch)}` : ''
        const [dataRes, schemaRes] = await Promise.all([
          fetchWithRetry(`${API}/collections/${collectionName}?page=${page}&limit=50${qParam}`),
          fetchWithRetry(`${API}/collections/${collectionName}/schema`),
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

  // ── Group collections ──
  const grouped = {}
  const filtered = collections.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  )
  for (const col of filtered) {
    const cat = col.category || 'Other'
    if (!grouped[cat]) grouped[cat] = []
    grouped[cat].push(col)
  }

  // ── Navigate away: clear URL params ──
  function goBack() {
    navigate({ pathname: '/explorer', search: '' })
  }

  // ── Loading ──
  if (loading) {
    return (
      <div className="page">
        <div className="loading"><div className="spinner" /> Loading collections…</div>
      </div>
    )
  }

  // ── Error ──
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
{`cd website\nnode server.js`}
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            style={{
              marginTop: '1rem', display: 'inline-flex', alignItems: 'center',
              gap: '6px', padding: '8px 20px', background: 'var(--indigo)',
              color: 'white', border: 'none', borderRadius: '8px',
              cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontWeight: 600
            }}
          >
            <RefreshCw size={15} /> Retry
          </button>
        </div>
      </div>
    )
  }

  // ── Collection detail view ──
  if (collectionName && detailData) {
    const isEmpty = detailData.totalDocs === 0
    return (
      <div className="page fade-in">
        <button className="back-btn" onClick={goBack}>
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

        {/* Schema */}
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
                    <th>Field</th><th>Type</th><th>Sample</th><th>Key</th>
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

        {/* Empty no-schema */}
        {isEmpty && (!detailSchema?.fields || detailSchema.fields.length === 0) && (
          <div className="glass-static" style={{ padding: '2rem', textAlign: 'center' }}>
            <AlertCircle size={36} style={{ color: 'var(--amber)', marginBottom: '1rem' }} />
            <h3>Empty Collection — Runtime Only</h3>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
              {detailSchema?.description || 'This collection has no predefined schema. It gets populated at runtime.'}
            </p>
          </div>
        )}

        {/* Data Table */}
        {!isEmpty && (
          <DataTable
            docs={detailData.docs}
            loading={detailLoading}
            page={page}
            totalPages={detailData.totalPages}
            filteredCount={detailData.filteredCount}
            onPageChange={delta => updateParams({ page: page + (delta(page) - page) })}
            tableSearch={tableSearch}
            onTableSearchChange={v => updateParams({ q: v, page: 1 })}
            collectionName={collectionName}
            filterCol={filterCol}
            filterVal={filterVal}
            onFilterColChange={v => updateParams({ col: v, val: '' })}
            onFilterValChange={v => updateParams({ val: v })}
          />
        )}
      </div>
    )
  }

  // ── Main collection list ──
  return (
    <div className="page fade-in">
      <div className="page-header">
        <h1 className="page-title">Data Explorer</h1>
        <p className="page-subtitle">
          Browse all collections in the RailwayData MongoDB database. Click any collection to view its data.
        </p>
      </div>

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

      <div className="search-bar">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          placeholder="Search collections…"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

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
                onClick={() => navigate({ pathname: `/explorer/${col.name}`, search: '' })}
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
