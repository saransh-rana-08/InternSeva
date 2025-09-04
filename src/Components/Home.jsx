import React, { useState } from 'react';
import Img_mov from './Img-mov/Img_mov';
import Logo_info from './Logo_info/Logo_info';
import Last from './Footer/Last';
import Contact from './contact/Contact';
import TodoApp from './todo/TodoApp';
import Todo_btn from './todo-btn/Todo_btn';
import Marquee_page from './Marquee/Marquee_page';

const Home = () => {
  const [showTodo, setShowTodo] = useState(false);
  const [todos, setTodos] = useState([]); // state moved here

  const openTodo = () => setShowTodo(true);
  const closeTodo = () => setShowTodo(false);

  return (
    <div>
      <Logo_info />
      <Img_mov />
      <Marquee_page />
      <Contact />
      <Last />

      {/* floating button */}
      <Todo_btn onOpen={openTodo} />

      {/* popup */}
      {showTodo && (
        <TodoApp
          todos={todos}
          setTodos={setTodos}
          onClose={closeTodo}
        />
      )}
    </div>
  );
};

export default Home;
