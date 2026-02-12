import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:3000/fruits';

function App() {
  const [fruits, setFruits] = useState([]);
  const [formData, setFormData] = useState({
    id: null,
    nev: '',
    megjegyzes: '',
    nev_eng: '',
    alt_szoveg: '',
    src: ''
  });
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    loadFruits();
  }, []);

  async function loadFruits() {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setFruits(data);
    } catch (err) {
      console.error('Hiba a gyümölcsök betöltésekor:', err);
    }
  }

  function handleChange(e) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const method = editMode ? 'PUT' : 'POST';
    const url = editMode ? `${API_URL}/${formData.id}` : API_URL;

    const bodyData = { ...formData };
    if (!editMode) delete bodyData.id;

    try {
      await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bodyData)
      });
      setFormData({ id: null, nev: '', megjegyzes: '', nev_eng: '', alt_szoveg: '', src: '' });
      setEditMode(false);
      loadFruits();
    } catch (err) {
      console.error('Hiba mentéskor:', err);
    }
  }

  function startEdit(fruit) {
    setFormData(fruit);
    setEditMode(true);
  }

  async function deleteFruit(id) {
    if (window.confirm('Biztosan törlöd ezt a gyümölcsöt?')) {
      try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        loadFruits();
      } catch (err) {
        console.error('Hiba törléskor:', err);
      }
    }
  }

  function cancelEdit() {
    setEditMode(false);
    setFormData({ id: null, nev: '', megjegyzes: '', nev_eng: '', alt_szoveg: '', src: '' });
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Gyümölcsök kezelése</h1>

      <table border="1" cellPadding="8" cellSpacing="0" style={{ width: '100%', marginTop: 20 }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Név</th>
            <th>Megjegyzés</th>
            <th>Név (angol)</th>
            <th>Alt szöveg</th>
            <th>Forrás</th>
            <th>Műveletek</th>
          </tr>
        </thead>
        <tbody>
          {fruits.length === 0 && (
            <tr><td colSpan="7" style={{ textAlign: 'center' }}>Nincsenek gyümölcsök</td></tr>
          )}
          {fruits.map(fruit => (
            <tr key={fruit.id}>
              <td>{fruit.id}</td>
              <td>{fruit.nev}</td>
              <td>{fruit.megjegyzes}</td>
              <td>{fruit.nev_eng}</td>
              <td>{fruit.alt_szoveg}</td>
              <td>{fruit.src}</td>
              <td>
                <button onClick={() => startEdit(fruit)}>Szerkesztés</button>{' '}
                <button onClick={() => deleteFruit(fruit.id)}>Törlés</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <form onSubmit={handleSubmit} style={{ marginTop: 20 }}>
        <h2>{editMode ? 'Gyümölcs szerkesztése' : 'Új gyümölcs hozzáadása'}</h2>

        <input
          name="nev"
          placeholder="Név"
          value={formData.nev}
          onChange={handleChange}
          required
          style={{ margin: 5, padding: 5 }}
        />
        <input
          name="megjegyzes"
          placeholder="Megjegyzés"
          value={formData.megjegyzes}
          onChange={handleChange}
          required
          style={{ margin: 5, padding: 5 }}
        />
        <input
          name="nev_eng"
          placeholder="Név (angol)"
          value={formData.nev_eng}
          onChange={handleChange}
          required
          style={{ margin: 5, padding: 5 }}
        />
        <input
          name="alt_szoveg"
          placeholder="Alt szöveg"
          value={formData.alt_szoveg}
          onChange={handleChange}
          required
          style={{ margin: 5, padding: 5 }}
        />
        <input
          name="src"
          placeholder="Forrás"
          value={formData.src}
          onChange={handleChange}
          required
          style={{ margin: 5, padding: 5 }}
        />

        <div style={{ marginTop: 10 }}>
          <button type="submit">{editMode ? 'Mentés' : 'Hozzáadás'}</button>{' '}
          {editMode && <button type="button" onClick={cancelEdit}>Mégse</button>}
        </div>
      </form>
    </div>
  );
}

export default App;
