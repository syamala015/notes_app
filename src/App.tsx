import React from 'react';
import NoteList from './NoteList';


// import NoteCard from './NoteCard';

const App: React.FC = () => {
  return (
    <div  className="App">
      <h1 className="text-center">MY NOTES APP</h1>
      {}
      <NoteList notes={[]} />
    </div>
  );
};

export default App;
