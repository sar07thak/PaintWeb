import { TailSpin } from 'react-loader-spinner';

const Loader = () => (
  <div className="flex flex-col justify-center items-center h-screen bg-gradient-to-br from-gray-50 to-gray-100">
    <TailSpin
      height="60"
      width="60"
      color="#2563eb"
      ariaLabel="tail-spin-loading"
      radius="1"
      visible={true}
    />
    <p className="mt-4 text-sm text-gray-600 font-medium">Loading...</p>
  </div>
);

export default Loader;