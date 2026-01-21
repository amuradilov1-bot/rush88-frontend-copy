import { CHAT_RULES_EXAMPLE } from '../helper';
import { cn } from '../../../utils';
import { Button } from '../../../components';
import { Close } from '../../../icons';
import React, { FC } from 'react';

type RulesProps = {
  isActive: boolean;
  onClose: () => void;
};

type Rule = {
  id: number;
  title: string;
  text: string;
  image?: FC<React.SVGProps<SVGSVGElement>> | React.ReactNode;
  sub?: string[];
};

export const ChatRulesList = ({ isActive, onClose }: RulesProps) => {
  return (
    <div
      className={cn(
        'w-full h-full top-0 left-full p-3 pr-2 flex flex-col bg-tertiary-450 transition-all duration-300 absolute z-5',
        {
          'left-0': isActive,
        },
      )}
    >
      <Button
        variant="tertiary"
        className="self-end p-2 w-5 h-5 bg-tertiary-380"
        onClick={onClose}
      >
        <Close />
      </Button>
      <div className="w-full p-2 pt-0 pb-0 mt-3 flex flex-col overflow-y-auto grow-1 thin-green-scrollbar pr-2 gap-4">
        {CHAT_RULES_EXAMPLE.map((rule: Rule, index: number) => {
          const Icon = rule.image && rule.image;

          return (
            <div key={rule.title} className="text-body-sm">
              <div className="flex items-center">
                {Icon && (typeof Icon === 'function' ? <Icon /> : Icon)}
                <span className="font-bold ml-1.5 text-white uppercase">
                  {rule.title}
                </span>
              </div>
              <p className="text-white/67">{rule.text}</p>
              {rule.sub &&
                rule.sub.map((sub: string, i: number) => {
                  return (
                    <p key={i} className="font-bold text-white/67">
                      {sub}
                    </p>
                  );
                })}
            </div>
          );
        })}
      </div>
    </div>
  );
};
