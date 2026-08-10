import { useEffect } from 'react';

const useSeo = (title, description) => {
  useEffect(() => {
    document.title = `${title} | Spark X Dance Studio`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);
};

export default useSeo;
