import { useCallback, useEffect, useState } from "react";
import {
  addContribution, deleteContribution, deleteSavingsGoal, fetchSavingsGoal, updateSavingsGoal,
  type ContributionPayload, type SavingsGoal, type SavingsGoalPayload,
} from "@/services/savingsGoals";

const message = (e: unknown) => (e instanceof Error ? e.message : String(e));

/**
 * One goal + its contributions. Contribution add/delete responses carry the recalculated goal,
 * so state is patched locally instead of refetching. Mutations throw; callers surface the error.
 */
export function useGoalDetail(id: string) {
  const [goal, setGoal] = useState<SavingsGoal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setGoal(await fetchSavingsGoal(id));
    } catch (e) {
      setError(message(e));
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => void reload(), [reload]);

  const contribute = async (payload: ContributionPayload) => {
    const { contribution, goal: next } = await addContribution(id, payload);
    setGoal((prev) => ({ ...next, contributions: [contribution, ...(prev?.contributions ?? [])] }));
  };

  const removeContribution = async (contributionId: string) => {
    const next = await deleteContribution(id, contributionId);
    setGoal((prev) => ({ ...next, contributions: (prev?.contributions ?? []).filter((c) => c.id !== contributionId) }));
  };

  const update = async (payload: SavingsGoalPayload) => {
    const next = await updateSavingsGoal(id, payload);
    setGoal((prev) => ({ ...next, contributions: prev?.contributions ?? [] }));
  };

  const remove = () => deleteSavingsGoal(id);

  return { goal, loading, error, reload, contribute, removeContribution, update, remove };
}
