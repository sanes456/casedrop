import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="text-8xl mb-6">404</div>
      <h1 className="text-3xl font-bold text-white mb-3">Case Not Found</h1>
      <p className="text-gray-400 mb-8 max-w-md">
        This case doesn&apos;t exist or has been lost in the inventory.
      </p>
      <Link
        href="/"
        className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:from-blue-500 hover:to-purple-500 transition-all"
      >
        Return to Lobby
      </Link>
    </div>
  );
}
