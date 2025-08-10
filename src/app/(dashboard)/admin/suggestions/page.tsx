import { SuggestionTool } from '@/components/suggestion-tool';
import { BrainCircuit } from 'lucide-react';

export default function SuggestionsPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
          <BrainCircuit className="h-8 w-8 text-primary" />
          Smart Suggestion Tool
        </h1>
        <p className="text-muted-foreground mt-2">
          Leverage AI to analyze system usage and user feedback for platform
          optimizations.
        </p>
      </header>

      <SuggestionTool />
    </div>
  );
}
