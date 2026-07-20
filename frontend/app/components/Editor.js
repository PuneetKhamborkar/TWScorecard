'use client';

import MonacoEditor from '@monaco-editor/react';

export default function Editor({ value, onChange, language = 'markdown', height = '400px' }) {
  return (
    <div style={{ 
      height: height,
      border: '1px solid var(--border)', 
      borderRadius: '0.5rem', 
      overflow: 'hidden'
    }}>
      <MonacoEditor
        height={height}
        language={language}
        theme="light"
        value={value}
        onChange={onChange}
        options={{
          minimap: { enabled: false },
          wordWrap: 'on',
          lineNumbers: 'on',
          fontFamily: 'var(--font-mono)',
          fontSize: 14,
          padding: { top: 16, bottom: 16 },
          scrollBeyondLastLine: false,
          smoothScrolling: true,
          cursorBlinking: 'smooth'
        }}
        loading={<div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>Loading editor...</div>}
      />
    </div>
  );
}
