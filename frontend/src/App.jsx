import { useState, useEffect } from 'react';

function BuscadorUniversidades() {
  const [universidades, setUniversidades] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Error al consultar la API de universidades');
        }
        return res.json();
      })
      .then((data) => {
        const peru = data.filter((u) => u.country === 'Peru');
        setUniversidades(peru);
        setCargando(false);
      })
      .catch((err) => {
        setError('No se pudo cargar la lista de universidades. Intente nuevamente.');
        setCargando(false);
      });
  }, []);

  const universidadesFiltradas = universidades.filter((uni) =>
    uni.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  if (cargando) return <p>Cargando...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <h2>Universidades del Perú</h2>

      <input
        type="text"
        placeholder="Buscar universidad por nombre..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <p>Resultados encontrados: {universidadesFiltradas.length}</p>

      <ul>
        {universidadesFiltradas.map((uni, index) => (
          <li key={`${uni.name}-${index}`}>
            <strong>{uni.name}</strong> —{' '}
            <a href={uni.web_pages[0]} target="_blank" rel="noreferrer">
              {uni.web_pages[0]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BuscadorUniversidades;