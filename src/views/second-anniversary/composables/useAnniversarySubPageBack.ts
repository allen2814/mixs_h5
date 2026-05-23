import { useRouter } from 'vue-router';

export function useAnniversarySubPageBack(fallbackPath = '/second-anniversary') {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }
    router.replace(fallbackPath);
  };

  return { handleBack };
}
