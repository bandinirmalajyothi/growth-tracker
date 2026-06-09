import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, EMPTY, TIMEFRAMES } from './constants';
import { dbLoad, dbSave, dbSubscribe } from './db';
import Loading from './components/Loading';
import NameGate from './components/NameGate';
import Section from './components/Section';
import Modal from './components/Modal';
import './styles.css';

export default function App() {
  const [data, setData] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [userName, setUserName] = useState(() => localStorage.getItem('gt_username') || '');
  const [activeTab, setActiveTab] = useState('All');
  const [filterCat, setFilterCat] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState(null);
  const [editingLabel, setEditingLabel] = useState(null);
  const [labelDraft, setLabelDraft] = useState('');
  const saveTimer = useRef(null);
  const labelRef = useRef();
  const localDataRef = useRef(data);

  // Track local data to avoid overwriting mid-save
  useEffect(() => {
    localDataRef.current = data;
  }, [data]);

  useEffect(() => {
    const init = async () => {
      const d = await dbLoad();
      setData(d || EMPTY);
      setLoading(false);
    };

    init();

    const unsub = dbSubscribe((payload) => {
      // Only update from remote if we're not mid-save
      if (!saveTimer.current) setData(payload);
    });

    return () => {
      unsub && unsub();
    };
  }, []);

  const persist = (newData) => {
    setData(newData);
    setSyncing(true);
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(async () => {
      await dbSave(newData);
      saveTimer.current = null;
      setSyncing(false);
    }, 600);
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  };

  const addOrUpdate = (form) => {
    if (editItem) {
      persist({
        ...data,
        items: data.items.map((i) =>
          i.id === editItem.id ? { ...i, ...form } : i
        ),
      });
      showToast('Goal updated');
    } else {
      const author = userName || 'Anonymous';
      persist({
        ...data,
        items: [
          ...data.items,
          {
            id: data.nextId,
            ...form,
            done: false,
            createdAt: Date.now(),
            author,
          },
        ],
        nextId: data.nextId + 1,
      });
      showToast('Goal added');
    }
    setShowModal(false);
    setEditItem(null);
  };

  const toggleDone = (id) =>
    persist({
      ...data,
      items: data.items.map((i) =>
        i.id === id ? { ...i, done: !i.done } : i
      ),
    });

  const deleteItem = (id) => {
    persist({ ...data, items: data.items.filter((i) => i.id !== id) });
    showToast('Removed');
  };

  const openEdit = (item) => {
    setEditItem(item);
    setShowModal(true);
  };

  const startEditLabel = (key) => {
    setEditingLabel(key);
    setLabelDraft(data.dayLabels?.[key] || key);
    setTimeout(() => labelRef.current?.focus(), 40);
  };

  const commitLabel = () => {
    if (!editingLabel) return;
    const trimmed = labelDraft.trim() || editingLabel;
    persist({
      ...data,
      dayLabels: {
        ...(data.dayLabels || {}),
        [editingLabel]: trimmed,
      },
    });
    setEditingLabel(null);
  };

  const getLabel = (tf) =>
    ['Day 1', 'Day 2'].includes(tf) && data.dayLabels?.[tf]
      ? data.dayLabels[tf]
      : tf;

  const filtered = data.items.filter((i) => {
    const tab = activeTab === 'All' || i.timeframe === activeTab;
    const cat = filterCat === 'All' || i.category === filterCat;
    const q =
      !search ||
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      (i.note || '').toLowerCase().includes(search.toLowerCase());
    return tab && cat && q;
  });

  const grouped = TIMEFRAMES.reduce((acc, tf) => {
    const items = filtered.filter((i) => i.timeframe === tf);
    if (items.length) acc[tf] = items;
    return acc;
  }, {});

  const totalDone = data.items.filter((i) => i.done).length;
  const pct = data.items.length
    ? Math.round((totalDone / data.items.length) * 100)
    : 0;

  if (loading) return <Loading />;

  if (!userName)
    return <NameGate onNameSubmit={setUserName} />;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#F7F6F3',
        color: '#1A1A1A',
        fontFamily: 'system-ui,-apple-system,sans-serif',
        fontSize: 15,
        lineHeight: 1.6,
      }}
    >
      {/* Header */}
      <div
        style={{
          background: '#fff',
          borderBottom: '1px solid #E5E3DE',
          padding: '20px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 600, color: '#111', margin: 0 }}>
            Growth Tracker
          </h1>
          <div style={{ fontSize: 13, color: '#888', marginTop: 2 }}>
            Shared workspace ·{' '}
            <span style={{ color: '#3B7DE8' }}>👤 {userName}</span>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ fontSize: 13, color: '#bbb' }}>
            {syncing ? 'Saving…' : '☁ Shared & saved'}
          </div>
          <div style={{ textAlign: 'right' }}>
            <div
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: '#111',
                lineHeight: 1,
              }}
            >
              {pct}%
            </div>
            <div style={{ fontSize: 12, color: '#aaa', marginTop: 2 }}>
              {totalDone} of {data.items.length} done
            </div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div
        style={{
          padding: '14px 28px',
          background: '#fff',
          borderBottom: '1px solid #E5E3DE',
          display: 'flex',
          gap: 8,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search goals…"
          style={{
            flex: '1 1 160px',
            height: 36,
            padding: '0 12px',
            borderRadius: 6,
            border: '1px solid #D8D5CF',
            background: '#FAFAF8',
            color: '#111',
            fontSize: 14,
            fontFamily: 'inherit',
            outline: 'none',
          }}
        />
        <select
          value={filterCat}
          onChange={(e) => setFilterCat(e.target.value)}
          style={{
            height: 36,
            padding: '0 10px',
            borderRadius: 6,
            border: '1px solid #D8D5CF',
            background: '#FAFAF8',
            color: '#444',
            fontSize: 14,
            fontFamily: 'inherit',
            cursor: 'pointer',
          }}
        >
          <option value="All">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <button
          onClick={() => {
            setEditItem(null);
            setShowModal(true);
          }}
          style={{
            height: 36,
            padding: '0 18px',
            borderRadius: 6,
            background: '#1A1A1A',
            color: '#fff',
            border: 'none',
            fontSize: 14,
            fontWeight: 500,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
          }}
        >
          + Add Goal
        </button>
      </div>

      {/* Tabs */}
      <div
        style={{
          padding: '0 28px',
          background: '#fff',
          borderBottom: '1px solid #E5E3DE',
          display: 'flex',
          overflowX: 'auto',
        }}
      >
        {['All', ...TIMEFRAMES].map((tf) => (
          <button
            key={tf}
            onClick={() => setActiveTab(tf)}
            style={{
              padding: '11px 16px',
              border: 'none',
              background: 'transparent',
              color: activeTab === tf ? '#111' : '#999',
              fontSize: 13,
              fontFamily: 'inherit',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              fontWeight: activeTab === tf ? 600 : 400,
              borderBottom:
                activeTab === tf
                  ? '2px solid #111'
                  : '2px solid transparent',
            }}
          >
            {getLabel(tf)}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: '24px 28px', maxWidth: 720, margin: '0 auto' }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>○</div>
            <div style={{ fontSize: 15, color: '#bbb' }}>
              {data.items.length === 0
                ? 'No goals yet — hit "+ Add Goal" to start'
                : 'Nothing matches this filter'}
            </div>
          </div>
        )}
        {activeTab === 'All'
          ? Object.entries(grouped).map(([tf, items]) => (
              <Section
                key={tf}
                tf={tf}
                label={getLabel(tf)}
                items={items}
                onToggle={toggleDone}
                onEdit={openEdit}
                onDelete={deleteItem}
                isDay={['Day 1', 'Day 2'].includes(tf)}
                editingLabel={editingLabel === tf}
                labelDraft={labelDraft}
                labelRef={labelRef}
                onStartEdit={() => startEditLabel(tf)}
                onLabelChange={setLabelDraft}
                onLabelCommit={commitLabel}
              />
            ))
          : filtered.length > 0 && (
              <Section
                tf={activeTab}
                label={getLabel(activeTab)}
                items={filtered}
                onToggle={toggleDone}
                onEdit={openEdit}
                onDelete={deleteItem}
                flat
                isDay={['Day 1', 'Day 2'].includes(activeTab)}
                editingLabel={editingLabel === activeTab}
                labelDraft={labelDraft}
                labelRef={labelRef}
                onStartEdit={() => startEditLabel(activeTab)}
                onLabelChange={setLabelDraft}
                onLabelCommit={commitLabel}
              />
            )}
      </div>

      {showModal && (
        <Modal
          item={editItem}
          onSave={addOrUpdate}
          onClose={() => {
            setShowModal(false);
            setEditItem(null);
          }}
          getLabel={getLabel}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
