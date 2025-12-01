import { useState } from 'react'

export default function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(todo.title)
  const [description, setDescription] = useState(todo.description || '')

  const handleUpdate = async () => {
    if (!title.trim()) return
    const success = await onUpdate(todo.id, { title, description })
    if (success) {
      setIsEditing(false)
    }
  }

  const handleCancel = () => {
    setTitle(todo.title)
    setDescription(todo.description || '')
    setIsEditing(false)
  }

  if (isEditing) {
    return (
      <div style={styles.card}>
        <div style={styles.editForm}>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={styles.editInput}
            autoFocus
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={styles.editInputSecondary}
            placeholder="Description"
          />
          <div style={styles.editActions}>
            <button onClick={handleUpdate} style={styles.saveButton}>
              Save
            </button>
            <button onClick={handleCancel} style={styles.cancelButton}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div style={{
      ...styles.card,
      ...(todo.is_done ? styles.cardDone : {}),
    }}>
      <div style={styles.checkbox}>
        <input
          type="checkbox"
          checked={todo.is_done}
          onChange={() => onToggle(todo.id, todo.is_done)}
          style={styles.checkboxInput}
        />
      </div>
      
      <div style={styles.content}>
        <h3 style={{
          ...styles.title,
          ...(todo.is_done ? styles.titleDone : {}),
        }}>
          {todo.title}
        </h3>
        {todo.description && (
          <p style={styles.description}>{todo.description}</p>
        )}
        <p style={styles.date}>
          {new Date(todo.created_at).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>

      <div style={styles.actions}>
        <button
          onClick={() => setIsEditing(true)}
          style={styles.editButton}
          title="Edit"
        >
          ✏️
        </button>
        <button
          onClick={() => onDelete(todo.id)}
          style={styles.deleteButton}
          title="Delete"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

const styles = {
  card: {
    background: 'white',
    padding: '16px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    gap: '16px',
    alignItems: 'flex-start',
    transition: 'all 0.3s',
  },
  cardDone: {
    opacity: 0.7,
    background: '#f9f9f9',
  },
  checkbox: {
    paddingTop: '4px',
  },
  checkboxInput: {
    width: '20px',
    height: '20px',
    cursor: 'pointer',
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#333',
    margin: '0 0 4px 0',
  },
  titleDone: {
    textDecoration: 'line-through',
    color: '#999',
  },
  description: {
    fontSize: '14px',
    color: '#666',
    margin: '4px 0',
  },
  date: {
    fontSize: '12px',
    color: '#999',
    margin: '8px 0 0 0',
  },
  actions: {
    display: 'flex',
    gap: '8px',
  },
  editButton: {
    background: 'none',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: '4px',
    transition: 'background 0.3s',
  },
  deleteButton: {
    background: 'none',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: '4px',
    transition: 'background 0.3s',
  },
  editForm: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  editInput: {
    padding: '8px 12px',
    border: '2px solid #667eea',
    borderRadius: '6px',
    fontSize: '16px',
    outline: 'none',
  },
  editInputSecondary: {
    padding: '6px 12px',
    border: '1px solid #e0e0e0',
    borderRadius: '6px',
    fontSize: '14px',
    outline: 'none',
  },
  editActions: {
    display: 'flex',
    gap: '8px',
    marginTop: '4px',
  },
  saveButton: {
    padding: '6px 16px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  cancelButton: {
    padding: '6px 16px',
    background: '#ccc',
    color: '#333',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
}
