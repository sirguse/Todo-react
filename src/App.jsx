import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");        // pole tekstowe
  const [todos, setTodos] = useState([]);      // lista zadań
  const [nextId, setNextId] = useState(1);     

  function handleSubmit(e) {
    e.preventDefault();  // po kliknieciu buttona, nie przeładowywuje strony.        
    const t = text.trim(); // ustawia brak SAMYCH spacji przy dodaniu
    if (!t) return;  // jeżeli jest puste, to nic nie rób                      
      setTodos([...todos, // ...todos - tworzy nowa tablice z elementami starej
         { id: nextId, text: t, done: false }]); // nowe zadanie, dajace identyfikator, biorące text z "t"
      setNextId(nextId + 1); // podnoszę +1 żeby kolejne zadanie miało inne stabilne id
      setText(""); // czyszczenie pola po dodaniu
  }

  function toggle(id) {
    setTodos(todos.map // Idziemy po elementach tablicy, tworzac nową
      (item =>
      item.id === id // Jeśli to zdanie: true:, jeśli nie: zwracamy oryginał it
      ? { ...item, done: !item.done } : item 
    ));
  }

  function removeTodo(id) {
    setTodos(todos.filter(item => item.id !== id));
  }

  return (
    <div>
      <h1>Todo</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Dodaj zadanie..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Dodaj</button>
      </form>

      <ul>
        {todos.map(item => (
          <li key={item.id}>
            <label>
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => toggle(item.id)}
              />
              <span style={{ textDecoration: item.done ? "line-through" : "none" }}>
                {item.text}
              </span>
            </label>
            <button onClick={() => removeTodo(item.id)}>Usuń</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
