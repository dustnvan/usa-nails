import { useDemoMode } from '../utils/api';

const DemoBanner = () => {
  const demo = useDemoMode();
  if (!demo) return null;

  return (
    <p
      role="status"
      className="fixed top-0 inset-x-0 z-50 bg-blue text-white text-center text-sm py-2 px-4"
    >
      Portfolio demo with sample data. No real appointments are made.
    </p>
  );
};
export default DemoBanner;
