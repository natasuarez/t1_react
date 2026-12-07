import { useEffect, useState } from 'react';
import { CharacterCard } from './CharacterCard';

export const Rickandmorty = () => {
  const [characters, setCharacters] = useState([]);
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');
  const [info, setInfo] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  // Sincroniza lo que escribes con la búsqueda tras 300ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(searchInput.trim().replace(/\s+/g, ' '));
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  useEffect(() => {
    const controller = new AbortController();

    async function getCharacters() {
      setLoading(true);
      setErrorMsg('');

      try {
        const params = new URLSearchParams();
        params.set('page', String(page));
        if (searchQuery) {
          params.set('name', searchQuery);
        }

        const url = `https://rickandmortyapi.com/api/character/?${params.toString()}`;
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          setCharacters([]);
          setInfo({});
          if (response.status === 404) {
            setErrorMsg(`No se encontraron personajes con el nombre "${searchQuery}".`);
          } else {
            setErrorMsg(`Error al consultar la API (código ${response.status}).`);
          }
          return;
        }

        const data = await response.json();
        setCharacters(data.results || []);
        setInfo(data.info || {});
      } catch (error) {
        if (error.name !== 'AbortError') {
          console.error('Error fetching data:', error);
          setCharacters([]);
          setInfo({});
          setErrorMsg('No se pudo conectar con la API de Rick and Morty.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    getCharacters();

    return () => controller.abort();
  }, [page, searchQuery]);

  const sortedCharacters = [...characters].sort((a, b) => {
    if (sortOrder === 'asc') {
      return a.name.localeCompare(b.name);
    }
    return b.name.localeCompare(a.name);
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput.trim().replace(/\s+/g, ' '));
    setPage(1);
    setSelectedCharacter(null);
  };

  const handleClearSearch = () => {
    setSearchInput('');
    setSearchQuery('');
    setPage(1);
    setErrorMsg('');
    setSelectedCharacter(null);
  };

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
      <h1 style={{ marginBottom: '8px', color: '#111827' }}>Rick and Morty Characters</h1>
      <p style={{ color: '#4b5563', marginBottom: '20px' }}>
        Busca por nombre parcial o completo (ej. <strong>Rick Sanchez</strong>, <strong>Morty Smith</strong>) y haz clic en cualquier tarjeta para ver su detalle mediante <strong>props</strong>.
      </p>

      {/* PANEL DE DETALLE DEL PERSONAJE SELECCIONADO VIA PROPS */}
      {selectedCharacter && (
        <div
          style={{
            backgroundColor: '#fefce8',
            border: '1px solid #D4AF37',
            borderRadius: '12px',
            padding: '16px',
            marginBottom: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <img
            src={selectedCharacter.image}
            alt={selectedCharacter.name}
            style={{ width: '90px', height: '90px', borderRadius: '10px', objectFit: 'cover' }}
          />
          <div style={{ flex: 1, minWidth: '220px' }}>
            <h2 style={{ margin: '0 0 6px', fontSize: '1.25rem', color: '#111827' }}>
              {selectedCharacter.name}
            </h2>
            <p style={{ margin: '2px 0', color: '#374151' }}>
              <strong>Estado:</strong> {selectedCharacter.status} | <strong>Especie:</strong> {selectedCharacter.species}
            </p>
            <p style={{ margin: '2px 0', color: '#374151' }}>
              <strong>Origen:</strong> {selectedCharacter.origin?.name} | <strong>Ubicación:</strong> {selectedCharacter.location?.name}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedCharacter(null)}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              border: '1px solid #d1d5db',
              backgroundColor: '#ffffff',
              color: '#111827',
              cursor: 'pointer',
            }}
          >
            Cerrar detalle
          </button>
        </div>
      )}

      {/* FORMULARIO DE BÚSQUEDA Y ORDENAMIENTO */}
      <form
        onSubmit={handleSearchSubmit}
        style={{ marginBottom: '16px', display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}
      >
        <input
          type="text"
          placeholder="Ej: Rick Sanchez..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          aria-label="Buscar personaje"
          style={{
            padding: '8px 12px',
            width: '280px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            color: '#111827',
            backgroundColor: '#ffffff',
          }}
        />

        <button
          type="submit"
          style={{
            padding: '8px 16px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: '#D4AF37',
            color: '#111827',
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
        >
          Buscar
        </button>

        {searchInput && (
          <button
            type="button"
            onClick={handleClearSearch}
            style={{
              padding: '8px 12px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              backgroundColor: '#f8fafc',
              color: '#111827',
              cursor: 'pointer',
            }}
          >
            Limpiar
          </button>
        )}

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          aria-label="Ordenar personajes"
          style={{
            padding: '8px 12px',
            borderRadius: '6px',
            border: '1px solid #cbd5e1',
            color: '#111827',
            backgroundColor: '#ffffff',
          }}
        >
          <option value="asc">Ordenar: A - Z</option>
          <option value="desc">Ordenar: Z - A</option>
        </select>
      </form>

      {/* CONTROLES DE PAGINACIÓN */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={!info.prev || loading}
          style={{ padding: '8px 12px', borderRadius: '6px', cursor: 'pointer' }}
        >
          Anterior
        </button>

        <span style={{ color: '#111827', fontWeight: '500' }}>
          Página {page} {info.pages ? `de ${info.pages}` : ''}
        </span>

        <button
          type="button"
          onClick={() => setPage((prev) => prev + 1)}
          disabled={!info.next || loading}
          style={{ padding: '8px 12px', borderRadius: '6px', cursor: 'pointer' }}
        >
          Siguiente
        </button>
      </div>

      {/* RESULTADOS */}
      {loading ? (
        <p style={{ color: '#4b5563', fontWeight: '500' }}>Buscando personajes en la API...</p>
      ) : errorMsg ? (
        <p style={{ color: '#b91c1c', fontWeight: '500' }}>{errorMsg}</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '16px',
          }}
        >
          {sortedCharacters.map((char) => (
            <CharacterCard
              key={char.id}
              character={char}
              isSelected={selectedCharacter?.id === char.id}
              onSelectCharacter={(c) => setSelectedCharacter(c)}
            />
          ))}
        </div>
      )}
    </div>
  );
};