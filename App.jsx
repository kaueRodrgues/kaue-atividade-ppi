import Saudacao from './components/Saudacao';
import Perfil from './components/Perfil';
import Contador from './components/Contador';
import Interruptor from './components/Interruptor';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '600px' }}>
      <h1>Atividade Prática - React</h1>
      <p style={{ color: '#555' }}>Componentes, Props e useState</p>
      <hr />

      <section style={{ margin: '20px 0' }}>
        <h3>Questão 1: Meu primeiro componente</h3>
        <Saudacao />
      </section>
      <hr />

      <section style={{ margin: '20px 0' }}>
        <h3>Questão 2: Passando dados com props</h3>
        <Perfil nome="Maria" />
        <Perfil nome="João" />
      </section>
      <hr />
      
      <section style={{ margin: '20px 0' }}>
        <h3>Questão 3: Meu primeiro estado (useState)</h3>
        <Contador />
      </section>
      <hr />
      
      <section style={{ margin: '20px 0' }}>
        <h3>Questão 4: O interruptor (estado booleano)</h3>
        <Interruptor />
      </section>
    </div>
  );
}

export default App;
