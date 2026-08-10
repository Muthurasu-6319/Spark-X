import { useEffect } from 'react';

const useSeo = (title, description, keywords = '') => {
  useEffect(() => {
    document.title = `${title} | Spark X Dance Studio`;

    const setMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMeta('description', description);

    if (keywords) {
      setMeta('keywords', keywords);
    }
  }, [title, description, keywords]);
};

export default useSeo;
