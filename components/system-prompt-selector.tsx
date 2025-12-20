"use client";

import { useState } from "react";
import useSWR from "swr";
import { Button } from "@/components/ui/button";
import { fetcher } from "@/lib/utils";
import { DialogClose } from "./ui/dialog";
import {
  UserPen,
  CodeXml,
  Pencil,
  GraduationCap,
  Microscope,
  ChartCandlestick,
  PencilRuler,
  Settings,
  ChevronRight,
} from "lucide-react";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const ICON_MAP = {
  user: UserPen,
  code: CodeXml,
  writer: Pencil,
  teacher: GraduationCap,
  research: Microscope,
  analyst: ChartCandlestick,
  technical: PencilRuler,
} as const;

export type PromptTemplate = {
  id: string;
  name: string;
  prompt: string;
  description?: string;
  isDefault?: boolean;
  isPreset?: boolean;
  icon?: keyof typeof ICON_MAP;
};

type SystemPromptSelectorProps = {
  value?: string;
  onChange: (promptId: string, prompt: string) => void;
  onCreateNew?: () => void;
  disabled?: boolean;
};

export function SystemPromptSelector({
  value,
  onChange,
  onCreateNew,
  disabled = false,
}: SystemPromptSelectorProps) {
  const { data: templates = [] } = useSWR<PromptTemplate[]>(
    "/api/prompts",
    fetcher
  );

  const [selectedId, setSelectedId] = useState<string | undefined>(value);

  const presetTemplates = templates.filter((t) => t.isPreset);
  const customTemplates = templates.filter((t) => !t.isPreset);

  const handleSave = () => {
    const template = templates.find((t) => t.id === selectedId);
    if (template) {
      onChange(template.id, template.prompt);
    }
  };

  return (
    <div className="space-y-5">
      {onCreateNew && (
        <button
          className="grid w-full grid-cols-[1fr_20px] items-center gap-5 rounded-2xl border border-bdr-extraLight bg-surface-base-subtle py-4 pr-6 pl-4 hover:bg-surface-base-faint"
          disabled={disabled}
          onClick={onCreateNew}
          type="button"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-bdr-light bg-surface-elevation-light text-content-default">
              <Settings size={20} />
            </span>
            <div className="text-left">
              <h6 className="-tracking-[0.096px] font-semibold text-content-strong leading-[1.2]">
                Custom
              </h6>
              <p className="mt-0.5 text-content-default text-sm">
                Create a custom system prompt.
              </p>
            </div>
          </div>
          <ChevronRight className="text-content-medium" size={24} />
        </button>
      )}

      <div className="border-b border-bdr-extraLight">
        <RadioGroup
        disabled={disabled}
        value={selectedId}
        onValueChange={setSelectedId}
        className="max-h-100 overflow-y-auto px-2.5 -mx-2.5"
      >
        {/* Custom */}
        {customTemplates.length > 0 && (
          <Accordion type="single" collapsible defaultValue="item-1">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-content-soft hover:text-content-strong justify-start gap-1.5 max-w-fit inline-flex">
                Custom
              </AccordionTrigger>
              <AccordionContent className="space-y-3 pt-3">
                {customTemplates.map((template) => (
                <RadioGroupItem
                  key={template.id}
                  value={template.id}
                  id={template.id}
                  className="grid grid-cols-[1fr_20px] items-center gap-5 w-full rounded-2xl border border-bdr-extraLight hover:border-surface-base-brand-default p-4 cursor-pointer transition-colors duration-200 data-[state=checked]:border-surface-base-brand-default relative after:content-[''] after:absolute after:right-4 after:top-1/2 after:-translate-y-1/2 after:size-5 after:rounded-full after:border-5 after:border-transparency-dark-mode-24 after:shadow-[0_1.364px_2.727px_rgba(10,13,20,0.03)] data-[state=checked]:after:border-surface-base-brand-strong"
                >
                  <div className="flex items-center gap-3 text-left">
                    <span className="text-content-default size-11 flex items-center justify-center rounded-full border border-bdr-light bg-surface-elevation-light shrink-0">
                      <Settings size={20} />
                    </span>
                    <div>
                      <h6 className="text-content-strong font-semibold -tracking-[0.096px] leading-[1.2]">
                        {template.name}
                      </h6>
                      {template.prompt && (
                        <p className="text-sm text-content-default font-normal mt-0.5">
                          {template.prompt}
                        </p>
                      )}
                    </div>
                  </div>
                </RadioGroupItem>
              ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-6">
          <span className="w-full h-px bg-surface-base-extraLight"></span>
          <span className="text-content-medium text-sm">Or</span>
          <span className="w-full h-px bg-surface-base-extraLight"></span>
        </div>

        {/* Presets */}
        {presetTemplates.length > 0 && (
          <div className="pb-5">
            <Accordion type="single" collapsible defaultValue="item-1">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-content-soft hover:text-content-strong justify-start gap-1.5 max-w-fit inline-flex">
                Choose from presets
              </AccordionTrigger>
              <AccordionContent className="space-y-3 pt-3">
                {presetTemplates.map((template) => {
                  const Icon = template.icon ? ICON_MAP[template.icon] : null;

                  return (
                    <RadioGroupItem
                      key={template.id}
                      value={template.id}
                      id={template.id}
                      className="grid grid-cols-[1fr_20px] items-center gap-5 w-full rounded-2xl border border-bdr-extraLight hover:border-surface-base-brand-default p-4 cursor-pointer transition-colors duration-200 data-[state=checked]:border-surface-base-brand-default relative after:content-[''] after:absolute after:right-4 after:top-1/2 after:-translate-y-1/2 after:size-5 after:rounded-full after:border-5 after:border-transparency-dark-mode-24 after:shadow-[0_1.364px_2.727px_rgba(10,13,20,0.03)] data-[state=checked]:after:border-surface-base-brand-strong"
                    >
                      <div className="flex items-center gap-3 text-left">
                        <span className="text-content-default size-11 flex items-center justify-center rounded-full border border-bdr-light bg-surface-elevation-light shrink-0">
                          {Icon && <Icon size={20} />}
                        </span>
                        <div>
                          <h6 className="text-content-strong font-semibold -tracking-[0.096px] leading-[1.2]">
                            {template.name}
                          </h6>
                          {template.description && (
                            <p className="text-sm text-content-default font-normal mt-0.5">
                              {template.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </RadioGroupItem>
                  )
                } 
                )}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          </div>
        )}
      </RadioGroup>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-2">
        <DialogClose asChild>
          <Button variant="outline">Cancel</Button>
        </DialogClose>
        <Button
          className="text-sm"
          disabled={!selectedId || disabled}
          onClick={handleSave}
          variant="gradient"
        >
          Save Prompt
        </Button>
      </div>
    </div>
  );
}
