type OnlineProps = {
  amount: number;
};

export const PlayersOnline = ({ amount }: OnlineProps) => {
  return (
    <div className="flex items-center text-xs">
      <span className="bg-progress-bar-primary-100 mr-1.75 h-1.75 w-1.75 rounded-full"></span>
      <p className="text-body-xs font-bold text-white/67">{amount}</p>
    </div>
  );
};
