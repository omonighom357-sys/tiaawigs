import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ACCESSORIES_CATALOG, CARE_BUNDLE_PRICE, WIG_CATALOG } from '../data/catalog';
import { CartItem, OrderRecord, PageRoute, WigCategory } from '../types/store';

interface NavigateOptions {
  productSlug?: string;
  orderProductId?: string;
  category?: WigCategory | 'All';
}

interface StoreContextValue {
  route: PageRoute;
  activeProductSlug: string;
  shopCategory: WigCategory | 'All';
  setShopCategory: (cat: WigCategory | 'All') => void;
  navigate: (route: PageRoute, options?: NavigateOptions) => void;
  bag: CartItem[];
  addToBag: (item: Omit<CartItem, 'quantity'> & { quantity?: number }, openDrawer?: boolean) => void;
  addWigDefaultToBag: (wigId: string, openDrawer?: boolean) => void;
  addAccessoryToBag: (accId: string, openDrawer?: boolean) => void;
  addCareBundleToBag: (openDrawer?: boolean) => void;
  updateQuantity: (cartKey: string, delta: number) => void;
  removeFromBag: (cartKey: string) => void;
  clearBag: () => void;
  bagCount: number;
  bagSubtotal: number;
  isBagOpen: boolean;
  setBagOpen: (open: boolean) => void;
  savedIds: string[];
  toggleSaved: (productId: string) => void;
  quickOrderProductId: string | null;
  setQuickOrderProductId: (id: string | null) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  lastOrder: OrderRecord | null;
  setLastOrder: (order: OrderRecord | null) => void;
  showEntrance: boolean;
  replayEntrance: () => void;
  dismissEntrance: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const BAG_STORAGE_KEY = 'tiaa_wigs_bag_v1';
const SAVED_STORAGE_KEY = 'tiaa_wigs_saved_v1';

function parseHash(): { route: PageRoute; slug: string } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { route: 'home', slug: '' };
  if (raw.startsWith('product/')) {
    return { route: 'product', slug: raw.slice('product/'.length) };
  }
  const validRoutes: PageRoute[] = ['home', 'shop', 'accessories', 'about', 'order', 'contact'];
  if (validRoutes.includes(raw as PageRoute)) {
    return { route: raw as PageRoute, slug: '' };
  }
  return { route: 'home', slug: '' };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const initial = parseHash();
  const [route, setRoute] = useState<PageRoute>(initial.route);
  const [activeProductSlug, setActiveProductSlug] = useState<string>(
    initial.slug || WIG_CATALOG[0].slug
  );
  const [shopCategory, setShopCategory] = useState<WigCategory | 'All'>('All');
  const [quickOrderProductId, setQuickOrderProductId] = useState<string | null>(null);
  const [isBagOpen, setBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  const [showEntrance, setShowEntrance] = useState<boolean>(true);

  const [bag, setBag] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SAVED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // ignore storage quota errors
    }
  }, [bag]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setRoute(parsed.route);
      if (parsed.slug) {
        setActiveProductSlug(parsed.slug);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback((nextRoute: PageRoute, options?: NavigateOptions) => {
    if (options?.category) {
      setShopCategory(options.category);
    }
    if (options?.orderProductId) {
      setQuickOrderProductId(options.orderProductId);
    }
    if (nextRoute === 'product' && options?.productSlug) {
      setActiveProductSlug(options.productSlug);
      window.location.hash = `#/product/${options.productSlug}`;
    } else if (nextRoute === 'home') {
      window.location.hash = '#/';
    } else {
      window.location.hash = `#/${nextRoute}`;
    }
    setRoute(nextRoute);
    setBagOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const addToBag = useCallback(
    (item: Omit<CartItem, 'quantity'> & { quantity?: number }, openDrawer = false) => {
      const qtyToAdd = item.quantity ?? 1;
      setBag((prev) => {
        const existing = prev.find((i) => i.cartKey === item.cartKey);
        if (existing) {
          return prev.map((i) =>
            i.cartKey === item.cartKey ? { ...i, quantity: i.quantity + qtyToAdd } : i
          );
        }
        return [...prev, { ...item, quantity: qtyToAdd }];
      });
      showToast(`${item.name} added to your bag`);
      if (openDrawer) {
        setBagOpen(true);
      }
    },
    [showToast]
  );

  const addWigDefaultToBag = useCallback(
    (wigId: string, openDrawer = false) => {
      const wig = WIG_CATALOG.find((w) => w.id === wigId);
      if (!wig) return;
      addToBag(
        {
          cartKey: `${wig.id}-${wig.defaultLength}-${wig.defaultDensity}-M`,
          productId: wig.id,
          kind: 'wig',
          name: wig.name,
          image: wig.image,
          unitPrice: wig.basePrice,
          meta: `${wig.defaultLength}" · ${wig.defaultDensity} Density · Cap M`,
        },
        openDrawer
      );
    },
    [addToBag]
  );

  const addAccessoryToBag = useCallback(
    (accId: string, openDrawer = false) => {
      const acc = ACCESSORIES_CATALOG.find((a) => a.id === accId);
      if (!acc) return;
      addToBag(
        {
          cartKey: acc.id,
          productId: acc.id,
          kind: 'accessory',
          name: acc.name,
          image: acc.image,
          unitPrice: acc.price,
          meta: acc.subtitle,
        },
        openDrawer
      );
    },
    [addToBag]
  );

  const addCareBundleToBag = useCallback(
    (openDrawer = true) => {
      addToBag(
        {
          cartKey: 'bundle-complete-routine',
          productId: 'bundle-complete-routine',
          kind: 'bundle',
          name: 'Complete Care Ritual Bundle (4 Pieces)',
          image: '/images/accessories/silk-bonnet.jpg',
          unitPrice: CARE_BUNDLE_PRICE,
          meta: 'Wig Cap · Wig Brush · Silk Bonnet · Revamp Spray',
        },
        openDrawer
      );
    },
    [addToBag]
  );

  const updateQuantity = useCallback((cartKey: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromBag = useCallback((cartKey: string) => {
    setBag((prev) => prev.filter((item) => item.cartKey !== cartKey));
  }, []);

  const clearBag = useCallback(() => {
    setBag([]);
  }, []);

  const toggleSaved = useCallback(
    (productId: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Removed from saved pieces' : 'Saved to your wishlist');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const bagCount = useMemo(() => bag.reduce((sum, item) => sum + item.quantity, 0), [bag]);
  const bagSubtotal = useMemo(
    () => bag.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [bag]
  );

  const replayEntrance = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowEntrance(true);
  }, []);

  const dismissEntrance = useCallback(() => {
    setShowEntrance(false);
  }, []);

  return (
    <StoreContext.Provider
      value={{
        route,
        activeProductSlug,
        shopCategory,
        setShopCategory,
        navigate,
        bag,
        addToBag,
        addWigDefaultToBag,
        addAccessoryToBag,
        addCareBundleToBag,
        updateQuantity,
        removeFromBag,
        clearBag,
        bagCount,
        bagSubtotal,
        isBagOpen,
        setBagOpen,
        savedIds,
        toggleSaved,
        quickOrderProductId,
        setQuickOrderProductId,
        toastMessage,
        showToast,
        lastOrder,
        setLastOrder,
        showEntrance,
        replayEntrance,
        dismissEntrance,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
