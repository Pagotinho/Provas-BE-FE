interface CardProps {
    name: string;
    height: number;
    gender: string;
    number: string | number;
  }
  
  export default function Card({ name, height, gender, number }: CardProps) {
    return (
        
      <div className="w-64 rounded-2xl border border-blue-800/60 bg-blue-950 p-5 text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-blue-900/40">
        <div className="mb-3 flex items-center justify-between">
          <span className="rounded-full border border-green-700 bg-green-900/80 px-3 py-0.5 text-xs font-semibold tracking-wider text-green-200">
            Nº {number}
          </span>
        </div>
  
       
        <h1 className="mb-4 truncate text-xl font-bold tracking-tight text-white">
          {name}
        </h1>

        <div className="space-y-1.5 border-t border-blue-900 pt-3 text-sm text-blue-200">
          <div className="flex justify-between">
            <span className="text-blue-400">Altura:</span>
            <span className="font-medium text-white">{height}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-blue-400">Gênero:</span>
            <span className="font-medium capitalize text-white">{gender}</span>
          </div>
        </div>
      </div>
    );
  }