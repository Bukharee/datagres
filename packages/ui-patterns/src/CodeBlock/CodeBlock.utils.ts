export const monokaiCustomTheme = (isDarkMode: boolean) => {
  return {
    hljs: {
      display: 'block',
      overflowX: 'auto',
      color: isDarkMode ? '#ddd' : '#444',
    },
    'hljs-tag': {
      color: '#569cd6',
    },
    'hljs-keyword': {
      color: '#569cd6',
      fontWeight: 'normal',
    },
    'hljs-selector-tag': {
      color: '#569cd6',
      fontWeight: 'normal',
    },
    'hljs-literal': {
      color: '#569cd6',
      fontWeight: 'normal',
    },
    'hljs-strong': {
      color: '#569cd6',
    },
    'hljs-name': {
      color: '#569cd6',
    },
    'hljs-code': {
      color: '#66d9ef',
    },
    'hljs-class .hljs-title': {
      color: 'gray',
    },
    'hljs-attribute': {
      color: '#bf79db',
    },
    'hljs-symbol': {
      color: '#bf79db',
    },
    'hljs-regexp': {
      color: '#bf79db',
    },
    'hljs-link': {
      color: '#bf79db',
    },
    'hljs-string': {
      color: 'var(--primary)',
    },
    'hljs-bullet': {
      color: '#f59e0b',
    },
    'hljs-subst': {
      color: '#f59e0b',
    },
    'hljs-title': {
      color: '#f59e0b',
      fontWeight: 'normal',
    },
    'hljs-section': {
      color: '#f59e0b',
      fontWeight: 'normal',
    },
    'hljs-emphasis': {
      color: '#f59e0b',
    },
    'hljs-type': {
      color: '#f59e0b',
      fontWeight: 'normal',
    },
    'hljs-built_in': {
      color: '#f59e0b',
    },
    'hljs-builtin-name': {
      color: '#f59e0b',
    },
    'hljs-selector-attr': {
      color: '#f59e0b',
    },
    'hljs-selector-pseudo': {
      color: '#f59e0b',
    },
    'hljs-addition': {
      color: '#f59e0b',
    },
    'hljs-variable': {
      color: '#f59e0b',
    },
    'hljs-template-tag': {
      color: '#f59e0b',
    },
    'hljs-template-variable': {
      color: '#f59e0b',
    },
    'hljs-comment': {
      color: isDarkMode ? '#999' : '#888',
    },
    'hljs-quote': {
      color: '#75715e',
    },
    'hljs-deletion': {
      color: '#75715e',
    },
    'hljs-meta': {
      color: '#75715e',
    },
    'hljs-doctag': {
      fontWeight: 'normal',
    },
    'hljs-selector-id': {
      fontWeight: 'normal',
    },
  }
}
