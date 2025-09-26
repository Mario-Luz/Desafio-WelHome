import React, { useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:3001/properties';

function App() {
  const [properties, setProperties] = useState([]);
  const [form, setForm] = useState({ title: '', address: '', status: 'active' });
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [showTable, setShowTable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function fetchProperties() {
    setLoading(true);
    setError('');
    fetch(API_URL)
      .then(res => res.json())
      .then(data => {
        setProperties(data);
        setShowTable(true);
        setLoading(false);
      })
      .catch(() => {
        setError('Erro ao buscar imóveis.');
        setLoading(false);
      });
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validateForm() {
    if (form.title.trim().length < 3) return 'Título mínimo 3 caracteres.';
    if (form.address.trim().length < 5) return 'Endereço mínimo 5 caracteres.';
    if (form.status !== 'active' && form.status !== 'inactive') return 'Status inválido.';
    return '';
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSuccess('');
    const validationMsg = validateForm();
    if (validationMsg) {
      setError(validationMsg);
      return;
    }
    setLoading(true);
    if (editId) {
      fetch(`${API_URL}/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
        .then(async res => {
          if (!res.ok) {
            const data = await res.json();
            throw new Error(data.error || 'Erro ao editar imóvel.');
          }
          return res.json();
        })
        .then(updated => {
          setProperties(props => props.map(p => p.id === updated.id ? updated : p));
          setEditId(null);
          setForm({ title: '', address: '', status: 'active' });
          setSuccess('Imóvel editado com sucesso!');
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
    } else {
      fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
        .then(async res => {
          if (!res.ok) {
            const data = await res.json();
            throw new Error(data.error || 'Erro ao adicionar imóvel.');
          }
          return res.json();
        })
        .then(newProp => {
          setProperties(props => [...props, newProp]);
          setForm({ title: '', address: '', status: 'active' });
          setSuccess('Imóvel adicionado com sucesso!');
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
    }
  }

  function handleEdit(property) {
    setEditId(property.id);
    setForm({ title: property.title, address: property.address, status: property.status });
    setError('');
    setSuccess('');
  }

  function handleDelete(id) {
    if (!window.confirm('Tem certeza que deseja deletar este imóvel?')) return;
    setLoading(true);
    setError('');
    setSuccess('');
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(async res => {
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || 'Erro ao deletar imóvel.');
        }
        return res.json();
      })
      .then(() => {
        setProperties(props => props.filter(p => p.id !== id));
        setSuccess('Imóvel deletado com sucesso!');
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }

  function handleClearSearch() {
    setSearch('');
  }

  // Filtra imóveis pelo título ou id
  const filteredProperties = properties.filter(p => {
    const searchLower = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(searchLower) ||
      (search && p.id.toString().includes(search))
    );
  });

  return (
    <div className="container">
      <h2 style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
        <span>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 10L12 3L21 10V20C21 20.55 20.55 21 20 21H4C3.45 21 3 20.55 3 20V10Z" stroke="#3498db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 21V14H15V21" stroke="#3498db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
  Welhome
      </h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
        <input name="title" value={form.title} onChange={handleChange} placeholder="Título" required minLength={3} maxLength={100} />
        <input name="address" value={form.address} onChange={handleChange} placeholder="Endereço" required minLength={5} maxLength={200} />
        <select name="status" value={form.status} onChange={handleChange} required>
          <option value="active">Ativo</option>
          <option value="inactive">Inativo</option>
        </select>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="button" onClick={fetchProperties} disabled={loading}>Listar Todos</button>
          <button type="submit" disabled={loading}>{editId ? 'Salvar' : 'Adicionar'}</button>
        </div>
        {editId && <button type="button" className="cancel-btn" onClick={() => { setEditId(null); setForm({ title: '', address: '', status: 'active' }); setError(''); setSuccess(''); }} disabled={loading}>Cancelar</button>}
      </form>
      <div style={{ display: 'flex', gap: '8px', marginBottom: 16 }}>
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Buscar imóvel por título ou ID..."
          style={{ padding: 8, width: '100%', borderRadius: 4, border: '1px solid #ccc' }}
        />
        <button type="button" onClick={handleClearSearch} disabled={loading}>Limpar</button>
      </div>
      {error && <div style={{ color: '#e74c3c', marginBottom: 12 }}>{error}</div>}
      {success && <div style={{ color: '#27ae60', marginBottom: 12 }}>{success}</div>}
      {loading && <div style={{ color: '#3498db', marginBottom: 12 }}>Carregando...</div>}
      {showTable && (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Título</th>
              <th>Endereço</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredProperties.map(p => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <td>{p.title}</td>
                <td>{p.address}</td>
                <td>{p.status === 'active' ? 'Ativo' : 'Inativo'}</td>
                <td className="actions">
                  <button onClick={() => handleEdit(p)} disabled={loading}>Editar</button>
                  <button className="cancel-btn" onClick={() => handleDelete(p.id)} disabled={loading}>Deletar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
