import { useCallback, useEffect, useRef, useState } from 'react';

// running false olunca sayaç duruyor, 0'a inince onExpire bir kere çağrılıyor.
// Kalan süre ref'te milisaniye olarak tutuluyor; duraklatınca yarım kalan saniye kaybolmuyor,
// yoksa duraklat/devam ile sayaç sonsuza kadar dondurulabiliyordu.
// State sadece ekranda görünen saniye değişince güncelleniyor.
export function useCountdown(duration: number, running: boolean, onExpire: () => void) {
  const [remaining, setRemaining] = useState(duration);
  const remainingMsRef = useRef(duration * 1000);

  // interval her render'da yeniden kurulmasın diye callback ref'te
  const onExpireRef = useRef(onExpire);
  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  useEffect(() => {
    if (!running) return;
    const startedAt = Date.now();
    const startMs = remainingMsRef.current;
    const leftNow = () => Math.max(0, startMs - (Date.now() - startedAt));

    const id = setInterval(() => {
      remainingMsRef.current = leftNow();
      setRemaining(Math.ceil(remainingMsRef.current / 1000));
    }, 200);

    return () => {
      clearInterval(id);
      remainingMsRef.current = leftNow();
    };
  }, [running]);

  useEffect(() => {
    if (running && remaining === 0) onExpireRef.current();
  }, [running, remaining]);

  const reset = useCallback(() => {
    remainingMsRef.current = duration * 1000;
    setRemaining(duration);
  }, [duration]);

  return { remaining, reset };
}
