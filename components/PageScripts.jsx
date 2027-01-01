'use client';

import { useEffect } from 'react';

export default function PageScripts() {
  useEffect(() => {
    // Cookie banner
    const cookieBar = document.getElementById('cookieBar');
    const cookieAccept = document.getElementById('cookieAccept');
    if (cookieBar && localStorage.getItem('mlCookieOk')) {
      cookieBar.hidden = true;
    }
    const handleCookieAccept = () => {
      localStorage.setItem('mlCookieOk', '1');
      if (cookieBar) cookieBar.hidden = true;
    };
    if (cookieAccept) {
      cookieAccept.addEventListener('click', handleCookieAccept);
    }

    // 18+ Age Verification Gate
    const STORAGE_KEY = 'bhfm_age_verified_v1';
    const gate = document.getElementById('bhfm-age-gate');
    const verifyView = document.getElementById('bhfm-verify-view');
    const exitView = document.getElementById('bhfm-exit-view');
    const errBox = document.getElementById('bhfm-error');
    const enterBtn = document.getElementById('bhfm-enter');
    const leaveBtn = document.getElementById('bhfm-leave');
    const returnBtn = document.getElementById('bhfm-return');
    const agreeInput = document.getElementById('bhfm-agree');
    const rememberInput = document.getElementById('bhfm-remember');

    function showError(msg) {
      if (!errBox) return;
      if (!msg) {
        errBox.style.display = 'none';
        return;
      }
      errBox.textContent = msg;
      errBox.style.display = 'block';
    }

    function openGate() {
      if (!gate || !verifyView || !exitView) return;
      gate.classList.remove('bhfm-hidden');
      verifyView.classList.remove('bhfm-hidden');
      exitView.classList.add('bhfm-hidden');
      document.body.style.overflow = 'hidden';
      showError('');
    }

    function closeGate() {
      if (!gate) return;
      gate.classList.add('bhfm-hidden');
      document.body.style.overflow = '';
    }

    if (gate) {
      try {
        if (localStorage.getItem(STORAGE_KEY) === '1') closeGate();
        else openGate();
      } catch (e) {
        openGate();
      }
    }

    const handleEnter = () => {
      if (!agreeInput?.checked) {
        showError('Please confirm you are 18+ and agree to the Terms.');
        return;
      }
      if (rememberInput?.checked) {
        try {
          localStorage.setItem(STORAGE_KEY, '1');
        } catch (e) {}
      }
      showError('');
      closeGate();
    };

    const handleLeave = () => {
      verifyView?.classList.add('bhfm-hidden');
      exitView?.classList.remove('bhfm-hidden');
    };

    const handleReturn = () => {
      exitView?.classList.add('bhfm-hidden');
      verifyView?.classList.remove('bhfm-hidden');
      showError('');
    };

    enterBtn?.addEventListener('click', handleEnter);
    leaveBtn?.addEventListener('click', handleLeave);
    returnBtn?.addEventListener('click', handleReturn);

    return () => {
      cookieAccept?.removeEventListener('click', handleCookieAccept);
      enterBtn?.removeEventListener('click', handleEnter);
      leaveBtn?.removeEventListener('click', handleLeave);
      returnBtn?.removeEventListener('click', handleReturn);
      document.body.style.overflow = '';
    };
  }, []);

  return null;
}
