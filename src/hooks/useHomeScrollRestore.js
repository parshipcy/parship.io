import { useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  restoreHomeScroll,
  saveHomeScroll,
} from '../utils/homeScroll';
import { sectionIdFromLocation } from '../utils/homeSectionNav';

export function useHomeScrollRestore() {
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => saveHomeScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    if (sectionIdFromLocation(location)) return;
    restoreHomeScroll();
  }, [location.pathname, location.search, location.state?.scrollTo]);
}
