"use client";

import { format } from "date-fns";
import { Pencil, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState, useTransition } from "react";
import { toast } from "sonner";

import { deleteWeightAction, updateWeightAction } from "@/app/(dashboard)/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import type { Database } from "@/types/supabase";

type WeightRow = Database["public"]["Tables"]["weight_logs"]["Row"];

type WeightHistoryListProps = {
  entries: WeightRow[];
};

export function WeightHistoryList({ entries }: WeightHistoryListProps) {
  const router = useRouter();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleDelete = (id: string) => {
    if (!window.confirm("Delete this weight entry?")) return;
    startTransition(async () => {
      const result = await deleteWeightAction(id);
      if (result.error) {
        toast.error(result.error);
        return;
      }
      toast.success("Weight entry deleted");
      router.refresh();
    });
  };

  if (entries.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-border/70 px-3 py-8 text-center text-sm text-muted-foreground">
        No weight history yet.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {entries.map((entry) => (
        <Card key={entry.id}>
          <CardContent className="p-4">
            {editingId === entry.id ? (
              <WeightEditForm
                entry={entry}
                onDone={() => {
                  setEditingId(null);
                  router.refresh();
                }}
              />
            ) : (
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{entry.weight_kg} kg</p>
                  <p className="text-xs text-muted-foreground">
                    {format(new Date(entry.log_date), "PPP")}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button type="button" variant="outline" size="icon" onClick={() => setEditingId(entry.id)}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    disabled={isPending}
                    onClick={() => handleDelete(entry.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function WeightEditForm({ entry, onDone }: { entry: WeightRow; onDone: () => void }) {
  const action = updateWeightAction.bind(null, entry.id);
  const [state, formAction, isPending] = useActionState(action, { error: undefined, success: false });

  useEffect(() => {
    if (state?.success) {
      toast.success("Weight updated");
      onDone();
    }
    if (state?.error) toast.error(state.error);
  }, [state, onDone]);

  return (
    <form action={formAction} className="grid gap-3 sm:grid-cols-2">
      <label className="space-y-2">
        <Label htmlFor={`date-${entry.id}`}>Date</Label>
        <Input id={`date-${entry.id}`} name="log_date" type="date" defaultValue={entry.log_date} required />
      </label>
      <label className="space-y-2">
        <Label htmlFor={`weight-${entry.id}`}>Weight (kg)</Label>
        <Input
          id={`weight-${entry.id}`}
          name="weight_kg"
          type="number"
          step="0.1"
          defaultValue={entry.weight_kg}
          required
        />
      </label>
      <Button type="submit" className="sm:col-span-2" disabled={isPending}>
        {isPending ? "Saving..." : "Update entry"}
      </Button>
    </form>
  );
}
