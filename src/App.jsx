import './App.css'

function App() {
  return (
    <div className="container">
      <h1>💖 Feliz Día Mamá 💖</h1>

      <img
        src="https://elcomercio.pe/resizer/v2/75GLMR2FINEJHJEQN3T3QGC7TA.jpg?auth=835f41954be60d5bd3998cc33df8bec83ee1ab9773a91b2d2bc0e23ee001f020&width=1200&height=810&quality=75&smart=true"
        alt="Flores"
        className="foto"
      />

      <p>
        Gracias por todo lo que haces por mí.
        Eres la mejor mamá del mundo 🌸
      </p>

      <button onClick={() => alert('Te amo muchísimo mamá 💕')}>
        Haz clic aquí
      </button>
    </div>
  )
}

export default App
