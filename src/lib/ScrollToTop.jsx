import React from 'react'
import { useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash, search } = useLocation();

  // On pathname change without hash, scroll to top
  useLayoutEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  // Handle anchor/hash or section query scroll with smooth behavior
  useEffect(() => {
    const id = hash?.replace('#', '') || new URLSearchParams(search).get('section');
    if (id) {
      // Delay to ensure DOM is ready
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 0);
    } else {
      // No anchor -> ensure top on hash clear or same-route Home click
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash, search]);

  return null;
}
