import './App.css';
import FilmeBusca from './components/FilmeBusca';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Meu App de Filmes</h1>
      </header>
      <main>
        <FilmeBusca />
      </main>
    </div>
  );
}

export default App;