import { Loader2 } from 'lucide-react';

export function Loader() {
  return (
    <div className="flex justify-center items-center w-full p-8 min-h-[400px]">
      <Loader2 className="h-10 w-10 text-[#e50914] animate-spin" />
    </div>
  );
}
