import React from 'react';

export const CharacterCard = ({
  character,
  isSelected = false,
  onSelectCharacter,
}) => {
  return (
    <div
      onClick={() => onSelectCharacter(character)}
      style={{
        border: isSelected ? '2px solid #D4AF37' : '1px solid #d1d5db',
        backgroundColor: isSelected ? '#fffbeb' : '#ffffff',
        padding: '12px',
        borderRadius: '10px',
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        boxShadow: isSelected
          ? '0 6px 16px rgba(212, 175, 55, 0.25)'
          : '0 2px 6px rgba(0, 0, 0, 0.06)',
      }}
    >
      <img
        src={character.image}
        alt={character.name}
        style={{
          width: '100%',
          height: '190px',
          objectFit: 'cover',
          borderRadius: '8px',
          marginBottom: '10px',
        }}
      />
      <h3 style={{ fontSize: '1.05rem', margin: '6px 0', color: '#111827' }}>
        {character.name}
      </h3>
      <p style={{ margin: '2px 0', color: '#4b5563', fontSize: '0.9rem' }}>
        Especie: <strong>{character.species}</strong>
      </p>
      <p style={{ margin: '2px 0 8px', color: '#6b7280', fontSize: '0.85rem' }}>
        Estado: {character.status}
      </p>
      <span
        style={{
          display: 'inline-block',
          padding: '4px 10px',
          borderRadius: '999px',
          fontSize: '0.78rem',
          fontWeight: '600',
          backgroundColor: isSelected ? '#D4AF37' : '#f3f4f6',
          color: '#111827',
        }}
      >
        {isSelected ? 'Seleccionado' : 'Ver detalle'}
      </span>
    </div>
  );
};