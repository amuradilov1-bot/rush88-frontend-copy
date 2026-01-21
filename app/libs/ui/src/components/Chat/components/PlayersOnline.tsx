type OnlineProps = {
  amount: number;
};

export const PlayersOnline = ({ amount }: OnlineProps) => {
  return (
    <div className="flex items-center text-xs">
      <span className="w-1.75 h-1.75 rounded-full bg-progress-bar-primary-100 mr-1.75"></span>
      <p className="font-bold text-body-xs text-white/67">{amount}</p>
    </div>
  );
};
