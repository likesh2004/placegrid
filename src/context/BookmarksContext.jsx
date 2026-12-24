import { createContext, useContext, useEffect, useState } from 'react';
import { authClient } from '../utils/authClient';
import { apiFetch } from '../utils/api';

const BookmarksContext = createContext({
  bookmarks: [],
  loading: false,
  isBookmarked: () => false,
  toggleBookmark: async () => {},
  removeBookmark: async () => {},
});

export function BookmarksProvider({ children }) {
  const { data: session } = authClient.useSession();
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!session?.user) {
      setBookmarks([]);
      return;
    }
    setLoading(true);
    apiFetch('/api/bookmarks')
      .then((items) => setBookmarks(items))
      .catch(() => setBookmarks([]))
      .finally(() => setLoading(false));
  }, [session?.user?.id]);

  function isBookmarked(itemKey) {
    return bookmarks.some((b) => b.itemKey === itemKey);
  }

  async function toggleBookmark(item) {
    const res = await apiFetch('/api/bookmarks', {
      method: 'POST',
      body: JSON.stringify(item),
    });
    if (res.saved) {
      setBookmarks((prev) => [res.bookmark, ...prev.filter((b) => b.itemKey !== item.itemKey)]);
    } else {
      setBookmarks((prev) => prev.filter((b) => b.itemKey !== item.itemKey));
    }
    return res.saved;
  }

  async function removeBookmark(itemKey) {
    await apiFetch(`/api/bookmarks/${encodeURIComponent(itemKey)}`, { method: 'DELETE' });
    setBookmarks((prev) => prev.filter((b) => b.itemKey !== itemKey));
  }

  return (
    <BookmarksContext.Provider value={{ bookmarks, loading, isBookmarked, toggleBookmark, removeBookmark }}>
      {children}
    </BookmarksContext.Provider>
  );
}

export function useBookmarks() {
  return useContext(BookmarksContext);
}
