// import { useCallback } from 'react';

// export function useRecaptcha(action = 'submit') {
//   return {
//     execute: useCallback(async () => {
//       const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY!;
//       await new Promise<void>((res) => window.grecaptcha?.ready(() => res()));
//       return window.grecaptcha!.execute(siteKey, { action });
//     }, [action]),
//   };
// }
