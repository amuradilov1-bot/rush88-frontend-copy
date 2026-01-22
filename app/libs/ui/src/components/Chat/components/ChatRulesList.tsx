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
        'bg-tertiary-450 absolute top-0 left-full z-5 flex h-full w-full flex-col p-3 pr-2 transition-all duration-300',
        {
          'left-0': isActive,
        },
      )}
    >
      <Button
        variant="tertiary"
        className="bg-tertiary-380 h-5 w-5 self-end p-2"
        onClick={onClose}
      >
        <Close />
      </Button>
      <div className="thin-green-scrollbar mt-3 flex w-full grow-1 flex-col gap-4 overflow-y-auto p-2 pt-0 pr-2 pb-0">
        {CHAT_RULES_EXAMPLE.map((rule: Rule) => {
          const Icon = rule.image && rule.image;

          return (
            <div key={rule.title} className="text-body-sm">
              <div className="flex items-center">
                {Icon && (typeof Icon === 'function' ? <Icon /> : Icon)}
                <span className="ml-1.5 font-bold text-white uppercase">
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
