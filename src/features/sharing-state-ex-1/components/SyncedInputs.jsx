import { useState } from 'react';

export default function SyncedInputs() {
  const [text, setText] = useState('');

  function onChangeValue(ev){
    setText(ev.target.value);
  }
  return (
    <>
      <Input label="First input" text={text} onChangeValue={onChangeValue } />
      <Input label="Second input" text={text} onChangeValue={onChangeValue}  />
    </>
  );
}

function Input({ label, text, onChangeValue }) {
 
  return (
    <label>
      {label}
      {' '}
      <input
        value={text}
        onChange={onChangeValue}
      />
    </label>
  );
}

function SyncedInputs2() {
  return (
    <>
      <Input label="First input" />
      <Input label="Second input" />
    </>
  );
}

function Input2({ label }) {
  const [text, setText] = useState('');

  function handleChange(e) {
    setText(e.target.value);
  }

  return (
    <label>
      {label}
      {' '}
      <input
        value={text}
        onChange={handleChange}
      />
    </label>
  );
}
