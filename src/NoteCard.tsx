import React from 'react';
import './index.css'
import './App.css'


interface NoteCardProps {
  title: string;
  content: string;
  color: string;
}
const NoteCard: React.FC<NoteCardProps> = ({ title, content , color}) => {
 
    return (
    <div style={{
      backgroundColor: color
   }} > 

   <div> <h3 className='tit'>{title}</h3> </div>
  <div> <p className='cont'>{content}</p> </div>

   </div>

   );
};

export default NoteCard;



