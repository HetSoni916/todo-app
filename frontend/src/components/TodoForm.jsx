import { useState, useEffect, useRef } from 'react';

// Used for both "Add" (no initialValue) and "Edit" (with initialValue) modes
export default function TodoForm({ onSubmit, initialValue = '', onCancel, autoFocus = false }) {
  const [text, setText] = useState(initialValue);
  const [validationError, setValidationError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const validate = (value) => {
    if (!value.trim()) return 'Todo cannot be empty.';
    if (value.trim().length > 200) return 'Todo must be 200 characters or fewer.';
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validate(text);
    if (err) { setValidationError(err); return; }
    onSubmit(text.trim());
    if (!initialValue) setText(''); // reset only for "Add" mode
  };

  const handleChange = (e) => {
    setText(e.target.value);
    if (validationError) setValidationError(validate(e.target.value));
  };

  const isEdit = Boolean(initialValue);

  return (
    <form onSubmit={handleSubmit} className={`todo-form ${isEdit ? 'todo-form--edit' : ''}`}>
      <div className="todo-form__field">
        <input
          ref={inputRef}
          value={text}
          onChange={handleChange}
          placeholder={isEdit ? 'Edit todo...' : 'What needs to be done?'}
          className={`todo-form__input ${validationError ? 'todo-form__input--error' : ''}`}
          maxLength={201}
        />
        {validationError && <span className="todo-form__error">{validationError}</span>}
      </div>
      <div className="todo-form__actions">
        <button type="submit" className="btn btn--primary">
          {isEdit ? 'Save' : 'Add Todo'}
        </button>
        {isEdit && (
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
